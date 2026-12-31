import { userEvent } from '@testing-library/react-native';
import { renderRouter, screen, testRouter } from 'expo-router/testing-library';

jest.mock('expo-font', () => ({ useFonts: () => [true, null] }));

function expectSelectedTab(name: string) {
  const selectedTabs = screen.getAllByRole('tab', { selected: true });

  expect(selectedTabs).toHaveLength(1);
  expect(selectedTabs[0]).toHaveAccessibleName(name);
}

describe('Navigation', () => {
  test('The app opens on Home, with no empty page to go back to.', async () => {
    await renderRouter('./src/app');

    expect(screen).toHavePathname('/home');
    expect(testRouter.canGoBack()).toBe(false);
  });

  test('Screen readers can recognize the name of the page as a heading.', async () => {
    await renderRouter('./src/app', { initialUrl: '/home' });

    expect(screen.getByRole('header', { name: 'Home' })).toBeOnTheScreen();
  });

  test('The tab bar shows two tabs on each side of the Log Entry button.', async () => {
    await renderRouter('./src/app');

    const items = screen.getAllByRole(/^(tab|button)$/);

    expect(items).toHaveLength(5);
    ['Home', 'Diary', 'Log Entry', 'Meals', 'Profile'].forEach((name, index) =>
      expect(items[index]).toHaveAccessibleName(name)
    );
    expect(items[2]).toHaveProp('accessibilityRole', 'button');
  });

  test.each([
    ['Diary', '/diary'],
    ['Meals', '/meals'],
    ['Profile', '/profile'],
  ])(
    'Pressing %s opens its page, and going back returns to Home.',
    async (name, pathname) => {
      const user = userEvent.setup();
      await renderRouter('./src/app');
      expectSelectedTab('Home');

      await user.press(screen.getByRole('tab', { name }));

      expect(screen).toHavePathname(pathname);
      expect(screen.getByRole('header', { name })).toBeOnTheScreen();
      expectSelectedTab(name);

      await testRouter.back('/home');

      expectSelectedTab('Home');
      expect(testRouter.canGoBack()).toBe(false);
    }
  );

  test('Pressing Log Entry stays on the same page and tab.', async () => {
    const user = userEvent.setup();
    await renderRouter('./src/app', { initialUrl: '/diary' });

    await user.press(screen.getByRole('button', { name: 'Log Entry' }));

    expect(screen).toHavePathname('/diary');
    expectSelectedTab('Diary');
  });
});
