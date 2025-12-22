import { useEffect, useState } from "react";
import {
  StyleSheet,
  ScrollView,
  View,
  Pressable,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { StatusBadge } from "@/components/ui/status-badge";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useThemeColor } from "@/hooks/use-theme-color";
import { storage } from "@/lib/storage";
import { Agent } from "@/types";

export default function AgentDetailScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [agent, setAgent] = useState<Agent | null>(null);
  const [loading, setLoading] = useState(true);

  const cardBg = useThemeColor({}, "card");
  const tint = useThemeColor({}, "tint");
  const textSecondary = useThemeColor({}, "textSecondary");
  const success = useThemeColor({}, "success");
  const error = useThemeColor({}, "error");

  useEffect(() => {
    loadAgent();
  }, [id]);

  const loadAgent = async () => {
    try {
      const agents = await storage.getAgents();
      const foundAgent = agents.find((a) => a.id === id);
      setAgent(foundAgent || null);
    } catch (error) {
      console.error("Failed to load agent:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      "Delete Agent",
      `Are you sure you want to delete ${agent?.name}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            if (agent) {
              await storage.deleteAgent(agent.id);
              router.back();
            }
          },
        },
      ]
    );
  };

  const handleToggleStatus = async () => {
    if (!agent) return;
    const newStatus = agent.status === "active" ? "idle" : "active";
    await storage.updateAgent(agent.id, { status: newStatus });
    setAgent({ ...agent, status: newStatus });
  };

  if (loading) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={tint} />
      </ThemedView>
    );
  }

  if (!agent) {
    return (
      <ThemedView style={styles.container}>
        <View style={[styles.header, { paddingTop: Math.max(insets.top, 20) + 16 }]}>
          <Pressable onPress={() => router.back()}>
            <IconSymbol name="chevron.left" size={28} color={tint} />
          </Pressable>
        </View>
        <View style={styles.errorContainer}>
          <ThemedText type="subtitle">Agent not found</ThemedText>
        </View>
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
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()}>
            <IconSymbol name="chevron.left" size={28} color={tint} />
          </Pressable>
          <Pressable onPress={handleDelete}>
            <IconSymbol name="trash.fill" size={24} color={error} />
          </Pressable>
        </View>

        {/* Agent Info */}
        <View style={styles.agentHeader}>
          <ThemedText type="title">{agent.name}</ThemedText>
          <StatusBadge status={agent.status} />
        </View>

        <ThemedText style={[styles.agentType, { color: textSecondary }]}>
          {agent.type.charAt(0).toUpperCase() + agent.type.slice(1)} Agent • {agent.model}
        </ThemedText>

        {/* Current Task */}
        {agent.currentTask && (
          <ThemedView style={[styles.card, { backgroundColor: cardBg }]}>
            <ThemedText type="defaultSemiBold">Current Task</ThemedText>
            <ThemedText style={[styles.taskText, { color: textSecondary }]}>
              {agent.currentTask}
            </ThemedText>
          </ThemedView>
        )}

        {/* Metrics */}
        <ThemedView style={[styles.card, { backgroundColor: cardBg }]}>
          <ThemedText type="defaultSemiBold" style={styles.cardTitle}>
            Performance Metrics
          </ThemedText>
          <View style={styles.metricsGrid}>
            <View style={styles.metricItem}>
              <ThemedText style={styles.metricValue}>{agent.tasksCompleted}</ThemedText>
              <ThemedText style={[styles.metricLabel, { color: textSecondary }]}>
                Tasks Completed
              </ThemedText>
            </View>
            <View style={styles.metricItem}>
              <ThemedText style={[styles.metricValue, { color: success }]}>
                {agent.successRate}%
              </ThemedText>
              <ThemedText style={[styles.metricLabel, { color: textSecondary }]}>
                Success Rate
              </ThemedText>
            </View>
            <View style={styles.metricItem}>
              <ThemedText style={styles.metricValue}>{agent.uptime}h</ThemedText>
              <ThemedText style={[styles.metricLabel, { color: textSecondary }]}>
                Total Uptime
              </ThemedText>
            </View>
            <View style={styles.metricItem}>
              <ThemedText style={styles.metricValue}>
                {formatTimestamp(agent.lastActive)}
              </ThemedText>
              <ThemedText style={[styles.metricLabel, { color: textSecondary }]}>
                Last Active
              </ThemedText>
            </View>
          </View>
        </ThemedView>

        {/* Capabilities */}
        <ThemedView style={[styles.card, { backgroundColor: cardBg }]}>
          <ThemedText type="defaultSemiBold" style={styles.cardTitle}>
            Capabilities
          </ThemedText>
          <View style={styles.capabilitiesGrid}>
            {agent.capabilities.map((capability, index) => (
              <View key={index} style={[styles.capabilityBadge, { backgroundColor: tint + "20" }]}>
                <ThemedText style={[styles.capabilityText, { color: tint }]}>
                  {capability}
                </ThemedText>
              </View>
            ))}
          </View>
        </ThemedView>

        {/* Control Actions */}
        <View style={styles.actions}>
          <Pressable
            style={[styles.actionButton, { backgroundColor: tint }]}
            onPress={handleToggleStatus}
          >
            <ThemedText style={styles.actionButtonText}>
              {agent.status === "active" ? "Stop Agent" : "Start Agent"}
            </ThemedText>
          </Pressable>
          <Pressable
            style={[styles.actionButton, { backgroundColor: cardBg }]}
            onPress={() => {}}
          >
            <ThemedText style={[styles.actionButtonText, { color: tint }]}>
              Configure
            </ThemedText>
          </Pressable>
        </View>
      </ScrollView>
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
  errorContainer: {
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
  agentHeader: {
    gap: 12,
    marginBottom: 8,
  },
  agentType: {
    fontSize: 15,
    lineHeight: 20,
    marginBottom: 24,
  },
  card: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
    gap: 12,
  },
  cardTitle: {
    marginBottom: 4,
  },
  taskText: {
    fontSize: 15,
    lineHeight: 22,
  },
  metricsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 24,
  },
  metricItem: {
    width: "45%",
    gap: 4,
  },
  metricValue: {
    fontSize: 24,
    fontWeight: "bold",
    lineHeight: 32,
  },
  metricLabel: {
    fontSize: 13,
    lineHeight: 17,
  },
  capabilitiesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  capabilityBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  capabilityText: {
    fontSize: 13,
    fontWeight: "600",
    lineHeight: 17,
  },
  actions: {
    gap: 12,
    marginTop: 8,
  },
  actionButton: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  actionButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    lineHeight: 20,
  },
});
