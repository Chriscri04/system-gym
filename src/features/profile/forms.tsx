import { useState, type PropsWithChildren } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LIFTS, parseNumber, strengthStats, validProfile, type Profile, type Unit } from './model';

export function FormScreen({ title, accent = '#37e6ff', children }: PropsWithChildren<{ title: string; accent?: string }>) {
  return (
    <ScrollView style={styles.page} keyboardShouldPersistTaps="handled">
      <SafeAreaView style={styles.container}>
        <Text accessibilityRole="header" style={[styles.title, { color: accent }]}>{title}</Text>
        {children}
      </SafeAreaView>
    </ScrollView>
  );
}

export function Copy({ children }: PropsWithChildren) {
  return <Text style={styles.copy}>{children}</Text>;
}

export function Action({ children, onPress, disabled, selected }: PropsWithChildren<{
  onPress: () => void;
  disabled?: boolean;
  selected?: boolean;
}>) {
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ disabled, selected }}
      disabled={disabled} onPress={onPress}
      style={({ pressed }) => [styles.action, selected && styles.selected, (pressed || disabled) && styles.dim]}>
      <Text style={styles.actionText}>{children}</Text>
    </Pressable>
  );
}

export function Field({ label, value, change, numeric }: {
  label: string; value: string; change: (value: string) => void; numeric?: boolean;
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput accessibilityLabel={label} value={value} onChangeText={change}
        keyboardType={numeric ? 'numbers-and-punctuation' : 'default'}
        autoCorrect={!numeric} maxLength={numeric ? 24 : 40} style={styles.input} />
    </View>
  );
}

export function ProfileForm({ save }: { save: (profile: Profile) => Promise<boolean> }) {
  const [fields, setFields] = useState({ alias: '', height: '', weight: '', squat: '', bench: '', deadlift: '' });
  const [unit, setUnit] = useState<Unit>('kg');
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const field = (key: keyof typeof fields) => (value: string) => setFields((current) => ({ ...current, [key]: value }));

  // El selector define la unidad de todos los pesos. Las cifras se interpretan en esa unidad.
  const profile: Profile = {
    alias: fields.alias.trim(),
    heightCm: parseNumber(fields.height),
    unit,
    bodyWeight: parseNumber(fields.weight),
    maxes: { squat: parseNumber(fields.squat), bench: parseNumber(fields.bench), deadlift: parseNumber(fields.deadlift) },
  };
  const valid = validProfile(profile);

  async function submit() {
    setSubmitted(true);
    if (!valid || saving) return;
    setSaving(true);
    if (!await save(profile)) setSaving(false);
  }

  return (
    <FormScreen title="Registro de cazador">
      <Copy>Crea tu perfil local y calibra tus tres levantamientos con tus marcas actuales.</Copy>
      <Field label="Nombre o alias" value={fields.alias} change={field('alias')} />
      <Field label="Estatura (cm)" value={fields.height} change={field('height')} numeric />
      <Copy>Unidad del peso corporal y de los levantamientos</Copy>
      <View style={styles.units}>
        {(['kg', 'lb'] as const).map((option) => (
          <Action key={option} selected={option === unit} onPress={() => setUnit(option)}>{option}</Action>
        ))}
      </View>
      <Field label={`Peso corporal (${unit})`} value={fields.weight} change={field('weight')} numeric />
      {LIFTS.map(({ id, name }) => (
        <Field key={id} label={`${name} · 1RM estimado (${unit})`} value={fields[id]} change={field(id)} numeric />
      ))}
      {valid && <Copy>Rango inicial {strengthStats(profile).rank} · {strengthStats(profile).ratio.toFixed(2)}× tu peso corporal</Copy>}
      {submitted && !valid && <Text accessibilityRole="alert" style={styles.error}>Escribe un alias y completa todos los campos con números positivos.</Text>}
      <Action onPress={submit} disabled={saving}>{saving ? 'Guardando…' : 'Guardar y entrar al Sistema'}</Action>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#02050d' },
  container: { width: '100%', maxWidth: 520, alignSelf: 'center', padding: 22, paddingBottom: 110, gap: 12 },
  title: { fontSize: 29, fontWeight: '900', marginTop: 12 },
  copy: { color: '#adc3d4', fontSize: 15, lineHeight: 22 },
  label: { color: '#e5f8ff', fontSize: 14, fontWeight: '600' },
  field: { gap: 5 },
  input: { minHeight: 46, padding: 10, fontSize: 16, color: '#fff', borderWidth: 1, borderColor: '#31536d', backgroundColor: '#071421' },
  action: { minHeight: 46, justifyContent: 'center', paddingHorizontal: 15, paddingVertical: 9, borderWidth: 1, borderColor: '#2a91a6', backgroundColor: '#092535' },
  actionText: { color: '#d2f8ff', fontWeight: '700', textAlign: 'center', fontSize: 14 },
  selected: { borderColor: '#53e0ff', backgroundColor: '#135269' },
  units: { flexDirection: 'row', gap: 8 },
  dim: { opacity: 0.58 },
  error: { color: '#ff879b', fontSize: 14 },
});
