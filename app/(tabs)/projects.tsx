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
import { ProgressRing } from "@/components/ui/progress-ring";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { SwipeableItem } from "@/components/ui/swipeable-item";
import { useThemeColor } from "@/hooks/use-theme-color";
import { storage } from "@/lib/storage";
import { haptics } from "@/lib/haptics";
import { Project } from "@/types";
import { Alert } from "react-native";

export default function ProjectsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState<"all" | "planning" | "generating" | "deploying" | "deployed" | "failed">("all");

  const cardBg = useThemeColor({}, "card");
  const tint = useThemeColor({}, "tint");
  const textSecondary = useThemeColor({}, "textSecondary");

  const loadData = async () => {
    try {
      const projectsData = await storage.getProjects();
      setProjects(projectsData);
    } catch (error) {
      console.error("Failed to load projects:", error);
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

  const handleDeleteProject = (project: Project) => {
    Alert.alert(
      "Delete Project",
      `Are you sure you want to delete ${project.name}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            await storage.deleteProject(project.id);
            await loadData();
            haptics.success();
          },
        },
      ]
    );
  };

  const filteredProjects = filter === "all" 
    ? projects 
    : projects.filter(p => p.status === filter);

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
          <ThemedText type="title">Projects</ThemedText>
          <Pressable onPress={() => router.push("/create-project" as any)}>
            <IconSymbol name="plus.circle.fill" size={28} color={tint} />
          </Pressable>
        </View>

        {/* Filter Tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
          contentContainerStyle={styles.filterContent}
        >
          {["all", "planning", "generating", "deploying", "deployed", "failed"].map((f) => (
            <Pressable
              key={f}
              onPress={() => setFilter(f as any)}
              style={[
                styles.filterTab,
                { backgroundColor: filter === f ? tint : cardBg },
              ]}
            >
              <ThemedText
                style={[
                  styles.filterText,
                  { color: filter === f ? "#FFFFFF" : textSecondary },
                ]}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </ThemedText>
            </Pressable>
          ))}
        </ScrollView>

        {/* Projects List */}
        {filteredProjects.length === 0 ? (
          <ThemedView style={[styles.emptyCard, { backgroundColor: cardBg }]}>
            <ThemedText style={styles.emptyIcon}>📁</ThemedText>
            <ThemedText type="subtitle">No projects found</ThemedText>
            <ThemedText style={[styles.emptyText, { color: textSecondary }]}>
              {filter === "all" 
                ? "Start generating your first application"
                : `No ${filter} projects`}
            </ThemedText>
            {filter === "all" && (
              <Pressable
                style={[styles.createButton, { backgroundColor: tint }]}
                onPress={() => router.push("/create-project" as any)}
              >
                <ThemedText style={styles.createButtonText}>Create Project</ThemedText>
              </Pressable>
            )}
          </ThemedView>
        ) : (
          filteredProjects.map((project) => (
            <SwipeableItem
              key={project.id}
              onDelete={() => handleDeleteProject(project)}
            >
              <Pressable
                onPress={() => router.push(`/project/${project.id}` as any)}
                style={({ pressed }) => [
                  styles.projectCard,
                  { backgroundColor: cardBg },
                  pressed && styles.pressed,
                ]}
              >
              <View style={styles.projectHeader}>
                <View style={styles.projectTitleRow}>
                  <View style={styles.projectInfo}>
                    <ThemedText type="defaultSemiBold">{project.name}</ThemedText>
                    <StatusBadge status={project.status} size="small" />
                  </View>
                  <ProgressRing progress={project.progress} size={60} strokeWidth={6} />
                </View>
              </View>

              <ThemedText
                style={[styles.projectDescription, { color: textSecondary }]}
                numberOfLines={2}
              >
                {project.description}
              </ThemedText>

              {/* Tech Stack */}
              <View style={styles.techStack}>
                {project.techStack.slice(0, 4).map((tech, index) => (
                  <View key={index} style={[styles.techBadge, { backgroundColor: tint + "20" }]}>
                    <ThemedText style={[styles.techText, { color: tint }]}>{tech}</ThemedText>
                  </View>
                ))}
                {project.techStack.length > 4 && (
                  <ThemedText style={[styles.moreText, { color: textSecondary }]}>
                    +{project.techStack.length - 4}
                  </ThemedText>
                )}
              </View>

              {/* Stats */}
              <View style={styles.projectStats}>
                <View style={styles.statItem}>
                  <IconSymbol name="cpu" size={16} color={textSecondary} />
                  <ThemedText style={[styles.statText, { color: textSecondary }]}>
                    {project.assignedAgents.length} agents
                  </ThemedText>
                </View>
                {project.qualityScore > 0 && (
                  <View style={styles.statItem}>
                    <IconSymbol name="checkmark.circle.fill" size={16} color={textSecondary} />
                    <ThemedText style={[styles.statText, { color: textSecondary }]}>
                      {project.qualityScore}% quality
                    </ThemedText>
                  </View>
                )}
                <View style={styles.statItem}>
                  <IconSymbol name="calendar" size={16} color={textSecondary} />
                  <ThemedText style={[styles.statText, { color: textSecondary }]}>
                    {formatDate(project.updatedAt)}
                  </ThemedText>
                </View>
              </View>
              </Pressable>
            </SwipeableItem>
          ))
        )}
      </ScrollView>
    </ThemedView>
  );
}

function formatDate(date: Date): string {
  const d = new Date(date);
  const now = new Date();
  const diff = now.getTime() - d.getTime();
  const days = Math.floor(diff / 86400000);

  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days}d ago`;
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
  filterScroll: {
    marginBottom: 20,
  },
  filterContent: {
    gap: 8,
  },
  filterTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  filterText: {
    fontSize: 14,
    fontWeight: "600",
    lineHeight: 18,
  },
  projectCard: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    gap: 12,
  },
  pressed: {
    opacity: 0.7,
  },
  projectHeader: {
    gap: 12,
  },
  projectTitleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  projectInfo: {
    flex: 1,
    gap: 8,
  },
  projectDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  techStack: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    alignItems: "center",
  },
  techBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  techText: {
    fontSize: 12,
    fontWeight: "600",
    lineHeight: 16,
  },
  moreText: {
    fontSize: 12,
    lineHeight: 16,
  },
  projectStats: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  statText: {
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
