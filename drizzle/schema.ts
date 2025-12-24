import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Agents table
export const agents = mysqlTable("agents", {
  id: varchar("id", { length: 36 }).primaryKey(),
  userId: int("userId").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  type: mysqlEnum("type", ["devops", "frontend", "backend", "fullstack", "qa", "architect"]).notNull(),
  status: mysqlEnum("status", ["active", "idle", "error", "offline"]).default("idle").notNull(),
  currentTask: text("currentTask"),
  tasksCompleted: int("tasksCompleted").default(0).notNull(),
  successRate: int("successRate").default(100).notNull(),
  uptime: int("uptime").default(0).notNull(),
  lastActive: timestamp("lastActive").defaultNow().notNull(),
  capabilities: text("capabilities").notNull(), // JSON array
  model: varchar("model", { length: 255 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// Teams table
export const teams = mysqlTable("teams", {
  id: varchar("id", { length: 36 }).primaryKey(),
  userId: int("userId").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description").notNull(),
  members: text("members").notNull(), // JSON array
  activeProjects: int("activeProjects").default(0).notNull(),
  successRate: int("successRate").default(100).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// Projects table
export const projects = mysqlTable("projects", {
  id: varchar("id", { length: 36 }).primaryKey(),
  userId: int("userId").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description").notNull(),
  status: mysqlEnum("status", ["planning", "generating", "deploying", "deployed", "failed"]).default("planning").notNull(),
  progress: int("progress").default(0).notNull(),
  techStack: text("techStack").notNull(), // JSON array
  assignedAgents: text("assignedAgents").notNull(), // JSON array
  assignedTeam: varchar("assignedTeam", { length: 36 }),
  repositoryUrl: text("repositoryUrl"),
  deploymentUrl: text("deploymentUrl"),
  qualityScore: int("qualityScore").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

// Activities table
export const activities = mysqlTable("activities", {
  id: varchar("id", { length: 36 }).primaryKey(),
  userId: int("userId").notNull(),
  type: mysqlEnum("type", ["agent", "team", "project", "system"]).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description").notNull(),
  status: mysqlEnum("status", ["success", "error", "warning", "info"]).notNull(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
});

export type Agent = typeof agents.$inferSelect;
export type InsertAgent = typeof agents.$inferInsert;
export type Team = typeof teams.$inferSelect;
export type InsertTeam = typeof teams.$inferInsert;
export type Project = typeof projects.$inferSelect;
export type InsertProject = typeof projects.$inferInsert;
export type Activity = typeof activities.$inferSelect;
export type InsertActivity = typeof activities.$inferInsert;
