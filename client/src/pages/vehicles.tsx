import { useAuth } from "@/hooks/use-auth";
import { useVehicles, useCreateVehicle } from "@/hooks/use-data";
import { useTranslation } from "react-i18next";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Car, Calendar, Gauge, Plus } from "lucide-react";
import { useState } from "react";
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertVehicleSchema, type InsertVehicle } from "@shared/schema";
import { z } from "zod";

const formSchema = insertVehicleSchema.extend({
  userId: z.coerce.number(),
  year: z.coerce.number().min(1900).max(new Date().getFullYear() + 1),
});

export default function Vehicles() {
  const { user } = useAuth();
  const { t } = useTranslation();
  
  // Managers see all vehicles, drivers see theirs
  const isDriver = user?.role === 'driver';
  const queryUserId = isDriver ? user?.id : undefined;
  
  const { data: vehicles, isLoading } = useVehicles(queryUserId);
  const createVehicle = useCreateVehicle();
  const [open, setOpen] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userId: user?.id,
      year: new Date().getFullYear(),
      fuelType: "petrol",
      carType: "sedan",
      make: "",
      model: "",
      plateNumber: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    await createVehicle.mutateAsync(values as InsertVehicle);
    setOpen(false);
    form.reset();
  }

  if (isLoading) {
    return (
      <div className="h-[50vh] flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-display font-bold text-slate-900 dark:text-white">
          {t("vehicles")}
        </h1>
        
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus size={18} />
              Add Vehicle
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Vehicle</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="make"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Make</FormLabel>
                        <FormControl><Input placeholder="Toyota" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="model"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Model</FormLabel>
                        <FormControl><Input placeholder="Camry" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="year"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Year</FormLabel>
                        <FormControl><Input type="number" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="carType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("car_type")}</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select car type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="sedan">{t("sedan")}</SelectItem>
                            <SelectItem value="suv">{t("suv")}</SelectItem>
                            <SelectItem value="truck">{t("truck")}</SelectItem>
                            <SelectItem value="van">{t("van")}</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="fuelType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Fuel Type</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="petrol">Petrol</SelectItem>
                            <SelectItem value="diesel">Diesel</SelectItem>
                            <SelectItem value="electric">Electric</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="plateNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Plate Number</FormLabel>
                        <FormControl><Input placeholder="ABC-1234" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <Button type="submit" className="w-full" disabled={createVehicle.isPending}>
                  {createVehicle.isPending ? "Creating..." : "Create Vehicle"}
                </Button>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {vehicles?.map((vehicle) => (
          <Card key={vehicle.id} className="group hover:shadow-lg transition-all duration-300 border-slate-200 dark:border-slate-800">
            <CardHeader className="flex flex-row items-start justify-between pb-2">
              <div>
                <CardTitle className="text-xl font-bold font-display">
                  {vehicle.make} {vehicle.model}
                </CardTitle>
                <p className="text-sm text-slate-500 font-mono mt-1">
                  {vehicle.plateNumber}
                </p>
                <div className="mt-2">
                  <span className="inline-flex items-center rounded-full bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">
                    {t(vehicle.carType || "sedan")}
                  </span>
                </div>
              </div>
              <div className="h-10 w-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                <Car size={20} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <Calendar size={16} />
                  <span>{vehicle.year}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <Gauge size={16} />
                  <span className="capitalize">{vehicle.fuelType}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="pt-2 border-t border-slate-100 dark:border-slate-800">
              <Button variant="ghost" className="w-full text-xs" size="sm">
                View History
              </Button>
            </CardFooter>
          </Card>
        ))}
        
        {(!vehicles || vehicles.length === 0) && (
          <div className="col-span-full py-12 text-center text-slate-500 border-2 border-dashed border-slate-200 rounded-xl">
            <Car className="h-12 w-12 mx-auto mb-4 opacity-20" />
            <h3 className="text-lg font-medium">No vehicles found</h3>
            <p className="text-sm">Get started by adding your first vehicle.</p>
          </div>
        )}
      </div>
    </div>
  );
}
