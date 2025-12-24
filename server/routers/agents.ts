import { z } from "zod";
import { router, protectedProcedure } from "../_core/trpc";
import * as db from "../db";

export const agentsRouter = router({
  /**
   * Get all agents for the current user
   */
  list: protectedProcedure.query(async ({ ctx }) => {
    const agents = await db.getUserAgents(ctx.user.id);
    return agents.map((agent: any) => ({
      ...agent,
      capabilities: JSON.parse(agent.capabilities || "[]"),
      lastActive: new Date(agent.lastActive),
      createdAt: new Date(agent.createdAt),
      updatedAt: new Date(agent.updatedAt),
    }));
  }),

  /**
   * Get a single agent by ID
   */
  get: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const agent = await db.getAgentById(input.id, ctx.user.id);
      if (!agent) {
        throw new Error("Agent not found");
      }
      return {
        ...agent,
        capabilities: JSON.parse((agent as any).capabilities || "[]"),
        lastActive: new Date((agent as any).lastActive),
        createdAt: new Date((agent as any).createdAt),
        updatedAt: new Date((agent as any).updatedAt),
      };
    }),

  /**
   * Create a new agent
   */
  create: protectedProcedure
    .input(
      z.object({
        name: z.string(),
        type: z.enum(["devops", "frontend", "backend", "fullstack", "qa", "architect"]),
        model: z.string(),
        capabilities: z.array(z.string()),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const now = new Date();
      const agentData = {
        id: crypto.randomUUID(),
        userId: ctx.user.id,
        name: input.name,
        type: input.type,
        status: "idle" as const,
        currentTask: null,
        tasksCompleted: 0,
        successRate: 100,
        uptime: 0,
        lastActive: now,
        capabilities: JSON.stringify(input.capabilities),
        model: input.model,
        createdAt: now,
        updatedAt: now,
      };

      await db.createAgent(agentData);
      return {
        ...agentData,
        capabilities: input.capabilities,
      };
    }),

  /**
   * Update an agent
   */
  update: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().optional(),
        status: z.enum(["active", "idle", "error", "offline"]).optional(),
        currentTask: z.string().nullable().optional(),
        tasksCompleted: z.number().optional(),
        successRate: z.number().optional(),
        uptime: z.number().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const { id, ...updates } = input;
      await db.updateAgent(id, ctx.user.id, {
        ...updates,
        updatedAt: new Date(),
      });
      const agent = await db.getAgentById(id, ctx.user.id);
      if (!agent) {
        throw new Error("Agent not found");
      }
      return {
        ...agent,
        capabilities: JSON.parse((agent as any).capabilities || "[]"),
        lastActive: new Date((agent as any).lastActive),
        createdAt: new Date((agent as any).createdAt),
        updatedAt: new Date((agent as any).updatedAt),
      };
    }),

  /**
   * Delete an agent
   */
  delete: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      await db.deleteAgent(input.id, ctx.user.id);
      return { success: true };
    }),
});
