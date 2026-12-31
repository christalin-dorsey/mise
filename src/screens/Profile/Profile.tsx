import { ScrollView, StyleSheet, View } from 'react-native';

import { Header } from '@/components/ui/Header';
import { Text } from '@/components/ui/Text';
import { fontFamily } from '@/constants/fonts';
import { AppearanceColors, useAppearance } from '@/context/AppearanceContext';

import { ProfileDetail } from './ProfileDetail';

// This is temporary until people can enter their own information
const sampleProfile = {
  name: 'John Doe',
  height: '6\' 0"',
  weight: '200.0 lbs',
  goalWeight: '175.0 lbs',
};

export function Profile() {
  const { appearanceColors } = useAppearance();

  const styleSheet = createStyles(appearanceColors);

  return (
    <ScrollView style={styleSheet.container}>
      <Header title="Profile">
        <Text style={styleSheet.name}>{sampleProfile.name}</Text>
        <View style={styleSheet.details}>
          <ProfileDetail label="Height" value={sampleProfile.height} />
          <ProfileDetail label="Weight" value={sampleProfile.weight} />
          <ProfileDetail label="Goal Weight" value={sampleProfile.goalWeight} />
        </View>
      </Header>
    </ScrollView>
  );
}

const createStyles = (appearanceColors: AppearanceColors) =>
  StyleSheet.create({
    container: {
      backgroundColor: appearanceColors.background,
      flex: 1,
    },
    details: {
      // Details move to a new line when large text doesn't fit
      flexDirection: 'row',
      flexWrap: 'wrap',
      columnGap: 8,
      rowGap: 12,
    },
    name: {
      color: appearanceColors.cardForeground,
      fontFamily: fontFamily.heading,
      fontSize: 26,
      lineHeight: 34,
    },
  });
