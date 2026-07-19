import Vehicle from "../models/vehicleModel.js";

// Add Vehicle
export const addVehicle = async (req, res) => {
  try {
    const {
      vehicleNumber,
      driverName,
      latitude,
      longitude,
      fuelLevel,
    } = req.body;

    const vehicleExists = await Vehicle.findOne({ vehicleNumber });

    if (vehicleExists) {
      return res.status(400).json({
        message: "Vehicle already exists",
      });
    }

    const vehicle = await Vehicle.create({
      vehicleNumber,
      driverName,
      latitude,
      longitude,
      fuelLevel,
    });

    res.status(201).json(vehicle);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Vehicles
export const getVehicles = async (req, res) => {
  try {
    const vehicles = await Vehicle.find();
    res.status(200).json(vehicles);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update Vehicle
export const updateVehicleLocation = async (req, res) => {
  try {
    const { id } = req.params;

    const vehicle = await Vehicle.findById(id);

    if (!vehicle) {
      return res.status(404).json({
        message: "Vehicle not found",
      });
    }

    vehicle.latitude = req.body.latitude ?? vehicle.latitude;
    vehicle.longitude = req.body.longitude ?? vehicle.longitude;
    vehicle.fuelLevel = req.body.fuelLevel ?? vehicle.fuelLevel;
    vehicle.status = req.body.status ?? vehicle.status;

    const updatedVehicle = await vehicle.save();

    res.status(200).json(updatedVehicle);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};