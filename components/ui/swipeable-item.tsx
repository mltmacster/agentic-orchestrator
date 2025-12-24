import { ReactNode } from "react";
import { StyleSheet, View, Pressable, Animated } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { runOnJS, useSharedValue, useAnimatedStyle, withSpring } from "react-native-reanimated";
import { ThemedText } from "@/components/themed-text";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useThemeColor } from "@/hooks/use-theme-color";
import { haptics } from "@/lib/haptics";

interface SwipeableItemProps {
  children: ReactNode;
  onDelete?: () => void;
  onEdit?: () => void;
  deleteLabel?: string;
  editLabel?: string;
}

const SWIPE_THRESHOLD = 80;
const ACTION_WIDTH = 80;

/**
 * Swipeable list item component with delete and edit actions
 */
export function SwipeableItem({
  children,
  onDelete,
  onEdit,
  deleteLabel = "Delete",
  editLabel = "Edit",
}: SwipeableItemProps) {
  const translateX = useSharedValue(0);
  const textSecondary = useThemeColor({}, "textSecondary");

  const panGesture = Gesture.Pan()
    .activeOffsetX([-10, 10])
    .onUpdate((event) => {
      // Only allow left swipe (negative translation)
      if (event.translationX < 0) {
        const maxSwipe = onEdit ? -ACTION_WIDTH * 2 : -ACTION_WIDTH;
        translateX.value = Math.max(maxSwipe, event.translationX);
      } else if (event.translationX > 0 && translateX.value < 0) {
        // Allow swiping back to close
        translateX.value = Math.min(0, translateX.value + event.translationX);
      }
    })
    .onEnd((event) => {
      if (translateX.value < -SWIPE_THRESHOLD) {
        // Keep actions visible
        const targetPosition = onEdit ? -ACTION_WIDTH * 2 : -ACTION_WIDTH;
        translateX.value = withSpring(targetPosition, { damping: 20, stiffness: 300 });
        runOnJS(haptics.light)();
      } else {
        // Close actions
        translateX.value = withSpring(0, { damping: 20, stiffness: 300 });
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const handleDelete = () => {
    haptics.heavy();
    translateX.value = withSpring(0, { damping: 20, stiffness: 300 });
    onDelete?.();
  };

  const handleEdit = () => {
    haptics.medium();
    translateX.value = withSpring(0, { damping: 20, stiffness: 300 });
    onEdit?.();
  };

  return (
    <View style={styles.container}>
      {/* Action buttons (behind the content) */}
      <View style={styles.actionsContainer}>
        {onEdit && (
          <Pressable onPress={handleEdit} style={[styles.actionButton, styles.editButton]}>
            <IconSymbol name="pencil" size={20} color="#FFFFFF" />
            <ThemedText style={styles.actionText}>{editLabel}</ThemedText>
          </Pressable>
        )}
        {onDelete && (
          <Pressable onPress={handleDelete} style={[styles.actionButton, styles.deleteButton]}>
            <IconSymbol name="trash.fill" size={20} color="#FFFFFF" />
            <ThemedText style={styles.actionText}>{deleteLabel}</ThemedText>
          </Pressable>
        )}
      </View>

      {/* Swipeable content */}
      <GestureDetector gesture={panGesture}>
        <Animated.View style={[styles.content, animatedStyle]}>{children}</Animated.View>
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
    overflow: "hidden",
  },
  actionsContainer: {
    position: "absolute",
    right: 0,
    top: 0,
    bottom: 0,
    flexDirection: "row",
  },
  actionButton: {
    width: ACTION_WIDTH,
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
  },
  editButton: {
    backgroundColor: "#0A84FF",
  },
  deleteButton: {
    backgroundColor: "#FF453A",
  },
  actionText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
    lineHeight: 16,
  },
  content: {
    backgroundColor: "transparent",
  },
});
