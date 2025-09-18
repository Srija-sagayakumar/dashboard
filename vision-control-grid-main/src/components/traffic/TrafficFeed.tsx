import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Camera, Play, Square } from "lucide-react";
import { useState, useEffect } from "react";

// Import traffic feed images
import trafficFeed1 from "@/assets/traffic-feed-1.jpg";
import trafficFeed2 from "@/assets/traffic-feed-2.jpg";
import trafficFeed3 from "@/assets/traffic-feed-3.jpg";
import trafficFeed4 from "@/assets/traffic-feed-4.jpg";

interface TrafficFeedProps {
  selectedCamera: number;
  onCameraChange: (camera: number) => void;
  trafficData: {
    directions: {
      north: { vehicles: number };
      south: { vehicles: number };
      east: { vehicles: number };
      west: { vehicles: number };
    };
  };
}

const feeds = [
  { id: 1, name: "North View", image: trafficFeed1, direction: "north" },
  { id: 2, name: "South View", image: trafficFeed2, direction: "south" },
  { id: 3, name: "East View", image: trafficFeed3, direction: "east" },
  { id: 4, name: "West View", image: trafficFeed4, direction: "west" }
];

const TrafficFeed = ({ selectedCamera, onCameraChange, trafficData }: TrafficFeedProps) => {
  const [isRecording, setIsRecording] = useState(true);
  const [detectedVehicles, setDetectedVehicles] = useState<Array<{
    id: string;
    type: string;
    confidence: number;
    x: number;
    y: number;
    width: number;
    height: number;
  }>>([]);

  const currentFeed = feeds.find(f => f.id === selectedCamera) || feeds[0];
  const vehicleCount = trafficData.directions[currentFeed.direction as keyof typeof trafficData.directions]?.vehicles || 0;

  // Simulate YOLO detection boxes
  useEffect(() => {
    const generateDetections = () => {
      const vehicleTypes = ['car', 'motorcycle', 'bus', 'truck', 'auto-rickshaw'];
      const newDetections = Array.from({ length: vehicleCount }, (_, i) => ({
        id: `vehicle_${i}`,
        type: vehicleTypes[Math.floor(Math.random() * vehicleTypes.length)],
        confidence: 0.75 + Math.random() * 0.24, // 75-99% confidence
        x: Math.random() * 60 + 10, // 10-70% from left
        y: Math.random() * 40 + 30, // 30-70% from top
        width: 8 + Math.random() * 12, // 8-20% width
        height: 6 + Math.random() * 10, // 6-16% height
      }));
      setDetectedVehicles(newDetections);
    };

    generateDetections();
    const interval = setInterval(generateDetections, 2000); // Update every 2 seconds
    return () => clearInterval(interval);
  }, [vehicleCount, selectedCamera]);

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Camera className="w-5 h-5" />
          Live Traffic Feed
          <Badge variant={isRecording ? "default" : "secondary"} className="ml-auto">
            {isRecording ? "LIVE" : "PAUSED"}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Camera Selection */}
        <div className="grid grid-cols-2 gap-2">
          {feeds.map((feed) => (
            <Button
              key={feed.id}
              variant={selectedCamera === feed.id ? "default" : "outline"}
              size="sm"
              onClick={() => onCameraChange(feed.id)}
              className="justify-start"
            >
              <Camera className="w-4 h-4 mr-2" />
              {feed.name}
            </Button>
          ))}
        </div>

        {/* Main Video Feed */}
        <div className="relative bg-muted rounded-lg overflow-hidden aspect-video">
          <img 
            src={currentFeed.image} 
            alt={currentFeed.name}
            className="w-full h-full object-cover"
          />
          
          {/* YOLO Detection Overlay */}
          {detectedVehicles.map((vehicle) => (
            <div
              key={vehicle.id}
              className="absolute border-2 border-status-success bg-status-success/10"
              style={{
                left: `${vehicle.x}%`,
                top: `${vehicle.y}%`,
                width: `${vehicle.width}%`,
                height: `${vehicle.height}%`,
              }}
            >
              <div className="absolute -top-6 left-0 bg-status-success text-background text-xs px-1 rounded">
                {vehicle.type} ({(vehicle.confidence * 100).toFixed(0)}%)
              </div>
            </div>
          ))}

          {/* Recording Controls */}
          <div className="absolute bottom-4 left-4 flex gap-2">
            <Button
              size="sm"
              variant={isRecording ? "destructive" : "default"}
              onClick={() => setIsRecording(!isRecording)}
            >
              {isRecording ? <Square className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {isRecording ? "Stop" : "Start"}
            </Button>
          </div>

          {/* Status Overlay */}
          <div className="absolute top-4 left-4 bg-background/90 rounded px-3 py-1">
            <div className="text-sm font-medium">{currentFeed.name}</div>
            <div className="text-xs text-muted-foreground">
              Detected: {vehicleCount} vehicles
            </div>
          </div>

          {/* Frame Info */}
          <div className="absolute top-4 right-4 bg-background/90 rounded px-3 py-1 text-xs">
            <div>FPS: 30</div>
            <div>YOLOv8</div>
          </div>
        </div>

        {/* Vehicle Count Summary */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-secondary/50 rounded p-3">
            <div className="font-semibold text-status-success">{vehicleCount}</div>
            <div className="text-muted-foreground">Total Vehicles</div>
          </div>
          <div className="bg-secondary/50 rounded p-3">
            <div className="font-semibold text-status-info">{detectedVehicles.length > 0 ? Math.round(detectedVehicles.reduce((acc, v) => acc + v.confidence, 0) / detectedVehicles.length * 100) : 0}%</div>
            <div className="text-muted-foreground">Avg Confidence</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TrafficFeed;