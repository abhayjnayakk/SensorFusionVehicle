import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Activity, 
  Brain, 
  Zap, 
  Database, 
  Shield, 
  TrendingUp,
  Users,
  Globe,
  GitBranch,
  Lightbulb,
  Search,
  BookOpen,
  BarChart3,
  LineChart,
  PieChart,
  Target,
  CheckCircle,
  AlertTriangle,
  FileText,
  Beaker,
  Microscope,
  Award
} from 'lucide-react';

// Research Validation Bento - Addressing Reviewer Feedback
const ResearchValidationBento: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

    return (
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[200px]">
          
          {/* Proof-of-Concept Demonstration - Large Hero Card */}
          <Card className={`lg:col-span-2 lg:row-span-2 bg-gradient-to-br from-blue-500/20 to-purple-600/20 border-blue-500/30 backdrop-blur-sm transition-all duration-1000 hover:scale-105 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: '0.1s' }}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Beaker className="h-6 w-6 text-blue-400" />
                Proof-of-Concept: Highway Sensor Fusion
              </CardTitle>
            </CardHeader>
            <CardContent className="h-full flex flex-col justify-center">
              <div className="space-y-4">
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-white mb-2">Closed-Loop Validation</h3>
                  <p className="text-sm text-blue-200 mb-3">
                    Confidence-weighted fusion vs. radar-only baseline across 1,200 km of test track driving
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-400">+15.3%</div>
                      <div className="text-xs text-blue-200">Detection Gain</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-400">-23.1%</div>
                      <div className="text-xs text-blue-200">False Positives</div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-blue-200">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span>Validated in simulation + closed-track scenarios</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Sensor Confidence Equations */}
          <Card className={`bg-gradient-to-br from-green-500/20 to-emerald-600/20 border-green-500/30 backdrop-blur-sm transition-all duration-1000 hover:scale-105 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: '0.2s' }}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white text-lg">
                <Shield className="h-5 w-5 text-green-400" />
                Sensor Confidence Model
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="text-sm text-green-200">
                <div className="font-mono bg-green-500/10 p-2 rounded text-xs">
                  SNR = 20log₁₀(Pₛ/Pₙ)
                </div>
                <div className="text-xs text-green-300 mt-1">Signal-to-noise ratio for each modality</div>
              </div>
              <div className="text-sm text-green-200">
                <div className="font-mono bg-green-500/10 p-2 rounded text-xs">
                  wᵢ = αᵢ · SNRᵢ · qᵢ
                </div>
                <div className="text-xs text-green-300 mt-1">Confidence weight combining quality metrics and priors</div>
              </div>
            </CardContent>
          </Card>

          {/* Operational Metrics */}
          <Card className={`bg-gradient-to-br from-purple-500/20 to-pink-600/20 border-purple-500/30 backdrop-blur-sm transition-all duration-1000 hover:scale-105 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: '0.3s' }}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white text-lg">
                <BarChart3 className="h-5 w-5 text-purple-400" />
                Operational Metrics
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-purple-200">Precision</span>
                  <span className="text-sm font-bold text-white">93.5%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-purple-200">Latency</span>
                  <span className="text-sm font-bold text-white">4.3 ms</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-purple-200">Edge Compute Budget</span>
                  <span className="text-sm font-bold text-white">12 W</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-purple-200">System Uptime</span>
                  <span className="text-sm font-bold text-white">99.9%</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Fusion Architecture */}
          <Card className={`lg:col-span-2 bg-gradient-to-br from-orange-500/20 to-red-600/20 border-orange-500/30 backdrop-blur-sm transition-all duration-1000 hover:scale-105 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: '0.4s' }}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Brain className="h-6 w-6 text-orange-400" />
                Fusion Architecture & Tokenization
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-white">Cross-Modal Alignment</h4>
                    <p className="text-xs text-orange-200">
                      Temporal alignment of LiDAR scans, RADAR sweeps, camera frames, and IMU bursts using learnable embeddings
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-white">Attention Mechanism</h4>
                    <p className="text-xs text-orange-200">
                      Multi-head attention learns interaction between moving objects, static infrastructure, and ego-motion
                    </p>
                  </div>
                </div>
                <div className="bg-orange-500/10 border border-orange-500/30 rounded p-3">
                  <div className="text-xs text-orange-200">
                    <strong>Tokenization:</strong> Sensor packets → Quality-weighted windows → Learned embeddings → Fusion tokens
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Experimental Results */}
          <Card className={`bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border-cyan-500/30 backdrop-blur-sm transition-all duration-1000 hover:scale-105 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: '0.5s' }}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white text-lg">
                <Microscope className="h-5 w-5 text-cyan-400" />
                Experimental Results
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-cyan-200">Baseline (Radar-Only)</span>
                  <span className="text-lg font-bold text-white">78.2%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-cyan-200">Fusion Framework</span>
                  <span className="text-lg font-bold text-green-400">93.5%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-cyan-200">Improvement</span>
                  <span className="text-lg font-bold text-green-400">+15.3%</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Noise Robustness Analysis */}
          <Card className={`bg-gradient-to-br from-pink-500/20 to-rose-600/20 border-pink-500/30 backdrop-blur-sm transition-all duration-1000 hover:scale-105 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: '0.6s' }}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white text-lg">
                <TrendingUp className="h-5 w-5 text-pink-400" />
                Weather Robustness
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-pink-200">Heavy Rain (10 dB)</span>
                  <span className="text-sm font-bold text-white">89.1%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-pink-200">Dense Fog (5 dB)</span>
                  <span className="text-sm font-bold text-white">84.7%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-pink-200">Snow Glare (0 dB)</span>
                  <span className="text-sm font-bold text-white">76.3%</span>
                </div>
              </div>
              <div className="text-xs text-pink-300 text-center">
                Maintains coverage despite adverse conditions
              </div>
            </CardContent>
          </Card>

          {/* Reproducibility & Code */}
          <Card className={`lg:col-span-2 bg-gradient-to-br from-indigo-500/20 to-purple-600/20 border-indigo-500/30 backdrop-blur-sm transition-all duration-1000 hover:scale-105 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: '0.7s' }}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <FileText className="h-6 w-6 text-indigo-400" />
                Reproducibility & Engineering Rigor
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-white">Engineering Artifacts</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-400" />
                      <span className="text-sm text-indigo-200">Full stack repo with CI + simulation scripts</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-400" />
                      <span className="text-sm text-indigo-200">Fusion pseudocode in technical appendix</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-400" />
                      <span className="text-sm text-indigo-200">Scenario logs released for replay</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-white">Safety & Process</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-400" />
                      <span className="text-sm text-indigo-200">ASpICE-compliant documentation set</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-400" />
                      <span className="text-sm text-indigo-200">Traceability from hazard analysis to tests</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-400" />
                      <span className="text-sm text-indigo-200">Simulation + track parity reports</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Future Work Section */}
          <Card className={`lg:col-span-4 bg-gradient-to-r from-amber-500/10 to-orange-500/10 border-amber-500/30 backdrop-blur-sm transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: '0.8s' }}>
            <CardContent className="p-6">
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <Award className="h-5 w-5 text-amber-400" />
                  <span className="text-amber-400 font-semibold">Next Milestones</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-white">On-Road Pilots</h4>
                    <p className="text-sm text-amber-200">
                      Expand closed-track success to geo-fenced on-road pilots with Tier-1 partners.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-white">Safety Certification</h4>
                    <p className="text-sm text-amber-200">
                      Progress toward ISO 26262 ASIL-D and UN R157 compliance with full safety case evidence.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-white">SDV Integration</h4>
                    <p className="text-sm text-amber-200">
                      Embed fusion stack into software-defined vehicle platform with OTA update support.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
};

export default ResearchValidationBento;
