import { pgTable, text, serial, integer, boolean, timestamp, date, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

// === TABLE DEFINITIONS ===

// Users (Drivers and Managers)
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  role: text("role", { enum: ["driver", "manager"] }).notNull().default("driver"),
  fullName: text("full_name").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Vehicles
export const vehicles = pgTable("vehicles", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(), // Owner/Driver
  make: text("make").notNull(),
  model: text("model").notNull(),
  year: integer("year").notNull(),
  plateNumber: text("plate_number").notNull(),
  fuelType: text("fuel_type", { enum: ["petrol", "diesel", "electric"] }).notNull(),
  carType: text("car_type").notNull().default("Sedan"), // Added car type (SUV, Truck, etc.)
  createdAt: timestamp("created_at").defaultNow(),
});

// Trip Logs
export const trips = pgTable("trips", {
  id: serial("id").primaryKey(),
  vehicleId: integer("vehicle_id").notNull(),
  userId: integer("user_id").notNull(),
  date: date("date").notNull(), // Trip date
  distance: real("distance").notNull(), // km
  fuelAmount: real("fuel_amount"), // liters/gallons (optional if not refueling)
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Maintenance Logs
export const maintenance = pgTable("maintenance", {
  id: serial("id").primaryKey(),
  vehicleId: integer("vehicle_id").notNull(),
  userId: integer("user_id").notNull(),
  type: text("type", { 
    enum: ["oil_change", "tires", "brakes", "part_replacement", "cleaning", "checkup", "other"] 
  }).notNull(),
  date: date("date").notNull(),
  cost: real("cost"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// === RELATIONS ===

export const usersRelations = relations(users, ({ many }) => ({
  vehicles: many(vehicles),
  trips: many(trips),
  maintenance: many(maintenance),
}));

export const vehiclesRelations = relations(vehicles, ({ one, many }) => ({
  user: one(users, {
    fields: [vehicles.userId],
    references: [users.id],
  }),
  trips: many(trips),
  maintenance: many(maintenance),
}));

export const tripsRelations = relations(trips, ({ one }) => ({
  vehicle: one(vehicles, {
    fields: [trips.vehicleId],
    references: [vehicles.id],
  }),
  user: one(users, {
    fields: [trips.userId],
    references: [users.id],
  }),
}));

export const maintenanceRelations = relations(maintenance, ({ one }) => ({
  vehicle: one(vehicles, {
    fields: [maintenance.vehicleId],
    references: [vehicles.id],
  }),
  user: one(users, {
    fields: [maintenance.userId],
    references: [users.id],
  }),
}));

// === BASE SCHEMAS ===

export const insertUserSchema = createInsertSchema(users).omit({ id: true, createdAt: true });
export const insertVehicleSchema = createInsertSchema(vehicles).omit({ id: true, createdAt: true });
export const insertTripSchema = createInsertSchema(trips).omit({ id: true, createdAt: true });
export const insertMaintenanceSchema = createInsertSchema(maintenance).omit({ id: true, createdAt: true });

// === EXPLICIT API CONTRACT TYPES ===

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Vehicle = typeof vehicles.$inferSelect;
export type InsertVehicle = z.infer<typeof insertVehicleSchema>;

export type Trip = typeof trips.$inferSelect;
export type InsertTrip = z.infer<typeof insertTripSchema>;

export type Maintenance = typeof maintenance.$inferSelect;
export type InsertMaintenance = z.infer<typeof insertMaintenanceSchema>;

// Request types
export type CreateUserRequest = InsertUser;
export type CreateVehicleRequest = InsertVehicle;
export type CreateTripRequest = InsertTrip;
export type CreateMaintenanceRequest = InsertMaintenance;

// Response types
export type UserResponse = User;
export type VehicleResponse = Vehicle & { user?: User }; // Often need owner info
export type TripResponse = Trip & { vehicle?: Vehicle };
export type MaintenanceResponse = Maintenance & { vehicle?: Vehicle };
