import { router } from 'expo-router';
import { Action, Copy, FormScreen } from '@/features/profile/forms';
import { useHunter } from '@/features/profile/hunter-context';
import { LocationForm } from '@/features/mission/location-form';

// Metro elimina esta rama junto al módulo de simulación en la exportación web.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const DevSimulator = __DEV__ ? (require('@/features/mission/simulator') as typeof import('@/features/mission/simulator')).Simulator : null;

export default function Settings() {
  const { data, update } = useHunter();
  return (
    <FormScreen title="Configuración">
      <Copy>El perfil y las ubicaciones se guardan en el navegador de este dispositivo.</Copy>
      <LocationForm locations={data.locations} save={(locations) => update({ locations })} />
      <Action onPress={() => router.replace('/')}>Volver a Sistema</Action>
      {DevSimulator && <DevSimulator />}
    </FormScreen>
  );
}
