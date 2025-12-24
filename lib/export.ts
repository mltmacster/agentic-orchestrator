import { Paths, File } from "expo-file-system";
import * as Sharing from "expo-sharing";
import { Agent, Team, Project, Activity } from "@/types";

/**
 * Export utilities for generating CSV and sharing files
 */
export const exportUtils = {
  /**
   * Convert agents data to CSV format
   */
  agentsToCSV(agents: Agent[]): string {
    const headers = ["ID", "Name", "Type", "Status", "Tasks Completed", "Success Rate", "Created At"];
    const rows = agents.map((agent) => [
      agent.id,
      agent.name,
      agent.type,
      agent.status,
      agent.tasksCompleted.toString(),
      `${agent.successRate}%`,
      new Date(agent.createdAt).toLocaleDateString(),
    ]);

    return [headers, ...rows].map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n");
  },

  /**
   * Convert teams data to CSV format
   */
  teamsToCSV(teams: Team[]): string {
    const headers = ["ID", "Name", "Members Count", "Active Projects", "Success Rate", "Created At"];
    const rows = teams.map((team) => [
      team.id,
      team.name,
      team.members.length.toString(),
      team.activeProjects.toString(),
      `${team.successRate}%`,
      new Date(team.createdAt).toLocaleDateString(),
    ]);

    return [headers, ...rows].map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n");
  },

  /**
   * Convert projects data to CSV format
   */
  projectsToCSV(projects: Project[]): string {
    const headers = [
      "ID",
      "Name",
      "Status",
      "Progress",
      "Tech Stack",
      "Quality Score",
      "Created At",
    ];
    const rows = projects.map((project) => [
      project.id,
      project.name,
      project.status,
      `${project.progress}%`,
      project.techStack.join("; "),
      project.qualityScore.toString(),
      new Date(project.createdAt).toLocaleDateString(),
    ]);

    return [headers, ...rows].map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n");
  },

  /**
   * Convert activities data to CSV format
   */
  activitiesToCSV(activities: Activity[]): string {
    const headers = ["ID", "Type", "Title", "Description", "Status", "Timestamp"];
    const rows = activities.map((activity) => [
      activity.id,
      activity.type,
      activity.title,
      activity.description,
      activity.status,
      new Date(activity.timestamp).toLocaleString(),
    ]);

    return [headers, ...rows].map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n");
  },

  /**
   * Generate analytics summary CSV
   */
  analyticsToCSV(data: {
    totalAgents: number;
    activeAgents: number;
    totalTeams: number;
    totalProjects: number;
    avgSuccessRate: number;
    avgEfficiency: number;
    avgQualityScore: number;
  }): string {
    const headers = ["Metric", "Value"];
    const rows = [
      ["Total Agents", data.totalAgents.toString()],
      ["Active Agents", data.activeAgents.toString()],
      ["Total Teams", data.totalTeams.toString()],
      ["Total Projects", data.totalProjects.toString()],
      ["Average Success Rate", `${data.avgSuccessRate.toFixed(1)}%`],
      ["Average Team Efficiency", `${data.avgEfficiency.toFixed(1)}%`],
      ["Average Quality Score", data.avgQualityScore.toFixed(1)],
    ];

    return [headers, ...rows].map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n");
  },

  /**
   * Save CSV file and share it
   */
  async exportAndShare(filename: string, csvContent: string): Promise<void> {
    try {
      const file = new File(Paths.cache, filename);
      await file.write(csvContent);

      const canShare = await Sharing.isAvailableAsync();
      if (canShare) {
        await Sharing.shareAsync(file.uri, {
          mimeType: "text/csv",
          dialogTitle: `Export ${filename}`,
          UTI: "public.comma-separated-values-text",
        });
      } else {
        throw new Error("Sharing is not available on this device");
      }
    } catch (error) {
      console.error("Export error:", error);
      throw error;
    }
  },

  /**
   * Generate PDF report (simple text-based for now)
   */
  generatePDFReport(data: {
    title: string;
    sections: Array<{ heading: string; content: string }>;
  }): string {
    let report = `${data.title}\n`;
    report += `Generated: ${new Date().toLocaleString()}\n`;
    report += "=".repeat(50) + "\n\n";

    data.sections.forEach((section) => {
      report += `${section.heading}\n`;
      report += "-".repeat(section.heading.length) + "\n";
      report += `${section.content}\n\n`;
    });

    return report;
  },

  /**
   * Export PDF report
   */
  async exportPDFReport(filename: string, reportContent: string): Promise<void> {
    try {
      const file = new File(Paths.cache, filename);
      await file.write(reportContent);

      const canShare = await Sharing.isAvailableAsync();
      if (canShare) {
        await Sharing.shareAsync(file.uri, {
          mimeType: "text/plain",
          dialogTitle: `Export ${filename}`,
        });
      }
    } catch (error) {
      console.error("PDF export error:", error);
      throw error;
    }
  },
};
