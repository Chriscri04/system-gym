import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const CYAN = '#37e6ff';
const BG = '#02050d';
const PANEL = '#07111f';
const MUTED = '#7793ad';

const lifts = [
  { label: 'SENTADILLA', value: '110', change: '+5.0', accent: '#53e0ff' },
  { label: 'PRESS BANCA', value: '82.5', change: '+2.5', accent: '#9f7aff' },
  { label: 'PESO MUERTO', value: '140', change: '+7.5', accent: '#ff5c85' },
];

export default function SystemDashboard() {
  const [missionReady, setMissionReady] = useState(false);
  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'BUENOS DÍAS';
    if (hour < 19) return 'BUENAS TARDES';
    return 'BUENAS NOCHES';
  }, []);

  return (
    <View style={styles.page}>
      <View pointerEvents="none" style={styles.ambientTop} />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.header}>
            <View>
              <Text style={styles.eyebrow}>{greeting}, CAZADOR</Text>
              <Text style={styles.brand}>SYSTEM<Text style={styles.brandAccent}>{'//'}</Text>GYM</Text>
            </View>
            <View style={styles.statusPill}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>ONLINE</Text>
            </View>
          </View>

          <View style={styles.rankCard}>
            <View style={styles.cornerTopLeft} />
            <View style={styles.cornerBottomRight} />
            <View style={styles.rankCircle}><Text style={styles.rankLetter}>E</Text></View>
            <View style={styles.rankInfo}>
              <Text style={styles.miniLabel}>RANGO ACTUAL</Text>
              <Text style={styles.levelTitle}>NOVATO · NIVEL 01</Text>
              <View style={styles.xpTrack}><View style={styles.xpFill} /></View>
              <View style={styles.xpRow}><Text style={styles.xpText}>35 XP</Text><Text style={styles.xpText}>100 XP</Text></View>
            </View>
            <View style={styles.streakBox}><Text style={styles.streakValue}>0</Text><Text style={styles.streakLabel}>RACHA</Text></View>
          </View>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>MISIÓN DIARIA</Text>
            <Text style={styles.sectionCode}>#D-001</Text>
          </View>

          <View style={[styles.missionCard, missionReady && styles.missionCardReady]}>
            <View style={styles.missionGlow} />
            <View style={styles.missionTopRow}>
              <View style={styles.missionIcon}><Text style={styles.missionIconText}>!</Text></View>
              <View style={styles.missionHeading}>
                <Text style={styles.missionTag}>{missionReady ? 'MISIÓN ACEPTADA' : 'MISIÓN PRIORITARIA'}</Text>
                <Text style={styles.missionName}>DESPERTAR DEL CAZADOR</Text>
              </View>
              <View style={styles.timeBadge}><Text style={styles.timeBadgeMain}>06:00</Text><Text style={styles.timeBadgeSub}>AM</Text></View>
            </View>

            <Text style={styles.missionDescription}>
              Completa tu sesión de fuerza antes de comenzar el día. El Sistema registrará tu primera serie como prueba de asistencia.
            </Text>

            <View style={styles.missionStats}>
              <View style={styles.missionStat}><Text style={styles.statValue}>90</Text><Text style={styles.statUnit}>MINUTOS</Text></View>
              <View style={styles.statDivider} />
              <View style={styles.missionStat}><Text style={styles.statValue}>+10</Text><Text style={styles.statUnit}>XP</Text></View>
              <View style={styles.statDivider} />
              <View style={styles.missionStat}><Text style={styles.statValue}>06:35</Text><Text style={styles.statUnit}>LÍMITE</Text></View>
            </View>

            <Pressable
              onPress={() => {
                setMissionReady(true);
                setTimeout(() => router.push('/workout'), 180);
              }}
              style={({ pressed }) => [styles.primaryButton, pressed && styles.buttonPressed]}>
              <Text style={styles.primaryButtonText}>{missionReady ? 'INICIANDO MISIÓN...' : 'ACEPTAR MISIÓN'}</Text>
              <Text style={styles.primaryButtonArrow}>›</Text>
            </Pressable>
          </View>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>PODER ACTUAL</Text>
            <Text style={styles.sectionLink}>1RM ESTIMADO</Text>
          </View>
          <View style={styles.liftsGrid}>
            {lifts.map((lift) => (
              <View key={lift.label} style={styles.liftCard}>
                <View style={[styles.liftAccent, { backgroundColor: lift.accent }]} />
                <Text style={styles.liftLabel}>{lift.label}</Text>
                <View style={styles.liftValueRow}><Text style={styles.liftValue}>{lift.value}</Text><Text style={styles.liftUnit}>KG</Text></View>
                <Text style={[styles.liftChange, { color: lift.accent }]}>▲ {lift.change} KG</Text>
                <Text style={styles.liftMeta}>MEJOR MARCA</Text>
              </View>
            ))}
          </View>

          <View style={styles.penaltyCard}>
            <View><Text style={styles.penaltyLabel}>PENALTY ZONE</Text><Text style={styles.penaltyText}>Sin penalizaciones activas</Text></View>
            <View style={styles.clearBadge}><Text style={styles.clearText}>CLEAR</Text></View>
          </View>
          <Text style={styles.footerText}>EL SISTEMA OBSERVA · LA DISCIPLINA DECIDE</Text>
        </SafeAreaView>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: BG },
  ambientTop: { position: 'absolute', top: -160, alignSelf: 'center', width: 520, height: 420, borderRadius: 260, backgroundColor: '#062c55', opacity: 0.36 },
  scrollContent: { alignItems: 'center', paddingBottom: 112 },
  safeArea: { width: '100%', maxWidth: 520, paddingHorizontal: 20, paddingTop: 12 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  eyebrow: { color: MUTED, fontSize: 10, fontWeight: '700', letterSpacing: 2 },
  brand: { color: '#f2fbff', fontSize: 24, fontWeight: '900', letterSpacing: 1.6, marginTop: 3 },
  brandAccent: { color: CYAN },
  statusPill: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#174964', backgroundColor: '#061822', borderRadius: 20, paddingHorizontal: 11, paddingVertical: 7, gap: 7 },
  statusDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#49f4a8', shadowColor: '#49f4a8', shadowOpacity: 1, shadowRadius: 7 },
  statusText: { color: '#8edbc1', fontSize: 9, fontWeight: '800', letterSpacing: 1.3 },
  rankCard: { overflow: 'hidden', flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#17425f', backgroundColor: 'rgba(6,18,32,0.94)', padding: 16, marginBottom: 28 },
  cornerTopLeft: { position: 'absolute', top: 0, left: 0, width: 38, height: 2, backgroundColor: CYAN },
  cornerBottomRight: { position: 'absolute', bottom: 0, right: 0, width: 38, height: 2, backgroundColor: CYAN },
  rankCircle: { width: 64, height: 64, borderRadius: 32, borderWidth: 2, borderColor: CYAN, alignItems: 'center', justifyContent: 'center', backgroundColor: '#061a28', shadowColor: CYAN, shadowOpacity: 0.65, shadowRadius: 12 },
  rankLetter: { color: '#ecfdff', fontSize: 36, lineHeight: 40, fontWeight: '900' },
  rankInfo: { flex: 1, paddingHorizontal: 14 },
  miniLabel: { color: '#5b829e', fontSize: 8, letterSpacing: 1.5, fontWeight: '700' },
  levelTitle: { color: '#e5f8ff', fontSize: 12, fontWeight: '800', letterSpacing: 0.7, marginTop: 4, marginBottom: 9 },
  xpTrack: { height: 4, backgroundColor: '#102638', overflow: 'hidden' },
  xpFill: { width: '35%', height: '100%', backgroundColor: CYAN, shadowColor: CYAN, shadowOpacity: 1, shadowRadius: 5 },
  xpRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 5 },
  xpText: { color: '#53758d', fontSize: 8, fontWeight: '700' },
  streakBox: { alignItems: 'center', paddingLeft: 12, borderLeftWidth: 1, borderLeftColor: '#17364c' },
  streakValue: { color: '#fff', fontSize: 25, fontWeight: '900' },
  streakLabel: { color: '#6d8ca2', fontSize: 7, letterSpacing: 1.2 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 },
  sectionTitle: { color: '#b8ccda', fontSize: 10, fontWeight: '800', letterSpacing: 2 },
  sectionCode: { color: '#42627a', fontSize: 9, letterSpacing: 1 },
  sectionLink: { color: '#3bbcd3', fontSize: 8, fontWeight: '700', letterSpacing: 0.8 },
  missionCard: { overflow: 'hidden', borderWidth: 1, borderColor: '#158ab0', backgroundColor: '#061322', padding: 18, marginBottom: 28, shadowColor: CYAN, shadowOpacity: 0.14, shadowRadius: 22 },
  missionCardReady: { borderColor: '#4df0ba' },
  missionGlow: { position: 'absolute', right: -70, top: -70, width: 180, height: 180, borderRadius: 90, backgroundColor: '#0a4d72', opacity: 0.26 },
  missionTopRow: { flexDirection: 'row', alignItems: 'center' },
  missionIcon: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: CYAN, backgroundColor: '#082637', transform: [{ rotate: '45deg' }] },
  missionIconText: { color: CYAN, fontSize: 22, fontWeight: '900', transform: [{ rotate: '-45deg' }] },
  missionHeading: { flex: 1, paddingLeft: 15 },
  missionTag: { color: CYAN, fontSize: 8, fontWeight: '800', letterSpacing: 1.5 },
  missionName: { color: '#effcff', fontSize: 14, fontWeight: '900', letterSpacing: 0.7, marginTop: 4 },
  timeBadge: { alignItems: 'center', borderLeftWidth: 1, borderLeftColor: '#1c455e', paddingLeft: 13 },
  timeBadgeMain: { color: '#fff', fontSize: 18, fontWeight: '900' },
  timeBadgeSub: { color: MUTED, fontSize: 8, letterSpacing: 1.3 },
  missionDescription: { color: '#7f9aaf', fontSize: 11, lineHeight: 17, marginTop: 18, marginBottom: 16 },
  missionStats: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#040d17', borderWidth: 1, borderColor: '#102b3e', paddingVertical: 11, marginBottom: 15 },
  missionStat: { flex: 1, alignItems: 'center' },
  statValue: { color: '#d9f8ff', fontSize: 13, fontWeight: '800' },
  statUnit: { color: '#54758c', fontSize: 7, letterSpacing: 1, marginTop: 2 },
  statDivider: { width: 1, height: 24, backgroundColor: '#17364a' },
  primaryButton: { height: 48, backgroundColor: '#0b9fc1', borderWidth: 1, borderColor: '#63ecff', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', shadowColor: CYAN, shadowOpacity: 0.32, shadowRadius: 14 },
  buttonPressed: { opacity: 0.72, transform: [{ scale: 0.99 }] },
  primaryButtonText: { color: '#00141d', fontSize: 11, fontWeight: '900', letterSpacing: 1.8 },
  primaryButtonArrow: { color: '#00141d', position: 'absolute', right: 17, fontSize: 26, lineHeight: 28 },
  liftsGrid: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  liftCard: { flex: 1, minWidth: 0, backgroundColor: PANEL, borderWidth: 1, borderColor: '#142d40', padding: 11, overflow: 'hidden' },
  liftAccent: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 2 },
  liftLabel: { color: '#6b899e', fontSize: 7, fontWeight: '800', letterSpacing: 0.7, minHeight: 20 },
  liftValueRow: { flexDirection: 'row', alignItems: 'baseline', marginTop: 4 },
  liftValue: { color: '#edfaff', fontSize: 20, fontWeight: '900' },
  liftUnit: { color: '#638197', fontSize: 8, marginLeft: 3 },
  liftChange: { fontSize: 8, fontWeight: '800', marginTop: 7 },
  liftMeta: { color: '#3d5b70', fontSize: 6, letterSpacing: 0.7, marginTop: 3 },
  penaltyCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#0d090f', borderWidth: 1, borderColor: '#3b2030', padding: 14, marginBottom: 26 },
  penaltyLabel: { color: '#9a4966', fontSize: 8, fontWeight: '900', letterSpacing: 1.5 },
  penaltyText: { color: '#815f6e', fontSize: 10, marginTop: 4 },
  clearBadge: { borderWidth: 1, borderColor: '#285946', backgroundColor: '#09251b', paddingHorizontal: 10, paddingVertical: 5 },
  clearText: { color: '#54d9a0', fontSize: 8, fontWeight: '900', letterSpacing: 1.3 },
  footerText: { color: '#29465a', textAlign: 'center', fontSize: 7, fontWeight: '800', letterSpacing: 1.8, marginBottom: 14 },
});
