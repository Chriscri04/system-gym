import { Tabs, TabList, TabSlot, TabTrigger, TabTriggerSlotProps } from 'expo-router/ui';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={{ height: '100%' }} />
      <TabList asChild>
        <View style={styles.shell}>
          <View style={styles.nav}>
            <TabTrigger name="system" href="/" asChild><TabButton icon="⌁">SISTEMA</TabButton></TabTrigger>
            <TabTrigger name="workout" href="/workout" asChild><TabButton icon="◇">ENTRENO</TabButton></TabTrigger>
            <TabTrigger name="progress" href="/explore" asChild><TabButton icon="⌃">PROGRESO</TabButton></TabTrigger>
          </View>
        </View>
      </TabList>
    </Tabs>
  );
}

type TabButtonProps = Omit<TabTriggerSlotProps, 'ref'> & Pick<ComponentProps<typeof Pressable>, 'ref'> & { icon: string };

function TabButton({ children, icon, isFocused, ...props }: TabButtonProps) {
  return (
    <Pressable {...props} style={({ pressed }) => [styles.tab, pressed && styles.pressed]}>
      <Text style={[styles.icon, isFocused && styles.active]}>{icon}</Text>
      <Text style={[styles.label, isFocused && styles.active]}>{children}</Text>
      {isFocused && <View style={styles.indicator} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  shell: { position: 'absolute', bottom: 0, width: '100%', alignItems: 'center', paddingHorizontal: 12, paddingBottom: 10 },
  nav: { width: '100%', maxWidth: 500, minHeight: 70, flexDirection: 'row', backgroundColor: 'rgba(4,12,22,0.97)', borderWidth: 1, borderColor: '#15364c', shadowColor: '#000', shadowOpacity: 0.65, shadowRadius: 18 },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 3 },
  icon: { color: '#47677d', fontSize: 19, fontWeight: '900' },
  label: { color: '#47677d', fontSize: 7, fontWeight: '900', letterSpacing: 1.2 },
  active: { color: '#42def5' },
  indicator: { position: 'absolute', top: 0, width: 32, height: 2, backgroundColor: '#42def5', shadowColor: '#42def5', shadowOpacity: 1, shadowRadius: 7 },
  pressed: { opacity: 0.65 },
});
