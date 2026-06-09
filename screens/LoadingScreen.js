import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Image, StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme';

const BAR_HEIGHT = 16;
const BAR_WIDTH = 240;
const DURATION = 2000;

export default function LoadingScreen({ onDone }) {
  const progress = useRef(new Animated.Value(0)).current;
  const [dots, setDots] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => onDone?.(), DURATION);
    return () => clearTimeout(timer);
  }, [onDone]);

  useEffect(() => {
    Animated.timing(progress, {
      toValue: 1,
      duration: DURATION,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start();
  }, [progress]);

  useEffect(() => {
    const id = setInterval(() => {
      setDots((d) => (d.length >= 3 ? '' : d + '.'));
    }, 400);
    return () => clearInterval(id);
  }, []);

  const translateX = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [-BAR_WIDTH, 0],
  });

  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/LoadingScreen.jpg')}
        style={styles.bg}
        resizeMode="cover"
      />

      <Text style={styles.mokaTitle}>MOKA</Text>

      <View style={styles.bottom}>
        <Text style={styles.loadingText}>Loading{dots}</Text>
        <View style={styles.track}>
          <Animated.View style={[styles.fill, { transform: [{ translateX }] }]} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bg: {
    position: 'absolute',
    right: -80,
    bottom: 0,
  },
  mokaTitle: {
    fontFamily: fonts.bold,
    fontSize: 72,
    color: '#FFFFFF',
    position: 'absolute',
    top: '15%',
  },
  bottom: {
    alignItems: 'center',
    gap: 12,
  },
  loadingText: {
    fontFamily: fonts.medium,
    fontSize: 23,
    color: '#FFFFFF',
    width: 135,
    textAlign: 'center',
  },
  track: {
    width: BAR_WIDTH,
    height: BAR_HEIGHT,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.6)',
    overflow: 'hidden',
  },
  fill: {
    width: BAR_WIDTH,
    height: BAR_HEIGHT,
    borderRadius: 4,
    backgroundColor: colors.accent,
  },
});
