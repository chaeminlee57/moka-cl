import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts } from '../theme';

const FAQ = [
  {
    q: 'How does Moka track my steps?',
    a: 'Steps, sleep and active minutes flow in automatically from your phone’s health data. You don’t have to do anything.',
  },
  {
    q: 'How do I log water?',
    a: 'Tap the water bowl on the home screen. One tap, and Moka drinks too.',
  },
  {
    q: 'How do I log a meal?',
    a: 'Tap "Show Moka your meal" and snap a photo. No calories, no macros — just snap or skip.',
  },
];

export default function HelpScreen() {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Text style={styles.title}>Help</Text>
      <ScrollView contentContainerStyle={styles.list}>
        {FAQ.map((item) => (
          <View key={item.q} style={styles.card}>
            <Text style={styles.q}>{item.q}</Text>
            <Text style={styles.a}>{item.a}</Text>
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
  q: { fontFamily: fonts.semibold, fontSize: 23, color: colors.text },
  a: { fontFamily: fonts.regular, fontSize: 20, color: colors.textMuted, marginTop: 6, lineHeight: 29 },
});
