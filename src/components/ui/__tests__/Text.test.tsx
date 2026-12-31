import { render, screen } from '@testing-library/react-native';
import { useColorScheme } from 'react-native';

import { Text } from '@/components/ui/Text';
import { fontFamily } from '@/constants/fonts';
import {
  AppearanceProvider,
  darkColors,
  lightColors,
} from '@/context/AppearanceContext';

// React Native's Jest setup already replaces useColorScheme with a mock
const mockDeviceMode = jest.mocked(useColorScheme);

afterEach(() => {
  mockDeviceMode.mockReturnValue('light');
});

describe('Text', () => {
  test.each([
    ['light', lightColors],
    ['dark', darkColors],
  ] as const)(
    'Text uses the body font and the foreground color in %s mode by default.',
    async (mode, colors) => {
      mockDeviceMode.mockReturnValue(mode);
      await render(<Text>Breakfast</Text>, { wrapper: AppearanceProvider });

      expect(screen.getByText('Breakfast')).toHaveStyle({
        fontFamily: fontFamily.body,
        color: colors.foreground,
      });
    }
  );

  test('A custom style changes the color and keeps the default font.', async () => {
    await render(<Text style={{ color: lightColors.accent }}>Breakfast</Text>, {
      wrapper: AppearanceProvider,
    });

    expect(screen.getByText('Breakfast')).toHaveStyle({
      color: lightColors.accent,
      fontFamily: fontFamily.body,
    });
  });

  test('Screen readers can recognize the text as a heading.', async () => {
    await render(<Text accessibilityRole="header">Breakfast</Text>, {
      wrapper: AppearanceProvider,
    });

    expect(screen.getByRole('header', { name: 'Breakfast' })).toBeOnTheScreen();
  });
});
