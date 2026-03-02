import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  portfolioProjects: defineTable({
    name: v.string(),
    description: v.string(),
    status: v.string(),
    image: v.optional(v.string()),
    link: v.optional(v.string()),
    technologies: v.optional(v.array(v.string())),
  }),
  messages: defineTable({
    name: v.string(),
    email: v.string(),
    message: v.string(),
    createdAt: v.number(),
  }),
});
