import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Slider } from "../ui/slider";
import { Switch } from "../ui/switch";
import { Brain, Settings, Zap, Target } from "lucide-react";
import { useState } from "react";

const ModelInfo = () => {
  const [confidence, setConfidence] = useState([0.75]);
  const [nmsThreshold, setNmsThreshold] = useState([0.45]);
  const [enableGPU, setEnableGPU] = useState(true);
  const [modelVersion, setModelVersion] = useState("YOLOv8n");

  const modelStats = {
    version: "YOLOv8n",
    accuracy: "94.2%",
    inferenceTime: "12ms",
    fps: "30",
    classes: ["car", "motorcycle", "bus", "truck", "auto-rickshaw", "bicycle"],
    totalDetections: 15247,
    uptime: "99.8%"
  };

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="w-5 h-5" />
          YOLO Model Configuration
          <Badge variant="default" className="ml-auto">
            Active
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Model Information */}
        <div className="space-y-3">
          <h4 className="font-semibold text-sm text-muted-foreground flex items-center gap-2">
            <Target className="w-4 h-4" />
            Model Performance
          </h4>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-secondary/30 rounded p-3 text-center">
              <div className="text-lg font-bold text-status-success">{modelStats.accuracy}</div>
              <div className="text-xs text-muted-foreground">Accuracy</div>
            </div>
            <div className="bg-secondary/30 rounded p-3 text-center">
              <div className="text-lg font-bold text-status-info">{modelStats.fps}</div>
              <div className="text-xs text-muted-foreground">FPS</div>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Model:</span>
              <Badge variant="outline">{modelStats.version}</Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Inference Time:</span>
              <span className="font-medium">{modelStats.inferenceTime}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total Detections:</span>
              <span className="font-medium">{modelStats.totalDetections.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Uptime:</span>
              <span className="font-medium text-status-success">{modelStats.uptime}</span>
            </div>
          </div>
        </div>

        {/* Detection Classes */}
        <div className="space-y-3">
          <h4 className="font-semibold text-sm text-muted-foreground">Detected Vehicle Types</h4>
          <div className="flex flex-wrap gap-2">
            {modelStats.classes.map((className) => (
              <Badge key={className} variant="secondary" className="text-xs">
                {className}
              </Badge>
            ))}
          </div>
        </div>

        {/* Configuration Settings */}
        <div className="space-y-4">
          <h4 className="font-semibold text-sm text-muted-foreground flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Detection Settings
          </h4>
          
          {/* Confidence Threshold */}
          <div className="space-y-2">
            <div className="flex justify-between">
              <label className="text-sm font-medium">Confidence Threshold</label>
              <span className="text-sm text-muted-foreground">{confidence[0].toFixed(2)}</span>
            </div>
            <Slider
              value={confidence}
              onValueChange={setConfidence}
              max={1}
              min={0.1}
              step={0.01}
              className="w-full"
            />
          </div>

          {/* NMS Threshold */}
          <div className="space-y-2">
            <div className="flex justify-between">
              <label className="text-sm font-medium">NMS Threshold</label>
              <span className="text-sm text-muted-foreground">{nmsThreshold[0].toFixed(2)}</span>
            </div>
            <Slider
              value={nmsThreshold}
              onValueChange={setNmsThreshold}
              max={1}
              min={0.1}
              step={0.01}
              className="w-full"
            />
          </div>

          {/* GPU Acceleration */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              <label className="text-sm font-medium">GPU Acceleration</label>
            </div>
            <Switch
              checked={enableGPU}
              onCheckedChange={setEnableGPU}
            />
          </div>
        </div>

        {/* System Status */}
        <div className="space-y-2 p-3 bg-secondary/20 rounded-lg">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">System Status</span>
            <Badge variant="default" className="bg-status-success">
              Operational
            </Badge>
          </div>
          <div className="text-xs text-muted-foreground space-y-1">
            <div>GPU Memory: 2.1GB / 8GB</div>
            <div>CPU Usage: 34%</div>
            <div>Last Update: 2 minutes ago</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ModelInfo;