import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from "react-i18next";
import { useAuth } from "./use-auth";
import type { 
  InsertTrip, 
  InsertMaintenance, 
  InsertUser, 
  InsertVehicle 
} from "@shared/schema";

// --- USERS ---
export function useUsers() {
  return useQuery({
    queryKey: [api.users.list.path],
    queryFn: async () => {
      const res = await fetch(api.users.list.path);
      if (!res.ok) throw new Error("Failed to fetch users");
      return api.users.list.responses[200].parse(await res.json());
    },
  });
}

export function useLoginUser() {
  const { login } = useAuth();
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async (username: string) => {
      const res = await fetch(api.users.login.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username }),
      });
      
      if (!res.ok) {
        if (res.status === 401) throw new Error("User not found");
        throw new Error("Login failed");
      }
      return api.users.login.responses[200].parse(await res.json());
    },
    onSuccess: (user) => {
      login(user);
      toast({
        title: "Welcome back!",
        description: `Logged in as ${user.fullName}`,
      });
    },
    onError: (error) => {
      toast({
        title: "Login Failed",
        description: error.message,
        variant: "destructive",
      });
    }
  });
}

// --- VEHICLES ---
export function useVehicles(userId?: number) {
  return useQuery({
    queryKey: [api.vehicles.list.path, userId],
    queryFn: async () => {
      const url = userId 
        ? `${api.vehicles.list.path}?userId=${userId}`
        : api.vehicles.list.path;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch vehicles");
      return api.vehicles.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateVehicle() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { t } = useTranslation();

  return useMutation({
    mutationFn: async (data: InsertVehicle) => {
      const res = await fetch(api.vehicles.create.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to create vehicle");
      return api.vehicles.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.vehicles.list.path] });
      toast({ title: "Success", description: t('create_success') });
    },
  });
}

// --- TRIPS ---
export function useTrips(userId?: number, vehicleId?: number) {
  return useQuery({
    queryKey: [api.trips.list.path, userId, vehicleId],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (userId) params.append("userId", userId.toString());
      if (vehicleId) params.append("vehicleId", vehicleId.toString());
      
      const url = `${api.trips.list.path}?${params.toString()}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch trips");
      return api.trips.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateTrip() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { t } = useTranslation();

  return useMutation({
    mutationFn: async (data: InsertTrip) => {
      const res = await fetch(api.trips.create.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to log trip");
      return api.trips.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.trips.list.path] });
      toast({ title: "Success", description: t('create_success') });
    },
  });
}

// --- MAINTENANCE ---
export function useMaintenance(userId?: number, vehicleId?: number) {
  return useQuery({
    queryKey: [api.maintenance.list.path, userId, vehicleId],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (userId) params.append("userId", userId.toString());
      if (vehicleId) params.append("vehicleId", vehicleId.toString());
      
      const url = `${api.maintenance.list.path}?${params.toString()}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch maintenance logs");
      return api.maintenance.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateMaintenance() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { t } = useTranslation();

  return useMutation({
    mutationFn: async (data: InsertMaintenance) => {
      const res = await fetch(api.maintenance.create.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to log maintenance");
      return api.maintenance.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.maintenance.list.path] });
      toast({ title: "Success", description: t('create_success') });
    },
  });
}
