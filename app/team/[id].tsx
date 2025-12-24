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
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useThemeColor } from "@/hooks/use-theme-color";
import { storage } from "@/lib/storage";
import { Team, Project } from "@/types";

export default function TeamDetailScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [team, setTeam] = useState<Team | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  const cardBg = useThemeColor({}, "card");
  const tint = useThemeColor({}, "tint");
  const textSecondary = useThemeColor({}, "textSecondary");
  const success = useThemeColor({}, "success");
  const error = useThemeColor({}, "error");

  useEffect(() => {
    loadTeam();
  }, [id]);

  const loadTeam = async () => {
    try {
      const [teams, allProjects] = await Promise.all([
        storage.getTeams(),
        storage.getProjects(),
      ]);
      const foundTeam = teams.find((t) => t.id === id);
      setTeam(foundTeam || null);
      
      if (foundTeam) {
        const teamProjects = allProjects.filter(p => p.assignedTeam === foundTeam.id);
        setProjects(teamProjects);
      }
    } catch (error) {
      console.error("Failed to load team:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      "Delete Team",
      `Are you sure you want to delete ${team?.name}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            if (team) {
              await storage.deleteTeam(team.id);
              router.back();
            }
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={tint} />
      </ThemedView>
    );
  }

  if (!team) {
    return (
      <ThemedView style={styles.container}>
        <View style={[styles.header, { paddingTop: Math.max(insets.top, 20) + 16 }]}>
          <Pressable onPress={() => router.back()}>
            <IconSymbol name="chevron.left" size={28} color={tint} />
          </Pressable>
        </View>
        <View style={styles.errorContainer}>
          <ThemedText type="subtitle">Team not found</ThemedText>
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

        {/* Team Info */}
        <ThemedText type="title">{team.name}</ThemedText>
        <ThemedText style={[styles.description, { color: textSecondary }]}>
          {team.description}
        </ThemedText>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <ThemedText style={styles.statValue}>{team.members.length}</ThemedText>
            <ThemedText style={[styles.statLabel, { color: textSecondary }]}>
              Members
            </ThemedText>
          </View>
          <View style={styles.statBox}>
            <ThemedText style={styles.statValue}>{team.activeProjects}</ThemedText>
            <ThemedText style={[styles.statLabel, { color: textSecondary }]}>
              Projects
            </ThemedText>
          </View>
          <View style={styles.statBox}>
            <ThemedText style={[styles.statValue, { color: success }]}>
              {team.successRate}%
            </ThemedText>
            <ThemedText style={[styles.statLabel, { color: textSecondary }]}>
              Success Rate
            </ThemedText>
          </View>
        </View>

        {/* Team Members */}
        <ThemedView style={[styles.card, { backgroundColor: cardBg }]}>
          <ThemedText type="defaultSemiBold" style={styles.cardTitle}>
            Team Members
          </ThemedText>
          {team.members.map((member) => (
            <View key={member.id} style={styles.memberRow}>
              <View style={styles.memberInfo}>
                <View style={[styles.memberAvatar, { backgroundColor: tint + "20" }]}>
                  <ThemedText style={styles.avatarText}>{member.avatar}</ThemedText>
                </View>
                <View style={styles.memberDetails}>
                  <ThemedText type="defaultSemiBold">{member.name}</ThemedText>
                  <ThemedText style={[styles.roleText, { color: textSecondary }]}>
                    {member.role.charAt(0).toUpperCase() + member.role.slice(1)} Developer
                  </ThemedText>
                </View>
              </View>
              <View style={styles.memberStats}>
                <ThemedText style={[styles.smallStat, { color: textSecondary }]}>
                  {member.tasksCompleted}/{member.tasksAssigned} tasks
                </ThemedText>
              </View>
            </View>
          ))}
        </ThemedView>

        {/* Active Projects */}
        <ThemedView style={[styles.card, { backgroundColor: cardBg }]}>
          <View style={styles.cardHeader}>
            <ThemedText type="defaultSemiBold">Active Projects</ThemedText>
            <ThemedText style={[styles.count, { color: textSecondary }]}>
              {projects.length}
            </ThemedText>
          </View>
          {projects.length === 0 ? (
            <ThemedText style={[styles.emptyText, { color: textSecondary }]}>
              No active projects
            </ThemedText>
          ) : (
            projects.map((project) => (
              <Pressable
                key={project.id}
                onPress={() => router.push(`/project/${project.id}` as any)}
                style={styles.projectRow}
              >
                <View style={styles.projectInfo}>
                  <ThemedText type="defaultSemiBold">{project.name}</ThemedText>
                  <ThemedText
                    style={[styles.projectDesc, { color: textSecondary }]}
                    numberOfLines={1}
                  >
                    {project.description}
                  </ThemedText>
                </View>
                <IconSymbol name="chevron.right" size={20} color={textSecondary} />
              </Pressable>
            ))
          )}
        </ThemedView>

        {/* Actions */}
        <Pressable
          style={[styles.actionButton, { backgroundColor: tint }]}
          onPress={() => {}}
        >
          <ThemedText style={styles.actionButtonText}>Add Member</ThemedText>
        </Pressable>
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
  description: {
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
    marginBottom: 24,
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 24,
  },
  statBox: {
    flex: 1,
    alignItems: "center",
    gap: 4,
  },
  statValue: {
    fontSize: 28,
    fontWeight: "bold",
    lineHeight: 36,
  },
  statLabel: {
    fontSize: 13,
    lineHeight: 17,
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
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  count: {
    fontSize: 15,
    fontWeight: "600",
  },
  memberRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  memberInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  memberAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    fontSize: 24,
    lineHeight: 24,
  },
  memberDetails: {
    flex: 1,
    gap: 2,
  },
  roleText: {
    fontSize: 14,
    lineHeight: 18,
  },
  memberStats: {
    alignItems: "flex-end",
  },
  smallStat: {
    fontSize: 13,
    lineHeight: 17,
  },
  projectRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
  },
  projectInfo: {
    flex: 1,
    gap: 4,
  },
  projectDesc: {
    fontSize: 14,
    lineHeight: 18,
  },
  emptyText: {
    fontSize: 15,
    lineHeight: 20,
    textAlign: "center",
    paddingVertical: 16,
  },
  actionButton: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
  },
  actionButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    lineHeight: 20,
  },
});
