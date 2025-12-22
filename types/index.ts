export type AgentStatus = "active" | "idle" | "error" | "training";
export type AgentType = "devops" | "frontend" | "backend" | "fullstack" | "qa" | "architect";
export type ProjectStatus = "planning" | "generating" | "deploying" | "deployed" | "failed";
export type TeamRole = "lead" | "senior" | "mid" | "junior";

export interface Agent {
  id: string;
  name: string;
  type: AgentType;
  status: AgentStatus;
  currentTask: string | null;
  tasksCompleted: number;
  successRate: number;
  uptime: number; // hours
  lastActive: Date;
  capabilities: string[];
  model: string;
  createdAt: Date;
}

export interface TeamMember {
  id: string;
  name: string;
  role: TeamRole;
  avatar: string;
  tasksAssigned: number;
  tasksCompleted: number;
}

export interface Team {
  id: string;
  name: string;
  description: string;
  members: TeamMember[];
  activeProjects: number;
  successRate: number;
  createdAt: Date;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  progress: number; // 0-100
  techStack: string[];
  assignedAgents: string[]; // agent IDs
  assignedTeam: string | null; // team ID
  repositoryUrl: string | null;
  deploymentUrl: string | null;
  qualityScore: number; // 0-100
  createdAt: Date;
  updatedAt: Date;
}

export interface Activity {
  id: string;
  type: "agent" | "team" | "project";
  title: string;
  description: string;
  timestamp: Date;
  status: "success" | "warning" | "error" | "info";
}

export interface Metric {
  label: string;
  value: string | number;
  trend?: "up" | "down" | "stable";
  trendValue?: string;
}

export interface ChartDataPoint {
  label: string;
  value: number;
}
