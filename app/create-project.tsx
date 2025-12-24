import { useState, useEffect } from "react";
import {
  StyleSheet,
  ScrollView,
  View,
  Pressable,
  TextInput,
  Alert,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useThemeColor } from "@/hooks/use-theme-color";
import { storage } from "@/lib/storage";
import { Project, Agent, Team } from "@/types";

const TECH_STACKS = [
  "React",
  "Node.js",
  "TypeScript",
  "Python",
  "PostgreSQL",
  "MongoDB",
  "AWS",
  "Docker",
  "Kubernetes",
  "Next.js",
  "GraphQL",
  "Redis",
  "FastAPI",
  "Vue.js",
  "Angular",
];

export default function CreateProjectScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [selectedTech, setSelectedTech] = useState<string[]>([]);
  const [agents, setAgents] = useState<Agent[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [selectedAgents, setSelectedAgents] = useState<string[]>([]);
  const [selectedTeam, setSelectedTeam] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  const cardBg = useThemeColor({}, "card");
  const tint = useThemeColor({}, "tint");
  const textSecondary = useThemeColor({}, "textSecondary");
  const textColor = useThemeColor({}, "text");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [agentsData, teamsData] = await Promise.all([
      storage.getAgents(),
      storage.getTeams(),
    ]);
    setAgents(agentsData);
    setTeams(teamsData);
  };

  const toggleTech = (tech: string) => {
    setSelectedTech((prev) =>
      prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech]
    );
  };

  const toggleAgent = (agentId: string) => {
    setSelectedAgents((prev) =>
      prev.includes(agentId) ? prev.filter((id) => id !== agentId) : [...prev, agentId]
    );
  };

  const handleCreate = async () => {
    if (!name.trim()) {
      Alert.alert("Error", "Please enter a project name");
      return;
    }

    if (!description.trim()) {
      Alert.alert("Error", "Please enter a project description");
      return;
    }

    if (selectedTech.length === 0) {
      Alert.alert("Error", "Please select at least one technology");
      return;
    }

    setCreating(true);

    try {
      const newProject: Project = {
        id: Date.now().toString(),
        name: name.trim(),
        description: description.trim(),
        status: "planning",
        progress: 0,
        techStack: selectedTech,
        assignedAgents: selectedAgents,
        assignedTeam: selectedTeam,
        repositoryUrl: null,
        deploymentUrl: null,
        qualityScore: 0,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      await storage.addProject(newProject);
      await storage.addActivity({
        id: Date.now().toString(),
        type: "project",
        title: "New project created",
        description: `${newProject.name} is ready for development`,
        timestamp: new Date(),
        status: "success",
      });

      router.back();
    } catch (error) {
      Alert.alert("Error", "Failed to create project");
      console.error(error);
    } finally {
      setCreating(false);
    }
  };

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
            <IconSymbol name="xmark" size={24} color={textSecondary} />
          </Pressable>
          <ThemedText type="subtitle">Create Project</ThemedText>
          <View style={{ width: 24 }} />
        </View>

        {/* Project Name */}
        <View style={styles.section}>
          <ThemedText type="defaultSemiBold" style={styles.label}>
            Project Name
          </ThemedText>
          <TextInput
            style={[styles.input, { backgroundColor: cardBg, color: textColor }]}
            placeholder="Enter project name..."
            placeholderTextColor={textSecondary}
            value={name}
            onChangeText={setName}
            autoFocus
          />
        </View>

        {/* Project Description */}
        <View style={styles.section}>
          <ThemedText type="defaultSemiBold" style={styles.label}>
            Description
          </ThemedText>
          <TextInput
            style={[
              styles.input,
              styles.textArea,
              { backgroundColor: cardBg, color: textColor },
            ]}
            placeholder="Describe the project requirements..."
            placeholderTextColor={textSecondary}
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        {/* Technology Stack */}
        <View style={styles.section}>
          <ThemedText type="defaultSemiBold" style={styles.label}>
            Technology Stack
          </ThemedText>
          <View style={styles.techGrid}>
            {TECH_STACKS.map((tech) => (
              <Pressable
                key={tech}
                onPress={() => toggleTech(tech)}
                style={[
                  styles.techChip,
                  {
                    backgroundColor: selectedTech.includes(tech) ? tint : cardBg,
                  },
                ]}
              >
                <ThemedText
                  style={[
                    styles.techChipText,
                    { color: selectedTech.includes(tech) ? "#FFFFFF" : textColor },
                  ]}
                >
                  {tech}
                </ThemedText>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Assign Agents */}
        <View style={styles.section}>
          <ThemedText type="defaultSemiBold" style={styles.label}>
            Assign Agents (Optional)
          </ThemedText>
          {agents.length === 0 ? (
            <ThemedText style={[styles.emptyText, { color: textSecondary }]}>
              No agents available
            </ThemedText>
          ) : (
            <View style={styles.agentsList}>
              {agents.map((agent) => (
                <Pressable
                  key={agent.id}
                  onPress={() => toggleAgent(agent.id)}
                  style={[
                    styles.agentItem,
                    {
                      backgroundColor: cardBg,
                      borderWidth: 2,
                      borderColor: selectedAgents.includes(agent.id)
                        ? tint
                        : "transparent",
                    },
                  ]}
                >
                  <View style={styles.agentInfo}>
                    <ThemedText type="defaultSemiBold">{agent.name}</ThemedText>
                    <ThemedText style={[styles.agentType, { color: textSecondary }]}>
                      {agent.type.charAt(0).toUpperCase() + agent.type.slice(1)}
                    </ThemedText>
                  </View>
                  {selectedAgents.includes(agent.id) && (
                    <IconSymbol name="checkmark.circle.fill" size={24} color={tint} />
                  )}
                </Pressable>
              ))}
            </View>
          )}
        </View>

        {/* Assign Team */}
        <View style={styles.section}>
          <ThemedText type="defaultSemiBold" style={styles.label}>
            Assign Team (Optional)
          </ThemedText>
          {teams.length === 0 ? (
            <ThemedText style={[styles.emptyText, { color: textSecondary }]}>
              No teams available
            </ThemedText>
          ) : (
            <View style={styles.teamsList}>
              {teams.map((team) => (
                <Pressable
                  key={team.id}
                  onPress={() => setSelectedTeam(team.id === selectedTeam ? null : team.id)}
                  style={[
                    styles.teamItem,
                    {
                      backgroundColor: cardBg,
                      borderWidth: 2,
                      borderColor: selectedTeam === team.id ? tint : "transparent",
                    },
                  ]}
                >
                  <View style={styles.teamInfo}>
                    <ThemedText type="defaultSemiBold">{team.name}</ThemedText>
                    <ThemedText style={[styles.teamDesc, { color: textSecondary }]}>
                      {team.members.length} members
                    </ThemedText>
                  </View>
                  {selectedTeam === team.id && (
                    <IconSymbol name="checkmark.circle.fill" size={24} color={tint} />
                  )}
                </Pressable>
              ))}
            </View>
          )}
        </View>

        {/* Create Button */}
        <Pressable
          style={[
            styles.createButton,
            {
              backgroundColor: tint,
              opacity:
                !name.trim() || !description.trim() || selectedTech.length === 0 || creating
                  ? 0.5
                  : 1,
            },
          ]}
          onPress={handleCreate}
          disabled={
            !name.trim() || !description.trim() || selectedTech.length === 0 || creating
          }
        >
          <ThemedText style={styles.createButtonText}>
            {creating ? "Creating..." : "Create Project"}
          </ThemedText>
        </Pressable>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
    marginBottom: 32,
  },
  section: {
    marginBottom: 24,
  },
  label: {
    marginBottom: 12,
  },
  input: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    fontSize: 16,
    lineHeight: 20,
  },
  textArea: {
    minHeight: 100,
    paddingTop: 14,
  },
  techGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  techChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  techChipText: {
    fontSize: 14,
    fontWeight: "600",
    lineHeight: 18,
  },
  agentsList: {
    gap: 12,
  },
  agentItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
  },
  agentInfo: {
    flex: 1,
    gap: 4,
  },
  agentType: {
    fontSize: 14,
    lineHeight: 18,
  },
  teamsList: {
    gap: 12,
  },
  teamItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
  },
  teamInfo: {
    flex: 1,
    gap: 4,
  },
  teamDesc: {
    fontSize: 14,
    lineHeight: 18,
  },
  emptyText: {
    fontSize: 15,
    lineHeight: 20,
    textAlign: "center",
    paddingVertical: 16,
  },
  createButton: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 16,
  },
  createButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    lineHeight: 20,
  },
});
