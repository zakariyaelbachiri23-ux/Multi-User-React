import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes"; // Ensure this matches your shared/routes.ts structure
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // === Users ===
  app.get(api.users.list.path, async (req, res) => {
    const users = await storage.getAllUsers();
    res.json(users);
  });

  app.get(api.users.get.path, async (req, res) => {
    const user = await storage.getUser(Number(req.params.id));
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  });

  app.post(api.users.create.path, async (req, res) => {
    try {
      const input = api.users.create.input.parse(req.body);
      const user = await storage.createUser(input);
      res.status(201).json(user);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  app.post(api.users.login.path, async (req, res) => { // Mock login
    try {
        const { username } = api.users.login.input.parse(req.body);
        const user = await storage.getUserByUsername(username);
        if (!user) return res.status(404).json({ message: "User not found" });
        res.json(user);
    } catch (err) {
        res.status(400).json({ message: "Invalid request" });
    }
  });

  // === Vehicles ===
  app.get(api.vehicles.list.path, async (req, res) => {
    const userId = req.query.userId ? Number(req.query.userId) : undefined;
    if (userId) {
      const vehicles = await storage.getVehiclesByUser(userId);
      res.json(vehicles);
    } else {
      const vehicles = await storage.getAllVehicles();
      res.json(vehicles);
    }
  });

  app.get(api.vehicles.get.path, async (req, res) => {
    const vehicle = await storage.getVehicle(Number(req.params.id));
    if (!vehicle) return res.status(404).json({ message: "Vehicle not found" });
    res.json(vehicle);
  });

  app.post(api.vehicles.create.path, async (req, res) => {
    try {
      const input = api.vehicles.create.input.parse(req.body);
      const vehicle = await storage.createVehicle(input);
      res.status(201).json(vehicle);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  // === Trips ===
  app.get(api.trips.list.path, async (req, res) => {
    const userId = req.query.userId ? Number(req.query.userId) : undefined;
    const vehicleId = req.query.vehicleId ? Number(req.query.vehicleId) : undefined;

    if (userId) {
      const trips = await storage.getTripsByUser(userId);
      res.json(trips);
    } else if (vehicleId) {
      const trips = await storage.getTripsByVehicle(vehicleId);
      res.json(trips);
    } else {
      const trips = await storage.getAllTrips();
      res.json(trips);
    }
  });

  app.post(api.trips.create.path, async (req, res) => {
    try {
      const input = api.trips.create.input.parse(req.body);
      const trip = await storage.createTrip(input);
      res.status(201).json(trip);
    } catch (err) {
       if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  // === Maintenance ===
  app.get(api.maintenance.list.path, async (req, res) => {
    const userId = req.query.userId ? Number(req.query.userId) : undefined;
    const vehicleId = req.query.vehicleId ? Number(req.query.vehicleId) : undefined;

    if (userId) {
      const logs = await storage.getMaintenanceByUser(userId);
      res.json(logs);
    } else if (vehicleId) {
      const logs = await storage.getMaintenanceByVehicle(vehicleId);
      res.json(logs);
    } else {
      const logs = await storage.getAllMaintenance();
      res.json(logs);
    }
  });

  app.post(api.maintenance.create.path, async (req, res) => {
    try {
      const input = api.maintenance.create.input.parse(req.body);
      const log = await storage.createMaintenance(input);
      res.status(201).json(log);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  // Seed Data
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const users = await storage.getAllUsers();
  if (users.length === 0) {
    // Create Manager
    const manager = await storage.createUser({
      username: "manager",
      email: "manager@fleet.com",
      role: "manager",
      fullName: "John Manager"
    });

    // Create Driver
    const driver = await storage.createUser({
      username: "driver",
      email: "driver@fleet.com",
      role: "driver",
      fullName: "Alice Driver"
    });

    // Create Vehicle
    const vehicle1 = await storage.createVehicle({
      userId: driver.id,
      make: "Toyota",
      model: "Corolla",
      year: 2022,
      plateNumber: "ABC-123",
      fuelType: "petrol"
    });
    
    const vehicle2 = await storage.createVehicle({
        userId: driver.id,
        make: "Tesla",
        model: "Model 3",
        year: 2023,
        plateNumber: "EL-999",
        fuelType: "electric"
      });

    // Create Trip
    await storage.createTrip({
      userId: driver.id,
      vehicleId: vehicle1.id,
      date: new Date().toISOString(),
      distance: 120,
      fuelAmount: 10,
      notes: "Delivery to downtown"
    });

    // Create Maintenance
    await storage.createMaintenance({
      userId: driver.id,
      vehicleId: vehicle1.id,
      type: "oil_change",
      date: new Date().toISOString(),
      cost: 50,
      notes: "Regular oil change"
    });
    
    console.log("Database seeded successfully!");
  }
}
