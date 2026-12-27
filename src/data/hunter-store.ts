import { validPoint, type Locations } from '@/features/mission/geo';
import { validProfile, type Profile } from '@/features/profile/model';

export type HunterData = {
  profile: Profile | null;
  locations: Locations | null;
  alertActive: boolean;
};

export const emptyHunter: HunterData = { profile: null, locations: null, alertActive: false };
const KEY = 'system-gym.hunter.v1';

// La UI usa este contrato. Un adaptador remoto puede conservar la misma interfaz.
interface HunterStore {
  load(): Promise<HunterData>;
  save(data: HunterData): Promise<void>;
}

export const hunterStore: HunterStore = {
  async load() {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return emptyHunter;
    const data = JSON.parse(raw);
    if (!data || !('profile' in data)) throw new Error('Formato de perfil inválido');
    return {
      profile: validProfile(data.profile) ? data.profile : null,
      locations: validPoint(data.locations?.home) && validPoint(data.locations?.gym) ? data.locations : null,
      alertActive: data.alertActive === true,
    };
  },
  async save(data) {
    window.localStorage.setItem(KEY, JSON.stringify(data));
  },
};
