import { StyleSheet, View } from "react-native";
import { ThemedText } from "@/components/themed-text";
import { useThemeColor } from "@/hooks/use-theme-color";
import { AgentStatus, ProjectStatus } from "@/types";

type BadgeStatus = AgentStatus | ProjectStatus | "success" | "warning" | "error" | "info";

interface StatusBadgeProps {
  status: BadgeStatus;
  size?: "small" | "medium";
}

export function StatusBadge({ status, size = "medium" }: StatusBadgeProps) {
  const success = useThemeColor({}, "success");
  const warning = useThemeColor({}, "warning");
  const error = useThemeColor({}, "error");
  const cyan = useThemeColor({}, "cyan");
  const tint = useThemeColor({}, "tint");

  const getStatusConfig = (status: BadgeStatus) => {
    switch (status) {
      case "active":
      case "deployed":
      case "success":
        return { color: success, label: status === "active" ? "Active" : status === "deployed" ? "Deployed" : "Success" };
      case "idle":
      case "planning":
        return { color: cyan, label: status === "idle" ? "Idle" : "Planning" };
      case "error":
      case "failed":
        return { color: error, label: status === "error" ? "Error" : "Failed" };
      case "training":
      case "generating":
        return { color: warning, label: status === "training" ? "Training" : "Generating" };
      case "deploying":
        return { color: tint, label: "Deploying" };
      case "warning":
        return { color: warning, label: "Warning" };
      case "info":
        return { color: tint, label: "Info" };
      default:
        return { color: cyan, label: status };
    }
  };

  const config = getStatusConfig(status);
  const isSmall = size === "small";

  return (
    <View style={[styles.badge, { backgroundColor: config.color + "20" }, isSmall && styles.badgeSmall]}>
      <View style={[styles.dot, { backgroundColor: config.color }, isSmall && styles.dotSmall]} />
      <ThemedText style={[styles.text, { color: config.color }, isSmall && styles.textSmall]}>
        {config.label}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 6,
  },
  badgeSmall: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  dotSmall: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  text: {
    fontSize: 13,
    fontWeight: "600",
  },
  textSmall: {
    fontSize: 11,
  },
});
