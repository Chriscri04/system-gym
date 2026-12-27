import { useEffect, useRef, useState } from 'react';
import { Text } from 'react-native';
import { Action, Copy, FormScreen } from '@/features/profile/forms';
import { LocationForm } from './location-form';
import { evaluateFix, gpsError, GPS_RULES, HIGH_ACCURACY, initialEvidence, type Locations } from './geo';

function useAlarmSound() {
  const audio = useRef<AudioContext | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [error, setError] = useState('');

  async function enable() {
    try {
      const context = audio.current ?? new AudioContext();
      audio.current = context;
      await context.resume();
      setEnabled(true);
      setError('');
    } catch {
      setError('El navegador no pudo activar el sonido. La alerta visual sigue activa.');
    }
  }

  useEffect(() => () => {
    const context = audio.current;
    if (context) void context.close().catch(() => {});
    audio.current = null;
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const beep = () => {
      const context = audio.current;
      if (!context || context.state !== 'running' || document.hidden) return;
      const oscillator = context.createOscillator();
      const volume = context.createGain();
      const now = context.currentTime;
      oscillator.frequency.value = 660;
      volume.gain.setValueAtTime(0.12, now);
      volume.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      oscillator.connect(volume).connect(context.destination);
      oscillator.start(now);
      oscillator.stop(now + 0.25);
    };
    beep();
    const interval = setInterval(beep, 2400);
    return () => clearInterval(interval);
  }, [enabled]);

  return { enable, error };
}

export function MorningAlert({ locations, saveLocations, unlock }: {
  locations: Locations | null;
  saveLocations: (locations: Locations) => Promise<boolean>;
  unlock: () => Promise<boolean>;
}) {
  const [watch, setWatch] = useState(0);
  const [message, setMessage] = useState('Activa el GPS cuando estés listo para validar tu misión.');
  const sound = useAlarmSound();

  useEffect(() => {
    if (!locations || !watch) return;

    let evidence = initialEvidence();
    let watchId: number | undefined;
    let unlocked = false;
    const stop = () => {
      if (watchId !== undefined) navigator.geolocation.clearWatch(watchId);
      watchId = undefined;
      evidence = initialEvidence();
    };
    const start = () => {
      stop();
      if (document.hidden || unlocked) return;
      watchId = navigator.geolocation.watchPosition(({ coords, timestamp }) => {
        if (document.hidden || unlocked) return;
        const result = evaluateFix(evidence, {
          latitude: coords.latitude, longitude: coords.longitude, accuracy: coords.accuracy, timestamp,
        }, locations, Date.now());
        evidence = result.evidence;
        if (result.status === 'duplicate') return;
        if (result.status === 'poor') {
          setMessage('Lectura imprecisa o antigua. Mantén la pantalla abierta y espera una señal más precisa.');
          return;
        }
        const count = Math.max(evidence.departure?.count ?? 0, evidence.arrival?.count ?? 0);
        setMessage(`Casa ${Math.round(result.home)} m · Gimnasio ${Math.round(result.gym)} m · Precisión ±${Math.round(coords.accuracy)} m\nLecturas válidas: ${Math.min(count, GPS_RULES.samples)}/${GPS_RULES.samples}. Mantén la condición al menos 10 segundos.`);
        if (result.confirmed) {
          unlocked = true;
          stop();
          void unlock().then((saved) => {
            if (!saved) {
              unlocked = false;
              setMessage('No se pudo guardar la validación. Comprueba el almacenamiento y vuelve a intentar.');
            }
          });
        }
      }, (error) => {
        if (document.hidden || unlocked) return;
        evidence = initialEvidence();
        setMessage(gpsError(error));
      }, HIGH_ACCURACY);
    };
    // Al bloquear o abandonar la página se descartan las lecturas anteriores.
    document.addEventListener('visibilitychange', start);
    start();
    return () => {
      stop();
      document.removeEventListener('visibilitychange', start);
    };
  }, [locations, watch, unlock]);

  return (
    <FormScreen title="Alerta · Misión urgente" accent="#ff617d">
      <Copy>Aléjate al menos {GPS_RULES.departureMeters} m de casa o entra en un radio de {GPS_RULES.arrivalMeters} m del gimnasio.</Copy>
      {!locations ? (
        <>
          <Copy>Guarda casa y gimnasio antes de usar el GPS para desbloquear la misión.</Copy>
          <LocationForm locations={null} save={saveLocations} />
        </>
      ) : (
        <>
          <Copy>Mantén esta pantalla visible durante la validación.</Copy>
          <Text accessibilityLiveRegion="polite" style={{ color: '#ffb9c6', fontSize: 15, lineHeight: 23 }}>{message}</Text>
          <Action onPress={() => {
            void sound.enable();
            if (typeof window === 'undefined' || !window.isSecureContext || !navigator.geolocation) {
              setMessage('La validación GPS requiere un navegador compatible y una conexión HTTPS.');
              return;
            }
            setMessage('Esperando una lectura de ubicación precisa…');
            setWatch((current) => current + 1);
          }}>{watch ? 'Reintentar GPS y sonido' : 'Activar GPS y sonido'}</Action>
        </>
      )}
      {!!sound.error && <Copy>{sound.error}</Copy>}
    </FormScreen>
  );
}
