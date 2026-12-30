// Importing each weight by its own path keeps unused weights out of the app
import { HankenGrotesk_400Regular } from '@expo-google-fonts/hanken-grotesk/400Regular';
import { HankenGrotesk_500Medium } from '@expo-google-fonts/hanken-grotesk/500Medium';
import { HankenGrotesk_700Bold } from '@expo-google-fonts/hanken-grotesk/700Bold';
import { YsabeauOffice_700Bold } from '@expo-google-fonts/ysabeau-office/700Bold';

export const fontSources = {
  HankenGrotesk_400Regular,
  HankenGrotesk_500Medium,
  HankenGrotesk_700Bold,
  YsabeauOffice_700Bold,
};

export const fontFamily = {
  body: 'HankenGrotesk_400Regular',
  bodyMedium: 'HankenGrotesk_500Medium',
  bodyBold: 'HankenGrotesk_700Bold',
  heading: 'YsabeauOffice_700Bold',
} satisfies Record<string, keyof typeof fontSources>;
