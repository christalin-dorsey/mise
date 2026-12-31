import { renderRouter, screen, testRouter } from 'expo-router/testing-library';

jest.mock('expo-font', () => ({ useFonts: () => [true, null] }));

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
});
