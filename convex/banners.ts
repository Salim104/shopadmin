import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// Get all banners
export const list = query({
  handler: async (ctx) => {
    return await ctx.db.query("banners").order("desc").collect();
  },
});

// Get active banners only
export const getActive = query({
  handler: async (ctx) => {
    return await ctx.db
      .query("banners")
      .withIndex("by_status", (q) => q.eq("status", "active"))
      .collect();
  },
});

// Get single banner by ID
export const get = query({
  args: { id: v.id("banners") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

// Create new banner
export const create = mutation({
  args: {
    title: v.string(),
    image: v.string(),
    status: v.union(v.literal("active"), v.literal("inactive")),
  },
  handler: async (ctx, args) => {
    const bannerId = await ctx.db.insert("banners", args);
    return bannerId;
  },
});

// Update banner
export const update = mutation({
  args: {
    id: v.id("banners"),
    title: v.optional(v.string()),
    image: v.optional(v.string()),
    status: v.optional(v.union(v.literal("active"), v.literal("inactive"))),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    await ctx.db.patch(id, updates);
    return id;
  },
});

// Delete banner
export const remove = mutation({
  args: { id: v.id("banners") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});
