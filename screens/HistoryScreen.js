import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { accents, colors, fonts } from '../theme';

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const ACCENT_CYCLE = [accents.sage, accents.honey, accents.rose, accents.teal, accents.olive, accents.sky, accents.clay, accents.plum];

const PLACEHOLDER = Array.from({ length: 12 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - i);
  let day;
  if (i === 0) day = 'Today';
  else if (i === 1) day = 'Yesterday';
  else day = WEEKDAYS[date.getDay()];
  const meals = (i % 3) + 1;
  const water = 3 + (i % 4);
  return {
    key: date.toISOString().slice(0, 10),
    day,
    summary: `Logged ${meals} meal${meals === 1 ? '' : 's'} · ${water} cups water`,
    accent: ACCENT_CYCLE[i % ACCENT_CYCLE.length],
  };
});

export default function HistoryScreen() {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Text style={styles.title}>History</Text>
      <ScrollView contentContainerStyle={styles.list}>
        {PLACEHOLDER.map((item) => (
          <View key={item.key} style={[styles.card, { borderLeftColor: item.accent, borderLeftWidth: 4 }]}>
            <Text style={styles.day}>{item.day}</Text>
            <Text style={styles.summary}>{item.summary}</Text>
          </View>
        ))}
      </ScrollView>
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
    paddingBottom: 8,
  },
  list: { padding: 20, gap: 12 },
  card: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    borderRadius: 14,
    padding: 16,
  },
  day: { fontFamily: fonts.semibold, fontSize: 23, color: colors.text },
  summary: { fontFamily: fonts.regular, fontSize: 20, color: colors.textMuted, marginTop: 4 },
});
