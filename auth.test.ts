import { betterAuth } from "better-auth";
import { Pool } from "pg";
import { twoFactor, testUtils } from "better-auth/plugins"
import { nextCookies } from "better-auth/next-js";

export const auth = betterAuth({
  baseURL: "http://localhost:3000",
  secret: "1GIUfdcI930tkLS7PLVHFu4QBNPhg2fD",
  database: new Pool({
    // connection options
    host: "localhost",
    database: "nextjs-auth-postgres",
    user: "postgres",
    password: "postgres",
    port: 5432,
    ssl: false,
    max: 20,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
    maxLifetimeSeconds: 60,
  }),
  emailAndPassword: {
    enabled: true,
    autoSignIn: true //defaults to true
  },
  socialProviders: {
    github: {
      clientId: "Ov23liaN5zJjlOaGxulK",
      clientSecret: "6b16a256070c93e7223afa43580b2038c71ccd31",
    }
  },
  plugins: [
    testUtils(),
    twoFactor(),
    nextCookies(),
  ]
})