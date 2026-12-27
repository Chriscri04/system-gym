import assert from 'node:assert/strict';
import { test } from 'node:test';
import { evaluateFix, initialEvidence } from '../src/features/mission/geo.ts';
import { strengthStats, validProfile } from '../src/features/profile/model.ts';

const locations = { home: { latitude: 0, longitude: 0 }, gym: { latitude: 0, longitude: 0.001 } };
function check(evidence, longitude, timestamp, accuracy = 5, now = timestamp) {
  return evaluateFix(evidence, { latitude: 0, longitude, timestamp, accuracy }, locations, now);
}

test('ignora unos pasos, un salto impreciso y una lectura antigua', () => {
  let evidence = initialEvidence();
  for (const time of [0, 5000, 10000]) {
    const result = check(evidence, 0.00015, time);
    assert.equal(result.confirmed, undefined);
    evidence = result.evidence;
  }
  assert.equal(check(evidence, 0.004, 15000, 90).status, 'poor');
  assert.equal(check(evidence, 0.004, 15000, 5, 30001).status, 'poor');
  // Un radio nominal válido no basta si el margen de error cruza la frontera.
  assert.equal(check(evidence, 0.0014, 15000, 10).evidence.arrival, undefined);
});

for (const [longitude, reason] of [[0.004, 'departure'], [0.001, 'arrival']]) {
  test(`exige tres lecturas estables para: ${reason}`, () => {
    const first = check(initialEvidence(), longitude, 0);
    assert.equal(check(first.evidence, longitude, 0).status, 'duplicate');
    const second = check(first.evidence, longitude, 5000);
    assert.equal(check(second.evidence, longitude, 9999).confirmed, undefined);
    assert.equal(check(second.evidence, longitude, 10000).confirmed, reason);
    assert.equal(check(second.evidence, longitude, 26000).confirmed, undefined);
    const broken = check(second.evidence, 0.00015, 7500);
    assert.equal(check(broken.evidence, longitude, 10000).confirmed, undefined);
  });
}

test('el rango en el límite es el mismo en kg y lb', () => {
  const kg = { alias: 'Cazador', heightCm: 171, unit: 'kg', bodyWeight: 100, maxes: { squat: 150, bench: 100, deadlift: 150 } };
  const lbPerKg = 2.20462262185;
  const lb = {
    ...kg,
    unit: 'lb',
    bodyWeight: kg.bodyWeight * lbPerKg,
    maxes: Object.fromEntries(Object.entries(kg.maxes).map(([id, weight]) => [id, weight * lbPerKg])),
  };
  assert.equal(validProfile(kg), true);
  assert.equal(validProfile({ ...kg, bodyWeight: 0 }), false);
  assert.equal(strengthStats(kg).rank, 'B');
  assert.equal(strengthStats(lb).rank, 'B');
});
