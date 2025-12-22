import { StyleSheet, View } from "react-native";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useThemeColor } from "@/hooks/use-theme-color";
import { Metric } from "@/types";

interface MetricCardProps {
  metric: Metric;
}

export function MetricCard({ metric }: MetricCardProps) {
  const cardBg = useThemeColor({}, "card");
  const success = useThemeColor({}, "success");
  const error = useThemeColor({}, "error");
  const textSecondary = useThemeColor({}, "textSecondary");

  const getTrendColor = () => {
    if (!metric.trend) return textSecondary;
    return metric.trend === "up" ? success : metric.trend === "down" ? error : textSecondary;
  };

  const getTrendIcon = () => {
    if (!metric.trend) return "";
    return metric.trend === "up" ? "↑" : metric.trend === "down" ? "↓" : "→";
  };

  return (
    <ThemedView style={[styles.card, { backgroundColor: cardBg }]}>
      <ThemedText style={[styles.label, { color: textSecondary }]}>{metric.label}</ThemedText>
      <ThemedText style={styles.value}>{metric.value}</ThemedText>
      {metric.trend && metric.trendValue && (
        <View style={styles.trendContainer}>
          <ThemedText style={[styles.trend, { color: getTrendColor() }]}>
            {getTrendIcon()} {metric.trendValue}
          </ThemedText>
        </View>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 16,
    minWidth: 110,
    gap: 4,
  },
  label: {
    fontSize: 13,
    lineHeight: 17,
  },
  value: {
    fontSize: 28,
    fontWeight: "bold",
    lineHeight: 36,
  },
  trendContainer: {
    marginTop: 4,
  },
  trend: {
    fontSize: 12,
    fontWeight: "600",
    lineHeight: 16,
  },
});
