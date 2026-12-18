import { betterAuth } from "better-auth";
import { APIError } from "better-auth/api";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

function requireEnv(name: string): string {
  const value: string | undefined = process.env[name];
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}

// reuse one connection while Next.js hot-reloads in development
const globalForMongo = globalThis as unknown as { mongoClient?: MongoClient };
const mongoClient: MongoClient =
  globalForMongo.mongoClient ?? new MongoClient(requireEnv("MONGODB_URI"));
if (process.env.NODE_ENV !== "production") {
  globalForMongo.mongoClient = mongoClient;
}

const trustedOrigins: string[] = [
  process.env.BETTER_AUTH_URL ?? "http://localhost:3000",
  ...(process.env.BETTER_AUTH_TRUSTED_ORIGINS ?? "")
    .split(",")
    .map((origin: string): string => origin.trim().replace(/\/+$/, ""))
    .filter((origin: string): boolean => origin.length > 0),
];

const googleId: string | undefined = process.env.GOOGLE_CLIENT_ID;
const googleSecret: string | undefined = process.env.GOOGLE_CLIENT_SECRET;

export const auth = betterAuth({
  secret: requireEnv("BETTER_AUTH_SECRET"),
  baseURL: process.env.BETTER_AUTH_URL ?? "http://localhost:3000",
  trustedOrigins,
  database: mongodbAdapter(mongoClient.db()),

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },

  // Google login is switched on only when its keys exist
  socialProviders:
    googleId && googleSecret
      ? { google: { clientId: googleId, clientSecret: googleSecret } }
      : {},

  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "user",
        input: true,
      },
      phone: { type: "string", required: false, input: true },
      district: { type: "string", required: false, input: true },
      address: { type: "string", required: false, input: true },
      farmName: { type: "string", required: false, input: true },
      isVerified: {
        type: "boolean",
        required: false,
        defaultValue: false,
        input: false,
      },
    },
  },

  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          // the server decides the role: only "user" or "operator" can be chosen
          const input: Record<string, unknown> = { ...user };
          const role: "user" | "operator" =
            input.role === "operator" ? "operator" : "user";
          const farmName: string =
            typeof input.farmName === "string" ? input.farmName.trim() : "";

          if (role === "operator" && farmName.length === 0) {
            throw new APIError("BAD_REQUEST", {
              message: "Farm / group name is required for operators",
            });
          }

          const data: Record<string, unknown> = {
            ...input,
            role,
            isVerified: false,
          };
          if (role === "operator") {
            data.farmName = farmName;
          } else {
            delete data.farmName;
          }
          return { data };
        },
      },
      update: {
        before: async (data) => {
          // nobody can change their own role or verification through the profile
          const safe: Record<string, unknown> = { ...data };
          delete safe.role;
          delete safe.isVerified;
          return { data: safe };
        },
      },
    },
  },
});
