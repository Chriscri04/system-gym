import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const sets = [
  { label: 'CALENTAMIENTO', weight: '40', reps: '8' },
  { label: 'SERIE 01', weight: '60', reps: '5' },
  { label: 'SERIE 02', weight: '60', reps: '5' },
  { label: 'SERIE 03', weight: '60', reps: '5' },
];

export default function WorkoutScreen() {
  const [completed, setCompleted] = useState(1);
  return (
    <View style={styles.page}>
      <ScrollView contentContainerStyle={styles.content}>
        <SafeAreaView style={styles.safe}>
          <View style={styles.header}>
            <View><Text style={styles.eyebrow}>MISIÓN EN CURSO</Text><Text style={styles.title}>DÍA PESADO</Text></View>
            <View style={styles.timer}><Text style={styles.timerValue}>01:29:42</Text><Text style={styles.timerLabel}>RESTANTE</Text></View>
          </View>
          <View style={styles.progressTrack}><View style={[styles.progressFill, { width: `${Math.min(completed * 25, 100)}%` }]} /></View>
          <Text style={styles.progressText}>{completed} DE 4 SERIES · PRESS BANCA</Text>
          <View style={styles.exerciseCard}>
            <Text style={styles.exerciseOrder}>EJERCICIO 01 / 03</Text><Text style={styles.exerciseName}>PRESS DE BANCA</Text>
            <View style={styles.prescription}>
              <View><Text style={styles.prescriptionValue}>5 × 3</Text><Text style={styles.prescriptionLabel}>SERIES × REPS</Text></View><View style={styles.verticalLine} />
              <View><Text style={styles.prescriptionValue}>82.5%</Text><Text style={styles.prescriptionLabel}>INTENSIDAD</Text></View><View style={styles.verticalLine} />
              <View><Text style={styles.prescriptionValue}>RPE 8</Text><Text style={styles.prescriptionLabel}>OBJETIVO</Text></View>
            </View>
          </View>
          <Text style={styles.sectionTitle}>REGISTRO DE SERIES</Text>
          {sets.map((set, index) => {
            const isDone = index < completed;
            return (
              <Pressable key={set.label} onPress={() => setCompleted(Math.max(completed, index + 1))} style={[styles.setRow, isDone && styles.setRowDone]}>
                <View style={[styles.check, isDone && styles.checkDone]}><Text style={styles.checkText}>{isDone ? '✓' : index + 1}</Text></View>
                <View style={styles.setInfo}><Text style={styles.setLabel}>{set.label}</Text><Text style={styles.setHint}>{isDone ? 'REGISTRADA' : 'TOCA PARA COMPLETAR'}</Text></View>
                <View style={styles.metric}><Text style={styles.metricValue}>{set.weight}</Text><Text style={styles.metricLabel}>KG</Text></View><Text style={styles.times}>×</Text>
                <View style={styles.metric}><Text style={styles.metricValue}>{set.reps}</Text><Text style={styles.metricLabel}>REPS</Text></View>
              </Pressable>
            );
          })}
          <View style={styles.restCard}><Text style={styles.restLabel}>DESCANSO RECOMENDADO</Text><Text style={styles.restTime}>03:00</Text><Pressable style={styles.restButton}><Text style={styles.restButtonText}>INICIAR DESCANSO</Text></Pressable></View>
        </SafeAreaView>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#02050d' }, content: { alignItems: 'center', paddingBottom: 110 }, safe: { width: '100%', maxWidth: 520, padding: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8, marginBottom: 24 }, eyebrow: { color: '#31cce5', fontSize: 8, fontWeight: '900', letterSpacing: 1.8 }, title: { color: '#effcff', fontSize: 25, fontWeight: '900', letterSpacing: 1.5, marginTop: 4 },
  timer: { alignItems: 'flex-end' }, timerValue: { color: '#52e7ff', fontSize: 18, fontWeight: '900', letterSpacing: 1 }, timerLabel: { color: '#4c6c82', fontSize: 7, letterSpacing: 1.4, marginTop: 3 },
  progressTrack: { height: 3, backgroundColor: '#102638' }, progressFill: { height: '100%', backgroundColor: '#3ae5ff' }, progressText: { color: '#52738a', fontSize: 7, letterSpacing: 1.2, marginTop: 7, marginBottom: 22 },
  exerciseCard: { backgroundColor: '#071522', borderWidth: 1, borderColor: '#187995', padding: 19, marginBottom: 25 }, exerciseOrder: { color: '#3a8299', fontSize: 8, fontWeight: '800', letterSpacing: 1.4 }, exerciseName: { color: '#edfaff', fontSize: 22, fontWeight: '900', letterSpacing: 1, marginTop: 7, marginBottom: 19 },
  prescription: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#040c14', padding: 13 }, prescriptionValue: { color: '#cceff7', fontSize: 13, fontWeight: '900', textAlign: 'center' }, prescriptionLabel: { color: '#49687c', fontSize: 6, letterSpacing: 0.7, marginTop: 3 }, verticalLine: { width: 1, height: 27, backgroundColor: '#19384b' },
  sectionTitle: { color: '#9bb3c2', fontSize: 9, fontWeight: '900', letterSpacing: 1.7, marginBottom: 10 }, setRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#07101b', borderWidth: 1, borderColor: '#142c3e', padding: 12, marginBottom: 8 }, setRowDone: { borderColor: '#1a655d', backgroundColor: '#071a1b' },
  check: { width: 32, height: 32, borderWidth: 1, borderColor: '#315064', alignItems: 'center', justifyContent: 'center' }, checkDone: { backgroundColor: '#0b5a4c', borderColor: '#46e7b7' }, checkText: { color: '#d9fbf2', fontSize: 13, fontWeight: '900' },
  setInfo: { flex: 1, marginLeft: 11 }, setLabel: { color: '#b5c7d3', fontSize: 9, fontWeight: '800', letterSpacing: 0.7 }, setHint: { color: '#49667a', fontSize: 6, letterSpacing: 0.6, marginTop: 3 }, metric: { alignItems: 'center', minWidth: 43 }, metricValue: { color: '#e6f8ff', fontSize: 18, fontWeight: '900' }, metricLabel: { color: '#4e6d82', fontSize: 6, letterSpacing: 0.8 }, times: { color: '#345369', marginHorizontal: 5 },
  restCard: { alignItems: 'center', marginTop: 17, borderWidth: 1, borderColor: '#17394f', backgroundColor: '#06101c', padding: 20 }, restLabel: { color: '#526f83', fontSize: 7, letterSpacing: 1.3 }, restTime: { color: '#ebfbff', fontSize: 34, fontWeight: '300', letterSpacing: 3, marginVertical: 8 }, restButton: { width: '100%', alignItems: 'center', borderWidth: 1, borderColor: '#1682a0', padding: 12 }, restButtonText: { color: '#43dff5', fontSize: 9, fontWeight: '900', letterSpacing: 1.4 },
});
