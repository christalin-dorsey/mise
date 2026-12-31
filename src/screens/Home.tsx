import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/Text';
import { useAppearance } from '@/context/AppearanceContext';

export function Home() {
  const { appearanceColors } = useAppearance();

  return (
    <View
      testID="home-screen"
      style={[
        styleSheet.container,
        { backgroundColor: appearanceColors.background },
      ]}
    >
      <Text accessibilityRole="header">Home</Text>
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
