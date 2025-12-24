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
import { IconSymbol } from "@/components/ui/icon-symbol";
import { SwipeableItem } from "@/components/ui/swipeable-item";
import { useThemeColor } from "@/hooks/use-theme-color";
import { storage } from "@/lib/storage";
import { haptics } from "@/lib/haptics";
import { Team } from "@/types";
import { Alert } from "react-native";

export default function TeamsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const cardBg = useThemeColor({}, "card");
  const tint = useThemeColor({}, "tint");
  const textSecondary = useThemeColor({}, "textSecondary");
  const success = useThemeColor({}, "success");

  const loadData = async () => {
    try {
      const teamsData = await storage.getTeams();
      setTeams(teamsData);
    } catch (error) {
      console.error("Failed to load teams:", error);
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

  const handleDeleteTeam = (team: Team) => {
    Alert.alert(
      "Delete Team",
      `Are you sure you want to delete ${team.name}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            await storage.deleteTeam(team.id);
            await loadData();
            haptics.success();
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
          <ThemedText type="title">Teams</ThemedText>
          <Pressable onPress={() => router.push("/create-team" as any)}>
            <IconSymbol name="plus.circle.fill" size={28} color={tint} />
          </Pressable>
        </View>

        {/* Teams Grid */}
        {teams.length === 0 ? (
          <ThemedView style={[styles.emptyCard, { backgroundColor: cardBg }]}>
            <ThemedText style={styles.emptyIcon}>👥</ThemedText>
            <ThemedText type="subtitle">No teams yet</ThemedText>
            <ThemedText style={[styles.emptyText, { color: textSecondary }]}>
              Build your first team to coordinate development
            </ThemedText>
            <Pressable
              style={[styles.createButton, { backgroundColor: tint }]}
              onPress={() => router.push("/create-team" as any)}
            >
              <ThemedText style={styles.createButtonText}>Create Team</ThemedText>
            </Pressable>
          </ThemedView>
        ) : (
          <View style={styles.teamsGrid}>
            {teams.map((team) => (
              <SwipeableItem
                key={team.id}
                onDelete={() => handleDeleteTeam(team)}
              >
                <Pressable
                  onPress={() => router.push(`/team/${team.id}` as any)}
                  style={({ pressed }) => [
                    styles.teamCard,
                    { backgroundColor: cardBg },
                    pressed && styles.pressed,
                  ]}
                >
                <View style={styles.teamHeader}>
                  <ThemedText type="defaultSemiBold" numberOfLines={1}>
                    {team.name}
                  </ThemedText>
                  <IconSymbol name="chevron.right" size={20} color={textSecondary} />
                </View>

                <ThemedText
                  style={[styles.teamDescription, { color: textSecondary }]}
                  numberOfLines={2}
                >
                  {team.description}
                </ThemedText>

                {/* Members */}
                <View style={styles.membersRow}>
                  <View style={styles.avatars}>
                    {team.members.slice(0, 4).map((member, index) => (
                      <View
                        key={member.id}
                        style={[
                          styles.avatar,
                          { backgroundColor: tint + "20", marginLeft: index > 0 ? -8 : 0 },
                        ]}
                      >
                        <ThemedText style={styles.avatarText}>{member.avatar}</ThemedText>
                      </View>
                    ))}
                    {team.members.length > 4 && (
                      <View style={[styles.avatar, { backgroundColor: cardBg, marginLeft: -8 }]}>
                        <ThemedText style={[styles.avatarText, { fontSize: 12 }]}>
                          +{team.members.length - 4}
                        </ThemedText>
                      </View>
                    )}
                  </View>
                  <ThemedText style={[styles.memberCount, { color: textSecondary }]}>
                    {team.members.length} members
                  </ThemedText>
                </View>

                {/* Stats */}
                <View style={styles.teamStats}>
                  <View style={styles.stat}>
                    <ThemedText style={styles.statValue}>{team.activeProjects}</ThemedText>
                    <ThemedText style={[styles.statLabel, { color: textSecondary }]}>
                      Projects
                    </ThemedText>
                  </View>
                  <View style={styles.stat}>
                    <ThemedText style={[styles.statValue, { color: success }]}>
                      {team.successRate}%
                    </ThemedText>
                    <ThemedText style={[styles.statLabel, { color: textSecondary }]}>
                      Success
                    </ThemedText>
                  </View>
                </View>
                </Pressable>
              </SwipeableItem>
            ))}
          </View>
        )}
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
    marginBottom: 20,
  },
  teamsGrid: {
    gap: 12,
  },
  teamCard: {
    padding: 16,
    borderRadius: 16,
    gap: 12,
  },
  pressed: {
    opacity: 0.7,
  },
  teamHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  teamDescription: {
    fontSize: 14,
    lineHeight: 20,
    minHeight: 40,
  },
  membersRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  avatars: {
    flexDirection: "row",
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#000",
  },
  avatarText: {
    fontSize: 16,
    lineHeight: 16,
  },
  memberCount: {
    fontSize: 13,
    lineHeight: 17,
  },
  teamStats: {
    flexDirection: "row",
    gap: 24,
  },
  stat: {
    gap: 2,
  },
  statValue: {
    fontSize: 20,
    fontWeight: "bold",
    lineHeight: 26,
  },
  statLabel: {
    fontSize: 12,
    lineHeight: 16,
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
