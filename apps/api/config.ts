import "dotenv/config.js"

if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is required")

export const config = Object.freeze({
  PORT: process.env.PORT || 3001,
  JWT_SECRET: process.env.JWT_SECRET,
  ACCESS_ORIGIN: process.env.ACCESS_ORIGIN || "<http://localhost:3000>",
})
