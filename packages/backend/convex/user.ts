import { mutation, query } from "./_generated/server";

export const getMany = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (identity === null) {
      throw new Error("Not authenticated");
    }
    const orgId = identity?.orgId as String;
    if (!orgId) throw new Error("Missing Organization");
    const users = ctx.db.query("users").collect();
    return users;
  },
});

export const add = mutation({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    const orgId = identity?.orgId as String;
    if (!orgId) throw new Error("Missing Organization");
    if (identity === null) {
      throw new Error("Not authenticated");
    }
    const user = ctx.db.insert("users", {
      name: "Hassan",
    });
  },
});
