import { Router } from "express";
import { router as websiteRouter } from "./website.js";
import { router as userRouter } from "./user.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

export const v1Router = Router();

v1Router.use("/users", userRouter);
v1Router.use("/websites", authMiddleware, websiteRouter);
