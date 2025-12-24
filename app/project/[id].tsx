import { useEffect, useState } from "react";
import {
  StyleSheet,
  ScrollView,
  View,
  Pressable,
  ActivityIndicator,
  Alert,
  Linking,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { StatusBadge } from "@/components/ui/status-badge";
import { ProgressRing } from "@/components/ui/progress-ring";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useThemeColor } from "@/hooks/use-theme-color";
import { storage } from "@/lib/storage";
import { Project, Agent, Team } from "@/types";

export default function ProjectDetailScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [project, setProject] = useState<Project | null>(null);
  const [agents, setAgents] = useState<Agent[]>([]);
  const [team, setTeam] = useState<Team | null>(null);
  const [loading, setLoading] = useState(true);

  const cardBg = useThemeColor({}, "card");
  const tint = useThemeColor({}, "tint");
  const textSecondary = useThemeColor({}, "textSecondary");
  const success = useThemeColor({}, "success");
  const error = useThemeColor({}, "error");

  useEffect(() => {
    loadProject();
  }, [id]);

  const loadProject = async () => {
    try {
      const [projects, allAgents, teams] = await Promise.all([
        storage.getProjects(),
        storage.getAgents(),
        storage.getTeams(),
      ]);
      const foundProject = projects.find((p) => p.id === id);
      setProject(foundProject || null);

      if (foundProject) {
        const projectAgents = allAgents.filter((a) =>
          foundProject.assignedAgents.includes(a.id)
        );
        setAgents(projectAgents);

        if (foundProject.assignedTeam) {
          const projectTeam = teams.find((t) => t.id === foundProject.assignedTeam);
          setTeam(projectTeam || null);
        }
      }
    } catch (error) {
      console.error("Failed to load project:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      "Delete Project",
      `Are you sure you want to delete ${project?.name}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            if (project) {
              await storage.deleteProject(project.id);
              router.back();
            }
          },
        },
      ]
    );
  };

  const openLink = (url: string) => {
    Linking.openURL(url);
  };

  if (loading) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={tint} />
      </ThemedView>
    );
  }

  if (!project) {
    return (
      <ThemedView style={styles.container}>
        <View style={[styles.header, { paddingTop: Math.max(insets.top, 20) + 16 }]}>
          <Pressable onPress={() => router.back()}>
            <IconSymbol name="chevron.left" size={28} color={tint} />
          </Pressable>
        </View>
        <View style={styles.errorContainer}>
          <ThemedText type="subtitle">Project not found</ThemedText>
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

        {/* Project Info */}
        <View style={styles.projectHeader}>
          <View style={styles.titleRow}>
            <View style={styles.titleInfo}>
              <ThemedText type="title">{project.name}</ThemedText>
              <StatusBadge status={project.status} />
            </View>
            <ProgressRing progress={project.progress} size={80} strokeWidth={8} />
          </View>
        </View>

        <ThemedText style={[styles.description, { color: textSecondary }]}>
          {project.description}
        </ThemedText>

        {/* Tech Stack */}
        <ThemedView style={[styles.card, { backgroundColor: cardBg }]}>
          <ThemedText type="defaultSemiBold" style={styles.cardTitle}>
            Technology Stack
          </ThemedText>
          <View style={styles.techStack}>
            {project.techStack.map((tech, index) => (
              <View key={index} style={[styles.techBadge, { backgroundColor: tint + "20" }]}>
                <ThemedText style={[styles.techText, { color: tint }]}>{tech}</ThemedText>
              </View>
            ))}
          </View>
        </ThemedView>

        {/* Metrics */}
        <ThemedView style={[styles.card, { backgroundColor: cardBg }]}>
          <ThemedText type="defaultSemiBold" style={styles.cardTitle}>
            Project Metrics
          </ThemedText>
          <View style={styles.metricsGrid}>
            <View style={styles.metricItem}>
              <ThemedText style={styles.metricValue}>{project.progress}%</ThemedText>
              <ThemedText style={[styles.metricLabel, { color: textSecondary }]}>
                Progress
              </ThemedText>
            </View>
            <View style={styles.metricItem}>
              <ThemedText style={[styles.metricValue, { color: success }]}>
                {project.qualityScore}%
              </ThemedText>
              <ThemedText style={[styles.metricLabel, { color: textSecondary }]}>
                Quality Score
              </ThemedText>
            </View>
            <View style={styles.metricItem}>
              <ThemedText style={styles.metricValue}>{agents.length}</ThemedText>
              <ThemedText style={[styles.metricLabel, { color: textSecondary }]}>
                Agents
              </ThemedText>
            </View>
            <View style={styles.metricItem}>
              <ThemedText style={styles.metricValue}>
                {formatDate(project.updatedAt)}
              </ThemedText>
              <ThemedText style={[styles.metricLabel, { color: textSecondary }]}>
                Last Updated
              </ThemedText>
            </View>
          </View>
        </ThemedView>

        {/* Assigned Agents */}
        <ThemedView style={[styles.card, { backgroundColor: cardBg }]}>
          <ThemedText type="defaultSemiBold" style={styles.cardTitle}>
            Assigned Agents
          </ThemedText>
          {agents.map((agent) => (
            <Pressable
              key={agent.id}
              onPress={() => router.push(`/agent/${agent.id}` as any)}
              style={styles.agentRow}
            >
              <View style={styles.agentInfo}>
                <ThemedText type="defaultSemiBold">{agent.name}</ThemedText>
                <ThemedText style={[styles.agentType, { color: textSecondary }]}>
                  {agent.type.charAt(0).toUpperCase() + agent.type.slice(1)}
                </ThemedText>
              </View>
              <StatusBadge status={agent.status} size="small" />
            </Pressable>
          ))}
        </ThemedView>

        {/* Assigned Team */}
        {team && (
          <ThemedView style={[styles.card, { backgroundColor: cardBg }]}>
            <ThemedText type="defaultSemiBold" style={styles.cardTitle}>
              Assigned Team
            </ThemedText>
            <Pressable
              onPress={() => router.push(`/team/${team.id}` as any)}
              style={styles.teamRow}
            >
              <View style={styles.teamInfo}>
                <ThemedText type="defaultSemiBold">{team.name}</ThemedText>
                <ThemedText style={[styles.teamDesc, { color: textSecondary }]}>
                  {team.members.length} members • {team.successRate}% success rate
                </ThemedText>
              </View>
              <IconSymbol name="chevron.right" size={20} color={textSecondary} />
            </Pressable>
          </ThemedView>
        )}

        {/* Links */}
        {(project.repositoryUrl || project.deploymentUrl) && (
          <ThemedView style={[styles.card, { backgroundColor: cardBg }]}>
            <ThemedText type="defaultSemiBold" style={styles.cardTitle}>
              Links
            </ThemedText>
            {project.repositoryUrl && (
              <Pressable
                onPress={() => openLink(project.repositoryUrl!)}
                style={styles.linkRow}
              >
                <IconSymbol name="chevron.left.forwardslash.chevron.right" size={20} color={tint} />
                <ThemedText style={[styles.linkText, { color: tint }]}>
                  View Repository
                </ThemedText>
                <IconSymbol name="link" size={16} color={tint} />
              </Pressable>
            )}
            {project.deploymentUrl && (
              <Pressable
                onPress={() => openLink(project.deploymentUrl!)}
                style={styles.linkRow}
              >
                <IconSymbol name="cloud.fill" size={20} color={tint} />
                <ThemedText style={[styles.linkText, { color: tint }]}>
                  View Deployment
                </ThemedText>
                <IconSymbol name="link" size={16} color={tint} />
              </Pressable>
            )}
          </ThemedView>
        )}
      </ScrollView>
    </ThemedView>
  );
}

function formatDate(date: Date): string {
  const d = new Date(date);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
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
  projectHeader: {
    marginBottom: 16,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  titleInfo: {
    flex: 1,
    gap: 12,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 24,
  },
  card: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
    gap: 16,
  },
  cardTitle: {
    marginBottom: 0,
  },
  techStack: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  techBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  techText: {
    fontSize: 13,
    fontWeight: "600",
    lineHeight: 17,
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
  agentRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 4,
  },
  agentInfo: {
    flex: 1,
    gap: 4,
  },
  agentType: {
    fontSize: 14,
    lineHeight: 18,
  },
  teamRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  teamInfo: {
    flex: 1,
    gap: 4,
  },
  teamDesc: {
    fontSize: 14,
    lineHeight: 18,
  },
  linkRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 4,
  },
  linkText: {
    flex: 1,
    fontSize: 15,
    fontWeight: "600",
    lineHeight: 20,
  },
});
