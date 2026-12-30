import { useFonts } from 'expo-font';
import { hide, preventAutoHideAsync } from 'expo-splash-screen';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { fontFamily, fontSources } from './src/constants/fonts';
import {
  AppearanceProvider,
  useAppearance,
} from './src/context/AppearanceContext';

// This runs before the first render, or the splash screen could hide too early
preventAutoHideAsync();

export default function App() {
  const [fontsLoaded, fontError] = useFonts(fontSources);

  // If the fonts fail to load, the app still opens with the system font
  const isReady = fontsLoaded || fontError !== null;

  useEffect(() => {
    if (isReady) {
      hide();
    }
  }, [isReady]);

  if (!isReady) {
    return null;
  }

  return (
    <AppearanceProvider>
      <Home />
    </AppearanceProvider>
  );
}

function Home() {
  const { appearanceColors } = useAppearance();

  return (
    <View
      testID="home-screen"
      style={[
        styleSheet.container,
        { backgroundColor: appearanceColors.background },
      ]}
    >
      <Text style={[styleSheet.text, { color: appearanceColors.foreground }]}>
        Hello, World!
      </Text>
    </View>
  );
}

const styleSheet = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontFamily: fontFamily.body,
  },
});
