import { Navigation } from "@/components/Navigation";
import { MetricCard } from "@/components/MetricCard";
import { BluetoothConnect } from "@/components/BluetoothConnect";
import { RegionalTreatmentFinder } from "@/components/RegionalTreatmentFinder";
import { Button } from "@/components/ui/button";
import { useCreateWaterTest, useWaterTests } from "@/hooks/use-water-tests";
import { 
  Droplets, 
  Thermometer, 
  Zap, 
  Beaker, 
  FlaskConical,
  Wind,
  ShieldCheck, 
  ArrowRight,
  TrendingUp
} from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

export default function Home() {
  const [currentData, setCurrentData] = useState<any>(null);
  const createTest = useCreateWaterTest();
  const { data: history } = useWaterTests();

  const handleDataReceived = (data: any) => {
    setCurrentData(data);
    createTest.mutate(data);
  };

  // Plot the seven most recent recorded readings in chronological order.
  const chartData = history?.slice(0, 7).reverse().map((test) => ({
    name: new Date(test.createdAt).toLocaleDateString(undefined, { weekday: "short" }),
    ph: test.ph,
    turbidity: test.turbidity,
    temperature: test.temperature,
    totalDissolvedSolids: test.totalDissolvedSolids,
    dissolvedOxygen: test.dissolvedOxygen,
  }));

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 space-y-8">
        {/* Hero Section */}
        <section className="text-center py-10 space-y-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-bold tracking-tight text-foreground"
          >
            Water Quality <span className="text-gradient">Monitoring</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Connect your testing kit to analyze water safety instantly. 
            Track TDS, turbidity, pH, temperature, and dissolved oxygen from your water tests.
          </motion.p>
        </section>

        {/* Connection Panel */}
        <BluetoothConnect onDataReceived={handleDataReceived} />

        {/* Location-Based Treatment */}
        <RegionalTreatmentFinder />

        {/* Live Dashboard */}
        {currentData ? (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold font-display">Live Readings</h2>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
                Updated just now
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard 
                label="pH Level" 
                value={currentData.ph} 
                icon={Beaker} 
                status={currentData.ph >= 6.5 && currentData.ph <= 8.5 ? "safe" : "warning"}
                description="Acceptable range: 6.5 - 8.5"
                delay={0}
              />
              <MetricCard 
                label="Turbidity" 
                value={currentData.turbidity} 
                unit="NTU"
                icon={Droplets} 
                status={currentData.turbidity < 5 ? "safe" : "warning"}
                description="Clarity of water"
                delay={1}
              />
              <MetricCard 
                label="Temperature" 
                value={currentData.temperature} 
                unit="°C"
                icon={Thermometer} 
                status="neutral"
                delay={2}
              />
              <MetricCard 
                label="Conductivity" 
                value={currentData.conductivity} 
                unit="µS/cm"
                icon={Zap} 
                status="neutral"
                delay={3}
              />
            </div>

            <h3 className="text-xl font-bold font-display mt-8 mb-4">Water Chemistry</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <MetricCard 
                label="Dissolved Oxygen" 
                value={currentData.dissolvedOxygen} 
                unit="mg/L"
                icon={Wind} 
                status={currentData.dissolvedOxygen >= 5 ? "safe" : "warning"}
                description="Healthy range: 5 mg/L or higher"
                delay={4}
              />
              <MetricCard 
                label="Chlorine" 
                value={currentData.chlorine} 
                unit="mg/L"
                icon={FlaskConical} 
                status={currentData.chlorine >= 0.2 && currentData.chlorine <= 4 ? "safe" : "warning"}
                description="Recommended residual: 0.2 - 4 mg/L"
                delay={5}
              />
              <MetricCard 
                label="Dissolved Solids (TDS)" 
                value={currentData.totalDissolvedSolids} 
                unit="mg/L"
                icon={Droplets} 
                status={currentData.totalDissolvedSolids <= 500 ? "safe" : "warning"}
                description="Common guideline: below 500 mg/L"
                delay={6}
              />
            </div>

            {/* Analysis & Treatment Card */}
            <div className={`rounded-2xl p-8 border ${
              currentData.isSafe 
                ? "bg-emerald-50/50 border-emerald-200 dark:bg-emerald-900/10 dark:border-emerald-800" 
                : "bg-rose-50/50 border-rose-200 dark:bg-rose-900/10 dark:border-rose-800"
            }`}>
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-full ${currentData.isSafe ? "bg-emerald-100 text-emerald-600" : "bg-rose-100 text-rose-600"}`}>
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <div>
                  <h3 className={`text-xl font-bold font-display mb-2 ${currentData.isSafe ? "text-emerald-800 dark:text-emerald-400" : "text-rose-800 dark:text-rose-400"}`}>
                    {currentData.isSafe ? "Water is Safe for Consumption" : "Water Unsafe for Drinking"}
                  </h3>
                  <p className="text-foreground/80 mb-6 max-w-2xl">
                    {currentData.analysis}
                  </p>
                  
                  {!currentData.isSafe && (
                    <div className="bg-white/50 dark:bg-black/20 rounded-xl p-6 mb-6">
                      <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-primary" />
                        Recommended Treatment
                      </h4>
                      <p className="text-muted-foreground mb-4">
                        Use the local plant-based recommendation above as a possible first step for reducing turbidity, then filter and disinfect the water. Natural plant treatments do not guarantee removal of pathogens or chemical contamination.
                      </p>
                      <Link href="/analysis">
                        <Button variant="outline" className="gap-2">
                          View Detailed Treatment Plan <ArrowRight className="w-4 h-4" />
                        </Button>
                      </Link>
                    </div>
                  )}

                  <Link href="/specialists">
                    <Button className="gap-2 rounded-full shadow-lg shadow-primary/20">
                      Find a Water Specialist <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-20 bg-muted/30 rounded-3xl border border-dashed border-border">
            <Beaker className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-muted-foreground">Waiting for device data...</h3>
            <p className="text-muted-foreground/60 max-w-sm mx-auto mt-2">
              Connect your testing kit above or view previous history below.
            </p>
          </div>
        )}

        {/* History Chart */}
        {history && chartData && chartData.length > 0 && (
          <div className="bg-card rounded-2xl p-6 border border-border shadow-sm">
            <h3 className="text-xl font-bold font-display mb-2">Weekly Trends</h3>
            <p className="mb-6 text-sm text-muted-foreground">
              Recent daily readings
            </p>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                  />
                  <YAxis 
                    yAxisId="quality"
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <YAxis
                    yAxisId="temperature"
                    orientation="right"
                    stroke="#f97316"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    unit="°C"
                  />
                  <YAxis
                    yAxisId="tds"
                    orientation="right"
                    hide
                    domain={["auto", "auto"]}
                  />
                  <YAxis
                    yAxisId="dissolvedOxygen"
                    hide
                    domain={["auto", "auto"]}
                  />
                  <Tooltip 
                    formatter={(value, name) => {
                      const units: Record<string, string> = {
                        pH: "",
                        "Turbidity (NTU)": " NTU",
                        "Temperature (°C)": " °C",
                        "TDS (mg/L)": " mg/L",
                        "Dissolved Oxygen (mg/L)": " mg/L",
                      };
                      return [`${value}${units[String(name)] ?? ""}`, name];
                    }}
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      borderColor: 'hsl(var(--border))', 
                      borderRadius: '8px',
                      boxShadow: 'var(--shadow-lg)'
                    }}
                  />
                  <Legend />
                  <defs>
                    <linearGradient id="colorPh" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorTurbidity" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.25}/>
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorTemperature" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f97316" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorTds" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.25}/>
                      <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorDissolvedOxygen" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.25}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Area
                    type="monotone" 
                    yAxisId="quality"
                    dataKey="ph" 
                    name="pH"
                    stroke="hsl(var(--primary))" 
                    fillOpacity={1} 
                    fill="url(#colorPh)" 
                    strokeWidth={3}
                  />
                  <Area
                    type="monotone"
                    yAxisId="quality"
                    dataKey="turbidity"
                    name="Turbidity (NTU)"
                    stroke="#8b5cf6"
                    fillOpacity={1}
                    fill="url(#colorTurbidity)"
                    strokeWidth={3}
                  />
                  <Area
                    type="monotone"
                    yAxisId="temperature"
                    dataKey="temperature"
                    name="Temperature (°C)"
                    stroke="#f97316"
                    fillOpacity={1}
                    fill="url(#colorTemperature)"
                    strokeWidth={3}
                  />
                  <Area
                    type="monotone"
                    yAxisId="tds"
                    dataKey="totalDissolvedSolids"
                    name="TDS (mg/L)"
                    stroke="#0ea5e9"
                    fillOpacity={1}
                    fill="url(#colorTds)"
                    strokeWidth={3}
                  />
                  <Area
                    type="monotone"
                    yAxisId="dissolvedOxygen"
                    dataKey="dissolvedOxygen"
                    name="Dissolved Oxygen (mg/L)"
                    stroke="#10b981"
                    fillOpacity={1}
                    fill="url(#colorDissolvedOxygen)"
                    strokeWidth={3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
