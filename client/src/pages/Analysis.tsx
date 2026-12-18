import { Navigation } from "@/components/Navigation";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Leaf, Flame, FlaskConical, MapPin } from "lucide-react";
import { regionalTreatments } from "@/lib/regional-treatments";

export default function Analysis() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <Navigation />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 space-y-8">
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-4xl font-display font-bold">Water Treatment Guide</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Effective, locally available methods for purifying water and reducing
            turbidity. Select the recommendation closest to your region.
          </p>
        </div>

        <div className="grid gap-6">
          {/* Natural Coagulants */}
          <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
            <div className="bg-emerald-50/50 p-6 border-b border-emerald-100 flex items-center gap-4">
              <div className="p-3 bg-emerald-100 text-emerald-600 rounded-full">
                <Leaf className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold font-display text-emerald-900">Natural Plant-Based Treatment</h2>
                <p className="text-emerald-700/80">Using local vegetation to clarify turbid water.</p>
              </div>
            </div>
            
            <div className="p-6">
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="moringa">
                  <AccordionTrigger className="font-semibold text-lg">Moringa Oleifera Seeds</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    Moringa seeds contain cationic proteins that act as a natural coagulant.
                    <ol className="list-decimal list-inside mt-3 space-y-2">
                      <li>Crush mature, dried seeds into a powder.</li>
                      <li>Mix with a small amount of clean water to form a paste.</li>
                      <li>Stir into the contaminated water for 5-10 minutes.</li>
                      <li>Allow particles to settle for 1-2 hours before filtering the clean water on top.</li>
                    </ol>
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="acacia">
                  <AccordionTrigger className="font-semibold text-lg">Acacia Bark Extract</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    Tannins in Acacia bark can help precipitate heavy metals and reduce turbidity.
                    <ul className="list-disc list-inside mt-3 space-y-2">
                      <li>Soak dried bark in water to extract tannins.</li>
                      <li>Add extract to water sample (approx. 5-10ml per liter).</li>
                      <li>Stir gently and let settle.</li>
                      <li>Effective against bacterial contaminants and some heavy metals.</li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>

          {/* Regional recommendations */}
          <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
            <div className="bg-primary/5 p-6 border-b border-primary/10 flex items-center gap-4">
              <div className="p-3 bg-primary/10 text-primary rounded-full">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold font-display">Regional Plant Recommendations</h2>
                <p className="text-muted-foreground">
                  Approximate local options for Kenya’s main regions.
                </p>
              </div>
            </div>
            <div className="grid gap-3 p-6 sm:grid-cols-2">
              {regionalTreatments.map((item) => (
                <div key={item.region} className="rounded-xl border border-border p-4">
                  <p className="text-sm font-semibold text-primary">{item.region}</p>
                  <p className="mt-1 font-bold">{item.plants}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                  <details className="mt-3">
                    <summary className="cursor-pointer text-sm font-medium text-primary">
                      View treatment process
                    </summary>
                    <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-muted-foreground">
                      {item.process.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </details>
                </div>
              ))}
            </div>
            <p className="px-6 pb-6 text-xs text-muted-foreground">
              Plant-based methods are not a substitute for testing, filtration,
              disinfection, or specialist advice. Do not drink untreated water.
            </p>
          </div>

          {/* Physical Methods */}
          <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
            <div className="bg-orange-50/50 p-6 border-b border-orange-100 flex items-center gap-4">
              <div className="p-3 bg-orange-100 text-orange-600 rounded-full">
                <Flame className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold font-display text-orange-900">Physical Purification</h2>
                <p className="text-orange-700/80">Heat and filtration methods.</p>
              </div>
            </div>
            
            <div className="p-6">
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="boiling">
                  <AccordionTrigger className="font-semibold text-lg">Rolling Boil</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    The most effective method for killing pathogens (bacteria, viruses, protozoa).
                    <p className="mt-2">Bring water to a rolling boil for at least <strong>1 minute</strong> (3 minutes at high altitudes).</p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="sodis">
                  <AccordionTrigger className="font-semibold text-lg">Solar Disinfection (SODIS)</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    Uses UV radiation from the sun to kill pathogens.
                    <ul className="list-disc list-inside mt-3 space-y-2">
                      <li>Fill clear PET plastic bottles with water.</li>
                      <li>Place in direct sunlight for 6 hours (or 2 days if cloudy).</li>
                      <li>Simple, free, and effective against biological contamination.</li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>

          {/* Chemical Methods */}
          <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
            <div className="bg-blue-50/50 p-6 border-b border-blue-100 flex items-center gap-4">
              <div className="p-3 bg-blue-100 text-blue-600 rounded-full">
                <FlaskConical className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold font-display text-blue-900">Chemical Treatment</h2>
                <p className="text-blue-700/80">For reliable disinfection.</p>
              </div>
            </div>
            
            <div className="p-6">
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="chlorine">
                  <AccordionTrigger className="font-semibold text-lg">Chlorination</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    Using chlorine tablets or liquid bleach (unscented, 5-6% sodium hypochlorite).
                    <p className="mt-2">Add 2 drops per liter for clear water, or 4 drops per liter for cloudy water. Let stand for 30 minutes.</p>
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="alum">
                  <AccordionTrigger className="font-semibold text-lg">Alum (Aluminum Sulfate)</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    A common flocculant found in markets.
                    <p className="mt-2">Crush a small piece (hazelnut size) and stir into 20L of water. Stir fast for 1 min, then slow for 5 mins. Let settle for 1 hour.</p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
