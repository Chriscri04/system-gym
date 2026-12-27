export type Point = { latitude: number; longitude: number };
export type Locations = { home: Point; gym: Point };
export type Fix = Point & { accuracy: number; timestamp: number };
export type Condition = 'departure' | 'arrival';

export const GPS_RULES = {
  departureMeters: 200,
  arrivalMeters: 50,
  maxAccuracyMeters: 25,
  samples: 3,
  dwellMs: 10_000,
  maxGapMs: 20_000,
  maxAgeMs: 10_000,
};

export const HIGH_ACCURACY: PositionOptions = {
  enableHighAccuracy: true,
  maximumAge: 0,
  timeout: 20_000,
};

export function validPoint(point: Point | undefined | null): point is Point {
  return !!point && Number.isFinite(point.latitude) && Math.abs(point.latitude) <= 90 &&
    Number.isFinite(point.longitude) && Math.abs(point.longitude) <= 180;
}

export function haversineMeters(a: Point, b: Point) {
  const rad = Math.PI / 180;
  const latitudeDelta = (b.latitude - a.latitude) * rad;
  const longitudeDelta = (b.longitude - a.longitude) * rad;
  const h = Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(a.latitude * rad) * Math.cos(b.latitude * rad) * Math.sin(longitudeDelta / 2) ** 2;
  return 2 * 6_371_008.8 * Math.asin(Math.sqrt(Math.min(1, Math.max(0, h))));
}

export type Streak = { count: number; since: number };
export type Evidence = { last: number; departure?: Streak; arrival?: Streak };
export const initialEvidence = (): Evidence => ({ last: -Infinity });

export function evaluateFix(previous: Evidence, fix: Fix, locations: Locations, now: number) {
  const home = haversineMeters(fix, locations.home);
  const gym = haversineMeters(fix, locations.gym);
  const usable = validPoint(fix) && Number.isFinite(fix.timestamp) && fix.timestamp <= now &&
    now - fix.timestamp <= GPS_RULES.maxAgeMs && fix.accuracy > 0 &&
    fix.accuracy <= GPS_RULES.maxAccuracyMeters;

  if (!usable) return { evidence: { last: previous.last }, home, gym, status: 'poor' as const };
  if (fix.timestamp <= previous.last) return { evidence: previous, home, gym, status: 'duplicate' as const };

  const prior = fix.timestamp - previous.last <= GPS_RULES.maxGapMs ? previous : initialEvidence();
  function advance(condition: Condition, qualifies: boolean) {
    if (!qualifies) return undefined;
    const streak = prior[condition];
    return { count: (streak?.count ?? 0) + 1, since: streak?.since ?? fix.timestamp };
  }

  // Resta el margen al estimar la salida y súmalo al estimar la llegada.
  // Las dos condiciones conservan su propia secuencia de lecturas.
  const evidence: Evidence = {
    last: fix.timestamp,
    departure: advance('departure', home - fix.accuracy >= GPS_RULES.departureMeters),
    arrival: advance('arrival', gym + fix.accuracy <= GPS_RULES.arrivalMeters),
  };
  const confirmed = (['arrival', 'departure'] as const).find((condition) => {
    const streak = evidence[condition];
    return streak && streak.count >= GPS_RULES.samples && fix.timestamp - streak.since >= GPS_RULES.dwellMs;
  });
  return { evidence, home, gym, status: 'ok' as const, confirmed };
}

export function gpsError(error: GeolocationPositionError) {
  if (error.code === 1) return 'Permite la ubicación precisa en los ajustes del navegador y vuelve a intentar.';
  if (error.code === 3) return 'El GPS tardó demasiado. Intenta cerca de una ventana o al aire libre.';
  return 'No se pudo obtener una ubicación. Comprueba los servicios de localización.';
}
