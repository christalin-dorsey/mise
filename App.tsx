import { StyleSheet, Text, View } from 'react-native';

import {
  AppearanceProvider,
  useAppearance,
} from './src/context/AppearanceContext';

export default function App() {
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
      <Text style={{ color: appearanceColors.foreground }}>Hello, World!</Text>
    </View>
  );
}

const styleSheet = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
