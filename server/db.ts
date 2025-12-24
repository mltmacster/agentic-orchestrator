import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users } from "../drizzle/schema";
import { ENV } from "./_core/env";

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = "admin";
      updateSet.role = "admin";
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

/**
 * Agent queries
 */
export async function getUserAgents(userId: number) {
  const db = await getDb();
  if (!db) return [];
  const { agents } = await import("../drizzle/schema");
  return db.select().from(agents).where(eq(agents.userId, userId));
}

export async function getAgentById(id: string, userId: number) {
  const db = await getDb();
  if (!db) return null;
  const { agents } = await import("../drizzle/schema");
  const result = await db.select().from(agents).where(eq(agents.id, id));
  return result[0] || null;
}

export async function createAgent(data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { agents } = await import("../drizzle/schema");
  await db.insert(agents).values(data);
  return data.id;
}

export async function updateAgent(id: string, userId: number, data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { agents } = await import("../drizzle/schema");
  await db.update(agents).set(data).where(eq(agents.id, id));
}

export async function deleteAgent(id: string, userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { agents } = await import("../drizzle/schema");
  await db.delete(agents).where(eq(agents.id, id));
}

/**
 * Team queries
 */
export async function getUserTeams(userId: number) {
  const db = await getDb();
  if (!db) return [];
  const { teams } = await import("../drizzle/schema");
  return db.select().from(teams).where(eq(teams.userId, userId));
}

export async function getTeamById(id: string, userId: number) {
  const db = await getDb();
  if (!db) return null;
  const { teams } = await import("../drizzle/schema");
  const result = await db.select().from(teams).where(eq(teams.id, id));
  return result[0] || null;
}

export async function createTeam(data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { teams } = await import("../drizzle/schema");
  await db.insert(teams).values(data);
  return data.id;
}

export async function updateTeam(id: string, userId: number, data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { teams } = await import("../drizzle/schema");
  await db.update(teams).set(data).where(eq(teams.id, id));
}

export async function deleteTeam(id: string, userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { teams } = await import("../drizzle/schema");
  await db.delete(teams).where(eq(teams.id, id));
}

/**
 * Project queries
 */
export async function getUserProjects(userId: number) {
  const db = await getDb();
  if (!db) return [];
  const { projects } = await import("../drizzle/schema");
  return db.select().from(projects).where(eq(projects.userId, userId));
}

export async function getProjectById(id: string, userId: number) {
  const db = await getDb();
  if (!db) return null;
  const { projects } = await import("../drizzle/schema");
  const result = await db.select().from(projects).where(eq(projects.id, id));
  return result[0] || null;
}

export async function createProject(data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { projects } = await import("../drizzle/schema");
  await db.insert(projects).values(data);
  return data.id;
}

export async function updateProject(id: string, userId: number, data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { projects } = await import("../drizzle/schema");
  await db.update(projects).set(data).where(eq(projects.id, id));
}

export async function deleteProject(id: string, userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { projects } = await import("../drizzle/schema");
  await db.delete(projects).where(eq(projects.id, id));
}

/**
 * Activity queries
 */
export async function getUserActivities(userId: number, limit = 50) {
  const db = await getDb();
  if (!db) return [];
  const { activities } = await import("../drizzle/schema");
  return db.select().from(activities).where(eq(activities.userId, userId)).limit(limit);
}

export async function createActivity(data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { activities } = await import("../drizzle/schema");
  await db.insert(activities).values(data);
  return data.id;
}
