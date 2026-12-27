import { useState } from 'react';
import { Action, Copy, Field } from '@/features/profile/forms';
import { parseNumber } from '@/features/profile/model';
import { gpsError, HIGH_ACCURACY, validPoint, type Locations } from './geo';

const places = [{ id: 'home', name: 'Casa' }, { id: 'gym', name: 'Gimnasio' }] as const;

export function LocationForm({ locations, save }: {
  locations: Locations | null;
  save: (locations: Locations) => Promise<boolean>;
}) {
  const [fields, setFields] = useState(() => ({
    home: { latitude: locations?.home.latitude.toString() ?? '', longitude: locations?.home.longitude.toString() ?? '' },
    gym: { latitude: locations?.gym.latitude.toString() ?? '', longitude: locations?.gym.longitude.toString() ?? '' },
  }));
  const [message, setMessage] = useState('');
  const [capturing, setCapturing] = useState(false);

  function capture(place: keyof Locations) {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setMessage('La captura requiere Safari u otro navegador con geolocalización. Puedes escribir las coordenadas.');
      return;
    }
    setCapturing(true);
    setMessage('Buscando ubicación…');
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      setCapturing(false);
      if (!validPoint(coords)) {
        setMessage('La lectura no contiene coordenadas válidas.');
        return;
      }
      setFields((current) => ({
        ...current, [place]: { latitude: String(coords.latitude), longitude: String(coords.longitude) },
      }));
      setMessage(`Coordenadas capturadas con ±${Math.round(coords.accuracy)} m. Revísalas antes de guardar.`);
    }, (error) => {
      setCapturing(false);
      setMessage(gpsError(error));
    }, HIGH_ACCURACY);
  }

  async function submit() {
    const point = (place: keyof Locations) => ({
      latitude: parseNumber(fields[place].latitude),
      longitude: parseNumber(fields[place].longitude),
    });
    const home = point('home');
    const gym = point('gym');
    if (!validPoint(home) || !validPoint(gym)) {
      setMessage('Usa latitudes entre −90 y 90 y longitudes entre −180 y 180.');
      return;
    }
    if (home.latitude === gym.latitude && home.longitude === gym.longitude) {
      setMessage('Casa y gimnasio deben tener coordenadas distintas.');
      return;
    }
    if (await save({ home, gym })) setMessage('Ubicaciones guardadas en este dispositivo.');
  }

  return (
    <>
      <Copy>Introduce las coordenadas decimales o captura la ubicación cuando estés en cada lugar.</Copy>
      {places.map(({ id, name }) => (
        <LocationFields key={id} name={name} fields={fields[id]}
          change={(key, value) => setFields((current) => ({ ...current, [id]: { ...current[id], [key]: value } }))}
          capture={() => capture(id)} capturing={capturing} />
      ))}
      <Action disabled={capturing} onPress={submit}>Guardar ubicaciones</Action>
      {!!message && <Copy>{message}</Copy>}
    </>
  );
}

function LocationFields({ name, fields, change, capture, capturing }: {
  name: string;
  fields: Record<'latitude' | 'longitude', string>;
  change: (key: keyof LocationFieldsValues, value: string) => void;
  capture: () => void;
  capturing: boolean;
}) {
  return (
    <>
      <Field label={`${name} · latitud`} value={fields.latitude} change={(value) => change('latitude', value)} numeric />
      <Field label={`${name} · longitud`} value={fields.longitude} change={(value) => change('longitude', value)} numeric />
      <Action onPress={capture} disabled={capturing}>Usar ubicación actual para {name.toLowerCase()}</Action>
    </>
  );
}

type LocationFieldsValues = Record<'latitude' | 'longitude', string>;
