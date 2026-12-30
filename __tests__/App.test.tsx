import { render, screen } from '@testing-library/react-native';
import { useFonts } from 'expo-font';
import { hide, preventAutoHideAsync } from 'expo-splash-screen';
import { useColorScheme } from 'react-native';

import App from '../App';
import { darkColors, lightColors } from '../src/context/AppearanceContext';

jest.mock('expo-font', () => ({ useFonts: jest.fn() }));
jest.mock('expo-splash-screen', () => ({
  hide: jest.fn(),
  preventAutoHideAsync: jest.fn(),
}));

// React Native's Jest setup already replaces useColorScheme with a mock
const mockDeviceMode = jest.mocked(useColorScheme);
const mockUseFonts = jest.mocked(useFonts);

// This is counted here because App has been imported but not rendered yet
const callsBeforeRender = jest.mocked(preventAutoHideAsync).mock.calls.length;

beforeEach(() => {
  mockUseFonts.mockReturnValue([true, null]);
});

afterEach(() => {
  mockDeviceMode.mockReturnValue('light');
  jest.mocked(hide).mockClear();
});

function expectScreenToUse(colors: typeof lightColors) {
  expect(screen.getByText('Hello, World!')).toHaveStyle({
    color: colors.foreground,
  });
  expect(screen.getByTestId('home-screen')).toHaveStyle({
    backgroundColor: colors.background,
  });
}

describe('App', () => {
  test('The screen matches the device and updates when the device changes.', async () => {
    mockDeviceMode.mockReturnValue('light');
    await render(<App />);
    expectScreenToUse(lightColors);

    mockDeviceMode.mockReturnValue('dark');
    await screen.rerender(<App />);
    expectScreenToUse(darkColors);
  });

  test('The splash screen stays up until the fonts load, then the app appears.', async () => {
    mockUseFonts.mockReturnValue([false, null]);
    await render(<App />);

    expect(callsBeforeRender).toBe(1);
    expect(hide).not.toHaveBeenCalled();
    expect(screen.queryByText('Hello, World!')).toBeNull();

    mockUseFonts.mockReturnValue([true, null]);
    await screen.rerender(<App />);

    expect(screen.getByText('Hello, World!')).toHaveStyle({
      fontFamily: 'HankenGrotesk_400Regular',
    });
    expect(hide).toHaveBeenCalledTimes(1);
  });

  test('The app still opens when the fonts fail to load.', async () => {
    mockUseFonts.mockReturnValue([false, new Error('The font is missing.')]);
    await render(<App />);

    expect(screen.getByText('Hello, World!')).toBeOnTheScreen();
    expect(hide).toHaveBeenCalledTimes(1);
  });
});
