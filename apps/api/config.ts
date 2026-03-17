import "dotenv/config.js"
const _config = {
    PORT: process.env.PORT || 3001,
    JWT_SECRET: process.env.JWT_SECRET || "secret",
    ACCESS_ORIGIN: process.env.ACCESS_ORIGIN || "http://localhost:3000"
}

export const config = Object.freeze(_config); // Read only


