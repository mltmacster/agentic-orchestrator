import { z } from "zod";
import { router, protectedProcedure } from "../_core/trpc";
import * as db from "../db";

export const teamsRouter = router({
  list: protectedProcedure.query(async ({ ctx }) => {
    const teams = await db.getUserTeams(ctx.user.id);
    return teams.map((team: any) => ({
      ...team,
      members: JSON.parse(team.members || "[]"),
      createdAt: new Date(team.createdAt),
      updatedAt: new Date(team.updatedAt),
    }));
  }),

  get: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const team = await db.getTeamById(input.id, ctx.user.id);
      if (!team) throw new Error("Team not found");
      return {
        ...team,
        members: JSON.parse((team as any).members || "[]"),
        createdAt: new Date((team as any).createdAt),
        updatedAt: new Date((team as any).updatedAt),
      };
    }),

  create: protectedProcedure
    .input(
      z.object({
        name: z.string(),
        description: z.string(),
        members: z.array(z.any()),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const now = new Date();
      const teamData = {
        id: crypto.randomUUID(),
        userId: ctx.user.id,
        name: input.name,
        description: input.description,
        members: JSON.stringify(input.members),
        activeProjects: 0,
        successRate: 100,
        createdAt: now,
        updatedAt: now,
      };
      await db.createTeam(teamData);
      return { ...teamData, members: input.members };
    }),

  update: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().optional(),
        description: z.string().optional(),
        members: z.array(z.any()).optional(),
        activeProjects: z.number().optional(),
        successRate: z.number().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const { id, members, ...updates } = input;
      await db.updateTeam(id, ctx.user.id, {
        ...updates,
        ...(members && { members: JSON.stringify(members) }),
        updatedAt: new Date(),
      });
      const team = await db.getTeamById(id, ctx.user.id);
      if (!team) throw new Error("Team not found");
      return {
        ...team,
        members: JSON.parse((team as any).members || "[]"),
        createdAt: new Date((team as any).createdAt),
        updatedAt: new Date((team as any).updatedAt),
      };
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      await db.deleteTeam(input.id, ctx.user.id);
      return { success: true };
    }),
});
