# Mise

A free, open-source nutrition app made using [Expo](https://expo.dev) for Android and iOS devices. To learn what Mise does and what's planned, see the [README](README.md).

## How We Work

Mise is built in small steps, and each one is reviewed and understood before the next begins. We write a spec before building a feature, and a failing test before writing its code.

This project uses [agent-skills](https://github.com/addyosmani/agent-skills) by Addy Osmani throughout development. Its commands cover each stage below, but only the user can run them. If the user asks for a stage in their own words, use the matching skill from agent-skills instead. If the plugin isn't installed, let the user know and follow the same stages.

### New Features and Major Changes

1. **Refine** the idea if it's still unclear, using the `interview-me` and `idea-refine` skills.
2. **Spec** what we're building with `/agent-skills:spec`, then wait for approval.
3. **Plan** the work as small tasks with `/agent-skills:plan`, then wait for approval.
4. **Build** one task with `/agent-skills:build`, then run the checks, explain what changed and why, and wait for approval. Repeat until the plan is done.
5. **Review** the finished feature with a code review subagent, then wait for approval before creating a pull request.

`/agent-skills:build` normally commits on its own. In this project, show the drafted commit and wait for approval first. Avoid `/agent-skills:build auto`, since it skips the pause between tasks.

### Smaller Changes

Not every change needs a spec:

- **Bug fixes and small behavior changes** start with a failing test, using `/agent-skills:test`.
- **Changes that don't affect behavior**, like styling, copy, config, or docs, only need the relevant checks.

Either way, explain the change and wait for approval before committing. If a small change turns out to need a design decision, pause and suggest a spec.

### Commits

Draft commits using the `git-workflow-and-versioning` skill, and only commit once the user approves. Never push or merge unless asked.

### Pull Requests

Before creating a pull request, make sure that:

- ESLint finishes without any linting errors
- TypeScript compiles without any type errors
- Jest runs without any failing tests
- Expo bundles the app for Android and iOS without any errors

Fix the cause of a failure instead of skipping tests or turning off rules. The commands for each check are listed under [Commands](#commands).

Once those checks pass, have the `agent-skills:code-reviewer` subagent review all of the changes using the `code-review-and-quality` skill. Share its findings and wait for approval before fixing anything or creating the pull request.

## Code Quality

### Writing Code

- **Simplicity:** Build only what the current task needs.
- **Imports:** Use `@/` for files in `src`, unless the file is a sibling. Import each icon from its own path, such as `lucide-react-native/icons/house`.
- **Types:** Avoid `any`, `@ts-ignore`, and comments that disable lint rules.
- **Naming:** Keep original names when destructuring. Only rename a property when its name conflicts with another one in scope.

### Organizing Files

- **Routes:** Only put routes and layouts in `src/app`, since Expo Router turns every file there into a route.
- **Screens:** Keep screens in `src/screens`, and have each route import its screen from there.
- **Calculations:** Keep calculations in plain functions outside of components so they're easy to test.

### Testing and Accessibility

- **Accessibility:** Make sure every screen can be used with a screen reader, with a clear label on each button, input, and other control.
- **Tests:** Test screens and components the way someone would use them. When the logic is complex, test how it works internally too, including edge cases.

## Tech Stack

| Tool                                                                                      | What It Does                                                 |
| ----------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| [Expo](https://expo.dev)                                                                  | Builds and runs the app on Android and iOS.                  |
| [Expo Router](https://docs.expo.dev/router/introduction/)                                 | Handles navigation by turning files into routes.             |
| [Jest](https://jestjs.io)                                                                 | Runs the tests.                                              |
| [Lucide](https://lucide.dev)                                                              | Provides the icons.                                          |
| [React Native](https://reactnative.dev)                                                   | Provides the native components that make up each screen.     |
| [React Native Testing Library](https://callstack.github.io/react-native-testing-library/) | Renders components in tests and simulates user interactions. |
| [TypeScript](https://www.typescriptlang.org)                                              | Catches type errors before the app runs.                     |

### Adding Dependencies

Always ask before adding a dependency, and explain why it's needed. Once it's approved, install it with `expo install` so its version works with our Expo SDK:

```bash
npx expo install <package>
npx expo install <package> -- --save-dev    # Development only
```

## Data

- Plans, recipes, and logs stay on the user's device, and Mise works without an account.
- The food search uses the live [USDA FoodData Central](https://fdc.nal.usda.gov) API. Once someone uses a food, its nutrition information is saved on their device. That way, their meals still work offline, and past logs don't change when the USDA updates its data.
- The USDA API key belongs in `.env.local` and should never be committed.

## Commands

| Command                                             | What It Does                                     |
| --------------------------------------------------- | ------------------------------------------------ |
| `npm start`                                         | Starts the development server.                   |
| `npm test`                                          | Runs tests once with coverage.                   |
| `npm run test:watch`                                | Runs tests as you code and never exits.          |
| `npx tsc --noEmit`                                  | Checks for type errors.                          |
| `npm run lint`                                      | Checks for linting errors.                       |
| `npx expo export --platform android --platform ios` | Checks that the app bundles for Android and iOS. |
