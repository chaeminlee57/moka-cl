import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, fonts } from '../theme';

export const TABS = ['Home', 'History', 'Profile', 'Help'];

const TAB_ICONS = {
  Home: { active: 'home', inactive: 'home-outline' },
  History: { active: 'clock', inactive: 'clock-outline' },
  Profile: { active: 'account', inactive: 'account-outline' },
  Help: { active: 'help-circle', inactive: 'help-circle-outline' },
};

export default function BottomNavBar({ active, onChange }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.bar, { paddingBottom: insets.bottom || 12 }]}>
      {TABS.map((tab) => {
        const isActive = tab === active;
        return (
          <Pressable key={tab} style={styles.tab} onPress={() => onChange?.(tab)} hitSlop={6}>
            <MaterialCommunityIcons
              name={isActive ? TAB_ICONS[tab].active : TAB_ICONS[tab].inactive}
              size={24}
              color={isActive ? colors.text : colors.textMuted}
            />
            <Text style={[styles.label, isActive && styles.labelActive]}>{tab}</Text>
            {isActive && <View style={styles.dot} />}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.cardBorder,
    paddingTop: 10,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  label: {
    fontFamily: fonts.medium,
    fontSize: 18,
    color: colors.textMuted,
  },
  labelActive: {
    fontFamily: fonts.semibold,
    color: colors.text,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.accent,
  },
});
