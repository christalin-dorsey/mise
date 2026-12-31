import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui/Text';
import { AppearanceColors, useAppearance } from '@/context/AppearanceContext';

export function Meals() {
  const { appearanceColors } = useAppearance();

  const styleSheet = createStyles(appearanceColors);

  return (
    <View testID="meals-screen" style={styleSheet.container}>
      <Text accessibilityRole="header">Meals</Text>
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
