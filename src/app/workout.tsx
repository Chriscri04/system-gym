import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useHunter } from '@/features/profile/hunter-context';
import { formatWeight } from '@/features/profile/model';

const REST_SECONDS = 180;
const WORK_INTENSITY = 0.825;
const sets = [
  { label: 'CALENTAMIENTO', intensity: 0.45, reps: 8 },
  ...Array.from({ length: 5 }, (_, index) => ({
    label: `SERIE 0${index + 1}`, intensity: WORK_INTENSITY, reps: 3,
  })),
];

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, '0');
  const remainingSeconds = (seconds % 60).toString().padStart(2, '0');
  return `${minutes}:${remainingSeconds}`;
}

export default function WorkoutScreen() {
  const { data: { profile } } = useHunter();
  const [completedSets, setCompletedSets] = useState(() => sets.map(() => false));
  const [restSeconds, setRestSeconds] = useState(REST_SECONDS);
  const [restRunning, setRestRunning] = useState(false);

  useEffect(() => {
    if (!restRunning || restSeconds === 0) return;
    const interval = setInterval(() => {
      setRestSeconds((current) => {
        if (current <= 1) {
          setRestRunning(false);
          return 0;
        }
        return current - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [restRunning, restSeconds]);

  const workingSetsCompleted = useMemo(
    () => completedSets.slice(1).filter(Boolean).length,
    [completedSets],
  );
  const progress = `${workingSetsCompleted * 20}%` as `${number}%`;

  const toggleSet = (index: number) => {
    setCompletedSets((current) => current.map((done, currentIndex) => currentIndex === index ? !done : done));
  };

  const resetRest = () => {
    setRestRunning(false);
    setRestSeconds(REST_SECONDS);
  };

  if (!profile) return null;

  return (
    <View style={styles.page}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <SafeAreaView style={styles.safe}>
          <View style={styles.header}>
            <View>
              <Text style={styles.eyebrow}>MISIÓN EN CURSO</Text>
              <Text style={styles.title}>DÍA PESADO</Text>
            </View>
            <View style={styles.headerActions}>
              <View style={styles.timer}><Text style={styles.timerValue}>90 MIN</Text><Text style={styles.timerLabel}>OBJETIVO</Text></View>
              <Pressable onPress={() => router.replace('/')} style={styles.exitButton}><Text style={styles.exitText}>SALIR</Text></Pressable>
            </View>
          </View>

          <View style={styles.progressTrack}><View style={[styles.progressFill, { width: progress }]} /></View>
          <Text style={styles.progressText}>{workingSetsCompleted} DE 5 SERIES · PRESS BANCA</Text>

          <View style={styles.exerciseCard}>
            <Text style={styles.exerciseOrder}>RUTINA DE EJEMPLO</Text>
            <Text style={styles.exerciseName}>PRESS DE BANCA</Text>
            <View style={styles.prescription}>
              <View><Text style={styles.prescriptionValue}>5 × 3</Text><Text style={styles.prescriptionLabel}>SERIES × REPS</Text></View>
              <View style={styles.verticalLine} />
              <View><Text style={styles.prescriptionValue}>{WORK_INTENSITY * 100}%</Text><Text style={styles.prescriptionLabel}>INTENSIDAD</Text></View>
              <View style={styles.verticalLine} />
              <View><Text style={styles.prescriptionValue}>RPE 8</Text><Text style={styles.prescriptionLabel}>OBJETIVO</Text></View>
            </View>
          </View>

          <Text style={styles.sectionTitle}>REGISTRO DE SERIES</Text>
          <Text style={styles.sectionHint}>Toca una serie para marcarla o desmarcarla.</Text>
          {sets.map((set, index) => {
            const isDone = completedSets[index];
            return (
              <Pressable key={set.label} onPress={() => toggleSet(index)} style={({ pressed }) => [styles.setRow, isDone && styles.setRowDone, pressed && styles.pressed]}>
                <View style={[styles.check, isDone && styles.checkDone]}><Text style={styles.checkText}>{isDone ? '✓' : index === 0 ? 'C' : index}</Text></View>
                <View style={styles.setInfo}><Text style={styles.setLabel}>{set.label}</Text><Text style={styles.setHint}>{isDone ? 'REGISTRADA · TOCA PARA DESHACER' : 'PENDIENTE'}</Text></View>
                <View style={styles.metric}><Text style={styles.metricValue}>{formatWeight(profile.maxes.bench * set.intensity)}</Text><Text style={styles.metricLabel}>{profile.unit.toUpperCase()}</Text></View>
                <Text style={styles.times}>×</Text>
                <View style={styles.metric}><Text style={styles.metricValue}>{set.reps}</Text><Text style={styles.metricLabel}>REPS</Text></View>
              </Pressable>
            );
          })}

          <View style={[styles.restCard, restSeconds === 0 && styles.restComplete]}>
            <Text style={styles.restLabel}>{restSeconds === 0 ? 'DESCANSO COMPLETADO' : restRunning ? 'DESCANSO EN CURSO' : 'DESCANSO RECOMENDADO'}</Text>
            <Text style={[styles.restTime, restSeconds === 0 && styles.restTimeComplete]}>{formatTime(restSeconds)}</Text>
            <View style={styles.restActions}>
              <Pressable
                onPress={() => restSeconds === 0 ? resetRest() : setRestRunning((running) => !running)}
                style={({ pressed }) => [styles.restButton, pressed && styles.pressed]}>
                <Text style={styles.restButtonText}>{restSeconds === 0 ? 'NUEVO DESCANSO' : restRunning ? 'PAUSAR' : restSeconds < REST_SECONDS ? 'CONTINUAR' : 'INICIAR DESCANSO'}</Text>
              </Pressable>
              {restSeconds < REST_SECONDS && restSeconds > 0 && (
                <Pressable onPress={resetRest} style={({ pressed }) => [styles.resetButton, pressed && styles.pressed]}><Text style={styles.resetText}>REINICIAR</Text></Pressable>
              )}
            </View>
          </View>
        </SafeAreaView>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#02050d' },
  content: { alignItems: 'center', paddingBottom: 120 },
  safe: { width: '100%', maxWidth: 520, padding: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8, marginBottom: 24 },
  eyebrow: { color: '#31cce5', fontSize: 8, fontWeight: '900', letterSpacing: 1.8 },
  title: { color: '#effcff', fontSize: 25, fontWeight: '900', letterSpacing: 1.5, marginTop: 4 },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  timer: { alignItems: 'flex-end' },
  timerValue: { color: '#52e7ff', fontSize: 16, fontWeight: '900', letterSpacing: 0.6 },
  timerLabel: { color: '#4c6c82', fontSize: 7, letterSpacing: 1.4, marginTop: 3 },
  exitButton: { borderWidth: 1, borderColor: '#673044', backgroundColor: '#1c0b12', paddingHorizontal: 9, paddingVertical: 7 },
  exitText: { color: '#dd668c', fontSize: 7, fontWeight: '900', letterSpacing: 1 },
  progressTrack: { height: 3, backgroundColor: '#102638' },
  progressFill: { height: '100%', backgroundColor: '#3ae5ff' },
  progressText: { color: '#52738a', fontSize: 7, letterSpacing: 1.2, marginTop: 7, marginBottom: 22 },
  exerciseCard: { backgroundColor: '#071522', borderWidth: 1, borderColor: '#187995', padding: 19, marginBottom: 25 },
  exerciseOrder: { color: '#3a8299', fontSize: 8, fontWeight: '800', letterSpacing: 1.4 },
  exerciseName: { color: '#edfaff', fontSize: 22, fontWeight: '900', letterSpacing: 1, marginTop: 7, marginBottom: 19 },
  prescription: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#040c14', padding: 13 },
  prescriptionValue: { color: '#cceff7', fontSize: 13, fontWeight: '900', textAlign: 'center' },
  prescriptionLabel: { color: '#49687c', fontSize: 6, letterSpacing: 0.7, marginTop: 3 },
  verticalLine: { width: 1, height: 27, backgroundColor: '#19384b' },
  sectionTitle: { color: '#9bb3c2', fontSize: 9, fontWeight: '900', letterSpacing: 1.7 },
  sectionHint: { color: '#49687c', fontSize: 8, marginTop: 5, marginBottom: 10 },
  setRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#07101b', borderWidth: 1, borderColor: '#142c3e', padding: 12, marginBottom: 8 },
  setRowDone: { borderColor: '#1a655d', backgroundColor: '#071a1b' },
  check: { width: 32, height: 32, borderWidth: 1, borderColor: '#315064', alignItems: 'center', justifyContent: 'center' },
  checkDone: { backgroundColor: '#0b5a4c', borderColor: '#46e7b7' },
  checkText: { color: '#d9fbf2', fontSize: 13, fontWeight: '900' },
  setInfo: { flex: 1, marginLeft: 11 },
  setLabel: { color: '#b5c7d3', fontSize: 9, fontWeight: '800', letterSpacing: 0.7 },
  setHint: { color: '#49667a', fontSize: 6, letterSpacing: 0.5, marginTop: 3 },
  metric: { alignItems: 'center', minWidth: 43 },
  metricValue: { color: '#e6f8ff', fontSize: 18, fontWeight: '900' },
  metricLabel: { color: '#4e6d82', fontSize: 6, letterSpacing: 0.8 },
  times: { color: '#345369', marginHorizontal: 5 },
  restCard: { alignItems: 'center', marginTop: 17, borderWidth: 1, borderColor: '#17394f', backgroundColor: '#06101c', padding: 20 },
  restComplete: { borderColor: '#27725b', backgroundColor: '#061a16' },
  restLabel: { color: '#526f83', fontSize: 7, letterSpacing: 1.3 },
  restTime: { color: '#ebfbff', fontSize: 34, fontWeight: '300', letterSpacing: 3, marginVertical: 8 },
  restTimeComplete: { color: '#55e4ad' },
  restActions: { width: '100%', flexDirection: 'row', gap: 8 },
  restButton: { flex: 1, alignItems: 'center', borderWidth: 1, borderColor: '#1682a0', padding: 12 },
  restButtonText: { color: '#43dff5', fontSize: 9, fontWeight: '900', letterSpacing: 1.2 },
  resetButton: { alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#3b4f5d', paddingHorizontal: 13 },
  resetText: { color: '#7f9aaa', fontSize: 8, fontWeight: '800', letterSpacing: 0.8 },
  pressed: { opacity: 0.55 },
});
