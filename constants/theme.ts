/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from "react-native";

const tintColorLight = "#0A84FF";
const tintColorDark = "#0A84FF";

export const Colors = {
  light: {
    text: "#000000",
    textSecondary: "#6C6C70",
    textTertiary: "#AEAEB2",
    background: "#FFFFFF",
    card: "#F2F2F7",
    elevated: "#FFFFFF",
    tint: tintColorLight,
    icon: "#6C6C70",
    tabIconDefault: "#6C6C70",
    tabIconSelected: tintColorLight,
    success: "#30D158",
    warning: "#FFB800",
    error: "#FF453A",
    cyan: "#64D2FF",
  },
  dark: {
    text: "#FFFFFF",
    textSecondary: "#98989D",
    textTertiary: "#636366",
    background: "#000000",
    card: "#1C1C1E",
    elevated: "#2C2C2E",
    tint: tintColorDark,
    icon: "#98989D",
    tabIconDefault: "#98989D",
    tabIconSelected: tintColorDark,
    success: "#30D158",
    warning: "#FFB800",
    error: "#FF453A",
    cyan: "#64D2FF",
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: "system-ui",
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
