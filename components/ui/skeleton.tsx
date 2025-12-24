import { useEffect } from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from "react-native-reanimated";
import { useThemeColor } from "@/hooks/use-theme-color";

interface SkeletonProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: ViewStyle;
}

/**
 * Animated loading skeleton component
 */
export function Skeleton({ width = "100%", height = 20, borderRadius = 8, style }: SkeletonProps) {
  const opacity = useSharedValue(0.3);
  const cardBg = useThemeColor({}, "card");

  useEffect(() => {
    opacity.value = withRepeat(
      withTiming(1, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <View style={{ width, height } as ViewStyle}>
      <Animated.View
        style={[
          animatedStyle,
          {
            width: "100%",
            height: "100%",
            borderRadius,
            backgroundColor: cardBg,
          },
          style,
        ]}
      />
    </View>
  );
}

/**
 * Skeleton card for list items
 */
export function SkeletonCard() {
  const cardBg = useThemeColor({}, "card");

  return (
    <View style={[styles.card, { backgroundColor: cardBg }]}>
      <View style={styles.cardHeader}>
        <Skeleton width={120} height={24} />
        <Skeleton width={60} height={20} />
      </View>
      <Skeleton width="100%" height={16} style={{ marginTop: 8 }} />
      <Skeleton width="80%" height={16} style={{ marginTop: 4 }} />
      <View style={styles.cardFooter}>
        <Skeleton width={80} height={16} />
        <Skeleton width={80} height={16} />
      </View>
    </View>
  );
}

/**
 * Skeleton for agent/team member item
 */
export function SkeletonListItem() {
  const cardBg = useThemeColor({}, "card");

  return (
    <View style={[styles.listItem, { backgroundColor: cardBg }]}>
      <Skeleton width={48} height={48} borderRadius={24} />
      <View style={styles.listItemContent}>
        <Skeleton width={120} height={18} />
        <Skeleton width={80} height={14} style={{ marginTop: 4 }} />
      </View>
      <Skeleton width={60} height={24} borderRadius={12} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    gap: 12,
  },
  listItemContent: {
    flex: 1,
  },
});
