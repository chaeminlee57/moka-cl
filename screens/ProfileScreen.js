import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts } from '../theme';

const GOALS = [
  { key: 'water', icon: 'cup-water', label: 'Daily water goal', value: '6 cups' },
  { key: 'steps', icon: 'shoe-sneaker', label: 'Daily steps goal', value: '10,000' },
  { key: 'active', icon: 'jump-rope', label: 'Daily active minutes goal', value: '30 min' },
  { key: 'meals', icon: 'silverware-fork-knife', label: 'Daily meals goal', value: '3 meals' },
  { key: 'sleep', icon: 'moon-waning-crescent', label: 'Daily sleep goal', value: '8 hours' },
];

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Text style={styles.title}>Profile</Text>

      <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + 16 }]}>
        <View style={styles.header}>
          <View style={styles.avatar}>
            <MaterialCommunityIcons name="account" size={56} color={colors.accent} />
          </View>
          <Text style={styles.name}>John Doe</Text>
          <Text style={styles.email}>you@example.com</Text>
        </View>

        <Text style={styles.sectionLabel}>Goals</Text>
        <View style={styles.list}>
          {GOALS.map((goal) => (
            <Row key={goal.key} icon={goal.icon} label={goal.label} value={goal.value} />
          ))}
        </View>

        <Text style={styles.sectionLabel}>Health</Text>
        <View style={styles.list}>
          <Row icon="heart-pulse" label="Connected health source" value="Not linked" />
        </View>
      </ScrollView>
    </View>
  );
}

function Row({ icon, label, value }) {
  return (
    <View style={styles.row}>
      <View style={styles.rowLeft}>
        <MaterialCommunityIcons name={icon} size={22} color={colors.textMuted} />
        <Text style={styles.rowLabel}>{label}</Text>
      </View>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  title: {
    fontFamily: fonts.bold,
    fontSize: 36,
    color: colors.text,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  header: { alignItems: 'center', paddingVertical: 24, gap: 6 },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    marginBottom: 6,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  name: { fontFamily: fonts.semibold, fontSize: 27, color: colors.text },
  email: { fontFamily: fonts.regular, fontSize: 20, color: colors.textMuted },
  sectionLabel: {
    fontFamily: fonts.semibold,
    fontSize: 18,
    color: colors.textMuted,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
  },
  scroll: { paddingTop: 4 },
  list: { paddingHorizontal: 20, gap: 12 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  rowLeft: { flexDirection: 'row', alignItems: 'center', gap: 10, flexShrink: 1 },
  rowLabel: { fontFamily: fonts.medium, fontSize: 21, color: colors.text },
  rowValue: { fontFamily: fonts.regular, fontSize: 21, color: colors.textMuted },
});
