import { useState } from "react";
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
import { Agent, AgentType } from "@/types";

const AGENT_TYPES: { type: AgentType; icon: string; label: string; description: string }[] = [
  {
    type: "devops",
    icon: "⚙️",
    label: "DevOps",
    description: "CI/CD, infrastructure, deployment automation",
  },
  {
    type: "frontend",
    icon: "🎨",
    label: "Frontend",
    description: "UI/UX, React, responsive design",
  },
  {
    type: "backend",
    icon: "🔧",
    label: "Backend",
    description: "APIs, databases, server-side logic",
  },
  {
    type: "fullstack",
    icon: "⚡",
    label: "Full Stack",
    description: "End-to-end application development",
  },
  {
    type: "qa",
    icon: "🔍",
    label: "QA",
    description: "Testing, quality assurance, validation",
  },
  {
    type: "architect",
    icon: "🏗️",
    label: "Architect",
    description: "System design, architecture patterns",
  },
];

export default function CreateAgentScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [name, setName] = useState("");
  const [selectedType, setSelectedType] = useState<AgentType | null>(null);
  const [creating, setCreating] = useState(false);

  const cardBg = useThemeColor({}, "card");
  const tint = useThemeColor({}, "tint");
  const textSecondary = useThemeColor({}, "textSecondary");
  const textColor = useThemeColor({}, "text");

  const handleCreate = async () => {
    if (!name.trim()) {
      Alert.alert("Error", "Please enter an agent name");
      return;
    }

    if (!selectedType) {
      Alert.alert("Error", "Please select an agent type");
      return;
    }

    setCreating(true);

    try {
      const newAgent: Agent = {
        id: Date.now().toString(),
        name: name.trim(),
        type: selectedType,
        status: "idle",
        currentTask: null,
        tasksCompleted: 0,
        successRate: 0,
        uptime: 0,
        lastActive: new Date(),
        capabilities: getDefaultCapabilities(selectedType),
        model: "GPT-4",
        createdAt: new Date(),
      };

      await storage.addAgent(newAgent);
      await storage.addActivity({
        id: Date.now().toString(),
        type: "agent",
        title: "New agent created",
        description: `${newAgent.name} is ready to start working`,
        timestamp: new Date(),
        status: "success",
      });

      router.back();
    } catch (error) {
      Alert.alert("Error", "Failed to create agent");
      console.error(error);
    } finally {
      setCreating(false);
    }
  };

  const getDefaultCapabilities = (type: AgentType): string[] => {
    switch (type) {
      case "devops":
        return ["CI/CD", "Docker", "Kubernetes", "AWS", "Terraform"];
      case "frontend":
        return ["React", "TypeScript", "Tailwind", "Next.js", "UI/UX"];
      case "backend":
        return ["Node.js", "PostgreSQL", "Redis", "GraphQL", "REST APIs"];
      case "fullstack":
        return ["React", "Node.js", "MongoDB", "AWS", "Docker"];
      case "qa":
        return ["Jest", "Cypress", "Playwright", "Test Automation"];
      case "architect":
        return ["System Design", "Architecture Patterns", "Scalability"];
      default:
        return [];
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
          <ThemedText type="subtitle">Create Agent</ThemedText>
          <View style={{ width: 24 }} />
        </View>

        {/* Agent Name */}
        <View style={styles.section}>
          <ThemedText type="defaultSemiBold" style={styles.label}>
            Agent Name
          </ThemedText>
          <TextInput
            style={[styles.input, { backgroundColor: cardBg, color: textColor }]}
            placeholder="Enter agent name..."
            placeholderTextColor={textSecondary}
            value={name}
            onChangeText={setName}
            autoFocus
          />
        </View>

        {/* Agent Type */}
        <View style={styles.section}>
          <ThemedText type="defaultSemiBold" style={styles.label}>
            Agent Type
          </ThemedText>
          <View style={styles.typesGrid}>
            {AGENT_TYPES.map((agentType) => (
              <Pressable
                key={agentType.type}
                onPress={() => setSelectedType(agentType.type)}
                style={[
                  styles.typeCard,
                  {
                    backgroundColor: cardBg,
                    borderWidth: 2,
                    borderColor:
                      selectedType === agentType.type ? tint : "transparent",
                  },
                ]}
              >
                <ThemedText style={styles.typeIcon}>{agentType.icon}</ThemedText>
                <ThemedText type="defaultSemiBold">{agentType.label}</ThemedText>
                <ThemedText
                  style={[styles.typeDescription, { color: textSecondary }]}
                  numberOfLines={2}
                >
                  {agentType.description}
                </ThemedText>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Create Button */}
        <Pressable
          style={[
            styles.createButton,
            {
              backgroundColor: tint,
              opacity: !name.trim() || !selectedType || creating ? 0.5 : 1,
            },
          ]}
          onPress={handleCreate}
          disabled={!name.trim() || !selectedType || creating}
        >
          <ThemedText style={styles.createButtonText}>
            {creating ? "Creating..." : "Create Agent"}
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
    marginBottom: 32,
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
  typesGrid: {
    gap: 12,
  },
  typeCard: {
    padding: 16,
    borderRadius: 16,
    gap: 8,
  },
  typeIcon: {
    fontSize: 32,
    lineHeight: 32,
  },
  typeDescription: {
    fontSize: 14,
    lineHeight: 20,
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
