import express from "express";
import { config } from "./config.js";
import { v1Router } from "./routes/index.js";

const app = express();

app.use(express.json());

app.use('/healthcheck', (req, res) => {
    res.json({
        message: "Server is healthy"
    })
})

app.use("/api/v1", v1Router)

app.listen(3001, () => {
    console.log(`HTTP server is running at PORT ${config.PORT}`)
})