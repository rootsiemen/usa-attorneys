import type { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { verifyCustomer } from "@/lib/customers";
import {
  dbRateLimit,
  checkAccountLock,
  recordAccountFailure,
  clearAccountFailures,
} from "@/lib/auth-guard";

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
    CredentialsProvider({
      id: "email-login",
      name: "Email",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req) {
        const email = (credentials?.email ?? "").trim().toLowerCase().slice(0, 160);
        const fwd = req?.headers?.["x-forwarded-for"];
        const ip = (Array.isArray(fwd) ? fwd[0] : fwd)?.split(",")[0]?.trim() || "unknown";
        const ipLimit = await dbRateLimit("customer-login", ip, 10, 60_000);
        if (!ipLimit.allowed) return null;
        // Account lockout: 8 wrong tries in 15 min locks the account for
        // 15 min, regardless of how many IPs the attacker rotates through.
        const lock = await checkAccountLock("customer-login", email);
        if (!lock.allowed) return null;
        const customer = await verifyCustomer(email, credentials?.password ?? "");
        if (!customer) {
          if (email) await recordAccountFailure("customer-login", email);
          return null;
        }
        await clearAccountFailures("customer-login", email);
        return {
          id: `customer-${customer.id}`,
          name: customer.name,
          email: customer.email,
        };
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
};
