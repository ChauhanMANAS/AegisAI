import { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface AuthCardProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export function AuthCard({
  title,
  subtitle,
  children,
}: AuthCardProps) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">
      <Card className="w-full max-w-md border-border shadow-2xl">
        <CardHeader className="space-y-2 text-center">
          <h1 className="text-3xl font-bold tracking-tight">
            AegisAI
          </h1>

          <p className="text-sm text-muted-foreground">
            Enterprise Portfolio Intelligence
          </p>

          <CardTitle className="pt-4 text-2xl">
            {title}
          </CardTitle>

          <p className="text-muted-foreground text-sm">
            {subtitle}
          </p>
        </CardHeader>

        <CardContent>{children}</CardContent>
      </Card>
    </div>
  );
}