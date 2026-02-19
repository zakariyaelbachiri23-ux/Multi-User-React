import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLoginUser } from "@/hooks/use-data";
import { useLocation } from "wouter";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2, Truck } from "lucide-react";

const formSchema = z.object({
  username: z.string().min(1, "Username is required"),
});

export default function Login() {
  const { t } = useTranslation();
  const [, setLocation] = useLocation();
  const loginMutation = useLoginUser();
  const [loginRole, setLoginRole] = useState<"driver" | "manager">("driver");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      await loginMutation.mutateAsync(values.username);
      setLocation("/dashboard");
    } catch (error) {
      // Error handled by mutation onError
    }
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 dark:bg-slate-900 p-4">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-blue-500/10 to-transparent" />
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="mb-8 text-center flex flex-col items-center">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-4 shadow-xl shadow-blue-500/20">
            <Truck className="text-white w-8 h-8" />
          </div>
          <h1 className="text-3xl font-display font-bold text-slate-900 dark:text-white">FleetTrack</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">Enterprise Fleet Management</p>
        </div>

        <Card className="border-slate-200 dark:border-slate-800 shadow-xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>{t("welcome")}</CardTitle>
            <CardDescription>{t("login_subtitle")}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2 mb-6 p-1 bg-slate-100 dark:bg-slate-900 rounded-lg">
              <Button
                variant={loginRole === "driver" ? "default" : "ghost"}
                className="flex-1"
                onClick={() => setLoginRole("driver")}
              >
                {t("client_login")}
              </Button>
              <Button
                variant={loginRole === "manager" ? "default" : "ghost"}
                className="flex-1"
                onClick={() => setLoginRole("manager")}
              >
                {t("manager_login")}
              </Button>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("username")}</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder={loginRole === "driver" ? "e.g. driver" : "e.g. manager"} 
                          {...field} 
                          className="h-12 bg-white dark:bg-slate-900"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  className="w-full h-12 text-base font-semibold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all" 
                  disabled={loginMutation.isPending}
                >
                  {loginMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      {t("logging_in")}
                    </>
                  ) : (
                    t("login_action")
                  )}
                </Button>
                
                <div className="text-center text-xs text-muted-foreground mt-4 space-y-1">
                  <p>Demo Accounts:</p>
                  {loginRole === "driver" ? (
                    <p>Drivers: <strong>driver</strong>, <strong>alice</strong></p>
                  ) : (
                    <p>Manager: <strong>manager</strong></p>
                  )}
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
