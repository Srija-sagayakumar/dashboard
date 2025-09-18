import { useState, useEffect } from "react";
import IntersectionView from "./traffic/IntersectionView";
import TrafficFeed from "./traffic/TrafficFeed";
import TrafficStats from "./traffic/TrafficStats";
import ModelInfo from "./traffic/ModelInfo";
import ControlPanel from "./traffic/ControlPanel";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";

interface TrafficData {
  directions: {
    north: { vehicles: number; signal: 'red' | 'green' | 'amber'; timer: number };
    south: { vehicles: number; signal: 'red' | 'green' | 'amber'; timer: number };
    east: { vehicles: number; signal: 'red' | 'green' | 'amber'; timer: number };
    west: { vehicles: number; signal: 'red' | 'green' | 'amber'; timer: number };
  };
  totalFlow: number;
  congestionLevel: 'low' | 'medium' | 'high';
  lastUpdated: Date;
}

const TrafficDashboard = () => {
  const [trafficData, setTrafficData] = useState<TrafficData>({
    directions: {
      north: { vehicles: 12, signal: 'green', timer: 45 },
      south: { vehicles: 8, signal: 'red', timer: 30 },
      east: { vehicles: 15, signal: 'red', timer: 25 },
      west: { vehicles: 3, signal: 'red', timer: 20 }
    },
    totalFlow: 38,
    congestionLevel: 'medium',
    lastUpdated: new Date()
  });

  const [isAutoMode, setIsAutoMode] = useState(true);
  const [selectedCamera, setSelectedCamera] = useState(1);

  // Simulate real-time traffic updates
  useEffect(() => {
    const interval = setInterval(() => {
      if (isAutoMode) {
        setTrafficData(prev => {
          const newData = { ...prev };
          
          // Update timers and switch signals
          Object.keys(newData.directions).forEach(direction => {
            const dir = newData.directions[direction as keyof typeof newData.directions];
            dir.timer -= 1;
            
            if (dir.timer <= 0) {
              // Switch signal logic based on vehicle count
              if (dir.signal === 'green') {
                dir.signal = 'amber';
                dir.timer = 5;
              } else if (dir.signal === 'amber') {
                dir.signal = 'red';
                dir.timer = Math.max(30, 60 - dir.vehicles * 2); // Adaptive timing
              } else {
                // Check if this direction should get green
                const otherDirections = Object.keys(newData.directions).filter(d => d !== direction);
                const allOthersRed = otherDirections.every(d => 
                  newData.directions[d as keyof typeof newData.directions].signal === 'red'
                );
                
                if (allOthersRed || dir.vehicles > 10) {
                  dir.signal = 'green';
                  dir.timer = Math.min(60, Math.max(15, dir.vehicles * 3)); // Adaptive green time
                }
              }
            }
            
            // Simulate vehicle count changes
            dir.vehicles += Math.floor(Math.random() * 3) - 1;
            dir.vehicles = Math.max(0, Math.min(25, dir.vehicles));
          });

          newData.totalFlow = Object.values(newData.directions).reduce((sum, dir) => sum + dir.vehicles, 0);
          newData.congestionLevel = newData.totalFlow > 50 ? 'high' : newData.totalFlow > 25 ? 'medium' : 'low';
          newData.lastUpdated = new Date();

          return newData;
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isAutoMode]);

  return (
    <div className="min-h-screen bg-background p-4 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Traffic Control System</h1>
          <p className="text-muted-foreground">Intelligent Signal Management - Mumbai Junction</p>
        </div>
        <div className="flex items-center gap-4">
          <Badge variant={trafficData.congestionLevel === 'high' ? 'destructive' : 
                         trafficData.congestionLevel === 'medium' ? 'secondary' : 'default'}>
            {trafficData.congestionLevel.toUpperCase()} TRAFFIC
          </Badge>
          <div className="text-sm text-muted-foreground">
            Last Update: {trafficData.lastUpdated.toLocaleTimeString()}
          </div>
        </div>
      </div>

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Intersection & Stats */}
        <div className="lg:col-span-1 space-y-6">
          <IntersectionView trafficData={trafficData} />
          <TrafficStats trafficData={trafficData} />
        </div>

        {/* Middle Column - Live Feeds */}
        <div className="lg:col-span-1 space-y-6">
          <TrafficFeed 
            selectedCamera={selectedCamera} 
            onCameraChange={setSelectedCamera}
            trafficData={trafficData}
          />
        </div>

        {/* Right Column - Controls & Model Info */}
        <div className="lg:col-span-1 space-y-6">
          <ControlPanel 
            isAutoMode={isAutoMode}
            onAutoModeChange={setIsAutoMode}
            trafficData={trafficData}
            onOverrideSignal={(direction, signal) => {
              if (!isAutoMode) {
                setTrafficData(prev => ({
                  ...prev,
                  directions: {
                    ...prev.directions,
                    [direction]: {
                      ...prev.directions[direction as keyof typeof prev.directions],
                      signal,
                      timer: signal === 'green' ? 60 : signal === 'amber' ? 5 : 30
                    }
                  }
                }));
              }
            }}
          />
          <ModelInfo />
        </div>
      </div>
    </div>
  );
};

export default TrafficDashboard;