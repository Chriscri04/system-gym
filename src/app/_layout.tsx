import { DarkTheme, Slot, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useRef, useState } from 'react';
import { View } from 'react-native';

import { MobileNav } from '@/components/mobile-nav';
import { emptyHunter, hunterStore, type HunterData } from '@/data/hunter-store';
import { MorningAlert } from '@/features/mission/alert';
import { Copy, FormScreen, ProfileForm } from '@/features/profile/forms';
import { HunterProvider } from '@/features/profile/hunter-context';

export default function TabLayout() {
  const [data, setData] = useState<HunterData | null>(null);
  const [error, setError] = useState('');
  const [validated, setValidated] = useState(false);
  const current = useRef(emptyHunter);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const stored = await hunterStore.load();
        const requested = new URL(window.location.href).searchParams.get('alert') === '1';
        const next = requested ? { ...stored, alertActive: true } : stored;
        if (requested && !stored.alertActive) await hunterStore.save(next);
        if (!mounted) return;
        current.current = next;
        setData(next);
      } catch {
        if (mounted) setError('No se pudo abrir el almacenamiento local. Revisa los ajustes del navegador o vuélvelo a cargar.');
      }
    }
    void load();
    return () => { mounted = false; };
  }, []);

  const update = useCallback(async (patch: Partial<HunterData>) => {
    const next = { ...current.current, ...patch };
    try {
      await hunterStore.save(next);
      current.current = next;
      setData(next);
      setError('');
      return true;
    } catch {
      setError('No se pudieron guardar los cambios en este navegador.');
      return false;
    }
  }, []);

  const unlock = useCallback(async () => {
    if (!await update({ alertActive: false })) return false;
    const url = new URL(window.location.href);
    url.searchParams.delete('alert');
    window.history.replaceState(window.history.state, '', url);
    setValidated(true);
    return true;
  }, [update]);

  return (
    <ThemeProvider value={DarkTheme}>
      <StatusBar style="light" />
      <View style={{ flex: 1, backgroundColor: '#02050d' }}>
        {!!error && <Copy>{error}</Copy>}
        {!data ? <FormScreen title="SYSTEM // GYM"><Copy>{error ? 'Almacenamiento no disponible.' : 'Abriendo el perfil…'}</Copy></FormScreen> :
          !data.profile ? <ProfileForm save={(profile) => update({ profile })} /> :
          data.alertActive ? <MorningAlert locations={data.locations} saveLocations={(locations) => update({ locations })} unlock={unlock} /> :
          <HunterProvider value={{ data, update }}>
            {validated && <View accessibilityLiveRegion="polite" style={{ paddingHorizontal: 20, paddingVertical: 8, backgroundColor: '#0b2926' }}><Copy>Ubicación validada · Misión desbloqueada</Copy></View>}
            <Slot />
            <MobileNav />
          </HunterProvider>}
      </View>
    </ThemeProvider>
  );
}
