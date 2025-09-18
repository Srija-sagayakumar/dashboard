import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import TrafficSignal from "./TrafficSignal";
import { Badge } from "../ui/badge";

interface Direction {
  vehicles: number;
  signal: 'red' | 'green' | 'amber';
  timer: number;
}

interface IntersectionViewProps {
  trafficData: {
    directions: {
      north: Direction;
      south: Direction;
      east: Direction;
      west: Direction;
    };
  };
}

const IntersectionView = ({ trafficData }: IntersectionViewProps) => {
  const { directions } = trafficData;

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          🚦 Live Signal Status
          <Badge variant="outline" className="ml-auto">
            Real-time
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="relative w-full aspect-square max-w-md mx-auto">
          {/* Intersection Roads */}
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Horizontal Road */}
            <div className="w-full h-16 bg-muted rounded-sm border-2 border-border"></div>
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Vertical Road */}
            <div className="w-16 h-full bg-muted rounded-sm border-2 border-border"></div>
          </div>
          
          {/* Center Junction */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-secondary rounded border-2 border-border"></div>

          {/* Traffic Signals and Vehicle Counts */}
          
          {/* North */}
          <div className="absolute top-4 left-1/2 transform -translate-x-1/2 text-center">
            <TrafficSignal 
              signal={directions.north.signal} 
              timer={directions.north.timer}
              direction="North"
            />
            <div className="mt-2 text-xs font-medium">
              <Badge variant="secondary">{directions.north.vehicles} vehicles</Badge>
            </div>
          </div>

          {/* South */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-center">
            <TrafficSignal 
              signal={directions.south.signal} 
              timer={directions.south.timer}
              direction="South"
            />
            <div className="mt-2 text-xs font-medium">
              <Badge variant="secondary">{directions.south.vehicles} vehicles</Badge>
            </div>
          </div>

          {/* East */}
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-center">
            <TrafficSignal 
              signal={directions.east.signal} 
              timer={directions.east.timer}
              direction="East"
            />
            <div className="mt-2 text-xs font-medium">
              <Badge variant="secondary">{directions.east.vehicles} vehicles</Badge>
            </div>
          </div>

          {/* West */}
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-center">
            <TrafficSignal 
              signal={directions.west.signal} 
              timer={directions.west.timer}
              direction="West"
            />
            <div className="mt-2 text-xs font-medium">
              <Badge variant="secondary">{directions.west.vehicles} vehicles</Badge>
            </div>
          </div>
        </div>

        {/* Direction Labels */}
        <div className="grid grid-cols-4 gap-2 mt-6 text-center text-sm">
          <div className={`p-2 rounded ${directions.north.signal === 'green' ? 'bg-status-success/20 text-status-success' : 'text-muted-foreground'}`}>
            North: {directions.north.timer}s
          </div>
          <div className={`p-2 rounded ${directions.east.signal === 'green' ? 'bg-status-success/20 text-status-success' : 'text-muted-foreground'}`}>
            East: {directions.east.timer}s
          </div>
          <div className={`p-2 rounded ${directions.south.signal === 'green' ? 'bg-status-success/20 text-status-success' : 'text-muted-foreground'}`}>
            South: {directions.south.timer}s
          </div>
          <div className={`p-2 rounded ${directions.west.signal === 'green' ? 'bg-status-success/20 text-status-success' : 'text-muted-foreground'}`}>
            West: {directions.west.timer}s
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default IntersectionView;