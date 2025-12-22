import { useEffect, useState } from "react";
import {
  StyleSheet,
  ScrollView,
  View,
  Pressable,
  RefreshControl,
  ActivityIndicator,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { StatusBadge } from "@/components/ui/status-badge";
import { MetricCard } from "@/components/ui/metric-card";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useThemeColor } from "@/hooks/use-theme-color";
import { storage } from "@/lib/storage";
import { Agent, Activity, Metric } from "@/types";

export default function DashboardScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [agents, setAgents] = useState<Agent[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const cardBg = useThemeColor({}, "card");
  const tint = useThemeColor({}, "tint");
  const textSecondary = useThemeColor({}, "textSecondary");

  const loadData = async () => {
    try {
      await storage.initialize();
      const [agentsData, activitiesData] = await Promise.all([
        storage.getAgents(),
        storage.getActivities(),
      ]);
      setAgents(agentsData);
      setActivities(activitiesData.slice(0, 10));
    } catch (error) {
      console.error("Failed to load dashboard data:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  const metrics: Metric[] = [
    {
      label: "Active Agents",
      value: agents.filter((a) => a.status === "active").length,
      trend: "up",
      trendValue: "+2",
    },
    {
      label: "Total Tasks",
      value: agents.reduce((sum, a) => sum + a.tasksCompleted, 0),
      trend: "up",
      trendValue: "+47",
    },
    {
      label: "Success Rate",
      value: `${Math.round(agents.reduce((sum, a) => sum + a.successRate, 0) / agents.length)}%`,
      trend: "stable",
      trendValue: "0.2%",
    },
  ];

  const activeAgents = agents.filter((a) => a.status === "active");

  if (loading) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={tint} />
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: Math.max(insets.top, 20) + 16,
            paddingBottom: Math.max(insets.bottom, 20) + 16,
          },
        ]}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {/* Header */}
        <View style={styles.header}>
          <ThemedText type="title">Dashboard</ThemedText>
          <Pressable onPress={() => router.push("/notifications" as any)}>
            <IconSymbol name="bell.fill" size={24} color={textSecondary} />
          </Pressable>
        </View>

        {/* Metrics */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.metricsScroll}
          contentContainerStyle={styles.metricsContent}
        >
          {metrics.map((metric, index) => (
            <MetricCard key={index} metric={metric} />
          ))}
        </ScrollView>

        {/* Active Agents */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <ThemedText type="subtitle">Active Agents</ThemedText>
            <Pressable onPress={() => router.push("/agents" as any)}>
              <ThemedText style={[styles.seeAll, { color: tint }]}>See All</ThemedText>
            </Pressable>
          </View>

          {activeAgents.length === 0 ? (
            <ThemedView style={[styles.emptyCard, { backgroundColor: cardBg }]}>
              <ThemedText style={{ color: textSecondary }}>No active agents</ThemedText>
            </ThemedView>
          ) : (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.agentsContent}
            >
              {activeAgents.map((agent) => (
                <Pressable
                  key={agent.id}
                  onPress={() => router.push(`/agent/${agent.id}` as any)}
                  style={({ pressed }) => [
                    styles.agentCard,
                    { backgroundColor: cardBg },
                    pressed && styles.pressed,
                  ]}
                >
                  <View style={styles.agentHeader}>
                    <ThemedText type="defaultSemiBold" numberOfLines={1}>
                      {agent.name}
                    </ThemedText>
                    <StatusBadge status={agent.status} size="small" />
                  </View>
                  <ThemedText
                    style={[styles.agentTask, { color: textSecondary }]}
                    numberOfLines={2}
                  >
                    {agent.currentTask || "No active task"}
                  </ThemedText>
                  <View style={styles.agentStats}>
                    <ThemedText style={[styles.stat, { color: textSecondary }]}>
                      {agent.tasksCompleted} tasks
                    </ThemedText>
                    <ThemedText style={[styles.stat, { color: textSecondary }]}>
                      {agent.successRate}% success
                    </ThemedText>
                  </View>
                </Pressable>
              ))}
            </ScrollView>
          )}
        </View>

        {/* Recent Activity */}
        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Recent Activity
          </ThemedText>

          {activities.map((activity) => (
            <ThemedView
              key={activity.id}
              style={[styles.activityCard, { backgroundColor: cardBg }]}
            >
              <View style={styles.activityHeader}>
                <StatusBadge status={activity.status} size="small" />
                <ThemedText style={[styles.timestamp, { color: textSecondary }]}>
                  {formatTimestamp(activity.timestamp)}
                </ThemedText>
              </View>
              <ThemedText type="defaultSemiBold" style={styles.activityTitle}>
                {activity.title}
              </ThemedText>
              <ThemedText style={[styles.activityDesc, { color: textSecondary }]}>
                {activity.description}
              </ThemedText>
            </ThemedView>
          ))}
        </View>
      </ScrollView>

      {/* Floating Action Button */}
      <Pressable
        style={[styles.fab, { backgroundColor: tint }]}
        onPress={() => router.push("/create-agent" as any)}
      >
        <IconSymbol name="plus" size={28} color="#FFFFFF" />
      </Pressable>
    </ThemedView>
  );
}

function formatTimestamp(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - new Date(date).getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  return `${days}d ago`;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  metricsScroll: {
    marginBottom: 32,
  },
  metricsContent: {
    gap: 12,
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  seeAll: {
    fontSize: 15,
    fontWeight: "600",
  },
  agentsContent: {
    gap: 12,
  },
  agentCard: {
    width: 240,
    padding: 16,
    borderRadius: 16,
    gap: 8,
  },
  pressed: {
    opacity: 0.7,
  },
  agentHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  agentTask: {
    fontSize: 14,
    lineHeight: 20,
    minHeight: 40,
  },
  agentStats: {
    flexDirection: "row",
    gap: 12,
    marginTop: 4,
  },
  stat: {
    fontSize: 12,
    lineHeight: 16,
  },
  activityCard: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    gap: 8,
  },
  activityHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  timestamp: {
    fontSize: 12,
    lineHeight: 16,
  },
  activityTitle: {
    fontSize: 15,
    lineHeight: 20,
  },
  activityDesc: {
    fontSize: 14,
    lineHeight: 20,
  },
  emptyCard: {
    padding: 32,
    borderRadius: 16,
    alignItems: "center",
  },
  fab: {
    position: "absolute",
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});
