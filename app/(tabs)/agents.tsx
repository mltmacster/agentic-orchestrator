import { useEffect, useState } from "react";
import {
  StyleSheet,
  ScrollView,
  View,
  Pressable,
  RefreshControl,
  ActivityIndicator,
  TextInput,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { StatusBadge } from "@/components/ui/status-badge";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { SwipeableItem } from "@/components/ui/swipeable-item";
import { useThemeColor } from "@/hooks/use-theme-color";
import { storage } from "@/lib/storage";
import { haptics } from "@/lib/haptics";
import { Agent, AgentType } from "@/types";
import { Alert } from "react-native";

export default function AgentsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [agents, setAgents] = useState<Agent[]>([]);
  const [filteredAgents, setFilteredAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const cardBg = useThemeColor({}, "card");
  const tint = useThemeColor({}, "tint");
  const textSecondary = useThemeColor({}, "textSecondary");
  const background = useThemeColor({}, "background");

  const loadData = async () => {
    try {
      const agentsData = await storage.getAgents();
      setAgents(agentsData);
      setFilteredAgents(agentsData);
    } catch (error) {
      console.error("Failed to load agents:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredAgents(agents);
    } else {
      const query = searchQuery.toLowerCase();
      setFilteredAgents(
        agents.filter(
          (agent) =>
            agent.name.toLowerCase().includes(query) ||
            agent.type.toLowerCase().includes(query) ||
            agent.status.toLowerCase().includes(query)
        )
      );
    }
  }, [searchQuery, agents]);

  const onRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  const handleDeleteAgent = (agent: Agent) => {
    Alert.alert(
      "Delete Agent",
      `Are you sure you want to delete ${agent.name}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            await storage.deleteAgent(agent.id);
            await loadData();
            haptics.success();
          },
        },
      ]
    );
  };

  const handleEditAgent = (agent: Agent) => {
    router.push(`/agent/${agent.id}`);
  };

  const getAgentTypeIcon = (type: AgentType): string => {
    switch (type) {
      case "devops":
        return "⚙️";
      case "frontend":
        return "🎨";
      case "backend":
        return "🔧";
      case "fullstack":
        return "⚡";
      case "qa":
        return "🔍";
      case "architect":
        return "🏗️";
      default:
        return "🤖";
    }
  };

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
          <ThemedText type="title">Agents</ThemedText>
          <View style={styles.headerActions}>
            <Pressable onPress={() => {}}>
              <IconSymbol name="slider.horizontal.3" size={24} color={textSecondary} />
            </Pressable>
            <Pressable onPress={() => router.push("/create-agent" as any)}>
              <IconSymbol name="plus.circle.fill" size={28} color={tint} />
            </Pressable>
          </View>
        </View>

        {/* Search Bar */}
        <View style={[styles.searchContainer, { backgroundColor: cardBg }]}>
          <IconSymbol name="magnifyingglass" size={20} color={textSecondary} />
          <TextInput
            style={[styles.searchInput, { color: useThemeColor({}, "text") }]}
            placeholder="Search agents..."
            placeholderTextColor={textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Agents List */}
        {filteredAgents.length === 0 ? (
          <ThemedView style={[styles.emptyCard, { backgroundColor: cardBg }]}>
            <ThemedText style={styles.emptyIcon}>🤖</ThemedText>
            <ThemedText type="subtitle">No agents found</ThemedText>
            <ThemedText style={[styles.emptyText, { color: textSecondary }]}>
              {searchQuery ? "Try a different search" : "Create your first agent to get started"}
            </ThemedText>
            {!searchQuery && (
              <Pressable
                style={[styles.createButton, { backgroundColor: tint }]}
                onPress={() => router.push("/create-agent" as any)}
              >
                <ThemedText style={styles.createButtonText}>Create Agent</ThemedText>
              </Pressable>
            )}
          </ThemedView>
        ) : (
          filteredAgents.map((agent) => (
            <SwipeableItem
              key={agent.id}
              onDelete={() => handleDeleteAgent(agent)}
              onEdit={() => handleEditAgent(agent)}
            >
              <Pressable
                onPress={() => router.push(`/agent/${agent.id}` as any)}
                style={({ pressed }) => [
                  styles.agentCard,
                  { backgroundColor: cardBg },
                  pressed && styles.pressed,
                ]}
              >
              <View style={styles.agentHeader}>
                <View style={styles.agentTitleRow}>
                  <ThemedText style={styles.agentIcon}>{getAgentTypeIcon(agent.type)}</ThemedText>
                  <View style={styles.agentInfo}>
                    <ThemedText type="defaultSemiBold">{agent.name}</ThemedText>
                    <ThemedText style={[styles.agentType, { color: textSecondary }]}>
                      {agent.type.charAt(0).toUpperCase() + agent.type.slice(1)}
                    </ThemedText>
                  </View>
                </View>
                <StatusBadge status={agent.status} size="small" />
              </View>

              {agent.currentTask && (
                <ThemedText
                  style={[styles.currentTask, { color: textSecondary }]}
                  numberOfLines={2}
                >
                  {agent.currentTask}
                </ThemedText>
              )}

              <View style={styles.agentMetrics}>
                <View style={styles.metric}>
                  <ThemedText style={styles.metricValue}>{agent.tasksCompleted}</ThemedText>
                  <ThemedText style={[styles.metricLabel, { color: textSecondary }]}>
                    Tasks
                  </ThemedText>
                </View>
                <View style={styles.metric}>
                  <ThemedText style={styles.metricValue}>{agent.successRate}%</ThemedText>
                  <ThemedText style={[styles.metricLabel, { color: textSecondary }]}>
                    Success
                  </ThemedText>
                </View>
                <View style={styles.metric}>
                  <ThemedText style={styles.metricValue}>{agent.uptime}h</ThemedText>
                  <ThemedText style={[styles.metricLabel, { color: textSecondary }]}>
                    Uptime
                  </ThemedText>
                </View>
              </View>

              <View style={styles.agentFooter}>
                <ThemedText style={[styles.lastActive, { color: textSecondary }]}>
                  Last active {formatTimestamp(agent.lastActive)}
                </ThemedText>
                <IconSymbol name="chevron.right" size={20} color={textSecondary} />
              </View>
              </Pressable>
            </SwipeableItem>
          ))
        )}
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

  if (minutes < 1) return "just now";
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
    marginBottom: 20,
  },
  headerActions: {
    flexDirection: "row",
    gap: 16,
    alignItems: "center",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 20,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    lineHeight: 20,
  },
  agentCard: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    gap: 12,
  },
  pressed: {
    opacity: 0.7,
  },
  agentHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  agentTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  agentIcon: {
    fontSize: 32,
    lineHeight: 32,
  },
  agentInfo: {
    flex: 1,
    gap: 2,
  },
  agentType: {
    fontSize: 14,
    lineHeight: 18,
  },
  currentTask: {
    fontSize: 14,
    lineHeight: 20,
  },
  agentMetrics: {
    flexDirection: "row",
    gap: 24,
  },
  metric: {
    gap: 2,
  },
  metricValue: {
    fontSize: 18,
    fontWeight: "bold",
    lineHeight: 24,
  },
  metricLabel: {
    fontSize: 12,
    lineHeight: 16,
  },
  agentFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  lastActive: {
    fontSize: 13,
    lineHeight: 17,
  },
  emptyCard: {
    padding: 48,
    borderRadius: 16,
    alignItems: "center",
    gap: 12,
  },
  emptyIcon: {
    fontSize: 64,
    lineHeight: 64,
  },
  emptyText: {
    fontSize: 15,
    lineHeight: 20,
    textAlign: "center",
  },
  createButton: {
    marginTop: 8,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  createButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
