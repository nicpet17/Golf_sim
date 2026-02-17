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
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          {/* Man playing golf indoors - high quality minimalist aesthetic */}
          <img 
            src="https://images.unsplash.com/photo-1591491640784-3232eb18e47b?q=80&w=2574&auto=format&fit=crop" 
            alt="Golf Simulator Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/40 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
        </div>

        <div className="container mx-auto px-6 relative z-20 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display mb-6 tracking-tight">
              Presisjon <span className="text-secondary italic">&</span> Lidenskap
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              Oslos mest eksklusive simulatoropplevelse. Perfeksjoner spillet ditt med Trackman-teknologi i verdensklasse.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a 
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group px-8 py-4 bg-secondary text-white rounded text-lg font-medium tracking-wide hover:bg-[#c4a066] transition-all duration-300 shadow-lg shadow-black/20 flex items-center gap-2"
              >
                Book Time Nå
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#om"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 text-white rounded text-lg font-medium tracking-wide hover:bg-white/20 transition-all duration-300"
              >
                Les Mer
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <Section id="om" title="Om Simulatoren" subtitle="Vi tilbyr det siste innen golfteknologi for en realistisk og nøyaktig spillopplevelse.">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold font-display text-primary">Trackman 4 Teknologi</h3>
            <p className="text-gray-600 leading-relaxed">
              Vår simulator er utstyrt med markedsledende Trackman 4, som bruker dobbel radarteknologi for å fange opp alle detaljer i svingen og ballflukten din. 
              Dette gir deg umiddelbar og nøyaktig feedback som er essensiell for forbedring.
            </p>
            <ul className="space-y-4 pt-4">
              {[
                "Over 100 baner fra hele verden",
                "Detaljert svinganalyse",
                "Spillturneringer med venner",
                "Trening på range og nærspill"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-700">
                  <div className="w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
                    <CheckCircle2 size={14} />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative rounded-lg overflow-hidden shadow-2xl shadow-gray-200">
            {/* Golf Simulator Screen View */}
            <img 
              src="https://pixabay.com/get/gf2cd114e238258703da1f80c0b6e201d2de0bec6de38b3f7e7c42d6fc0cad9a3f98fea29e8474a57513b8759ef8bd4161b164c1c717fde70cf50cdcc5a4ca8b0_1280.jpg" 
              alt="Trackman Simulator Screen" 
              className="w-full h-full object-cover aspect-[4/3] hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
            <div className="absolute bottom-6 left-6 text-white font-medium">
              St. Andrews Old Course
            </div>
          </div>
        </div>
      </Section>

      {/* Calibration Section */}
      <Section id="kalibrering" title="Hvordan Kalibrere Trackman" subtitle="Følg disse enkle stegene for å sikre optimal nøyaktighet før du begynner å spille." dark>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <Crosshair className="w-8 h-8" />,
              title: "1. Start Opp",
              text: "Slå på systemet ved å trykke på hovedbryteren. Vent til radaren lyser grønt stabilt."
            },
            {
              icon: <Info className="w-8 h-8" />,
              title: "2. Velg Kølle",
              text: "Sørg for at riktig kølle er valgt i menyen på skjermen før du slår for best mulig data."
            },
            {
              icon: <HelpCircle className="w-8 h-8" />,
              title: "3. Plassering",
              text: "Plasser ballen innenfor den markerte sonen på matten. Trackman finner ballen automatisk."
            }
          ].map((step, idx) => (
            <div key={idx} className="bg-white/5 border border-white/10 p-8 rounded-lg hover:bg-white/10 transition-colors duration-300">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center text-white mb-6 mx-auto shadow-lg shadow-secondary/20">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-center mb-4 text-white">{step.title}</h3>
              <p className="text-gray-300 text-center leading-relaxed">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Rules Section */}
      <Section id="regler" title="Instruksjoner for Bruk" subtitle="For å holde simulatoren i topp stand for alle, ber vi deg følge disse retningslinjene.">
        <div className="bg-gray-50 rounded-2xl p-8 md:p-12 border border-gray-100 shadow-sm max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h4 className="text-xl font-display font-bold text-primary mb-6 flex items-center gap-3">
                <span className="w-8 h-1 bg-secondary block rounded-full" />
                Regler for spill
              </h4>
              <ul className="space-y-4">
                <li className="flex gap-4 items-start">
                  <span className="text-secondary font-bold text-lg">01.</span>
                  <p className="text-gray-600">Kun rene innendørssko eller golfsko med softspikes er tillatt på gresset.</p>
                </li>
                <li className="flex gap-4 items-start">
                  <span className="text-secondary font-bold text-lg">02.</span>
                  <p className="text-gray-600">Bruk KUN rene baller uten tusjmerker. Skitne baller ødelegger lerretet.</p>
                </li>
                <li className="flex gap-4 items-start">
                  <span className="text-secondary font-bold text-lg">03.</span>
                  <p className="text-gray-600">Vennligst respekter booket tid og avslutt spillet 5 minutter før tiden er ute.</p>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-xl font-display font-bold text-primary mb-6 flex items-center gap-3">
                <span className="w-8 h-1 bg-secondary block rounded-full" />
                Generell orden
              </h4>
              <ul className="space-y-4">
                <li className="flex gap-4 items-start">
                  <span className="text-secondary font-bold text-lg">04.</span>
                  <p className="text-gray-600">Mat og drikke skal inntas ved sittegruppen, ikke på selve simulatormatten.</p>
                </li>
                <li className="flex gap-4 items-start">
                  <span className="text-secondary font-bold text-lg">05.</span>
                  <p className="text-gray-600">Rydd opp etter deg. Sett køller tilbake på plass og kast søppel.</p>
                </li>
                <li className="flex gap-4 items-start">
                  <span className="text-secondary font-bold text-lg">06.</span>
                  <p className="text-gray-600">Meld fra om eventuelle feil eller mangler umiddelbart til resepsjonen.</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Gallery Placeholder Section */}
      <Section id="galleri" className="bg-gray-50 border-t border-gray-100">
        <div className="text-center">
          <h3 className="text-2xl md:text-3xl font-display text-primary mb-12">Galleri</h3>
          
          <div className="bg-white rounded-2xl overflow-hidden shadow-xl max-w-4xl mx-auto border border-gray-100 group">
             {/* Abstract golf texture placeholder */}
            <div className="relative aspect-video bg-gray-200 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1535131749006-b7f58c99034b?q=80&w=2670&auto=format&fit=crop" 
                alt="Simulator Placeholder" 
                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-primary/20 backdrop-blur-[2px]">
                <div className="bg-white/90 px-8 py-4 rounded shadow-lg backdrop-blur-md">
                  <p className="text-primary font-medium tracking-wide">Bilde av simulatoren kommer</p>
                </div>
              </div>
            </div>
            <div className="p-8 text-left">
              <h4 className="text-xl font-bold text-primary mb-2">Toppmoderne Fasiliteter</h4>
              <p className="text-gray-500">
                Vi jobber kontinuerlig med å oppgradere våre lokaler for å gi deg den beste golfopplevelsen.
                Nye bilder av simulatoren vil bli publisert snart.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="container mx-auto px-6 relative z-10">
          <h2 className="text-4xl md:text-5xl font-display mb-8">Klar for å spille?</h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-light">
            Book din tid i dag og opplev forskjellen med Trackman.
          </p>
          <a 
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-5 bg-secondary text-white text-lg font-bold rounded hover:bg-[#c4a066] transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1"
          >
            Gå til Booking
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
