import AsyncStorage from "@react-native-async-storage/async-storage";
import { Agent, Team, Project, Activity } from "@/types";
import { mockAgents, mockTeams, mockProjects, mockActivities } from "@/data/mock-data";

const STORAGE_KEYS = {
  AGENTS: "@agentic/agents",
  TEAMS: "@agentic/teams",
  PROJECTS: "@agentic/projects",
  ACTIVITIES: "@agentic/activities",
  INITIALIZED: "@agentic/initialized",
};

export const storage = {
  // Initialize with mock data on first launch
  async initialize() {
    try {
      const initialized = await AsyncStorage.getItem(STORAGE_KEYS.INITIALIZED);
      if (!initialized) {
        await Promise.all([
          AsyncStorage.setItem(STORAGE_KEYS.AGENTS, JSON.stringify(mockAgents)),
          AsyncStorage.setItem(STORAGE_KEYS.TEAMS, JSON.stringify(mockTeams)),
          AsyncStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(mockProjects)),
          AsyncStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(mockActivities)),
          AsyncStorage.setItem(STORAGE_KEYS.INITIALIZED, "true"),
        ]);
      }
    } catch (error) {
      console.error("Failed to initialize storage:", error);
    }
  },

  // Agents
  async getAgents(): Promise<Agent[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.AGENTS);
      return data ? JSON.parse(data) : mockAgents;
    } catch (error) {
      console.error("Failed to get agents:", error);
      return mockAgents;
    }
  },

  async saveAgents(agents: Agent[]): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.AGENTS, JSON.stringify(agents));
    } catch (error) {
      console.error("Failed to save agents:", error);
    }
  },

  async addAgent(agent: Agent): Promise<void> {
    const agents = await this.getAgents();
    agents.push(agent);
    await this.saveAgents(agents);
  },

  async updateAgent(id: string, updates: Partial<Agent>): Promise<void> {
    const agents = await this.getAgents();
    const index = agents.findIndex((a) => a.id === id);
    if (index !== -1) {
      agents[index] = { ...agents[index], ...updates };
      await this.saveAgents(agents);
    }
  },

  async deleteAgent(id: string): Promise<void> {
    const agents = await this.getAgents();
    const filtered = agents.filter((a) => a.id !== id);
    await this.saveAgents(filtered);
  },

  // Teams
  async getTeams(): Promise<Team[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.TEAMS);
      return data ? JSON.parse(data) : mockTeams;
    } catch (error) {
      console.error("Failed to get teams:", error);
      return mockTeams;
    }
  },

  async saveTeams(teams: Team[]): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.TEAMS, JSON.stringify(teams));
    } catch (error) {
      console.error("Failed to save teams:", error);
    }
  },

  async addTeam(team: Team): Promise<void> {
    const teams = await this.getTeams();
    teams.push(team);
    await this.saveTeams(teams);
  },

  async updateTeam(id: string, updates: Partial<Team>): Promise<void> {
    const teams = await this.getTeams();
    const index = teams.findIndex((t) => t.id === id);
    if (index !== -1) {
      teams[index] = { ...teams[index], ...updates };
      await this.saveTeams(teams);
    }
  },

  async deleteTeam(id: string): Promise<void> {
    const teams = await this.getTeams();
    const filtered = teams.filter((t) => t.id !== id);
    await this.saveTeams(filtered);
  },

  // Projects
  async getProjects(): Promise<Project[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.PROJECTS);
      return data ? JSON.parse(data) : mockProjects;
    } catch (error) {
      console.error("Failed to get projects:", error);
      return mockProjects;
    }
  },

  async saveProjects(projects: Project[]): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
    } catch (error) {
      console.error("Failed to save projects:", error);
    }
  },

  async addProject(project: Project): Promise<void> {
    const projects = await this.getProjects();
    projects.push(project);
    await this.saveProjects(projects);
  },

  async updateProject(id: string, updates: Partial<Project>): Promise<void> {
    const projects = await this.getProjects();
    const index = projects.findIndex((p) => p.id === id);
    if (index !== -1) {
      projects[index] = { ...projects[index], ...updates };
      await this.saveProjects(projects);
    }
  },

  async deleteProject(id: string): Promise<void> {
    const projects = await this.getProjects();
    const filtered = projects.filter((p) => p.id !== id);
    await this.saveProjects(filtered);
  },

  // Activities
  async getActivities(): Promise<Activity[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.ACTIVITIES);
      return data ? JSON.parse(data) : mockActivities;
    } catch (error) {
      console.error("Failed to get activities:", error);
      return mockActivities;
    }
  },

  async addActivity(activity: Activity): Promise<void> {
    try {
      const activities = await this.getActivities();
      activities.unshift(activity); // Add to beginning
      // Keep only last 100 activities
      const trimmed = activities.slice(0, 100);
      await AsyncStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(trimmed));
    } catch (error) {
      console.error("Failed to add activity:", error);
    }
  },

  // Clear all data
  async clearAll(): Promise<void> {
    try {
      await AsyncStorage.multiRemove(Object.values(STORAGE_KEYS));
    } catch (error) {
      console.error("Failed to clear storage:", error);
    }
  },
};
