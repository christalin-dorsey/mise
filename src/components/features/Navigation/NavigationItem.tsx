import { type TabTriggerSlotProps } from 'expo-router/ui';
import { type LucideIcon } from 'lucide-react-native';
import { Pressable, StyleSheet } from 'react-native';

import { Text } from '@/components/ui/Text';
import { fontFamily } from '@/constants/fonts';
import { useAppearance } from '@/context/AppearanceContext';

type NavigationItemProps = Omit<
  TabTriggerSlotProps,
  'children' | 'ref' | 'style'
> & {
  label: string;
  icon: LucideIcon;
};

// Place this inside <TabTrigger asChild>, which passes the rest of the props
export function NavigationItem({
  label,
  icon: Icon,
  isFocused = false,
  ...props
}: NavigationItemProps) {
  const { appearanceColors } = useAppearance();
  const tabColor = isFocused
    ? appearanceColors.foreground
    : appearanceColors.mutedForeground;

  return (
    <Pressable
      {...props}
      accessibilityRole="tab"
      accessibilityState={{ selected: isFocused }}
      style={styleSheet.tabContainer}
    >
      <Icon testID="navigation-icon" color={tabColor} size={23} />
      <Text style={[styleSheet.tabLabel, { color: tabColor }]}>{label}</Text>
    </Pressable>
  );
}

const styleSheet = StyleSheet.create({
  tabContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  tabLabel: {
    fontFamily: fontFamily.bodyMedium,
    fontSize: 12,
    lineHeight: 16,
  },
});
