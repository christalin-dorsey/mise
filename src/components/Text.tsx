import {
  Text as NativeText,
  type TextProps as NativeTextProps,
  type TextStyle,
} from 'react-native';

import { fontFamily } from '../constants/fonts';
import { useAppearance } from '../context/AppearanceContext';

const displayVariants = {
  body: { fontFamily: fontFamily.body, fontSize: 16, lineHeight: 22 },
} satisfies Record<string, TextStyle>;

type TextProps = NativeTextProps & {
  variant?: keyof typeof displayVariants;
};

export function Text({ style, variant = 'body', ...props }: TextProps) {
  const { appearanceColors } = useAppearance();

  return (
    <NativeText
      style={[
        displayVariants[variant],
        { color: appearanceColors.foreground },
        style,
      ]}
      {...props}
    />
  );
}
