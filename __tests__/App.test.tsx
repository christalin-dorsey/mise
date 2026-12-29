import { render, screen } from '@testing-library/react-native';
import { useColorScheme } from 'react-native';

import App from '../App';
import { darkColors, lightColors } from '../src/context/AppearanceContext';

// React Native's Jest setup already replaces useColorScheme with a mock
const mockDeviceMode = jest.mocked(useColorScheme);

afterEach(() => {
  mockDeviceMode.mockReturnValue('light');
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
});
