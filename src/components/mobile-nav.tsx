import { Href, router, usePathname } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const items: { label: string; icon: string; href: Href }[] = [
  { label: 'SISTEMA', icon: '⌁', href: '/' },
  { label: 'ENTRENO', icon: '◇', href: '/workout' },
  { label: 'PROGRESO', icon: '⌃', href: '/explore' },
];

export function MobileNav() {
  const pathname = usePathname();
  const insets = useSafeAreaInsets();

  return (
    <View pointerEvents="box-none" style={[styles.shell, { paddingBottom: Math.max(insets.bottom, 10) }]}>
      <View style={styles.nav}>
        {items.map((item) => {
          const active = pathname === item.href;
          return (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Abrir ${item.label.toLowerCase()}`}
              key={item.label}
              onPress={() => router.push(item.href)}
              style={({ pressed }) => [styles.tab, pressed && styles.pressed]}>
              <Text style={[styles.icon, active && styles.active]}>{item.icon}</Text>
              <Text style={[styles.label, active && styles.active]}>{item.label}</Text>
              {active && <View style={styles.indicator} />}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: { position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 1000, elevation: 30, alignItems: 'center', paddingHorizontal: 12 },
  nav: { width: '100%', maxWidth: 500, minHeight: 70, flexDirection: 'row', backgroundColor: 'rgba(4,12,22,0.98)', borderWidth: 1, borderColor: '#15364c', shadowColor: '#000', shadowOpacity: 0.75, shadowRadius: 18 },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 3 },
  icon: { color: '#47677d', fontSize: 19, fontWeight: '900' },
  label: { color: '#47677d', fontSize: 7, fontWeight: '900', letterSpacing: 1.2 },
  active: { color: '#42def5' },
  indicator: { position: 'absolute', top: 0, width: 32, height: 2, backgroundColor: '#42def5', shadowColor: '#42def5', shadowOpacity: 1, shadowRadius: 7 },
  pressed: { opacity: 0.55 },
});
