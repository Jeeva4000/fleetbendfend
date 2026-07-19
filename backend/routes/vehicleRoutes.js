import express from "express";
import {
  addVehicle,
  getVehicles,
  updateVehicleLocation,
} from "../controller/vehicleController.js";

const router = express.Router();

router.post("/", addVehicle);
router.get("/", getVehicles);
router.put("/:id", updateVehicleLocation);

export default router;