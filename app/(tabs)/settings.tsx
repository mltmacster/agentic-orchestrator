import { useState } from "react";
import {
  StyleSheet,
  ScrollView,
  View,
  Pressable,
  Switch,
  Alert,
  Linking,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useThemeColor } from "@/hooks/use-theme-color";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { storage } from "@/lib/storage";
import { haptics } from "@/lib/haptics";
import Constants from "expo-constants";

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(true);

  const cardBg = useThemeColor({}, "card");
  const tint = useThemeColor({}, "tint");
  const textSecondary = useThemeColor({}, "textSecondary");
  const border = colorScheme === "dark" ? "#2C2C2E" : "#E5E5EA";

  const handleClearData = () => {
    Alert.alert(
      "Clear All Data",
      "This will delete all agents, teams, projects, and activities. This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear",
          style: "destructive",
          onPress: async () => {
            await storage.clearAll();
            await storage.initialize();
            haptics.success();
            Alert.alert("Success", "All data has been cleared");
          },
        },
      ]
    );
  };

  const handleToggleNotifications = (value: boolean) => {
    setNotificationsEnabled(value);
    haptics.selection();
  };

  const handleToggleAnalytics = (value: boolean) => {
    setAnalyticsEnabled(value);
    haptics.selection();
  };

  const handleToggleAutoRefresh = (value: boolean) => {
    setAutoRefresh(value);
    haptics.selection();
  };

  const openLink = (url: string) => {
    haptics.light();
    Linking.openURL(url);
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
          <ThemedText type="title">Settings</ThemedText>
        </View>

        {/* Profile Section */}
        <View style={styles.section}>
          <ThemedText type="defaultSemiBold" style={styles.sectionTitle}>
            Profile
          </ThemedText>
          <ThemedView style={[styles.card, { backgroundColor: cardBg }]}>
            <View style={styles.profileHeader}>
              <View style={[styles.avatar, { backgroundColor: tint + "20" }]}>
                <ThemedText style={[styles.avatarText, { color: tint }]}>👤</ThemedText>
              </View>
              <View style={styles.profileInfo}>
                <ThemedText type="defaultSemiBold">Admin User</ThemedText>
                <ThemedText style={[styles.profileEmail, { color: textSecondary }]}>
                  admin@agentic.ai
                </ThemedText>
              </View>
            </View>
          </ThemedView>
        </View>

        {/* Preferences */}
        <View style={styles.section}>
          <ThemedText type="defaultSemiBold" style={styles.sectionTitle}>
            Preferences
          </ThemedText>
          <ThemedView style={[styles.card, { backgroundColor: cardBg }]}>
            <View style={styles.settingRow}>
              <View style={styles.settingInfo}>
                <ThemedText>Push Notifications</ThemedText>
                <ThemedText style={[styles.settingDesc, { color: textSecondary }]}>
                  Receive alerts for important events
                </ThemedText>
              </View>
              <Switch
                value={notificationsEnabled}
                onValueChange={handleToggleNotifications}
                trackColor={{ false: border, true: tint }}
                thumbColor="#FFFFFF"
              />
            </View>

            <View style={[styles.divider, { backgroundColor: border }]} />

            <View style={styles.settingRow}>
              <View style={styles.settingInfo}>
                <ThemedText>Analytics</ThemedText>
                <ThemedText style={[styles.settingDesc, { color: textSecondary }]}>
                  Help improve the app with usage data
                </ThemedText>
              </View>
              <Switch
                value={analyticsEnabled}
                onValueChange={handleToggleAnalytics}
                trackColor={{ false: border, true: tint }}
                thumbColor="#FFFFFF"
              />
            </View>

            <View style={[styles.divider, { backgroundColor: border }]} />

            <View style={styles.settingRow}>
              <View style={styles.settingInfo}>
                <ThemedText>Auto Refresh</ThemedText>
                <ThemedText style={[styles.settingDesc, { color: textSecondary }]}>
                  Automatically update data in real-time
                </ThemedText>
              </View>
              <Switch
                value={autoRefresh}
                onValueChange={handleToggleAutoRefresh}
                trackColor={{ false: border, true: tint }}
                thumbColor="#FFFFFF"
              />
            </View>
          </ThemedView>
        </View>

        {/* Appearance */}
        <View style={styles.section}>
          <ThemedText type="defaultSemiBold" style={styles.sectionTitle}>
            Appearance
          </ThemedText>
          <ThemedView style={[styles.card, { backgroundColor: cardBg }]}>
            <View style={styles.settingRow}>
              <View style={styles.settingInfo}>
                <ThemedText>Theme</ThemedText>
                <ThemedText style={[styles.settingDesc, { color: textSecondary }]}>
                  {colorScheme === "dark" ? "Dark Mode" : "Light Mode"}
                </ThemedText>
              </View>
              <ThemedText style={[styles.settingValue, { color: textSecondary }]}>
                System
              </ThemedText>
            </View>
          </ThemedView>
        </View>

        {/* Data & Storage */}
        <View style={styles.section}>
          <ThemedText type="defaultSemiBold" style={styles.sectionTitle}>
            Data & Storage
          </ThemedText>
          <ThemedView style={[styles.card, { backgroundColor: cardBg }]}>
            <Pressable onPress={handleClearData} style={styles.settingRow}>
              <View style={styles.settingInfo}>
                <ThemedText style={{ color: "#FF453A" }}>Clear All Data</ThemedText>
                <ThemedText style={[styles.settingDesc, { color: textSecondary }]}>
                  Delete all agents, teams, and projects
                </ThemedText>
              </View>
              <IconSymbol name="chevron.right" size={20} color={textSecondary} />
            </Pressable>
          </ThemedView>
        </View>

        {/* About */}
        <View style={styles.section}>
          <ThemedText type="defaultSemiBold" style={styles.sectionTitle}>
            About
          </ThemedText>
          <ThemedView style={[styles.card, { backgroundColor: cardBg }]}>
            <View style={styles.settingRow}>
              <ThemedText>Version</ThemedText>
              <ThemedText style={[styles.settingValue, { color: textSecondary }]}>
                {Constants.expoConfig?.version || "1.0.0"}
              </ThemedText>
            </View>

            <View style={[styles.divider, { backgroundColor: border }]} />

            <Pressable
              onPress={() => openLink("https://agentic.ai/privacy")}
              style={styles.settingRow}
            >
              <ThemedText>Privacy Policy</ThemedText>
              <IconSymbol name="chevron.right" size={20} color={textSecondary} />
            </Pressable>

            <View style={[styles.divider, { backgroundColor: border }]} />

            <Pressable
              onPress={() => openLink("https://agentic.ai/terms")}
              style={styles.settingRow}
            >
              <ThemedText>Terms of Service</ThemedText>
              <IconSymbol name="chevron.right" size={20} color={textSecondary} />
            </Pressable>

            <View style={[styles.divider, { backgroundColor: border }]} />

            <Pressable
              onPress={() => openLink("https://agentic.ai/support")}
              style={styles.settingRow}
            >
              <ThemedText>Help & Support</ThemedText>
              <IconSymbol name="chevron.right" size={20} color={textSecondary} />
            </Pressable>
          </ThemedView>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <ThemedText style={[styles.footerText, { color: textSecondary }]}>
            Agentic Orchestrator
          </ThemedText>
          <ThemedText style={[styles.footerText, { color: textSecondary }]}>
            © 2024 All rights reserved
          </ThemedText>
        </View>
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
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    marginBottom: 12,
    textTransform: "uppercase",
    fontSize: 13,
    letterSpacing: 0.5,
  },
  card: {
    borderRadius: 16,
    overflow: "hidden",
  },
  profileHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 16,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    fontSize: 32,
    lineHeight: 32,
  },
  profileInfo: {
    flex: 1,
    gap: 4,
  },
  profileEmail: {
    fontSize: 14,
    lineHeight: 18,
  },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    minHeight: 60,
  },
  settingInfo: {
    flex: 1,
    gap: 4,
  },
  settingDesc: {
    fontSize: 13,
    lineHeight: 17,
  },
  settingValue: {
    fontSize: 15,
    lineHeight: 20,
  },
  divider: {
    height: 1,
    marginLeft: 16,
  },
  footer: {
    alignItems: "center",
    gap: 4,
    paddingVertical: 32,
  },
  footerText: {
    fontSize: 13,
    lineHeight: 17,
  },
});
