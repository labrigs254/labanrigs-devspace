import { useIsMobile } from "@/hooks/use-mobile";
import { Monitor, Smartphone } from "lucide-react";

const DeviceIndicator = () => {
  const isMobile = useIsMobile();

  return (
    <div className="fixed bottom-6 left-6 z-50 flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/80 backdrop-blur-sm border border-border text-xs font-mono text-muted-foreground shadow-md">
      {isMobile ? <Smartphone size={14} /> : <Monitor size={14} />}
      <span>{isMobile ? "Mobile" : "Desktop"}</span>
    </div>
  );
};

export default DeviceIndicator;
