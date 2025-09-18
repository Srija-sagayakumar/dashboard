import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Switch } from "../ui/switch";
import { Slider } from "../ui/slider";
import { 
  Settings2, 
  Play, 
  Pause, 
  RotateCcw, 
  AlertTriangle,
  Radio,
  Timer
} from "lucide-react";
import { useState } from "react";

interface ControlPanelProps {
  isAutoMode: boolean;
  onAutoModeChange: (auto: boolean) => void;
  trafficData: {
    directions: {
      north: { signal: 'red' | 'green' | 'amber' };
      south: { signal: 'red' | 'green' | 'amber' };
      east: { signal: 'red' | 'green' | 'amber' };
      west: { signal: 'red' | 'green' | 'amber' };
    };
  };
  onOverrideSignal: (direction: string, signal: 'red' | 'green' | 'amber') => void;
}

const ControlPanel = ({ 
  isAutoMode, 
  onAutoModeChange, 
  trafficData, 
  onOverrideSignal 
}: ControlPanelProps) => {
  const [emergencyMode, setEmergencyMode] = useState(false);
  const [sensitivity, setSensitivity] = useState([75]);
  const [minGreenTime, setMinGreenTime] = useState([15]);
  const [maxGreenTime, setMaxGreenTime] = useState([60]);

  const handleEmergencyMode = () => {
    setEmergencyMode(!emergencyMode);
    if (!emergencyMode) {
      // Set all signals to red for emergency
      ['north', 'south', 'east', 'west'].forEach(direction => {
        onOverrideSignal(direction, 'red');
      });
      onAutoModeChange(false);
    } else {
      onAutoModeChange(true);
    }
  };

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings2 className="w-5 h-5" />
          Control Panel
          <Badge variant={isAutoMode ? "default" : "secondary"} className="ml-auto">
            {isAutoMode ? "AUTO" : "MANUAL"}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* System Mode Controls */}
        <div className="space-y-4">
          <h4 className="font-semibold text-sm text-muted-foreground">System Mode</h4>
          
          {/* Auto/Manual Toggle */}
          <div className="flex items-center justify-between p-3 bg-secondary/20 rounded-lg">
            <div className="flex items-center gap-2">
              <Radio className="w-4 h-4" />
              <span className="font-medium">Automatic Control</span>
            </div>
            <Switch
              checked={isAutoMode}
              onCheckedChange={onAutoModeChange}
              disabled={emergencyMode}
            />
          </div>

          {/* Emergency Mode */}
          <div className="flex items-center justify-between p-3 bg-destructive/10 rounded-lg border border-destructive/20">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-destructive" />
              <span className="font-medium">Emergency Mode</span>
            </div>
            <Button
              size="sm"
              variant={emergencyMode ? "destructive" : "outline"}
              onClick={handleEmergencyMode}
            >
              {emergencyMode ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {emergencyMode ? "Deactivate" : "Activate"}
            </Button>
          </div>
        </div>

        {/* Manual Signal Override */}
        {!isAutoMode && (
          <div className="space-y-4">
            <h4 className="font-semibold text-sm text-muted-foreground">Manual Signal Control</h4>
            {Object.entries(trafficData.directions).map(([direction, data]) => (
              <div key={direction} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="capitalize font-medium">{direction}</span>
                  <Badge variant={
                    data.signal === 'green' ? 'default' : 
                    data.signal === 'red' ? 'destructive' : 'secondary'
                  }>
                    {data.signal.toUpperCase()}
                  </Badge>
                </div>
                <div className="flex gap-1">
                  <Button
                    size="sm"
                    variant={data.signal === 'red' ? "destructive" : "outline"}
                    onClick={() => onOverrideSignal(direction, 'red')}
                    className="flex-1"
                  >
                    Red
                  </Button>
                  <Button
                    size="sm"
                    variant={data.signal === 'amber' ? "secondary" : "outline"}
                    onClick={() => onOverrideSignal(direction, 'amber')}
                    className="flex-1"
                  >
                    Amber
                  </Button>
                  <Button
                    size="sm"
                    variant={data.signal === 'green' ? "default" : "outline"}
                    onClick={() => onOverrideSignal(direction, 'green')}
                    className="flex-1"
                  >
                    Green
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* AI Configuration */}
        <div className="space-y-4">
          <h4 className="font-semibold text-sm text-muted-foreground flex items-center gap-2">
            <Timer className="w-4 h-4" />
            AI Timer Settings
          </h4>
          
          {/* Detection Sensitivity */}
          <div className="space-y-2">
            <div className="flex justify-between">
              <label className="text-sm font-medium">Detection Sensitivity</label>
              <span className="text-sm text-muted-foreground">{sensitivity[0]}%</span>
            </div>
            <Slider
              value={sensitivity}
              onValueChange={setSensitivity}
              max={100}
              min={25}
              step={5}
              className="w-full"
            />
          </div>

          {/* Min Green Time */}
          <div className="space-y-2">
            <div className="flex justify-between">
              <label className="text-sm font-medium">Min Green Time</label>
              <span className="text-sm text-muted-foreground">{minGreenTime[0]}s</span>
            </div>
            <Slider
              value={minGreenTime}
              onValueChange={setMinGreenTime}
              max={30}
              min={5}
              step={5}
              className="w-full"
            />
          </div>

          {/* Max Green Time */}
          <div className="space-y-2">
            <div className="flex justify-between">
              <label className="text-sm font-medium">Max Green Time</label>
              <span className="text-sm text-muted-foreground">{maxGreenTime[0]}s</span>
            </div>
            <Slider
              value={maxGreenTime}
              onValueChange={setMaxGreenTime}
              max={120}
              min={30}
              step={10}
              className="w-full"
            />
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-3">
          <h4 className="font-semibold text-sm text-muted-foreground">Quick Actions</h4>
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" size="sm">
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset System
            </Button>
            <Button variant="outline" size="sm">
              <Settings2 className="w-4 h-4 mr-2" />
              Calibrate
            </Button>
          </div>
        </div>

        {/* System Status */}
        <div className="p-3 bg-secondary/20 rounded-lg">
          <div className="text-sm space-y-1">
            <div className="flex justify-between">
              <span className="text-muted-foreground">System Health:</span>
              <Badge variant="default" className="bg-status-success">Excellent</Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Last Maintenance:</span>
              <span className="text-xs">2 days ago</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ControlPanel;