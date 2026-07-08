import { Router } from "express";
import { router as carsRoutes } from "./cars.routes.js";

export const router = Router();

router.use("/cars", carsRoutes);
