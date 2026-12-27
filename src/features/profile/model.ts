export const LIFTS = [
  { id: 'squat', name: 'Sentadilla', color: '#53e0ff' },
  { id: 'bench', name: 'Press de banca', color: '#9f7aff' },
  { id: 'deadlift', name: 'Peso muerto', color: '#ff708d' },
] as const;

export type Lift = (typeof LIFTS)[number]['id'];
export type Unit = 'kg' | 'lb';
export type Profile = {
  alias: string;
  heightCm: number;
  unit: Unit;
  bodyWeight: number;
  maxes: Record<Lift, number>;
};

export function parseNumber(value: string) {
  const normalized = value.trim().replace(',', '.');
  return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(normalized) ? Number(normalized) : NaN;
}

export function validProfile(profile: Profile) {
  return typeof profile?.alias === 'string' && profile.alias.trim().length > 0 &&
    profile.alias.length <= 40 && ['kg', 'lb'].includes(profile.unit) &&
    [profile.heightCm, profile.bodyWeight, ...LIFTS.map(({ id }) => profile.maxes?.[id])]
      .every((value) => Number.isFinite(value) && value > 0);
}

// Escala de juego personalizable, basada en el total de los tres e1RM / peso corporal.
export const RANKS = [
  { rank: 'S', minimum: 6 },
  { rank: 'A', minimum: 5 },
  { rank: 'B', minimum: 4 },
  { rank: 'C', minimum: 3 },
  { rank: 'D', minimum: 2 },
  { rank: 'E', minimum: 0 },
] as const;

export function strengthStats(profile: Profile) {
  const total = LIFTS.reduce((sum, { id }) => sum + profile.maxes[id], 0);
  const ratio = total / profile.bodyWeight;
  // Evita que el redondeo binario de una conversión kg/lb cambie el rango en el límite.
  const rank = RANKS.find(({ minimum }) => ratio + Number.EPSILON * minimum >= minimum)?.rank ?? 'E';
  return { total, ratio, rank };
}

export function formatWeight(value: number) {
  return new Intl.NumberFormat('es', { maximumFractionDigits: 2 }).format(value);
}
