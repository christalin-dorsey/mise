import { TabList, Tabs, TabSlot, TabTrigger } from 'expo-router/ui';
import House from 'lucide-react-native/icons/house';
import NotebookPen from 'lucide-react-native/icons/notebook-pen';
import UserRound from 'lucide-react-native/icons/user-round';
import Utensils from 'lucide-react-native/icons/utensils';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { LogEntry } from '@/components/features/Navigation/LogEntry';
import { NavigationItem } from '@/components/features/Navigation/NavigationItem';
import { AppearanceColors, useAppearance } from '@/context/AppearanceContext';

export default function TabsLayout() {
  const { appearanceColors } = useAppearance();
  const { bottom } = useSafeAreaInsets();

  const styleSheet = createStyles(appearanceColors);

  return (
    <Tabs>
      <TabSlot />
      <TabList
        accessibilityRole="tablist"
        pointerEvents="box-none"
        style={[styleSheet.tabList, { paddingBottom: bottom }]}
      >
        <TabTrigger name="home" href="/home" asChild>
          <NavigationItem label="Home" icon={House} />
        </TabTrigger>
        <TabTrigger name="diary" href="/diary" asChild>
          <NavigationItem label="Diary" icon={NotebookPen} />
        </TabTrigger>
        <LogEntry />
        <TabTrigger name="meals" href="/meals" asChild>
          <NavigationItem label="Meals" icon={Utensils} />
        </TabTrigger>
        <TabTrigger name="profile" href="/profile" asChild>
          <NavigationItem label="Profile" icon={UserRound} />
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}

const createStyles = (appearanceColors: AppearanceColors) =>
  StyleSheet.create({
    tabList: {
      backgroundColor: appearanceColors.card,
      borderColor: appearanceColors.border,
      borderTopWidth: StyleSheet.hairlineWidth,
      flexDirection: 'row',
      paddingTop: 8,
    },
  });
