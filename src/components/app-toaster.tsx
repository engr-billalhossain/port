"use client";

import { useTheme } from "next-themes";
import { Toaster } from "@/components/ui/sonner";

export function AppToaster() {
  const { resolvedTheme } = useTheme();

  return (
    <Toaster
      position="top-right"
      richColors
      theme={resolvedTheme === "light" ? "light" : "dark"}
    />
  );
}
