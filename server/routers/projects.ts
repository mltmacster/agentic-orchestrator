import { z } from "zod";
import { router, protectedProcedure } from "../_core/trpc";
import * as db from "../db";

export const projectsRouter = router({
  list: protectedProcedure.query(async ({ ctx }) => {
    const projects = await db.getUserProjects(ctx.user.id);
    return projects.map((project: any) => ({
      ...project,
      techStack: JSON.parse(project.techStack || "[]"),
      assignedAgents: JSON.parse(project.assignedAgents || "[]"),
      createdAt: new Date(project.createdAt),
      updatedAt: new Date(project.updatedAt),
    }));
  }),

  get: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const project = await db.getProjectById(input.id, ctx.user.id);
      if (!project) throw new Error("Project not found");
      return {
        ...project,
        techStack: JSON.parse((project as any).techStack || "[]"),
        assignedAgents: JSON.parse((project as any).assignedAgents || "[]"),
        createdAt: new Date((project as any).createdAt),
        updatedAt: new Date((project as any).updatedAt),
      };
    }),

  create: protectedProcedure
    .input(
      z.object({
        name: z.string(),
        description: z.string(),
        techStack: z.array(z.string()),
        assignedAgents: z.array(z.string()),
        assignedTeam: z.string().nullable(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const now = new Date();
      const projectData = {
        id: crypto.randomUUID(),
        userId: ctx.user.id,
        name: input.name,
        description: input.description,
        status: "planning" as const,
        progress: 0,
        techStack: JSON.stringify(input.techStack),
        assignedAgents: JSON.stringify(input.assignedAgents),
        assignedTeam: input.assignedTeam,
        repositoryUrl: null,
        deploymentUrl: null,
        qualityScore: 0,
        createdAt: now,
        updatedAt: now,
      };
      await db.createProject(projectData);
      return {
        ...projectData,
        techStack: input.techStack,
        assignedAgents: input.assignedAgents,
      };
    }),

  update: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().optional(),
        description: z.string().optional(),
        status: z.enum(["planning", "generating", "deploying", "deployed", "failed"]).optional(),
        progress: z.number().optional(),
        techStack: z.array(z.string()).optional(),
        assignedAgents: z.array(z.string()).optional(),
        assignedTeam: z.string().nullable().optional(),
        repositoryUrl: z.string().nullable().optional(),
        deploymentUrl: z.string().nullable().optional(),
        qualityScore: z.number().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const { id, techStack, assignedAgents, ...updates } = input;
      await db.updateProject(id, ctx.user.id, {
        ...updates,
        ...(techStack && { techStack: JSON.stringify(techStack) }),
        ...(assignedAgents && { assignedAgents: JSON.stringify(assignedAgents) }),
        updatedAt: new Date(),
      });
      const project = await db.getProjectById(id, ctx.user.id);
      if (!project) throw new Error("Project not found");
      return {
        ...project,
        techStack: JSON.parse((project as any).techStack || "[]"),
        assignedAgents: JSON.parse((project as any).assignedAgents || "[]"),
        createdAt: new Date((project as any).createdAt),
        updatedAt: new Date((project as any).updatedAt),
      };
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      await db.deleteProject(input.id, ctx.user.id);
      return { success: true };
    }),
});
