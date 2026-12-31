import { render, screen } from '@testing-library/react-native';
import { StatusBar } from 'expo-status-bar';
import { Text, useColorScheme } from 'react-native';

import {
  AppearanceProvider,
  darkColors,
  lightColors,
  useAppearance,
} from '@/context/AppearanceContext';

jest.mock('expo-status-bar', () => ({ StatusBar: jest.fn(() => null) }));

// React Native's Jest setup already replaces useColorScheme with a mock
const mockDeviceMode = jest.mocked(useColorScheme);

function Example() {
  const { appearanceColors } = useAppearance();

  return <Text style={{ color: appearanceColors.foreground }}>Example</Text>;
}

const example = (
  <AppearanceProvider>
    <Example />
  </AppearanceProvider>
);

afterEach(() => {
  mockDeviceMode.mockReturnValue('light');
});

describe('AppearanceProvider', () => {
  test.each([
    ['light', lightColors, 'dark'],
    ['dark', darkColors, 'light'],
  ] as const)(
    'A %s device gets matching colors and readable status bar text.',
    async (mode, colors, statusBarStyle) => {
      mockDeviceMode.mockReturnValue(mode);
      await render(example);

      expect(screen.getByText('Example')).toHaveStyle({
        color: colors.foreground,
      });
      expect(jest.mocked(StatusBar).mock.lastCall?.[0]).toEqual({
        style: statusBarStyle,
      });
    }
  );

  test('The light colors are used when the device reports nothing.', async () => {
    mockDeviceMode.mockReturnValue(null);
    await render(example);

    expect(screen.getByText('Example')).toHaveStyle({
      color: lightColors.foreground,
    });
  });
});

describe('useAppearance', () => {
  test('The hook throws a clear error outside AppearanceProvider.', async () => {
    // React also logs errors thrown while rendering
    const logError = jest.spyOn(console, 'error').mockImplementation(() => {});

    await expect(render(<Example />)).rejects.toThrow(
      'useAppearance() must be used inside <AppearanceProvider>'
    );

    logError.mockRestore();
  });
});
