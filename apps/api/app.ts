import cors from "cors";
import express from "express";
import { config } from "./config.js";
import { v1Router } from "./routes/index.js";
export const app = express();

app.use(express.json());
app.use(cors({
    origin: [`${config.ACCESS_ORIGIN}`]
}));

app.use('/healthcheck', (req, res) => {
    res.json({
        message: "Server is healthy"
    })
})

app.use("/api/v1", v1Router)
