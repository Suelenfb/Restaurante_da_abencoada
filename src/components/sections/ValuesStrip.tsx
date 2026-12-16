import { Clock3, Heart, Utensils } from "lucide-react";
import { SITE } from "@/data/site";

export function ValuesStrip() {
  return (
    <div className="values-strip">
      <span>
        <Utensils size={21} /> Self-service brasileiro
      </span>
      <span>
        <Heart size={21} /> Feito com carinho
      </span>
      <span>
        <Clock3 size={21} /> Uma história desde {SITE.foundedYear}
      </span>
    </div>
  );
}
