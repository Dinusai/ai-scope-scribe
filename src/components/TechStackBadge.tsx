import { motion } from "framer-motion";
import { TECH_STACKS } from "@/lib/types";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface TechStackBadgeProps {
  name: string;
  selected: boolean;
  onToggle: () => void;
}

export function TechStackBadge({ name, selected, onToggle }: TechStackBadgeProps) {
  const info = TECH_STACKS[name];

  const handleClick = () => {
    onToggle();
  };

  const handleNavigate = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (info) {
      window.open(info.url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <motion.button
          type="button"
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleClick}
          onDoubleClick={handleNavigate}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${
            selected
              ? "bg-primary text-primary-foreground glow-shadow"
              : "bg-secondary text-secondary-foreground hover:bg-muted"
          }`}
        >
          {name}
        </motion.button>
      </TooltipTrigger>
      {info && (
        <TooltipContent side="top" className="max-w-xs bg-card border-border">
          <p className="text-xs">{info.info}</p>
          <p className="text-xs text-primary mt-1 cursor-pointer" onClick={handleNavigate}>
            🔗 Click here or double-click badge to visit {name} official site
          </p>
        </TooltipContent>
      )}
    </Tooltip>
  );
}
