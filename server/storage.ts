import { db } from "./db";
import { 
  users, vehicles, trips, maintenance,
  type User, type InsertUser,
  type Vehicle, type InsertVehicle,
  type Trip, type InsertTrip,
  type Maintenance, type InsertMaintenance
} from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getAllUsers(): Promise<User[]>;

  // Vehicles
  getVehicle(id: number): Promise<Vehicle | undefined>;
  getVehiclesByUser(userId: number): Promise<Vehicle[]>;
  getAllVehicles(): Promise<Vehicle[]>;
  createVehicle(vehicle: InsertVehicle): Promise<Vehicle>;

  // Trips
  getTripsByUser(userId: number): Promise<Trip[]>;
  getTripsByVehicle(vehicleId: number): Promise<Trip[]>;
  getAllTrips(): Promise<Trip[]>;
  createTrip(trip: InsertTrip): Promise<Trip>;

  // Maintenance
  getMaintenanceByUser(userId: number): Promise<Maintenance[]>;
  getMaintenanceByVehicle(vehicleId: number): Promise<Maintenance[]>;
  getAllMaintenance(): Promise<Maintenance[]>;
  createMaintenance(log: InsertMaintenance): Promise<Maintenance>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getAllUsers(): Promise<User[]> {
    return await db.select().from(users);
  }

  // Vehicles
  async getVehicle(id: number): Promise<Vehicle | undefined> {
    const [vehicle] = await db.select().from(vehicles).where(eq(vehicles.id, id));
    return vehicle;
  }

  async getVehiclesByUser(userId: number): Promise<Vehicle[]> {
    return await db.select().from(vehicles).where(eq(vehicles.userId, userId));
  }

  async getAllVehicles(): Promise<Vehicle[]> {
    return await db.select().from(vehicles);
  }

  async createVehicle(insertVehicle: InsertVehicle): Promise<Vehicle> {
    const [vehicle] = await db.insert(vehicles).values(insertVehicle).returning();
    return vehicle;
  }

  // Trips
  async getTripsByUser(userId: number): Promise<Trip[]> {
    return await db.select().from(trips).where(eq(trips.userId, userId)).orderBy(desc(trips.date));
  }

  async getTripsByVehicle(vehicleId: number): Promise<Trip[]> {
    return await db.select().from(trips).where(eq(trips.vehicleId, vehicleId)).orderBy(desc(trips.date));
  }

  async getAllTrips(): Promise<Trip[]> {
    return await db.select().from(trips).orderBy(desc(trips.date));
  }

  async createTrip(insertTrip: InsertTrip): Promise<Trip> {
    const [trip] = await db.insert(trips).values(insertTrip).returning();
    return trip;
  }

  // Maintenance
  async getMaintenanceByUser(userId: number): Promise<Maintenance[]> {
    return await db.select().from(maintenance).where(eq(maintenance.userId, userId)).orderBy(desc(maintenance.date));
  }

  async getMaintenanceByVehicle(vehicleId: number): Promise<Maintenance[]> {
    return await db.select().from(maintenance).where(eq(maintenance.vehicleId, vehicleId)).orderBy(desc(maintenance.date));
  }

  async getAllMaintenance(): Promise<Maintenance[]> {
    return await db.select().from(maintenance).orderBy(desc(maintenance.date));
  }

  async createMaintenance(insertMaintenance: InsertMaintenance): Promise<Maintenance> {
    const [log] = await db.insert(maintenance).values(insertMaintenance).returning();
    return log;
  }
}

export const storage = new DatabaseStorage();
