import { Navigation } from "@/components/Navigation";
import { useSpecialists } from "@/hooks/use-specialists";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  MapPin, 
  Phone, 
  Award, 
  CheckCircle2, 
  UserPlus, 
  Briefcase 
} from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { KENYAN_COUNTIES } from "@shared/counties";
import type { Specialist } from "@shared/schema";

function distanceInKm(
  latitude: number,
  longitude: number,
  specialist: Specialist,
) {
  if (specialist.latitude === null || specialist.longitude === null) return Number.POSITIVE_INFINITY;
  const earthRadius = 6371;
  const toRadians = (value: number) => (value * Math.PI) / 180;
  const dLat = toRadians(specialist.latitude - latitude);
  const dLon = toRadians(specialist.longitude - longitude);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(latitude)) *
      Math.cos(toRadians(specialist.latitude)) *
      Math.sin(dLon / 2) ** 2;
  return earthRadius * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export default function Specialists() {
  const { data: specialists, isLoading } = useSpecialists();
  const [search, setSearch] = useState("");
  const [selectedCounty, setSelectedCounty] = useState("");
  const [userLocation, setUserLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [locationMessage, setLocationMessage] = useState("");
  const [isLocating, setIsLocating] = useState(false);

  const handleUseGps = () => {
    if (!navigator.geolocation) {
      setLocationMessage("GPS is not available in this browser. Choose a county instead.");
      return;
    }
    setIsLocating(true);
    setLocationMessage("");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setUserLocation({ latitude: coords.latitude, longitude: coords.longitude });
        setSelectedCounty("");
        setIsLocating(false);
        setLocationMessage("Showing verified specialists nearest to your approximate GPS location.");
      },
      () => {
        setIsLocating(false);
        setLocationMessage("Location permission was not granted. Choose a county instead.");
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 },
    );
  };

  const filteredSpecialists = specialists
    ?.filter((specialist) => !selectedCounty || specialist.county === selectedCounty)
    .filter((specialist) => {
      const searchText = search.toLowerCase();
      return [
        specialist.name,
        specialist.county,
        specialist.address,
        specialist.qualifications,
        specialist.services,
      ].some((value) => value.toLowerCase().includes(searchText));
    })
    .map((specialist) => ({
      specialist,
      distance: userLocation
        ? distanceInKm(userLocation.latitude, userLocation.longitude, specialist)
        : null,
    }))
    .sort((a, b) => (a.distance ?? 0) - (b.distance ?? 0));
  const displayedSpecialists = userLocation || selectedCounty
    ? filteredSpecialists
    : filteredSpecialists?.slice(0, 12);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-display font-bold">Find a Specialist</h1>
            <p className="text-muted-foreground max-w-xl">
              Connect with verified water treatment experts near you. Use GPS to
              find the closest professionals or browse by county.
            </p>
          </div>
          
          <Link href="/profile">
            <Button size="lg" className="rounded-full shadow-lg shadow-primary/20 gap-2">
              <Briefcase className="w-4 h-4" />
              Join as Specialist
            </Button>
          </Link>
        </div>

        <div className="rounded-2xl border border-primary/10 bg-gradient-to-br from-primary/5 to-accent/5 p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
            <div className="flex-1">
              <label htmlFor="specialist-search" className="mb-2 block text-sm font-medium">
                Search specialists
              </label>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="specialist-search"
                  placeholder="Search by name, service, address, or qualification..."
                  className="pl-12 h-12 rounded-full border-2 border-border focus:border-primary focus:ring-4 focus:ring-primary/10 text-lg"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
              <div>
                <label htmlFor="county-filter" className="mb-2 block text-sm font-medium">
                  County
                </label>
                <select
                  id="county-filter"
                  value={selectedCounty}
                  onChange={(event) => {
                    setSelectedCounty(event.target.value);
                    setUserLocation(null);
                    setLocationMessage("");
                  }}
                  className="h-12 w-full rounded-full border-2 border-border bg-background px-4 text-sm sm:w-52"
                >
                  <option value="">All counties</option>
                  {KENYAN_COUNTIES.map((county) => (
                    <option key={county} value={county}>{county}</option>
                  ))}
                </select>
              </div>
              <Button type="button" variant="outline" onClick={handleUseGps} disabled={isLocating} className="h-12 gap-2 rounded-full">
                <MapPin className="h-4 w-4" />
                {isLocating ? "Finding..." : "Use my GPS"}
              </Button>
            </div>
          </div>
          {locationMessage && <p className="mt-3 text-sm text-muted-foreground">{locationMessage}</p>}
        </div>

        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {userLocation ? "Nearest verified specialists" : selectedCounty ? `Verified specialists in ${selectedCounty}` : "Featured verified specialists"}
          </p>
          <p className="text-sm text-muted-foreground">
            {filteredSpecialists?.length ?? 0} available
          </p>
        </div>

        {/* Specialists Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
            // Loading Skeletons
            Array(6).fill(0).map((_, i) => (
              <div key={i} className="h-64 bg-card rounded-2xl border border-border animate-pulse p-6 space-y-4">
                <div className="h-12 w-12 bg-muted rounded-full" />
                <div className="h-4 bg-muted rounded w-3/4" />
                <div className="h-4 bg-muted rounded w-1/2" />
                <div className="h-20 bg-muted rounded w-full" />
              </div>
            ))
          ) : displayedSpecialists?.length === 0 ? (
            <div className="col-span-full text-center py-20">
              <UserPlus className="w-16 h-16 text-muted-foreground/20 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-muted-foreground">No specialists found</h3>
              <p className="text-muted-foreground/60">Try adjusting your search terms</p>
            </div>
          ) : (
            displayedSpecialists?.map(({ specialist, distance }, i) => (
              <motion.div
                key={specialist.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-2xl border border-border p-6 shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-300 group"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-xl">
                    S
                  </div>
                  {specialist.isVerified && (
                    <div className="flex items-center gap-1 bg-emerald-50 text-emerald-600 px-2 py-1 rounded-full text-xs font-semibold border border-emerald-100">
                      <CheckCircle2 className="w-3 h-3" />
                      Verified
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="font-display font-bold text-xl">{specialist.name}</h3>
                    <div className="flex items-center gap-2 text-muted-foreground text-sm mt-1">
                      <MapPin className="w-3 h-3" />
                      <span>{specialist.address}</span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-primary">
                      {specialist.county}{distance !== null && Number.isFinite(distance) ? ` · ${distance.toFixed(1)} km away` : ""}
                    </p>
                  </div>

                  <div className="bg-muted/50 rounded-xl p-3">
                    <div className="flex items-start gap-2">
                      <Award className="w-4 h-4 text-primary mt-1" />
                      <div>
                        <span className="text-xs font-bold text-primary uppercase tracking-wider block mb-1">Qualifications</span>
                        <p className="text-sm text-foreground/80 leading-snug">
                          {specialist.qualifications}
                        </p>
                      </div>
                    </div>
                    <div className="rounded-xl border border-primary/10 bg-primary/5 p-3">
                      <span className="text-xs font-bold text-primary uppercase tracking-wider block mb-1">Services</span>
                      <p className="text-sm text-foreground/80 leading-snug">{specialist.services}</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <a href={`tel:${specialist.contact.replace(/\s/g, "")}`} className="hover:text-primary">
                        {specialist.contact}
                      </a>
                    </div>
                    <Button asChild size="sm" variant="outline" className="rounded-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors">
                      <a href={`tel:${specialist.contact.replace(/\s/g, "")}`}>
                      Contact
                      </a>
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
