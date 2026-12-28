# Mise

A free, open-source nutrition app made using [Expo](https://expo.dev) for Android and iOS devices.

> **Status:** Mise is in early development, and its features are not available yet.

## Why Mise?

Most nutrition apps let you save a recipe once, then log it by entering how many portions you had. If you also plan your meals, though, you still choose each meal twice: once when you add it to your plan, and again when you find it in the app and log it.

In Mise, your meal plan is also your food log. If you plan chicken cacciatore for Friday's dinner, its portions and nutrition information are already filled in. Once you've eaten it, all you need to do is confirm it. Your plans, recipes, and logs all stay on your device, so you can start using Mise without creating an account.

## How Will It Work?

1. **Set** your daily calorie and macro goals.
2. **Create** recipes from the ingredients you cook with, and Mise calculates their nutrition information using [USDA FoodData Central](https://fdc.nal.usda.gov).
3. **Plan** your meals for the days ahead.
4. **Confirm** each meal as you eat it, or adjust the portion.
5. **Rearrange** meals when plans change. If you decide to eat out tonight, move dinner to tomorrow and log what you ate instead.

## Roadmap

### Core

- [ ] Daily calorie and macro goals (protein, carbs, and fat)
- [ ] Food search using [USDA FoodData Central](https://fdc.nal.usda.gov)
- [ ] Custom recipes with calculated nutrition information
- [ ] Daily meal planning
- [ ] One-tap logging of planned meals
- [ ] Moving, swapping, and skipping planned meals
- [ ] Portion adjustments
- [ ] Logging for unplanned food
- [ ] History of past days

### Prep Mode

- [ ] Batch cooking with nutrition information per portion
- [ ] Portions scheduled across the week

### Groceries

- [ ] Shopping list generated from the week's plan

### Release

- [ ] Personal trial of the finished app
- [ ] Prepare for public release

### Future

- [ ] Optional accounts and cloud sync

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) 22.13+
- One of the following to run the app:
  - [Android Emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
  - [iOS Simulator](https://docs.expo.dev/workflow/ios-simulator/) (macOS only)
  - Device with [Expo Go](https://expo.dev/go)

### Installation

```bash
npm install
npm start
```

## License

Released under the MIT License. See [LICENSE](LICENSE).
