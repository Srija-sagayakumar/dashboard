import { cn } from "@/lib/utils";

interface TrafficSignalProps {
  signal: 'red' | 'green' | 'amber';
  timer: number;
  direction: string;
  size?: 'sm' | 'md' | 'lg';
}

const TrafficSignal = ({ signal, timer, direction, size = 'md' }: TrafficSignalProps) => {
  const sizeClasses = {
    sm: 'w-6 h-16',
    md: 'w-8 h-20',
    lg: 'w-10 h-24'
  };

  const lightSize = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };

  return (
    <div className="flex flex-col items-center gap-1">
      <div className={cn(
        "bg-card border-2 border-border rounded-lg flex flex-col items-center justify-around p-1 shadow-lg",
        sizeClasses[size]
      )}>
        {/* Red Light */}
        <div className={cn(
          "rounded-full border transition-all duration-300",
          lightSize[size],
          signal === 'red' 
            ? "bg-signal-red border-signal-red glow-red pulse-signal" 
            : "bg-muted border-muted-foreground/20"
        )}></div>
        
        {/* Amber Light */}
        <div className={cn(
          "rounded-full border transition-all duration-300",
          lightSize[size],
          signal === 'amber' 
            ? "bg-signal-amber border-signal-amber glow-amber pulse-signal" 
            : "bg-muted border-muted-foreground/20"
        )}></div>
        
        {/* Green Light */}
        <div className={cn(
          "rounded-full border transition-all duration-300",
          lightSize[size],
          signal === 'green' 
            ? "bg-signal-green border-signal-green glow-green pulse-signal" 
            : "bg-muted border-muted-foreground/20"
        )}></div>
      </div>
      
      {/* Timer */}
      <div className={cn(
        "font-mono font-bold text-center",
        signal === 'green' && "text-status-success",
        signal === 'red' && "text-status-danger", 
        signal === 'amber' && "text-status-warning"
      )}>
        {timer}s
      </div>
      
      {/* Direction Label */}
      <div className="text-xs text-muted-foreground font-medium">
        {direction}
      </div>
    </div>
  );
};

export default TrafficSignal;