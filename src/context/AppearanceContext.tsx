import { StatusBar } from 'expo-status-bar';
import { createContext, useContext, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';

export type AppearanceColors = {
  background: string;
  foreground: string;
  card: string;
  cardForeground: string;
  popover: string;
  popoverForeground: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
  muted: string;
  mutedForeground: string;
  accent: string;
  accentForeground: string;
  destructive: string;
  destructiveForeground: string;
  border: string;
  input: string;
  ring: string;
};

export const lightColors: AppearanceColors = {
  background: '#FBF6EC',
  foreground: '#17291C',
  card: '#FFFDF8',
  cardForeground: '#17291C',
  popover: '#FFFDF8',
  popoverForeground: '#17291C',
  primary: '#17291C',
  primaryForeground: '#FAF2E5',
  secondary: '#EDE6D6',
  secondaryForeground: '#17291C',
  muted: '#EDE6D6',
  mutedForeground: '#5B695E',
  accent: '#36724B',
  accentForeground: '#FAF2E5',
  destructive: '#B3261E',
  destructiveForeground: '#FFFFFF',
  border: '#8A826C',
  input: '#8A826C',
  ring: '#36724B',
};

export const darkColors: AppearanceColors = {
  background: '#0C140E',
  foreground: '#F4ECDE',
  card: '#16221A',
  cardForeground: '#F4ECDE',
  popover: '#16221A',
  popoverForeground: '#F4ECDE',
  primary: '#FAF2E5',
  primaryForeground: '#17291C',
  secondary: '#1D2A21',
  secondaryForeground: '#F4ECDE',
  muted: '#1D2A21',
  mutedForeground: '#9DAB9E',
  accent: '#86BC90',
  accentForeground: '#17291C',
  destructive: '#F2A29B',
  destructiveForeground: '#3B0B08',
  border: '#627768',
  input: '#627768',
  ring: '#86BC90',
};

type AppearanceContextProps = {
  appearanceColors: AppearanceColors;
};

type AppearanceProviderProps = {
  children: ReactNode;
};

const AppearanceContext = createContext<AppearanceContextProps | null>(null);

export function AppearanceProvider({ children }: AppearanceProviderProps) {
  const isDark = useColorScheme() === 'dark';

  return (
    <AppearanceContext
      value={{ appearanceColors: isDark ? darkColors : lightColors }}
    >
      {/* This sets the color of the status bar's text, not its background */}
      <StatusBar style={isDark ? 'light' : 'dark'} />
      {children}
    </AppearanceContext>
  );
}

export function useAppearance() {
  const appearanceContext = useContext(AppearanceContext);
  if (!appearanceContext) {
    throw new Error('useAppearance() must be used inside <AppearanceProvider>');
  }

  return appearanceContext;
}
