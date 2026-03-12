import "dotenv/config";

export default {
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  out: "./drizzle/",
  dbCredentials: {
    // biome-ignore lint/style/noNonNullAssertion: override
    url: process.env.DATABASE_URL!,
  },
};
