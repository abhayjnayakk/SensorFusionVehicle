import { Activity, Camera, Gauge, Radar, Satellite } from "lucide-react";
import { useState } from "react";
import { useSensorSimulation } from "@/hooks/useSensorSimulation";
import { SensorChart } from "@/components/SensorChart";
import { SensorMetrics } from "@/components/SensorMetrics";
import HeroSection from "@/components/HeroSection";
import SolutionFramework from "@/components/SolutionFramework";
import AutomotiveMVP from "@/components/AutomotiveMVP";
import MarketOpportunity from "@/components/MarketOpportunity";
import { Button } from "@/components/ui/button";

const Index = () => {
  const { buffer: sensorData, metrics: qualityMetrics } = useSensorSimulation();
  const [sensorVisibility, setSensorVisibility] = useState({
    Camera: true,
    IMU: true,
    GPS: true,
  });

  const toggleSensor = (key: "Camera" | "IMU" | "GPS") =>
    setSensorVisibility((prev) => ({ ...prev, [key]: !prev[key] }));

  const visibleSignals = {
    LiDAR: true,
    RADAR: true,
    Camera: sensorVisibility.Camera,
    IMU: sensorVisibility.IMU,
    GPS: sensorVisibility.GPS,
    Fused: true,
  };

  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden">
      <HeroSection />

      <section className="py-24 bg-gradient-to-b from-background via-background to-muted/20">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 mb-12">
            <div className="space-y-4 lg:max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-widest text-primary/80">
                Step 2 · Live Demo
              </p>
              <h2 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight">
                Live Automotive Sensor Fusion Demo
              </h2>
              <p className="text-lg lg:text-xl text-muted-foreground">
                Monitor the perception stack as LiDAR, RADAR, camera, IMU, and GPS streams fuse into a single confidence-weighted
                signal for autonomous vehicles.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Button
                  variant={sensorVisibility.Camera ? "default" : "outline"}
                  onClick={() => toggleSensor("Camera")}
                  aria-pressed={sensorVisibility.Camera}
                  className="flex items-center gap-2"
                >
                  <Camera className="h-4 w-4" />
                  Camera
                </Button>
                <Button
                  variant={sensorVisibility.IMU ? "default" : "outline"}
                  onClick={() => toggleSensor("IMU")}
                  aria-pressed={sensorVisibility.IMU}
                  className="flex items-center gap-2"
                >
                  <Radar className="h-4 w-4" />
                  IMU
                </Button>
                <Button
                  variant={sensorVisibility.GPS ? "default" : "outline"}
                  onClick={() => toggleSensor("GPS")}
                  aria-pressed={sensorVisibility.GPS}
                  className="flex items-center gap-2"
                >
                  <Satellite className="h-4 w-4" />
                  GPS
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 lg:max-w-sm">
              <div className="industrial-card flex flex-col gap-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Activity className="h-4 w-4 text-primary" />
                  Sensor Streams
                </div>
                <p className="text-3xl font-bold text-foreground">5</p>
                <span className="text-xs text-muted-foreground">LiDAR · RADAR · Camera · IMU · GPS</span>
              </div>
              <div className="industrial-card flex flex-col gap-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Gauge className="h-4 w-4 text-primary" />
                  Latency
                </div>
                <p className="text-3xl font-bold text-foreground">10 ms</p>
                <span className="text-xs text-muted-foreground">Perception stack response</span>
              </div>
              <div className="industrial-card flex flex-col gap-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Radar className="h-4 w-4 text-primary" />
                  Update Rate
                </div>
                <p className="text-3xl font-bold text-foreground">100 Hz</p>
                <span className="text-xs text-muted-foreground">Streaming refresh</span>
              </div>
              <div className="industrial-card flex flex-col gap-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Gauge className="h-4 w-4 text-primary" />
                  Uptime
                </div>
                <p className="text-3xl font-bold text-foreground">99.9%</p>
                <span className="text-xs text-muted-foreground">Operational reliability</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-8">
            <SensorChart data={sensorData} visibleSignals={visibleSignals} />
            <div className="space-y-4">
              <SensorMetrics
                snrDb={qualityMetrics?.signalToNoiseRatioDb}
                artifactScore={qualityMetrics?.artifactScore}
                driftScore={qualityMetrics?.driftScore}
                fusionConfidence={qualityMetrics?.fusionConfidence}
              />
              <div className="industrial-card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-foreground">Sensor Visibility</p>
                    <p className="text-xs text-muted-foreground">Toggle individual feeds to inspect fusion output</p>
                  </div>
                  <div className="flex gap-2 text-xs text-muted-foreground">
                    <span>{sensorVisibility.Camera ? "Camera on" : "Camera muted"}</span>
                    <span>{sensorVisibility.IMU ? "IMU on" : "IMU muted"}</span>
                    <span>{sensorVisibility.GPS ? "GPS on" : "GPS muted"}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SolutionFramework />
      <AutomotiveMVP />
      <MarketOpportunity />

      <footer className="bg-muted/20 border-t border-border/50 py-12">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
                <Activity className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground">Automotive Sensor Fusion Platform</h3>
            </div>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Enabling autonomous and connected vehicles through intelligent multi-modal sensor fusion. 
              Real-time perception stack with confidence-weighted fusion—validated, reliable, production-ready.
            </p>
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <span>© 2024 Team Utkarsh</span>
              <span>•</span>
              <span>Autonomous Vehicle Technology</span>
              <span>•</span>
              <span>Connected Vehicle Solutions</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;