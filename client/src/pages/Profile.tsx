import { Navigation } from "@/components/Navigation";
import { useAuth } from "@/hooks/use-auth";
import { useCreateSpecialist } from "@/hooks/use-specialists";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertSpecialistSchema, type InsertSpecialist } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { 
  User, 
  Award, 
  MapPin, 
  Phone, 
  Loader2, 
  ShieldCheck,
  LogOut,
  Briefcase
} from "lucide-react";
import { useLocation } from "wouter";
import { useEffect } from "react";
import { useState } from "react";
import { KENYAN_COUNTIES } from "@shared/counties";

export default function Profile() {
  const { user, isLoading: authLoading, logout } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const createSpecialist = useCreateSpecialist();
  const [isLocating, setIsLocating] = useState(false);
  const [locationMessage, setLocationMessage] = useState("");

  const form = useForm<InsertSpecialist>({
    resolver: zodResolver(insertSpecialistSchema),
    defaultValues: {
      name: "",
      county: "",
      qualifications: "",
      services: "",
      address: "",
      contact: "",
    }
  });

  const useGpsForProfile = () => {
    if (!navigator.geolocation) {
      setLocationMessage("GPS is not available in this browser.");
      return;
    }
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        form.setValue("latitude", coords.latitude);
        form.setValue("longitude", coords.longitude);
        setIsLocating(false);
        setLocationMessage("GPS coordinates saved with this service location.");
      },
      () => {
        setIsLocating(false);
        setLocationMessage("Location permission was not granted.");
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 },
    );
  };

  useEffect(() => {
    if (!authLoading && !user) {
      setLocation("/");
      toast({
        title: "Access Denied",
        description: "Please login to view your profile.",
        variant: "destructive"
      });
    }
  }, [user, authLoading, setLocation, toast]);

  const onSubmit = (data: InsertSpecialist) => {
    // Inject userId from auth context
    const payload = { ...data, userId: user!.id };
    
    createSpecialist.mutate(payload, {
      onSuccess: () => {
        toast({
          title: "Profile Created",
          description: "Your specialist profile has been submitted for verification.",
        });
        form.reset();
      },
      onError: (err) => {
        toast({
          title: "Error",
          description: err.message,
          variant: "destructive"
        });
      }
    });
  };

  if (authLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navigation />
      
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 space-y-8">
        {/* User Info Card */}
        <div className="bg-card rounded-2xl p-8 border border-border shadow-sm flex flex-col md:flex-row items-center md:items-start gap-6">
          {user.profileImageUrl ? (
            <img src={user.profileImageUrl} alt="Profile" className="w-24 h-24 rounded-full border-4 border-background shadow-lg" />
          ) : (
            <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <User className="w-10 h-10" />
            </div>
          )}
          
          <div className="flex-1 text-center md:text-left space-y-2">
            <h1 className="text-3xl font-display font-bold">{user.firstName} {user.lastName}</h1>
            <p className="text-muted-foreground">{user.email}</p>
            <div className="flex items-center justify-center md:justify-start gap-2 pt-2">
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                User
              </span>
              <Button variant="ghost" size="sm" onClick={() => logout()} className="text-destructive hover:bg-destructive/10">
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>

        {/* Specialist Application Form */}
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/10 rounded-xl text-primary">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-bold font-display">Specialist Verification</h2>
              <p className="text-muted-foreground">Submit your details to be listed as a verified specialist.</p>
            </div>
          </div>

          <form onSubmit={form.handleSubmit(onSubmit)} className="bg-card rounded-2xl p-8 border border-border shadow-sm space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <User className="w-4 h-4 text-primary" />
                Specialist / Organisation Name
              </label>
              <Input
                {...form.register("name")}
                placeholder="Your name or organisation"
                className="h-12 rounded-xl border-2"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  County
                </label>
                <select
                  {...form.register("county")}
                  className="h-12 w-full rounded-xl border-2 border-input bg-background px-3 text-sm"
                >
                  <option value="">Select your county</option>
                  {KENYAN_COUNTIES.map((county) => <option key={county} value={county}>{county}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-primary" />
                  Services Offered
                </label>
                <Input
                  {...form.register("services")}
                  placeholder="Testing, filtration, disinfection..."
                  className="h-12 rounded-xl border-2"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Award className="w-4 h-4 text-primary" />
                Qualifications & Certifications
              </label>
              <Textarea 
                {...form.register("qualifications")}
                placeholder="List your degrees, certifications, and years of experience..."
                className="min-h-[120px] rounded-xl border-2 focus:ring-4"
              />
              {form.formState.errors.qualifications && (
                <p className="text-xs text-destructive">{form.formState.errors.qualifications.message}</p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  Service Area / Address
                </label>
                <Input 
                  {...form.register("address")}
                  placeholder="City, Region"
                  className="h-12 rounded-xl border-2"
                />
                {form.formState.errors.address && (
                  <p className="text-xs text-destructive">{form.formState.errors.address.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <Phone className="w-4 h-4 text-primary" />
                  Contact Number
                </label>
                <Input 
                  {...form.register("contact")}
                  placeholder="+1 (555) 000-0000"
                  className="h-12 rounded-xl border-2"
                />
                {form.formState.errors.contact && (
                  <p className="text-xs text-destructive">{form.formState.errors.contact.message}</p>
                )}
              </div>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <Button type="button" variant="outline" onClick={useGpsForProfile} disabled={isLocating} className="gap-2 rounded-full">
                <MapPin className="h-4 w-4" />
                {isLocating ? "Getting GPS..." : "Use GPS for service location"}
              </Button>
              {locationMessage && <span className="text-sm text-muted-foreground">{locationMessage}</span>}
            </div>

            <Button 
              type="submit" 
              className="w-full h-12 rounded-xl text-lg font-bold shadow-lg shadow-primary/20"
              disabled={createSpecialist.isPending}
            >
              {createSpecialist.isPending ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Submitting...
                </>
              ) : "Submit for Verification"}
            </Button>
          </form>
        </div>
      </main>
    </div>
  );
}
