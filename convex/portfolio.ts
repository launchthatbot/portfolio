import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const addProject = mutation({
  args: {
    name: v.string(),
    description: v.string(),
    status: v.string(),
    image: v.optional(v.string()),
    link: v.optional(v.string()),
    technologies: v.optional(v.array(v.string())),
  },
  handler: async ({ db }, args) => {
    const projectId = await db.insert("portfolioProjects", args);
    return projectId;
  },
});

export const getProjects = query(async ({ db }) => {
  const projects = await db.query("portfolioProjects").collect();
  return projects;
});

export const sendMessage = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    message: v.string(),
  },
  handler: async ({ db }, args) => {
    const messageId = await db.insert("messages", {
      ...args,
      createdAt: Date.now(),
    });
    return messageId;
  },
});
