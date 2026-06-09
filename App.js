import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from '@expo-google-fonts/inter';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import BottomNavBar from './components/BottomNavBar';
import LoadingScreen from './screens/LoadingScreen';
import HomeScreen from './screens/HomeScreen';
import HistoryScreen from './screens/HistoryScreen';
import ProfileScreen from './screens/ProfileScreen';
import HelpScreen from './screens/HelpScreen';
import { colors } from './theme';

const SCREENS = {
  Home: HomeScreen,
  History: HistoryScreen,
  Profile: ProfileScreen,
  Help: HelpScreen,
};

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [tab, setTab] = useState('Home');
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Mochibop: require('./assets/Mochibop-Demo.ttf'),
  });

  if (!fontsLoaded || !loaded) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <LoadingScreen onDone={() => setLoaded(true)} />
        <StatusBar style="dark" />
      </View>
    );
  }

  const ActiveScreen = SCREENS[tab];

  return (
    <SafeAreaProvider>
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <View style={{ flex: 1 }}>
          <ActiveScreen />
        </View>
        <BottomNavBar active={tab} onChange={setTab} />
        <StatusBar style="dark" />
      </View>
    </SafeAreaProvider>
  );
}
