import { mutation } from "./_generated/server";

export const seedDatabase = mutation({
  handler: async (ctx) => {
    // Check if data already exists
    const existingProducts = await ctx.db.query("products").collect();
    if (existingProducts.length > 0) {
      return { message: "Database already seeded" };
    }

    // Seed Users
    await ctx.db.insert("users", {
      name: "Alex Rivera",
      email: "alex@example.com",
      role: "Super Admin",
      status: "active",
    });
    await ctx.db.insert("users", {
      name: "Sarah Chen",
      email: "sarah@example.com",
      role: "Manager",
      status: "active",
    });
    await ctx.db.insert("users", {
      name: "Michael Jordan",
      email: "mj@example.com",
      role: "User",
      status: "active",
    });
    await ctx.db.insert("users", {
      name: "Emma Watson",
      email: "emma@example.com",
      role: "User",
      status: "inactive",
    });

    // Seed Products
    await ctx.db.insert("products", {
      name: "iPhone 15 Pro Max",
      category: "Electronics",
      price: 1199,
      stock: 45,
      status: "In Stock",
      sku: "IP15PM-BLK",
      image:
        "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=100&q=80",
    });
    await ctx.db.insert("products", {
      name: "Eames Lounge Chair",
      category: "Furniture",
      price: 1799,
      stock: 12,
      status: "In Stock",
      sku: "ELC-WD",
      image:
        "https://images.unsplash.com/photo-1598300046647-5d7759e18197?w=100&q=80",
    });
    await ctx.db.insert("products", {
      name: "Keychron K2 V2",
      category: "Accessories",
      price: 99,
      stock: 5,
      status: "Low Stock",
      sku: "K2-V2",
      image:
        "https://images.unsplash.com/photo-1618384800394-245efb308fbc?w=100&q=80",
    });
    await ctx.db.insert("products", {
      name: "Wireless Headphones",
      category: "Accessories",
      price: 299,
      stock: 0,
      status: "Out of Stock",
      sku: "WH-X1000",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&q=80",
    });

    // Seed Orders
    await ctx.db.insert("orders", {
      customer: "Alex Thompson",
      amount: 249.0,
      status: "SHIPPED",
      date: "2024-05-24",
    });
    await ctx.db.insert("orders", {
      customer: "Maria Garcia",
      amount: 1120.5,
      status: "PENDING",
      date: "2024-05-23",
    });
    await ctx.db.insert("orders", {
      customer: "James Wilson",
      amount: 89.99,
      status: "SHIPPED",
      date: "2024-05-23",
    });
    await ctx.db.insert("orders", {
      customer: "Sarah Johnson",
      amount: 450.0,
      status: "CANCELLED",
      date: "2024-05-22",
    });

    // Seed Coupons
    await ctx.db.insert("coupons", {
      code: "SUMMER20",
      discount: "20%",
      expiry: "2024-08-31",
      status: "active",
    });

    // Seed Categories
    await ctx.db.insert("categories", {
      name: "Electronics",
      count: 120,
      image:
        "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=100&q=80",
    });
    await ctx.db.insert("categories", {
      name: "Furniture",
      count: 45,
      image:
        "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=100&q=80",
    });

    // Seed Banners
    await ctx.db.insert("banners", {
      title: "Summer Collection",
      status: "active",
      image:
        "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&q=80",
    });

    return { message: "Database seeded successfully" };
  },
});
