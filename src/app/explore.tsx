import { StyleSheet, Text, View } from 'react-native';
import { Copy, FormScreen } from '@/features/profile/forms';
import { useHunter } from '@/features/profile/hunter-context';
import { formatWeight, LIFTS, strengthStats } from '@/features/profile/model';

export default function ProgressScreen() {
  const { data: { profile } } = useHunter();
  if (!profile) return null;
  const { total, ratio, rank } = strengthStats(profile);
  return (
    <FormScreen title="Progreso">
      <Copy>Calibración inicial · Rango {rank} · {formatWeight(ratio)}× tu peso corporal</Copy>
      <Copy>Total estimado {formatWeight(total)} {profile.unit}</Copy>
      {LIFTS.map(({ id, name, color }) => (
        <View key={id} style={styles.recordCard}>
          <Text style={styles.recordName}>{name}</Text>
          <Text style={[styles.recordValue, { color }]}>{formatWeight(profile.maxes[id])} {profile.unit}</Text>
        </View>
      ))}
      <Copy>El historial de sesiones estará disponible cuando se conecte el registro de entrenamientos.</Copy>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  recordCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#07111f', borderWidth: 1, borderColor: '#142d40', padding: 15 },
  recordName: { color: '#d6e7f2', fontSize: 14, fontWeight: '700' },
  recordValue: { fontSize: 17, fontWeight: '900' },
});
