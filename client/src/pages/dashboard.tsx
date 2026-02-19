import { useAuth } from "@/hooks/use-auth";
import { useTrips, useMaintenance, useVehicles } from "@/hooks/use-data";
import { useTranslation } from "react-i18next";
import { StatsCards } from "@/components/stats-cards";
import { TripModal } from "@/components/trip-modal";
import { MaintenanceModal } from "@/components/maintenance-modal";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { format } from "date-fns";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line
} from "recharts";
import { Loader2 } from "lucide-react";

export default function Dashboard() {
  const { user } = useAuth();
  const { t } = useTranslation();
  
  // Fetch data depending on role
  // If driver, only their own data
  // If manager, all data (pass undefined)
  const isDriver = user?.role === 'driver';
  const queryUserId = isDriver ? user?.id : undefined;

  const { data: trips, isLoading: loadingTrips } = useTrips(queryUserId);
  const { data: maintenance, isLoading: loadingMaintenance } = useMaintenance(queryUserId);
  
  if (loadingTrips || loadingMaintenance) {
    return (
      <div className="h-[50vh] flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // Calculate Aggregates
  const totalDistance = trips?.reduce((acc, t) => acc + t.distance, 0) || 0;
  const totalFuel = trips?.reduce((acc, t) => acc + (t.fuelAmount || 0), 0) || 0;
  const totalCost = maintenance?.reduce((acc, m) => acc + (m.cost || 0), 0) || 0;

  // Prepare chart data (Last 7 trips)
  const chartData = trips?.slice(0, 7).map(trip => ({
    date: format(new Date(trip.date), 'MMM dd'),
    distance: trip.distance,
    fuel: trip.fuelAmount || 0
  })).reverse() || [];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-slate-900 dark:text-white">
            {t("dashboard")}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            {t("welcome")}, {user?.fullName}
          </p>
        </div>
        <div className="flex gap-3">
          <MaintenanceModal />
          <TripModal />
        </div>
      </div>

      <StatsCards 
        totalDistance={totalDistance}
        totalFuel={totalFuel}
        totalCost={totalCost}
        tripCount={trips?.length || 0}
      />

      {/* Role-specific Guide */}
      <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-100 dark:border-blue-800">
        <CardHeader>
          <CardTitle className="text-blue-900 dark:text-blue-100 text-lg flex items-center gap-2">
            <Loader2 className="h-5 w-5 animate-spin text-blue-500" />
            {isDriver ? t("user_guide") : t("manager_guide")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-blue-800 dark:text-blue-200 text-sm leading-relaxed">
            {isDriver 
              ? "Welcome Driver! Use the buttons above to log your daily trips and any maintenance work done on your assigned vehicles. Your stats will update automatically below."
              : "Welcome Manager! You are viewing fleet-wide analytics. Use the dashboard to monitor total fuel costs, maintenance history, and upcoming checkups for all drivers."
            }
          </p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Distance Chart */}
        <Card className="shadow-md border-none">
          <CardHeader>
            <CardTitle>{t("distance")} Overview</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                <XAxis dataKey="date" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="distance" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Fuel Efficiency Chart */}
        <Card className="shadow-md border-none">
          <CardHeader>
            <CardTitle>{t("fuel_consumed")}</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                <XAxis dataKey="date" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Line type="monotone" dataKey="fuel" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Trips Table */}
      <Card className="shadow-md border-none overflow-hidden">
        <CardHeader>
          <CardTitle>{t("recent_activity")}</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 uppercase bg-slate-50 dark:bg-slate-800 border-b dark:border-slate-700">
                <tr>
                  <th className="px-6 py-3 font-medium">{t("date")}</th>
                  <th className="px-6 py-3 font-medium">{t("vehicle")}</th>
                  <th className="px-6 py-3 font-medium text-right">{t("distance")}</th>
                  <th className="px-6 py-3 font-medium text-right">{t("fuel_consumed")}</th>
                  <th className="px-6 py-3 font-medium">{t("notes")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {trips?.slice(0, 5).map((trip) => (
                  <tr key={trip.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-white whitespace-nowrap">
                      {format(new Date(trip.date), 'MMM dd, yyyy')}
                    </td>
                    <td className="px-6 py-4">
                      {trip.vehicle ? `${trip.vehicle.make} ${trip.vehicle.model}` : `ID: ${trip.vehicleId}`}
                    </td>
                    <td className="px-6 py-4 text-right">
                      {trip.distance} {t("km")}
                    </td>
                    <td className="px-6 py-4 text-right">
                      {trip.fuelAmount || '-'} {trip.fuelAmount ? t("liters") : ''}
                    </td>
                    <td className="px-6 py-4 text-slate-500 max-w-xs truncate">
                      {trip.notes || '-'}
                    </td>
                  </tr>
                ))}
                {(!trips || trips.length === 0) && (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                      {t("no_records")}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
