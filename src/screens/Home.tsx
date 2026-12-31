import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui/Text';
import { AppearanceColors, useAppearance } from '@/context/AppearanceContext';

export function Home() {
  const { appearanceColors } = useAppearance();

  const styleSheet = createStyles(appearanceColors);

  return (
    <View testID="home-screen" style={styleSheet.container}>
      <Text accessibilityRole="header">Home</Text>
    </View>
  );
}

const createStyles = (appearanceColors: AppearanceColors) =>
  StyleSheet.create({
    container: {
      backgroundColor: appearanceColors.background,
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
