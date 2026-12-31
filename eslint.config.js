// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const prettierPlugin = require('eslint-plugin-prettier/recommended');

module.exports = defineConfig([
  expoConfig,
  prettierPlugin,
  {
    ignores: ['dist/*'],
  },
  {
    rules: {
      // Folders can only be imported through their index.ts
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '..',
                '../*',
                '@/screens/*/*',
                '@/components/features/*/*',
                '@/components/ui/*/*',
                './*/*',
              ],
              message:
                "Use an absolute path to the folder's index file instead of its internal files.",
            },
          ],
        },
      ],
    },
  },
]);
