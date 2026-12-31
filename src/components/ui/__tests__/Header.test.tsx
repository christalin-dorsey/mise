import { render, screen } from '@testing-library/react-native';
import { type ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { Header } from '@/components/ui/Header';
import { Text } from '@/components/ui/Text';
import { AppearanceProvider } from '@/context/AppearanceContext';

const statusBarHeight = 50;

function Providers({ children }: { children: ReactNode }) {
  return (
    <SafeAreaProvider
      initialMetrics={{
        frame: { x: 0, y: 0, width: 390, height: 844 },
        insets: { top: statusBarHeight, right: 0, bottom: 0, left: 0 },
      }}
    >
      <AppearanceProvider>{children}</AppearanceProvider>
    </SafeAreaProvider>
  );
}

describe('Header', () => {
  test('Screen readers can recognize the title as a heading.', async () => {
    await render(<Header title="Meals" />, { wrapper: Providers });

    expect(screen.getByRole('header', { name: 'Meals' })).toBeOnTheScreen();
  });

  test('Anything placed inside the header appears with the title.', async () => {
    await render(
      <Header title="Meals">
        <Text>Breakfast</Text>
      </Header>,
      { wrapper: Providers }
    );

    expect(screen.getByRole('header', { name: 'Meals' })).toBeOnTheScreen();
    expect(screen.getByText('Breakfast')).toBeOnTheScreen();
  });

  test('The title starts below the status bar.', async () => {
    await render(<Header title="Meals" />, { wrapper: Providers });

    const { paddingTop } = StyleSheet.flatten(
      screen.getByTestId('header').props.style
    );

    expect(paddingTop).toBeGreaterThan(statusBarHeight);
  });
});
