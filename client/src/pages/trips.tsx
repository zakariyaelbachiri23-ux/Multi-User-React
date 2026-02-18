import { useAuth } from "@/hooks/use-auth";
import { useTrips } from "@/hooks/use-data";
import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Loader2, Search, MapPin, Fuel } from "lucide-react";
import { format } from "date-fns";
import { useState } from "react";
import { TripModal } from "@/components/trip-modal";

export default function Trips() {
  const { user } = useAuth();
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState("");
  
  const isDriver = user?.role === 'driver';
  const queryUserId = isDriver ? user?.id : undefined;
  
  const { data: trips, isLoading } = useTrips(queryUserId);

  const filteredTrips = trips?.filter(trip => 
    trip.notes?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    trip.vehicle?.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
    trip.vehicle?.model.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="h-[50vh] flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between gap-4 md:items-center">
        <h1 className="text-3xl font-display font-bold text-slate-900 dark:text-white">
          {t("trips")}
        </h1>
        <TripModal />
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <Input 
          className="pl-10 max-w-md bg-white dark:bg-slate-800"
          placeholder={t("search_placeholder")}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="space-y-4">
        {filteredTrips?.map((trip) => (
          <Card key={trip.id} className="hover:shadow-md transition-shadow border-l-4 border-l-primary">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="mt-1 h-10 w-10 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-slate-900 dark:text-white">
                      {trip.vehicle ? `${trip.vehicle.make} ${trip.vehicle.model}` : `Vehicle #${trip.vehicleId}`}
                    </h3>
                    <p className="text-sm text-slate-500">
                      {format(new Date(trip.date), 'MMMM dd, yyyy')} • {trip.distance} {t("km")}
                    </p>
                    {trip.notes && (
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800 p-2 rounded-md">
                        {trip.notes}
                      </p>
                    )}
                  </div>
                </div>

                {trip.fuelAmount && (
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 text-sm font-medium">
                    <Fuel size={16} />
                    <span>{trip.fuelAmount} {t("liters")}</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}

        {(!filteredTrips || filteredTrips.length === 0) && (
          <div className="text-center py-12 text-slate-500">
            {t("no_records")}
          </div>
        )}
      </div>
    </div>
  );
}
