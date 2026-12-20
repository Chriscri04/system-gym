import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const records = [
  { name: 'SENTADILLA', value: 110, percent: '68%' as const, color: '#53e0ff' },
  { name: 'PRESS BANCA', value: 82.5, percent: '51%' as const, color: '#9f7aff' },
  { name: 'PESO MUERTO', value: 140, percent: '87%' as const, color: '#ff5c85' },
];

export default function ProgressScreen() {
  return (
    <View style={styles.page}>
      <ScrollView contentContainerStyle={styles.content}>
        <SafeAreaView style={styles.safe}>
          <Text style={styles.eyebrow}>ARCHIVO DEL CAZADOR</Text>
          <Text style={styles.title}>PROGRESO</Text>
          <Text style={styles.subtitle}>Tu fuerza no se mide por un solo día, sino por cada vez que regresaste.</Text>
          <View style={styles.summary}>
            <View style={styles.summaryItem}><Text style={styles.summaryValue}>0</Text><Text style={styles.summaryLabel}>SESIONES</Text></View>
            <View style={styles.divider} />
            <View style={styles.summaryItem}><Text style={styles.summaryValue}>332.5</Text><Text style={styles.summaryLabel}>TOTAL KG</Text></View>
            <View style={styles.divider} />
            <View style={styles.summaryItem}><Text style={styles.summaryValue}>E</Text><Text style={styles.summaryLabel}>RANGO</Text></View>
          </View>
          <Text style={styles.sectionTitle}>RÉCORDS ESTIMADOS</Text>
          {records.map((record) => (
            <View key={record.name} style={styles.recordCard}>
              <View style={styles.recordTop}>
                <Text style={styles.recordName}>{record.name}</Text>
                <Text style={[styles.recordValue, { color: record.color }]}>{record.value} <Text style={styles.unit}>KG</Text></Text>
              </View>
              <View style={styles.track}><View style={[styles.fill, { width: record.percent, backgroundColor: record.color }]} /></View>
              <View style={styles.recordMeta}><Text style={styles.metaText}>PUNTO DE PARTIDA</Text><Text style={styles.metaText}>META: 160 KG</Text></View>
            </View>
          ))}
          <Text style={[styles.sectionTitle, { marginTop: 18 }]}>ACTIVIDAD</Text>
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>◇</Text>
            <Text style={styles.emptyTitle}>AÚN NO HAY REGISTROS</Text>
            <Text style={styles.emptyText}>Completa tu primera misión para desbloquear estadísticas y gráficas.</Text>
          </View>
        </SafeAreaView>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#02050d' }, content: { alignItems: 'center', paddingBottom: 110 }, safe: { width: '100%', maxWidth: 520, padding: 20 },
  eyebrow: { color: '#39718b', fontSize: 9, fontWeight: '800', letterSpacing: 2.2, marginTop: 10 }, title: { color: '#ecfbff', fontSize: 30, fontWeight: '900', letterSpacing: 2, marginTop: 4 },
  subtitle: { color: '#6f8ca1', fontSize: 11, lineHeight: 18, maxWidth: 350, marginTop: 8, marginBottom: 24 },
  summary: { flexDirection: 'row', backgroundColor: '#07111f', borderWidth: 1, borderColor: '#16415d', paddingVertical: 18, marginBottom: 28 }, summaryItem: { flex: 1, alignItems: 'center' },
  summaryValue: { color: '#e7faff', fontSize: 23, fontWeight: '900' }, summaryLabel: { color: '#53758c', fontSize: 7, letterSpacing: 1.2, marginTop: 4 }, divider: { width: 1, backgroundColor: '#19384d' },
  sectionTitle: { color: '#a9c3d4', fontSize: 9, fontWeight: '900', letterSpacing: 1.8, marginBottom: 10 }, recordCard: { backgroundColor: '#07111f', borderWidth: 1, borderColor: '#142d40', padding: 15, marginBottom: 9 },
  recordTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, recordName: { color: '#98adbc', fontSize: 9, fontWeight: '800', letterSpacing: 1 }, recordValue: { fontSize: 17, fontWeight: '900' }, unit: { color: '#5e7a8e', fontSize: 8 },
  track: { height: 3, backgroundColor: '#102638', marginTop: 14 }, fill: { height: '100%' }, recordMeta: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 7 }, metaText: { color: '#3d5c70', fontSize: 6, letterSpacing: 0.7 },
  emptyCard: { alignItems: 'center', borderWidth: 1, borderColor: '#173448', borderStyle: 'dashed', padding: 32, backgroundColor: '#050c15' }, emptyIcon: { color: '#2f7896', fontSize: 32 },
  emptyTitle: { color: '#8ca5b7', fontSize: 10, fontWeight: '900', letterSpacing: 1.4, marginTop: 10 }, emptyText: { color: '#4d6a7f', fontSize: 10, lineHeight: 16, textAlign: 'center', maxWidth: 270, marginTop: 7 },
});
