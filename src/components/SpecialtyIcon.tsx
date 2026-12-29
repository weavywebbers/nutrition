import {
  Activity,
  Droplet,
  Heart,
  Leaf,
  Scale,
  Sparkles,
  Sun,
  TrendingUp,
} from "lucide-react";
import type { IconName } from "@/lib/site-data";

export function SpecialtyIcon({
  name,
  className = "h-5 w-5",
}: {
  name: IconName;
  className?: string;
}) {
  switch (name) {
    case "sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
    case "droplet":
      return <Droplet className={className} aria-hidden="true" />;
    case "sun":
      return <Sun className={className} aria-hidden="true" />;
    case "leaf":
      return <Leaf className={className} aria-hidden="true" />;
    case "heart":
      return <Heart className={className} aria-hidden="true" />;
    case "scale":
      return <Scale className={className} aria-hidden="true" />;
    case "trending-up":
      return <TrendingUp className={className} aria-hidden="true" />;
    case "activity":
      return <Activity className={className} aria-hidden="true" />;
  }
}
