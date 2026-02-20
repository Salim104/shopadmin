import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// Get all products
export const list = query({
  handler: async (ctx) => {
    return await ctx.db.query("products").order("desc").collect();
  },
});

// Get single product by ID
export const get = query({
  args: { id: v.id("products") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

// Search product by SKU
export const searchBySku = query({
  args: { sku: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("products")
      .withIndex("by_sku", (q) => q.eq("sku", args.sku))
      .first();
  },
});

// Create new product
export const create = mutation({
  args: {
    name: v.string(),
    category: v.string(),
    price: v.number(),
    stock: v.number(),
    status: v.union(
      v.literal("In Stock"),
      v.literal("Low Stock"),
      v.literal("Out of Stock")
    ),
    image: v.string(),
    images: v.optional(v.array(v.string())),
    sku: v.string(),
    brand: v.optional(v.string()),
    collection: v.optional(v.string()),
    modelNumber: v.optional(v.string()),
    storage: v.optional(v.array(v.string())),
    sizes: v.optional(v.array(v.string())),
    colors: v.optional(v.array(v.string())),
    features: v.optional(v.array(v.string())),
    description: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const productId = await ctx.db.insert("products", args);
    return productId;
  },
});

// Update product
export const update = mutation({
  args: {
    id: v.id("products"),
    name: v.optional(v.string()),
    category: v.optional(v.string()),
    price: v.optional(v.number()),
    stock: v.optional(v.number()),
    status: v.optional(
      v.union(
        v.literal("In Stock"),
        v.literal("Low Stock"),
        v.literal("Out of Stock")
      )
    ),
    image: v.optional(v.string()),
    images: v.optional(v.array(v.string())),
    sku: v.optional(v.string()),
    brand: v.optional(v.string()),
    collection: v.optional(v.string()),
    modelNumber: v.optional(v.string()),
    storage: v.optional(v.array(v.string())),
    sizes: v.optional(v.array(v.string())),
    colors: v.optional(v.array(v.string())),
    features: v.optional(v.array(v.string())),
    description: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    await ctx.db.patch(id, updates);
    return id;
  },
});

// Delete product
export const remove = mutation({
  args: { id: v.id("products") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});

// Update stock level
export const updateStock = mutation({
  args: {
    id: v.id("products"),
    stock: v.number(),
  },
  handler: async (ctx, args) => {
    const status =
      args.stock === 0
        ? "Out of Stock"
        : args.stock < 10
        ? "Low Stock"
        : "In Stock";
    await ctx.db.patch(args.id, {
      stock: args.stock,
      status,
    });
    return args.id;
  },
});
