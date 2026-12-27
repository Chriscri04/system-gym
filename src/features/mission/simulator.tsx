import { useState } from 'react';
import { Action, Copy } from '@/features/profile/forms';
import { evaluateFix, initialEvidence, type Evidence, type Point } from './geo';

const virtual = { home: { latitude: 0, longitude: 0 }, gym: { latitude: 0, longitude: 0.001 } };
const scenario = {
  near: { latitude: 0, longitude: 0.0003 },
  departure: { latitude: 0, longitude: 0.0025 },
  arrival: virtual.gym,
};

export function Simulator() {
  const [test, setTest] = useState({ evidence: initialEvidence(), time: 0, result: 'Sin lecturas.' });

  function emit(point: Point, accuracy = 5) {
    setTest((current) => {
      const time = current.time + 5000;
      const result = evaluateFix(current.evidence, { ...point, timestamp: time, accuracy }, virtual, time);
      const evidence: Evidence = result.evidence;
      return {
        evidence,
        time,
        result: result.confirmed ? `Desbloqueo simulado: ${result.confirmed === 'arrival' ? 'llegada' : 'salida'}.` :
          `${Math.round(result.home)} m de casa · ${Math.round(result.gym)} m del gimnasio · ${evidence.departure?.count ?? 0} lecturas de salida / ${evidence.arrival?.count ?? 0} de llegada.`,
      };
    });
  }

  return (
    <>
      <Copy>Simulador de desarrollo. Cada pulsación avanza cinco segundos virtuales.</Copy>
      <Copy>{test.result}</Copy>
      <Action onPress={() => emit(scenario.near)}>Simular unos pasos</Action>
      <Action onPress={() => emit(scenario.departure)}>Simular salida &gt; 200 m</Action>
      <Action onPress={() => emit(scenario.arrival)}>Simular llegada al gimnasio</Action>
      <Action onPress={() => emit(scenario.departure, 90)}>Simular salto GPS impreciso</Action>
      <Action onPress={() => setTest({ evidence: initialEvidence(), time: 0, result: 'Sin lecturas.' })}>Reiniciar simulación</Action>
    </>
  );
}
