import { useMemo, useState } from 'react';
import { Image, ImageBackground, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import MealCameraModal from '../components/MealCameraModal';
import SquircleButton from '../components/SquircleButton';
import { colors, fonts } from '../theme';

const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

function Stat({ value, unit, icon }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statUnit}>{unit}</Text>
      <MaterialCommunityIcons name={icon} size={22} color={colors.textMuted} />
    </View>
  );
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const [cameraOpen, setCameraOpen] = useState(false);

  const stats = useMemo(
    () => ({
      steps: randInt(1, 10000),
      activeMinutes: randInt(5, 200),
      water: randInt(3, 6),
      sleep: randInt(5, 9),
      meals: randInt(1, 3),
    }),
    []
  );

  return (
    <ImageBackground
      source={require('../assets/BackgroundImageTemporary.png')}
      style={[styles.container, { paddingTop: insets.top }]}
      resizeMode="cover"
    >
      <View style={styles.statsRow}>
        <Stat value={stats.steps.toLocaleString()} unit="steps" icon="shoe-sneaker" />
        <Stat value={stats.activeMinutes} unit="min" icon="jump-rope" />
        <Stat value={stats.water} unit="cups" icon="cup-water" />
        <Stat value={stats.sleep} unit="hrs" icon="moon-waning-crescent" />
        <Stat value={stats.meals} unit="meals" icon="silverware-fork-knife" />
      </View>

      <View style={[styles.center, { transform: [{ translateY: height * 0.15 }] }]}>
        <Image
          source={require('../assets/SleepingMoka.png')}
          style={styles.moka}
          resizeMode="contain"
        />
        <Image
          source={require('../assets/drinkingbowl.png')}
          style={styles.bowl}
          resizeMode="contain"
        />
      </View>

      <View style={styles.bottom}>
        <SquircleButton
          style={styles.mealButton}
          onPress={() => setCameraOpen(true)}
          fill="#f8dcc2"
          borderColor="rgba(0,0,0,0.08)"
          borderWidth={1}
          cornerRadius={20}
        >
          <Text style={styles.mealButtonText}>Show Moka your meal</Text>
        </SquircleButton>
      </View>

      <MealCameraModal
        visible={cameraOpen}
        onClose={() => setCameraOpen(false)}
        onSubmit={() => {}}
      />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  statsRow: {
    alignItems: 'flex-end',
    gap: 8,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statValue: { fontFamily: fonts.bold, fontSize: 24, color: colors.text },
  statUnit: { fontFamily: fonts.regular, fontSize: 16, color: colors.textMuted },
  center: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  moka: { width: 180, height: 180 },
  bowl: { width: 90, height: 90, paddingTop: 30 },
  bottom: { paddingBottom: 16, alignItems: 'center' },
  mealButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignSelf: 'center',
  },
  mealButtonText: { fontFamily: fonts.semibold, fontSize: 23, color: colors.text },
});
