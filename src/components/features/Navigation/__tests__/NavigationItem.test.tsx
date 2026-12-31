import { render, screen } from '@testing-library/react-native';
import House from 'lucide-react-native/icons/house';
import { StyleSheet } from 'react-native';

import { NavigationItem } from '@/components/features/Navigation/NavigationItem';
import { AppearanceProvider } from '@/context/AppearanceContext';

describe('NavigationItem', () => {
  test('A selected tab looks different from an unselected one.', async () => {
    await render(
      <>
        <NavigationItem label="Home" icon={House} isFocused />
        <NavigationItem label="Diary" icon={House} isFocused={false} />
      </>,
      { wrapper: AppearanceProvider }
    );

    const selectedStyle = StyleSheet.flatten(
      screen.getByText('Home').props.style
    );
    const unselectedStyle = StyleSheet.flatten(
      screen.getByText('Diary').props.style
    );

    expect(selectedStyle).not.toEqual(unselectedStyle);
  });

  test.each([true, false])(
    'Screen readers announce the name of the tab, and that selected is %s.',
    async (isFocused) => {
      await render(
        <NavigationItem label="Home" icon={House} isFocused={isFocused} />,
        { wrapper: AppearanceProvider }
      );

      expect(
        screen.getByRole('tab', { name: 'Home', selected: isFocused })
      ).toBeOnTheScreen();
    }
  );
});
