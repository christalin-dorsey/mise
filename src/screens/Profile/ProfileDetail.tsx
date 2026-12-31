import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui/Text';
import { fontFamily } from '@/constants/fonts';
import { AppearanceColors, useAppearance } from '@/context/AppearanceContext';

type ProfileDetailProps = {
  label: string;
  value: string;
};

export function ProfileDetail({ label, value }: ProfileDetailProps) {
  const { appearanceColors } = useAppearance();

  const styleSheet = createStyles(appearanceColors);

  return (
    <View
      accessible
      accessibilityLabel={`${label}, ${value}`}
      style={styleSheet.container}
    >
      <Text style={styleSheet.label}>{label}</Text>
      <Text style={styleSheet.value}>{value}</Text>
    </View>
  );
}

const createStyles = (appearanceColors: AppearanceColors) =>
  StyleSheet.create({
    container: {
      flexGrow: 1,
      minWidth: '30%',
    },
    label: {
      color: appearanceColors.mutedForeground,
      fontSize: 14,
      lineHeight: 20,
    },
    value: {
      color: appearanceColors.cardForeground,
      fontFamily: fontFamily.bodyBold,
    },
  });
