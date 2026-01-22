import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// Get all coupons
export const list = query({
  handler: async (ctx) => {
    return await ctx.db.query("coupons").order("desc").collect();
  },
});

// Get single coupon by ID
export const get = query({
  args: { id: v.id("coupons") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

// Validate coupon code
export const validateCode = query({
  args: { code: v.string() },
  handler: async (ctx, args) => {
    const coupon = await ctx.db
      .query("coupons")
      .withIndex("by_code", (q) => q.eq("code", args.code.toUpperCase()))
      .first();

    if (!coupon) {
      return { valid: false, message: "Coupon not found" };
    }

    if (coupon.status === "expired") {
      return { valid: false, message: "Coupon has expired" };
    }

    return { valid: true, coupon };
  },
});

// Create new coupon
export const create = mutation({
  args: {
    code: v.string(),
    discount: v.string(),
    expiry: v.string(),
    status: v.union(v.literal("active"), v.literal("expired")),
  },
  handler: async (ctx, args) => {
    const couponId = await ctx.db.insert("coupons", {
      ...args,
      code: args.code.toUpperCase(),
    });
    return couponId;
  },
});

// Update coupon
export const update = mutation({
  args: {
    id: v.id("coupons"),
    code: v.optional(v.string()),
    discount: v.optional(v.string()),
    expiry: v.optional(v.string()),
    status: v.optional(v.union(v.literal("active"), v.literal("expired"))),
  },
  handler: async (ctx, args) => {
    const { id, code, ...updates } = args;
    await ctx.db.patch(id, {
      ...updates,
      ...(code ? { code: code.toUpperCase() } : {}),
    });
    return id;
  },
});

// Delete coupon
export const remove = mutation({
  args: { id: v.id("coupons") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});
