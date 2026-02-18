import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 dark:bg-slate-900 p-4">
      <Card className="w-full max-w-md text-center border-none shadow-xl">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2 text-destructive justify-center">
            <AlertCircle className="h-12 w-12" />
          </div>
          <h1 className="text-2xl font-bold font-display text-slate-900 mb-2">404 Page Not Found</h1>
          <p className="text-slate-500 mb-6">
            We couldn't find the page you were looking for.
          </p>
          <Link href="/">
            <Button className="w-full">Return to Home</Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
