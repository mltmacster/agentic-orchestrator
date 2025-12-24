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
import { Team } from "@/types";

export default function CreateTeamScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [creating, setCreating] = useState(false);

  const cardBg = useThemeColor({}, "card");
  const tint = useThemeColor({}, "tint");
  const textSecondary = useThemeColor({}, "textSecondary");
  const textColor = useThemeColor({}, "text");

  const handleCreate = async () => {
    if (!name.trim()) {
      Alert.alert("Error", "Please enter a team name");
      return;
    }

    if (!description.trim()) {
      Alert.alert("Error", "Please enter a team description");
      return;
    }

    setCreating(true);

    try {
      const newTeam: Team = {
        id: Date.now().toString(),
        name: name.trim(),
        description: description.trim(),
        members: [],
        activeProjects: 0,
        successRate: 0,
        createdAt: new Date(),
      };

      await storage.addTeam(newTeam);
      await storage.addActivity({
        id: Date.now().toString(),
        type: "team",
        title: "New team created",
        description: `${newTeam.name} is ready for collaboration`,
        timestamp: new Date(),
        status: "success",
      });

      router.back();
    } catch (error) {
      Alert.alert("Error", "Failed to create team");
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
          <ThemedText type="subtitle">Create Team</ThemedText>
          <View style={{ width: 24 }} />
        </View>

        {/* Team Name */}
        <View style={styles.section}>
          <ThemedText type="defaultSemiBold" style={styles.label}>
            Team Name
          </ThemedText>
          <TextInput
            style={[styles.input, { backgroundColor: cardBg, color: textColor }]}
            placeholder="Enter team name..."
            placeholderTextColor={textSecondary}
            value={name}
            onChangeText={setName}
            autoFocus
          />
        </View>

        {/* Team Description */}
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
            placeholder="Describe the team's purpose and responsibilities..."
            placeholderTextColor={textSecondary}
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        {/* Info */}
        <ThemedView style={[styles.infoBox, { backgroundColor: cardBg }]}>
          <IconSymbol name="info.circle.fill" size={20} color={tint} />
          <ThemedText style={[styles.infoText, { color: textSecondary }]}>
            You can add team members after creating the team
          </ThemedText>
        </ThemedView>

        {/* Create Button */}
        <Pressable
          style={[
            styles.createButton,
            {
              backgroundColor: tint,
              opacity: !name.trim() || !description.trim() || creating ? 0.5 : 1,
            },
          ]}
          onPress={handleCreate}
          disabled={!name.trim() || !description.trim() || creating}
        >
          <ThemedText style={styles.createButtonText}>
            {creating ? "Creating..." : "Create Team"}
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
  infoBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
  },
  infoText: {
    flex: 1,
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
