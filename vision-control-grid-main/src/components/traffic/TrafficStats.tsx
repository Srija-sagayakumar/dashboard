import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { TrendingUp, TrendingDown, Minus, BarChart3 } from "lucide-react";
import { useState, useEffect } from "react";

interface TrafficStatsProps {
  trafficData: {
    directions: {
      north: { vehicles: number };
      south: { vehicles: number };
      east: { vehicles: number };
      west: { vehicles: number };
    };
    totalFlow: number;
    congestionLevel: 'low' | 'medium' | 'high';
  };
}

const TrafficStats = ({ trafficData }: TrafficStatsProps) => {
  const [hourlyStats, setHourlyStats] = useState({
    totalVehicles: 1247,
    peakHour: "08:00 - 09:00",
    averageWaitTime: "2.3 min",
    efficiency: 87
  });

  const [trends, setTrends] = useState({
    north: Math.floor(Math.random() * 21) - 10, // -10 to +10
    south: Math.floor(Math.random() * 21) - 10,
    east: Math.floor(Math.random() * 21) - 10,
    west: Math.floor(Math.random() * 21) - 10,
  });

  // Update trends periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setTrends({
        north: Math.floor(Math.random() * 21) - 10,
        south: Math.floor(Math.random() * 21) - 10,
        east: Math.floor(Math.random() * 21) - 10,
        west: Math.floor(Math.random() * 21) - 10,
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getTrendIcon = (trend: number) => {
    if (trend > 0) return <TrendingUp className="w-4 h-4 text-status-success" />;
    if (trend < 0) return <TrendingDown className="w-4 h-4 text-status-danger" />;
    return <Minus className="w-4 h-4 text-muted-foreground" />;
  };

  const getCongestionColor = (level: string) => {
    switch (level) {
      case 'high': return 'bg-status-danger';
      case 'medium': return 'bg-status-warning';
      default: return 'bg-status-success';
    }
  };

  const getCongestionProgress = (level: string) => {
    switch (level) {
      case 'high': return 85;
      case 'medium': return 55;
      default: return 25;
    }
  };

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5" />
          Traffic Statistics
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Real-time Direction Stats */}
        <div className="space-y-3">
          <h4 className="font-semibold text-sm text-muted-foreground">Direction-wise Traffic</h4>
          {Object.entries(trafficData.directions).map(([direction, data]) => (
            <div key={direction} className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
              <div className="flex items-center gap-2">
                <span className="font-medium capitalize">{direction}</span>
                {getTrendIcon(trends[direction as keyof typeof trends])}
                <span className="text-xs text-muted-foreground">
                  {trends[direction as keyof typeof trends] > 0 ? '+' : ''}{trends[direction as keyof typeof trends]}%
                </span>
              </div>
              <Badge variant="outline">
                {data.vehicles} vehicles
              </Badge>
            </div>
          ))}
        </div>

        {/* Overall Congestion */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-sm text-muted-foreground">Congestion Level</h4>
            <Badge variant={trafficData.congestionLevel === 'high' ? 'destructive' : 
                           trafficData.congestionLevel === 'medium' ? 'secondary' : 'default'}>
              {trafficData.congestionLevel.toUpperCase()}
            </Badge>
          </div>
          <Progress 
            value={getCongestionProgress(trafficData.congestionLevel)} 
            className="h-2"
          />
          <div className="text-xs text-muted-foreground">
            Total vehicles: {trafficData.totalFlow} | Capacity utilization: {getCongestionProgress(trafficData.congestionLevel)}%
          </div>
        </div>

        {/* Hourly Statistics */}
        <div className="space-y-3">
          <h4 className="font-semibold text-sm text-muted-foreground">Today's Summary</h4>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-secondary/30 rounded p-3 text-center">
              <div className="text-lg font-bold text-status-info">{hourlyStats.totalVehicles}</div>
              <div className="text-xs text-muted-foreground">Total Vehicles</div>
            </div>
            <div className="bg-secondary/30 rounded p-3 text-center">
              <div className="text-lg font-bold text-status-success">{hourlyStats.efficiency}%</div>
              <div className="text-xs text-muted-foreground">Efficiency</div>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Peak Hour:</span>
              <span className="font-medium">{hourlyStats.peakHour}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Avg Wait Time:</span>
              <span className="font-medium">{hourlyStats.averageWaitTime}</span>
            </div>
          </div>
        </div>

        {/* Flow Rate */}
        <div className="space-y-2">
          <h4 className="font-semibold text-sm text-muted-foreground">Current Flow Rate</h4>
          <div className="flex items-center gap-2">
            <div className="flex-1 bg-secondary/30 rounded-full h-2 overflow-hidden">
              <div 
                className={`h-full transition-all duration-1000 ${getCongestionColor(trafficData.congestionLevel)} flow-animation`}
                style={{ width: `${Math.min(100, (trafficData.totalFlow / 60) * 100)}%` }}
              />
            </div>
            <span className="text-sm font-medium">{Math.round(trafficData.totalFlow * 1.5)} vph</span>
          </div>
          <div className="text-xs text-muted-foreground">
            Vehicles per hour (estimated)
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TrafficStats;