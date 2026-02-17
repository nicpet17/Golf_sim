import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Section } from "@/components/Section";
import { ArrowRight, CheckCircle2, Crosshair, HelpCircle, Info } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const bookingUrl = "https://booking-suite--1390vollen.replit.app/login";

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-primary">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              <h1 className="text-4xl md:text-5xl font-display mb-6 tracking-tight text-white">
                Velkommen til <span className="text-secondary italic">Pensum</span> Golfsimulator
              </h1>
              <p className="text-lg text-white/70 mb-10 font-light leading-relaxed">
                Eksklusiv tilgang for ansatte.
              </p>
              
              <a 
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-10 py-4 bg-secondary text-white rounded font-medium tracking-wide hover:opacity-90 transition-all duration-300 shadow-md"
              >
                Gå til Booking
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
            <div className="relative rounded-lg overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1591491640784-3232eb18e47b?q=80&w=2574&auto=format&fit=crop" 
                alt="Pensum Golfsimulator" 
                className="w-full h-full object-cover aspect-video"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-20 space-y-32">
        {/* Calibration Section */}
        <section id="kalibrering" className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-12 bg-accent/10 rounded flex items-center justify-center text-accent">
              <Crosshair size={24} />
            </div>
            <h2 className="text-3xl font-display text-primary">Kalibrering av Trackman</h2>
          </div>
          
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              { title: "1. Oppstart", text: "Slå på systemet. Radaren skal lyse grønt når den er klar." },
              { title: "2. Velg kølle", text: "Velg riktig kølle i Trackman-programvaren for nøyaktig data." },
              { title: "3. Plassering", text: "Legg ballen i den markerte sonen. Den finnes automatisk." }
            ].map((step, i) => (
              <div key={i} className="p-6 bg-muted/20 rounded border border-border/50">
                <h3 className="font-bold mb-3 text-primary">{step.title}</h3>
                <p className="text-primary/70 text-sm leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Rules Section */}
        <section id="regler" className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-12 bg-secondary/10 rounded flex items-center justify-center text-secondary">
              <Info size={24} />
            </div>
            <h2 className="text-3xl font-display text-primary">Instruksjoner og Regler</h2>
          </div>

          <div className="bg-primary p-8 md:p-12 rounded-lg text-white shadow-xl">
            <div className="grid md:grid-cols-2 gap-12">
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <span className="text-secondary font-bold">01</span>
                  <p className="text-white/80">Bruk kun rene innendørssko eller rene golfsko.</p>
                </li>
                <li className="flex gap-4">
                  <span className="text-secondary font-bold">02</span>
                  <p className="text-white/80">KUN rene baller uten tusjmerker er tillatt.</p>
                </li>
                <li className="flex gap-4">
                  <span className="text-secondary font-bold">03</span>
                  <p className="text-white/80">Avslutt 5 minutter før tiden for å rydde.</p>
                </li>
              </ul>
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <span className="text-secondary font-bold">04</span>
                  <p className="text-white/80">Ingen mat eller drikke på selve matten.</p>
                </li>
                <li className="flex gap-4">
                  <span className="text-secondary font-bold">05</span>
                  <p className="text-white/80">Rydd opp etter bruk og kast søppel.</p>
                </li>
                <li className="flex gap-4">
                  <span className="text-secondary font-bold">06</span>
                  <p className="text-white/80">Meld fra om feil til resepsjonen.</p>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Placeholder Section */}
        <section className="max-w-4xl mx-auto text-center py-20 border-t border-border">
          <div className="aspect-video bg-muted rounded-lg flex items-center justify-center border-2 border-dashed border-border mb-8">
            <p className="text-primary/40 font-medium">Bilde av simulatoren kommer her</p>
          </div>
          <h3 className="text-xl text-primary/60 font-light italic">Markedets beste simulatoropplevelse</h3>
        </section>
      </div>

      <Footer />
    </div>
  );
}
