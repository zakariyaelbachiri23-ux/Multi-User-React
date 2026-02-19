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
import { cn } from "@/lib/utils";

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
    <div className="min-h-screen w-full flex items-center justify-center relative p-4 overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="/taxi-bg.mp4" type="video/mp4" />
      </video>
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px] z-1" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="mb-8 text-center flex flex-col items-center">
          <div className="w-20 h-20 mb-4 relative z-10">
            <img src="/logo.png" alt="taxibensiamar" className="w-full h-full object-contain drop-shadow-lg" />
          </div>
          <h1 className="text-4xl font-display font-bold text-white drop-shadow-md">taxibensiamar</h1>
          <p className="text-white/80 mt-2 font-medium drop-shadow-sm">Premium Taxi & Fleet Management</p>
        </div>

        <Card className="border-white/20 shadow-2xl bg-white/10 dark:bg-slate-900/40 backdrop-blur-md">
          <CardHeader>
            <CardTitle className="text-white">{t("welcome")}</CardTitle>
            <CardDescription className="text-white/70">{t("login_subtitle")}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2 mb-6 p-1 bg-white/10 rounded-lg backdrop-blur-sm">
              <Button
                variant={loginRole === "driver" ? "default" : "ghost"}
                className={cn(
                  "flex-1 transition-all",
                  loginRole === "driver" ? "bg-white text-slate-900 hover:bg-white/90" : "text-white hover:bg-white/10"
                )}
                onClick={() => setLoginRole("driver")}
              >
                {t("client_login")}
              </Button>
              <Button
                variant={loginRole === "manager" ? "default" : "ghost"}
                className={cn(
                  "flex-1 transition-all",
                  loginRole === "manager" ? "bg-white text-slate-900 hover:bg-white/90" : "text-white hover:bg-white/10"
                )}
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
                      <FormLabel className="text-white">{t("username")}</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder={loginRole === "driver" ? "e.g. driver" : "e.g. manager"} 
                          {...field} 
                          className="h-12 bg-white/20 border-white/30 text-white placeholder:text-white/50 focus:bg-white/30 transition-all"
                        />
                      </FormControl>
                      <FormMessage className="text-red-300" />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  className="w-full h-12 text-base font-bold bg-yellow-400 text-slate-900 hover:bg-yellow-300 shadow-xl transition-all" 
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
                
                <div className="text-center text-xs text-white/60 mt-4 space-y-1">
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
