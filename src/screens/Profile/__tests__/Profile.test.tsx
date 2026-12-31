import { render, screen } from '@testing-library/react-native';
import { type ReactNode } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppearanceProvider } from '@/context/AppearanceContext';
import { Profile } from '@/screens/Profile';

function Providers({ children }: { children: ReactNode }) {
  return (
    <SafeAreaProvider
      initialMetrics={{
        frame: { x: 0, y: 0, width: 390, height: 844 },
        insets: { top: 50, right: 0, bottom: 0, left: 0 },
      }}
    >
      <AppearanceProvider>{children}</AppearanceProvider>
    </SafeAreaProvider>
  );
}

describe('Profile', () => {
  test("The page shows its title and the user's name.", async () => {
    await render(<Profile />, { wrapper: Providers });

    expect(screen.getByRole('header', { name: 'Profile' })).toBeOnTheScreen();
    expect(screen.getByText('John Doe')).toBeOnTheScreen();
  });

  test.each([
    ['Height', '6\' 0"'],
    ['Weight', '200.0 lbs'],
    ['Goal Weight', '175.0 lbs'],
  ])(
    '%s appears with its value, and screen readers read them together.',
    async (label, value) => {
      await render(<Profile />, { wrapper: Providers });

      expect(screen.getByText(label)).toBeOnTheScreen();
      expect(screen.getByText(value)).toBeOnTheScreen();
      expect(screen.getByLabelText(`${label}, ${value}`)).toHaveProp(
        'accessible',
        true
      );
    }
  );
});
