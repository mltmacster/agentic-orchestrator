import { Pressable, PressableProps, StyleProp, ViewStyle } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { haptics } from "@/lib/haptics";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface HapticPressableProps extends PressableProps {
  hapticType?: "light" | "medium" | "heavy" | "selection";
  scaleEffect?: boolean;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

/**
 * Enhanced Pressable component with haptic feedback and scale animation
 */
export function HapticPressable({
  hapticType = "light",
  scaleEffect = true,
  onPress,
  children,
  style,
  ...props
}: HapticPressableProps) {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const handlePressIn = () => {
    if (scaleEffect) {
      scale.value = withSpring(0.96, { damping: 15, stiffness: 300 });
      opacity.value = withTiming(0.8, { duration: 100 });
    }
  };

  const handlePressOut = () => {
    if (scaleEffect) {
      scale.value = withSpring(1, { damping: 15, stiffness: 300 });
      opacity.value = withTiming(1, { duration: 100 });
    }
  };

  const handlePress = (event: any) => {
    // Trigger haptic feedback
    switch (hapticType) {
      case "light":
        haptics.light();
        break;
      case "medium":
        haptics.medium();
        break;
      case "heavy":
        haptics.heavy();
        break;
      case "selection":
        haptics.selection();
        break;
    }

    // Call original onPress
    onPress?.(event);
  };

  return (
    <AnimatedPressable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={handlePress}
      style={[style, animatedStyle]}
      {...props}
    >
      {children}
    </AnimatedPressable>
  );
}
