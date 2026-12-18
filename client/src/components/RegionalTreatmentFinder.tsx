import { useState } from "react";
import { Button } from "@/components/ui/button";
import { MapPin, Loader2, Leaf, ShieldAlert } from "lucide-react";
import {
  getTreatmentForCoordinates,
  regionalTreatments,
  type KenyanRegion,
  type RegionalTreatment,
} from "@/lib/regional-treatments";

interface RegionalTreatmentFinderProps {
  onRegionChange?: (treatment: RegionalTreatment | null) => void;
}

export function RegionalTreatmentFinder({ onRegionChange }: RegionalTreatmentFinderProps) {
  const [selectedRegion, setSelectedRegion] = useState<KenyanRegion | "">("");
  const [treatment, setTreatment] = useState<RegionalTreatment | null>(null);
  const [locationState, setLocationState] = useState<"idle" | "locating" | "located" | "error">("idle");
  const [locationMessage, setLocationMessage] = useState("");

  const updateTreatment = (nextTreatment: RegionalTreatment | null) => {
    setTreatment(nextTreatment);
    onRegionChange?.(nextTreatment);
  };

  const handleUseGps = () => {
    if (!navigator.geolocation) {
      setLocationState("error");
      setLocationMessage("GPS is not available in this browser. Choose your region below.");
      return;
    }

    setLocationState("locating");
    setLocationMessage("");

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const matchedTreatment = getTreatmentForCoordinates(coords.latitude, coords.longitude);
        setSelectedRegion(matchedTreatment.region);
        updateTreatment(matchedTreatment);
        setLocationState("located");
        setLocationMessage(
          `Approximate match based on your GPS location${coords.accuracy ? ` (±${Math.round(coords.accuracy)} m)` : ""}.`,
        );
      },
      (error) => {
        setLocationState("error");
        setLocationMessage(
          error.code === error.PERMISSION_DENIED
            ? "Location permission was not granted. Choose your region below."
            : "We could not read your location. Choose your region below.",
        );
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 },
    );
  };

  const handleRegionChange = (value: string) => {
    const nextTreatment =
      regionalTreatments.find((item) => item.region === value) ?? null;
    setSelectedRegion(value as KenyanRegion | "");
    setLocationState("idle");
    setLocationMessage("");
    updateTreatment(nextTreatment);
  };

  return (
    <section className="rounded-2xl border border-primary/10 bg-gradient-to-br from-primary/5 to-accent/5 p-6">
      <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
        <div className="flex items-start gap-4">
          <div className="rounded-full bg-primary/10 p-3 text-primary">
            <Leaf className="h-6 w-6" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold">Local Plant-Based Treatment</h2>
            <p className="mt-1 max-w-xl text-sm text-muted-foreground">
              Use GPS to get an approximate recommendation for your Kenyan region,
              or select your region manually.
            </p>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={handleUseGps}
          disabled={locationState === "locating"}
          className="shrink-0 gap-2 rounded-full"
        >
          {locationState === "locating" ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <MapPin className="h-4 w-4" />
          )}
          {locationState === "locating" ? "Finding location..." : "Use my GPS"}
        </Button>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <label htmlFor="region-select" className="text-sm font-medium">
          Kenyan region
        </label>
        <select
          id="region-select"
          value={selectedRegion}
          onChange={(event) => handleRegionChange(event.target.value)}
          className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm shadow-sm outline-none focus:ring-2 focus:ring-ring sm:max-w-xs"
        >
          <option value="">Select a region</option>
          {regionalTreatments.map((item) => (
            <option key={item.region} value={item.region}>
              {item.region}
            </option>
          ))}
        </select>
      </div>

      {locationMessage && (
        <p
          className={`mt-3 text-sm ${
            locationState === "error" ? "text-destructive" : "text-muted-foreground"
          }`}
        >
          {locationMessage}
        </p>
      )}

      {treatment && (
        <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-800 dark:bg-emerald-900/20">
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            <div>
              <p className="text-sm font-semibold text-emerald-900 dark:text-emerald-300">
                {treatment.region} recommendation
              </p>
              <p className="mt-1 text-lg font-bold text-emerald-950 dark:text-emerald-200">
                {treatment.plants}
              </p>
              <p className="mt-1 text-sm text-emerald-800/80 dark:text-emerald-300/80">
                {treatment.description}
              </p>
              <div className="mt-4">
                <p className="text-sm font-semibold text-emerald-900 dark:text-emerald-300">
                  Treatment process
                </p>
                <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-emerald-800/80 dark:text-emerald-300/80">
                  {treatment.process.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="mt-4 flex items-start gap-2 text-xs text-muted-foreground">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          This is a local, approximate suggestion—not proof that water is safe.
          Always filter and disinfect as appropriate, retest the water, and consult
          a qualified specialist for chemical contamination.
        </p>
      </div>
    </section>
  );
}