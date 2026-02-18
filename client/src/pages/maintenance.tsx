import { useAuth } from "@/hooks/use-auth";
import { useMaintenance } from "@/hooks/use-data";
import { useTranslation } from "react-i18next";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Loader2, Search, Wrench, DollarSign } from "lucide-react";
import { format } from "date-fns";
import { useState } from "react";
import { MaintenanceModal } from "@/components/maintenance-modal";
import { Badge } from "@/components/ui/badge";

export default function Maintenance() {
  const { user } = useAuth();
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState("");
  
  const isDriver = user?.role === 'driver';
  const queryUserId = isDriver ? user?.id : undefined;
  
  const { data: maintenance, isLoading } = useMaintenance(queryUserId);

  const filteredLogs = maintenance?.filter(log => 
    log.notes?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.vehicle?.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t(`maintenance_types.${log.type}`).toLowerCase().includes(searchTerm.toLowerCase())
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
          {t("maintenance")}
        </h1>
        <MaintenanceModal />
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

      <div className="grid grid-cols-1 gap-4">
        {filteredLogs?.map((log) => (
          <Card key={log.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="mt-1 h-10 w-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400">
                    <Wrench size={20} />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-semibold text-lg text-slate-900 dark:text-white">
                        {log.vehicle ? `${log.vehicle.make} ${log.vehicle.model}` : `Vehicle #${log.vehicleId}`}
                      </h3>
                      <Badge variant="secondary" className="capitalize">
                        {t(`maintenance_types.${log.type}`)}
                      </Badge>
                    </div>
                    <p className="text-sm text-slate-500">
                      {format(new Date(log.date), 'MMMM dd, yyyy')}
                    </p>
                    {log.notes && (
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                        {log.notes}
                      </p>
                    )}
                  </div>
                </div>

                {log.cost && (
                  <div className="flex items-center gap-1 text-lg font-bold text-slate-900 dark:text-white">
                    <DollarSign size={16} className="text-slate-400" />
                    <span>{log.cost.toFixed(2)}</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}

        {(!filteredLogs || filteredLogs.length === 0) && (
          <div className="text-center py-12 text-slate-500">
            {t("no_records")}
          </div>
        )}
      </div>
    </div>
  );
}
