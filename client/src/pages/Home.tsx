import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ArrowRight, BadgeInfo, CalendarClock, CircleDollarSign, House, Target } from "lucide-react";
import { motion } from "framer-motion";
import simulatorImage from "@assets/IMG_4855.jpeg";

export default function Home() {
  const bookingUrl = "https://booking-suite--1390vollen.replit.app/login";

  return (
    <div className="min-h-screen bg-slate-50">
      <Navigation />

      <section className="pt-32 pb-16 bg-gradient-to-br from-primary via-primary to-accent">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              <h1 className="text-4xl md:text-5xl font-display mb-6 tracking-tight text-white leading-tight">
                Velkommen til St. Andrews Golfsimulator hos Pensum!
              </h1>
              <p className="text-lg text-white/80 mb-10 font-light leading-relaxed max-w-xl">
                Dette er en praktisk side for ansatte. Her finner du booking, regler for bruk og enkel veiledning for Trackman.
              </p>
              
              <a 
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-secondary text-white rounded font-medium tracking-wide hover:opacity-90 transition-all duration-300 shadow-md"
              >
                Gå til Booking
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
            <div className="relative rounded-xl overflow-hidden shadow-2xl border border-white/10">
              <img 
                src={simulatorImage}
                alt="Pensum Golfsimulator" 
                className="w-full h-full object-cover aspect-video"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-6 py-16 md:py-20 space-y-16 md:space-y-20">
        <section id="informasjon" className="max-w-6xl mx-auto">
          <div className="mb-10">
            <h2 className="text-3xl font-display text-primary mb-3">Praktisk informasjon</h2>
            <p className="text-primary/70 max-w-3xl">
              For å benytte deg av simulator, må du booke tid i linken under. Pris for bruk er 100,- per time.
              Vippses til Pensum sin Vipps-konto (se nummer inne på bookingsiden).
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <motion.article
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35 }}
              className="bg-white rounded-xl p-7 border border-slate-200 shadow-sm"
            >
              <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-5">
                <BadgeInfo className="h-5 w-5" />
              </div>
              <h3 className="text-xl mb-2">Booking</h3>
              <p className="text-primary/70 text-sm leading-relaxed mb-4">
                Bestill tid før bruk. Det gir oversikt og sikrer riktig tilgang.
              </p>
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:underline"
              >
                Åpne bookingsiden
                <ArrowRight className="h-4 w-4" />
              </a>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35, delay: 0.06 }}
              className="bg-white rounded-xl p-7 border border-slate-200 shadow-sm"
            >
              <div className="h-10 w-10 rounded-full bg-secondary/15 text-secondary flex items-center justify-center mb-5">
                <CircleDollarSign className="h-5 w-5" />
              </div>
              <h3 className="text-xl mb-2">Pris</h3>
              <p className="text-primary/70 text-sm leading-relaxed">
                Bruk av simulator koster 100,- per time. Betaling gjøres med Vipps til Pensum.
              </p>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35, delay: 0.12 }}
              className="bg-white rounded-xl p-7 border border-slate-200 shadow-sm"
            >
              <div className="h-10 w-10 rounded-full bg-accent/15 text-accent flex items-center justify-center mb-5">
                <CalendarClock className="h-5 w-5" />
              </div>
              <h3 className="text-xl mb-2">Når det skal spilles</h3>
              <p className="text-primary/70 text-sm leading-relaxed">
                Spill skal hovedsakelig foregå etter kl. 16:00 på hverdager og i helger,
                slik at andre i lokalet ikke forstyrres.
              </p>
            </motion.article>
          </div>
        </section>

        <section id="veiledning" className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center text-accent">
              <Target size={24} />
            </div>
            <h2 className="text-3xl font-display text-primary">Veiledning for bruk av simulator</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Slå på server.",
              "Trykk deg inn på appen «Trackman».",
              "Velg om du skal spille bane eller trene på drivingrange.",
              "Registrer deg med «quick login» eller bruk egen bruker i Trackman-appen på telefon (scan-kode oppe til høyre på PC-skjerm).",
              "For å bytte fra «yards» til meter: gå til «View», velg «Units» og sett «Metric» der det er mulig.",
              "Ved spill på bane kan du velge avstand på «Gimmie» hvis du ønsker å putte, eller velge «Autoput» hvis du ikke vil putte.",
              "Hvis en golfball går under lerretet, lar du den ligge og spiller med ny ball. Jens Petter henter baller ut for å unngå skade på lerretet."
            ].map((step, i) => (
              <motion.article
                key={step}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.28, delay: i * 0.03 }}
                className="p-6 bg-white rounded-xl border border-slate-200 shadow-sm"
              >
                <p className="text-primary/80 leading-relaxed">
                  <span className="font-semibold text-primary mr-2">{i + 1}.</span>
                  {step}
                </p>
              </motion.article>
            ))}
          </div>

          <div className="mt-8 p-7 bg-primary text-white rounded-xl shadow-lg">
            <h3 className="text-2xl text-white mb-4">Kalibrering ved behov</h3>
            <div className="space-y-3 text-white/85 leading-relaxed">
              <p>Bruk kalibreringsplate. Løsne lommelykten og slå den på under, sett den deretter tilbake.</p>
              <p>Løft platen øverst på lerret i midten og hold den der til en annen har trykket «Continue».</p>
              <p>Da skal systemet være kalibrert.</p>
            </div>
          </div>
        </section>

        <section id="etter-bruk" className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl p-8 md:p-10 border border-slate-200 shadow-sm">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-secondary/15 rounded-lg flex items-center justify-center text-secondary">
                <House size={24} />
              </div>
              <h2 className="text-3xl font-display text-primary">Etter bruk</h2>
            </div>
            <p className="text-primary/80 text-lg mb-2">
              Pass på å holde det ryddig etter bruk.
            </p>
            <p className="text-primary/65">
              Takk for at du viser hensyn til kollegaer og lokale. Kos deg med spill på Pensum St. Andrews.
            </p>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
