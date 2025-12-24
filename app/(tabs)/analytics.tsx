import { useEffect, useState } from "react";
import {
  StyleSheet,
  ScrollView,
  View,
  Pressable,
  RefreshControl,
  ActivityIndicator,
  Dimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { MetricCard } from "@/components/ui/metric-card";
import { useThemeColor } from "@/hooks/use-theme-color";
import { storage } from "@/lib/storage";
import { exportUtils } from "@/lib/export";
import { haptics } from "@/lib/haptics";
import { Agent, Project, Metric, Team } from "@/types";
import { Alert } from "react-native";

const { width } = Dimensions.get("window");

export default function AnalyticsScreen() {
  const insets = useSafeAreaInsets();
  const [agents, setAgents] = useState<Agent[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const cardBg = useThemeColor({}, "card");
  const tint = useThemeColor({}, "tint");
  const textSecondary = useThemeColor({}, "textSecondary");
  const success = useThemeColor({}, "success");

  const loadData = async () => {
    try {
      const [agentsData, projectsData, teamsData] = await Promise.all([
        storage.getAgents(),
        storage.getProjects(),
        storage.getTeams(),
      ]);
      setAgents(agentsData);
      setProjects(projectsData);
      setTeams(teamsData);
    } catch (error) {
      console.error("Failed to load analytics data:", error);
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

  const handleExportAnalytics = async () => {
    try {
      haptics.light();
      const csv = exportUtils.analyticsToCSV({
        totalAgents: agents.length,
        activeAgents: agents.filter((a) => a.status === "active").length,
        totalTeams: teams.length,
        totalProjects: projects.length,
        avgSuccessRate: agents.reduce((sum, a) => sum + a.successRate, 0) / agents.length || 0,
        avgEfficiency: teams.reduce((sum, t) => sum + t.successRate, 0) / teams.length || 0,
        avgQualityScore: projects.reduce((sum, p) => sum + p.qualityScore, 0) / projects.length || 0,
      });
      await exportUtils.exportAndShare(
        `analytics_summary_${new Date().toISOString().split("T")[0]}.csv`,
        csv
      );
      haptics.success();
    } catch (error) {
      Alert.alert("Export Failed", "Could not export analytics data");
      haptics.error();
    }
  };

  // Calculate metrics
  const totalTasks = agents.reduce((sum, a) => sum + a.tasksCompleted, 0);
  const avgSuccessRate = agents.length > 0
    ? Math.round(agents.reduce((sum, a) => sum + a.successRate, 0) / agents.length)
    : 0;
  const deployedProjects = projects.filter(p => p.status === "deployed").length;
  const avgQuality = projects.length > 0
    ? Math.round(projects.reduce((sum, p) => sum + p.qualityScore, 0) / projects.length)
    : 0;

  const metrics: Metric[] = [
    {
      label: "Total Tasks",
      value: totalTasks,
      trend: "up",
      trendValue: "+12%",
    },
    {
      label: "Success Rate",
      value: `${avgSuccessRate}%`,
      trend: "up",
      trendValue: "+2.3%",
    },
    {
      label: "Deployed Apps",
      value: deployedProjects,
      trend: "up",
      trendValue: `+${deployedProjects}`,
    },
    {
      label: "Avg Quality",
      value: `${avgQuality}%`,
      trend: "stable",
      trendValue: "0.5%",
    },
  ];

  // Top performing agents
  const topAgents = [...agents]
    .sort((a, b) => b.successRate - a.successRate)
    .slice(0, 5);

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
          <ThemedText type="title">Analytics</ThemedText>
          <Pressable
            onPress={handleExportAnalytics}
            style={[styles.exportButton, { backgroundColor: tint }]}
          >
            <ThemedText style={styles.exportButtonText}>Export CSV</ThemedText>
          </Pressable>
        </View>

        {/* Key Metrics */}
        <View style={styles.metricsGrid}>
          {metrics.map((metric, index) => (
            <View key={index} style={styles.metricWrapper}>
              <MetricCard metric={metric} />
            </View>
          ))}
        </View>

        {/* Agent Performance Leaderboard */}
        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Top Performing Agents
          </ThemedText>

          {topAgents.length === 0 ? (
            <ThemedView style={[styles.emptyCard, { backgroundColor: cardBg }]}>
              <ThemedText style={{ color: textSecondary }}>No agent data available</ThemedText>
            </ThemedView>
          ) : (
            topAgents.map((agent, index) => (
              <ThemedView
                key={agent.id}
                style={[styles.leaderboardCard, { backgroundColor: cardBg }]}
              >
                <View style={styles.rankBadge}>
                  <ThemedText style={styles.rankText}>#{index + 1}</ThemedText>
                </View>
                <View style={styles.agentLeaderboardInfo}>
                  <ThemedText type="defaultSemiBold">{agent.name}</ThemedText>
                  <ThemedText style={[styles.agentType, { color: textSecondary }]}>
                    {agent.type.charAt(0).toUpperCase() + agent.type.slice(1)}
                  </ThemedText>
                </View>
                <View style={styles.leaderboardStats}>
                  <View style={styles.leaderboardStat}>
                    <ThemedText style={[styles.successRate, { color: success }]}>
                      {agent.successRate}%
                    </ThemedText>
                    <ThemedText style={[styles.statLabel, { color: textSecondary }]}>
                      Success
                    </ThemedText>
                  </View>
                  <View style={styles.leaderboardStat}>
                    <ThemedText style={styles.tasksCount}>{agent.tasksCompleted}</ThemedText>
                    <ThemedText style={[styles.statLabel, { color: textSecondary }]}>
                      Tasks
                    </ThemedText>
                  </View>
                </View>
              </ThemedView>
            ))
          )}
        </View>

        {/* Project Status Overview */}
        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Project Status Overview
          </ThemedText>

          <ThemedView style={[styles.statusCard, { backgroundColor: cardBg }]}>
            <View style={styles.statusRow}>
              <View style={styles.statusItem}>
                <View style={[styles.statusDot, { backgroundColor: tint }]} />
                <ThemedText style={styles.statusLabel}>Planning</ThemedText>
              </View>
              <ThemedText style={styles.statusValue}>
                {projects.filter(p => p.status === "planning").length}
              </ThemedText>
            </View>

            <View style={styles.statusRow}>
              <View style={styles.statusItem}>
                <View style={[styles.statusDot, { backgroundColor: "#FFB800" }]} />
                <ThemedText style={styles.statusLabel}>Generating</ThemedText>
              </View>
              <ThemedText style={styles.statusValue}>
                {projects.filter(p => p.status === "generating").length}
              </ThemedText>
            </View>

            <View style={styles.statusRow}>
              <View style={styles.statusItem}>
                <View style={[styles.statusDot, { backgroundColor: "#64D2FF" }]} />
                <ThemedText style={styles.statusLabel}>Deploying</ThemedText>
              </View>
              <ThemedText style={styles.statusValue}>
                {projects.filter(p => p.status === "deploying").length}
              </ThemedText>
            </View>

            <View style={styles.statusRow}>
              <View style={styles.statusItem}>
                <View style={[styles.statusDot, { backgroundColor: success }]} />
                <ThemedText style={styles.statusLabel}>Deployed</ThemedText>
              </View>
              <ThemedText style={styles.statusValue}>
                {projects.filter(p => p.status === "deployed").length}
              </ThemedText>
            </View>

            <View style={styles.statusRow}>
              <View style={styles.statusItem}>
                <View style={[styles.statusDot, { backgroundColor: "#FF453A" }]} />
                <ThemedText style={styles.statusLabel}>Failed</ThemedText>
              </View>
              <ThemedText style={styles.statusValue}>
                {projects.filter(p => p.status === "failed").length}
              </ThemedText>
            </View>
          </ThemedView>
        </View>

        {/* System Health */}
        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            System Health
          </ThemedText>

          <ThemedView style={[styles.healthCard, { backgroundColor: cardBg }]}>
            <View style={styles.healthRow}>
              <ThemedText>Active Agents</ThemedText>
              <View style={styles.healthBar}>
                <View
                  style={[
                    styles.healthBarFill,
                    {
                      backgroundColor: success,
                      width: `${(agents.filter(a => a.status === "active").length / agents.length) * 100}%`,
                    },
                  ]}
                />
              </View>
              <ThemedText style={{ color: textSecondary }}>
                {agents.filter(a => a.status === "active").length}/{agents.length}
              </ThemedText>
            </View>

            <View style={styles.healthRow}>
              <ThemedText>System Uptime</ThemedText>
              <View style={styles.healthBar}>
                <View
                  style={[
                    styles.healthBarFill,
                    { backgroundColor: success, width: "99.8%" },
                  ]}
                />
              </View>
              <ThemedText style={{ color: textSecondary }}>99.8%</ThemedText>
            </View>

            <View style={styles.healthRow}>
              <ThemedText>Resource Usage</ThemedText>
              <View style={styles.healthBar}>
                <View
                  style={[
                    styles.healthBarFill,
                    { backgroundColor: tint, width: "67%" },
                  ]}
                />
              </View>
              <ThemedText style={{ color: textSecondary }}>67%</ThemedText>
            </View>
          </ThemedView>
        </View>
      </ScrollView>
    </ThemedView>
  );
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
  exportButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  exportButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
    lineHeight: 18,
  },
  metricsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 32,
  },
  metricWrapper: {
    width: (width - 44) / 2,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  leaderboardCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    gap: 12,
  },
  rankBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#0A84FF20",
    justifyContent: "center",
    alignItems: "center",
  },
  rankText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#0A84FF",
  },
  agentLeaderboardInfo: {
    flex: 1,
    gap: 2,
  },
  agentType: {
    fontSize: 13,
    lineHeight: 17,
  },
  leaderboardStats: {
    flexDirection: "row",
    gap: 16,
  },
  leaderboardStat: {
    alignItems: "flex-end",
    gap: 2,
  },
  successRate: {
    fontSize: 18,
    fontWeight: "bold",
    lineHeight: 24,
  },
  tasksCount: {
    fontSize: 18,
    fontWeight: "bold",
    lineHeight: 24,
  },
  statLabel: {
    fontSize: 11,
    lineHeight: 14,
  },
  statusCard: {
    padding: 16,
    borderRadius: 16,
    gap: 12,
  },
  statusRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  statusItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  statusLabel: {
    fontSize: 15,
    lineHeight: 20,
  },
  statusValue: {
    fontSize: 16,
    fontWeight: "600",
    lineHeight: 20,
  },
  healthCard: {
    padding: 16,
    borderRadius: 16,
    gap: 16,
  },
  healthRow: {
    gap: 8,
  },
  healthBar: {
    height: 8,
    backgroundColor: "#1C1C1E",
    borderRadius: 4,
    overflow: "hidden",
  },
  healthBarFill: {
    height: "100%",
    borderRadius: 4,
  },
  emptyCard: {
    padding: 32,
    borderRadius: 16,
    alignItems: "center",
  },
});
