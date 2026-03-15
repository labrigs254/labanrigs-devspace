import { useVisitCounter } from "@/hooks/useVisitCounter";
import { Eye } from "lucide-react";

const OnlineWidget = () => {
  const { count, recentVisitors } = useVisitCounter();

  if (recentVisitors <= 0 && (count === null || count <= 0)) return null;

  return (
    <div className="fixed top-20 right-4 z-40 flex flex-col gap-1 items-end">
      {recentVisitors > 0 && (
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-card/80 backdrop-blur-sm border border-border text-xs font-mono text-muted-foreground shadow-md">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
          </span>
          {recentVisitors} online
        </div>
      )}
      {count !== null && count > 0 && (
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-card/80 backdrop-blur-sm border border-border text-xs font-mono text-muted-foreground shadow-md">
          <Eye className="h-3 w-3" />
          {count.toLocaleString()} visits
        </div>
      )}
    </div>
  );
};

export default OnlineWidget;
