import { act } from '@testing-library/react-native';
import { useFonts } from 'expo-font';
import { renderRouter, screen } from 'expo-router/testing-library';
import { hide, preventAutoHideAsync } from 'expo-splash-screen';
import { useSyncExternalStore } from 'react';
import { useColorScheme } from 'react-native';

import '@/app/_layout';
import { darkColors, lightColors } from '@/context/AppearanceContext';

jest.mock('expo-font', () => ({ useFonts: jest.fn() }));
jest.mock('expo-splash-screen', () => ({
  hide: jest.fn(),
  preventAutoHideAsync: jest.fn(),
}));

// React Native's Jest setup already replaces useColorScheme with a mock
const mockDeviceMode = jest.mocked(useColorScheme);
const mockUseFonts = jest.mocked(useFonts);

// This is counted here because the layout has been imported but not rendered yet
const callsBeforeRender = jest.mocked(preventAutoHideAsync).mock.calls.length;

// Expo Router renders the app, so updates come from the hooks like on a device
function createMockState<Value>(value: Value) {
  const listeners = new Set<() => void>();

  function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }

  return {
    setValue: (updatedValue: Value) =>
      act(() => {
        value = updatedValue;
        listeners.forEach((listener) => listener());
      }),
    useValue: () => useSyncExternalStore(subscribe, () => value),
  };
}

beforeEach(() => {
  mockUseFonts.mockReturnValue([true, null]);
});

afterEach(() => {
  mockDeviceMode.mockReturnValue('light');
  jest.mocked(hide).mockClear();
});

function expectScreenToUse(colors: typeof lightColors) {
  expect(screen.getByRole('header', { name: 'Home' })).toHaveStyle({
    color: colors.foreground,
  });
  expect(screen.getByTestId('home-screen')).toHaveStyle({
    backgroundColor: colors.background,
  });
}

describe('App', () => {
  test('The screen matches the device and updates when the device changes.', async () => {
    const deviceMode = createMockState<'light' | 'dark'>('light');
    mockDeviceMode.mockImplementation(deviceMode.useValue);
    await renderRouter('./src/app');

    expectScreenToUse(lightColors);
    await deviceMode.setValue('dark');
    expectScreenToUse(darkColors);
  });

  test('The splash screen stays up until the fonts load, then the app appears.', async () => {
    const fonts = createMockState<ReturnType<typeof useFonts>>([false, null]);
    mockUseFonts.mockImplementation(fonts.useValue);
    await renderRouter('./src/app');

    expect(callsBeforeRender).toBe(1);
    expect(hide).not.toHaveBeenCalled();
    expect(screen.queryByRole('header', { name: 'Home' })).toBeNull();

    await fonts.setValue([true, null]);

    expect(screen.getByRole('header', { name: 'Home' })).toHaveStyle({
      fontFamily: 'HankenGrotesk_400Regular',
    });
    expect(hide).toHaveBeenCalledTimes(1);
  });

  test('The app still opens when the fonts fail to load.', async () => {
    mockUseFonts.mockReturnValue([false, new Error('The font is missing.')]);
    await renderRouter('./src/app');

    expect(screen.getByRole('header', { name: 'Home' })).toBeOnTheScreen();
    expect(hide).toHaveBeenCalledTimes(1);
  });
});
