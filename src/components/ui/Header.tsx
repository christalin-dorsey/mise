import { type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { fontFamily } from '@/constants/fonts';
import { AppearanceColors, useAppearance } from '@/context/AppearanceContext';

import { Text } from './Text';

const topPadding = 16;

type HeaderProps = {
  title: string;
  children?: ReactNode;
};

export function Header({ title, children }: HeaderProps) {
  const { appearanceColors } = useAppearance();
  const { top } = useSafeAreaInsets();

  const styleSheet = createStyles(appearanceColors);

  return (
    <View
      testID="header"
      style={[styleSheet.container, { paddingTop: top + topPadding }]}
    >
      <Text accessibilityRole="header" style={styleSheet.title}>
        {title}
      </Text>
      {children}
    </View>
  );
}

const createStyles = (appearanceColors: AppearanceColors) =>
  StyleSheet.create({
    container: {
      backgroundColor: appearanceColors.card,
      borderBottomLeftRadius: 28,
      borderBottomRightRadius: 28,
      gap: 16,
      paddingBottom: 24,
      paddingHorizontal: 20,
    },
    title: {
      color: appearanceColors.cardForeground,
      fontFamily: fontFamily.heading,
      fontSize: 30,
      lineHeight: 38,
    },
  });
