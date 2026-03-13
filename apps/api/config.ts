import "dotenv/config.js"
const _config = {
    PORT: process.env.PORT || 3001,
    JWT_SECRET: process.env.JWT_SECRET || "secret"
}

export const config = Object.freeze(_config); // Read only

