import { useFonts } from 'expo-font';
import { Slot } from 'expo-router';
import { hide, preventAutoHideAsync } from 'expo-splash-screen';
import { useEffect } from 'react';

import { fontSources } from '@/constants/fonts';
import { AppearanceProvider } from '@/context/AppearanceContext';

// This runs before the first render, or the splash screen could hide too early
preventAutoHideAsync();

export default function Layout() {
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
      <Slot />
    </AppearanceProvider>
  );
}
