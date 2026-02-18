import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Gauge, Fuel, DollarSign, Activity } from "lucide-react";
import { useTranslation } from "react-i18next";

interface StatsProps {
  totalDistance: number;
  totalFuel: number;
  totalCost: number;
  tripCount: number;
}

export function StatsCards({ totalDistance, totalFuel, totalCost, tripCount }: StatsProps) {
  const { t } = useTranslation();

  const stats = [
    {
      title: t("total_distance"),
      value: `${totalDistance.toFixed(1)} ${t("km")}`,
      icon: Gauge,
      color: "text-blue-500",
      bg: "bg-blue-500/10"
    },
    {
      title: t("fuel_consumed"),
      value: `${totalFuel.toFixed(1)} ${t("liters")}`,
      icon: Fuel,
      color: "text-amber-500",
      bg: "bg-amber-500/10"
    },
    {
      title: "Total Maintenance Cost",
      value: `$${totalCost.toFixed(2)}`,
      icon: DollarSign,
      color: "text-green-500",
      bg: "bg-green-500/10"
    },
    {
      title: "Total Trips",
      value: tripCount.toString(),
      icon: Activity,
      color: "text-purple-500",
      bg: "bg-purple-500/10"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, i) => (
        <Card key={i} className="border-none shadow-md hover:shadow-lg transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <div className={`p-2 rounded-full ${stat.bg}`}>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
