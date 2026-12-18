import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Bluetooth, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";

interface BluetoothConnectProps {
  onDataReceived: (data: any) => void;
}

export function BluetoothConnect({ onDataReceived }: BluetoothConnectProps) {
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const { toast } = useToast();

  const handleConnect = async () => {
    setIsConnecting(true);
    
    // Simulate connection for demo purposes since Web Bluetooth isn't available in all environments
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate received data
      const simulatedData = {
        temperature: 24.5,
        ph: 7.2,
        turbidity: 2.1,
        conductivity: 450,
        totalDissolvedSolids: 290,
        dissolvedOxygen: 7.8,
        chlorine: 0.6,
        isSafe: true,
        analysis: "Water quality is within safe limits. Slight turbidity observed but acceptable."
      };
      
      onDataReceived(simulatedData);
      setIsConnected(true);
      toast({
        title: "Device Connected",
        description: "Water testing kit connected successfully.",
        variant: "default",
      });
    } catch (error) {
      toast({
        title: "Connection Failed",
        description: "Could not connect to Bluetooth device.",
        variant: "destructive",
      });
    } finally {
      setIsConnecting(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-6 border border-primary/10">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className={`p-4 rounded-full ${isConnected ? 'bg-emerald-500/10 text-emerald-500' : 'bg-primary/10 text-primary'}`}>
            <Bluetooth className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-lg font-bold font-display">Connect Testing Kit</h3>
            <p className="text-muted-foreground text-sm">
              {isConnected 
                ? "Device connected and transmitting data" 
                : "Pair your Bluetooth water testing device to start analysis"}
            </p>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {isConnected ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-2 text-emerald-600 font-semibold bg-emerald-50 px-4 py-2 rounded-full border border-emerald-100"
            >
              <CheckCircle2 className="w-5 h-5" />
              Connected
            </motion.div>
          ) : (
            <Button 
              onClick={handleConnect} 
              disabled={isConnecting}
              size="lg"
              className="rounded-full shadow-lg shadow-primary/20 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary"
            >
              {isConnecting ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Connecting...
                </>
              ) : (
                <>
                  Connect Device
                  <Bluetooth className="w-5 h-5 ml-2" />
                </>
              )}
            </Button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
