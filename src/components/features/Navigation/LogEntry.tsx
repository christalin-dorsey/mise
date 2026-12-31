import Plus from 'lucide-react-native/icons/plus';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppearanceColors, useAppearance } from '@/context/AppearanceContext';

export function LogEntry() {
  const { appearanceColors } = useAppearance();

  const styleSheet = createStyles(appearanceColors);

  return (
    <Pressable
      accessibilityLabel="Log Entry"
      accessibilityRole="button"
      style={styleSheet.tabContainer}
    >
      <View testID="icon-background" style={styleSheet.buttonBackground}>
        <Plus
          testID="entry-icon"
          color={appearanceColors.primaryForeground}
          size={26}
        />
      </View>
    </Pressable>
  );
}

const createStyles = (appearanceColors: AppearanceColors) =>
  StyleSheet.create({
    buttonBackground: {
      backgroundColor: appearanceColors.primary,
      borderRadius: 99,
      alignItems: 'center',
      justifyContent: 'center',
      width: 52,
      height: 52,
    },
    tabContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 4,
    },
  });
