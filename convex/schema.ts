import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    name: v.string(),
    email: v.string(),
    role: v.string(),
    status: v.union(v.literal("active"), v.literal("inactive")),
    avatar: v.optional(v.string()),
  }).index("by_email", ["email"]),

  products: defineTable({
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
  })
    .index("by_sku", ["sku"])
    .index("by_category", ["category"])
    .index("by_status", ["status"]),

  orders: defineTable({
    customer: v.string(),
    amount: v.number(),
    status: v.union(
      v.literal("SHIPPED"),
      v.literal("PENDING"),
      v.literal("CANCELLED")
    ),
    date: v.string(),
  })
    .index("by_status", ["status"])
    .index("by_date", ["date"]),

  coupons: defineTable({
    code: v.string(),
    discount: v.string(),
    expiry: v.string(),
    status: v.union(v.literal("active"), v.literal("expired")),
  })
    .index("by_code", ["code"])
    .index("by_status", ["status"]),

  categories: defineTable({
    name: v.string(),
    count: v.number(),
    image: v.string(),
  }).index("by_name", ["name"]),

  banners: defineTable({
    title: v.string(),
    image: v.string(),
    status: v.union(v.literal("active"), v.literal("inactive")),
  }).index("by_status", ["status"]),
});
