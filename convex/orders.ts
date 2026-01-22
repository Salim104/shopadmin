import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// Get all orders
export const list = query({
  handler: async (ctx) => {
    return await ctx.db.query("orders").order("desc").collect();
  },
});

// Get single order by ID
export const get = query({
  args: { id: v.id("orders") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

// Create new order
export const create = mutation({
  args: {
    customer: v.string(),
    amount: v.number(),
    status: v.union(
      v.literal("SHIPPED"),
      v.literal("PENDING"),
      v.literal("CANCELLED")
    ),
    date: v.string(),
  },
  handler: async (ctx, args) => {
    const orderId = await ctx.db.insert("orders", args);
    return orderId;
  },
});

// Update order status
export const updateStatus = mutation({
  args: {
    id: v.id("orders"),
    status: v.union(
      v.literal("SHIPPED"),
      v.literal("PENDING"),
      v.literal("CANCELLED")
    ),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, { status: args.status });
    return args.id;
  },
});

// Update order
export const update = mutation({
  args: {
    id: v.id("orders"),
    customer: v.optional(v.string()),
    amount: v.optional(v.number()),
    status: v.optional(
      v.union(
        v.literal("SHIPPED"),
        v.literal("PENDING"),
        v.literal("CANCELLED")
      )
    ),
    date: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    await ctx.db.patch(id, updates);
    return id;
  },
});

// Delete order
export const remove = mutation({
  args: { id: v.id("orders") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});
