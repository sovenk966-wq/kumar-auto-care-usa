import React from "react";
import { Car, FileCheck2, KeyRound, ShieldCheck, SprayCan } from "lucide-react";
import type { CategoryIconName } from "@/data/services";

interface CategoryIconProps {
  name: CategoryIconName;
  className?: string;
}

export function CategoryIcon({ name, className = "h-5 w-5" }: CategoryIconProps) {
  switch (name) {
    case "file-check":
      return <FileCheck2 className={className} />;
    case "car":
      return <Car className={className} />;
    case "spray-can":
      return <SprayCan className={className} />;
    case "shield-check":
      return <ShieldCheck className={className} />;
    case "key-round":
      return <KeyRound className={className} />;
  }
}
