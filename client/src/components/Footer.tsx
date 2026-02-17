import footerLogo from "@assets/Pensum_Logo_Footer.png";
import { Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-24 mb-16">
          {/* Brand Column */}
          <div className="flex flex-col items-center md:items-start">
            <img 
              src={footerLogo} 
              alt="Pensum" 
              className="h-24 w-auto mb-6 opacity-90"
            />
            <p className="text-gray-400 text-sm leading-relaxed text-center md:text-left max-w-xs">
              Opplev golf året rundt med markedets ledende simulatorteknologi. 
              Perfeksjoner svingen din i eksklusive omgivelser.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-secondary font-display text-lg mb-6">Navigasjon</h4>
            <ul className="space-y-4 text-center md:text-left">
              <li><a href="/#om" className="text-gray-300 hover:text-white transition-colors">Om Simulatoren</a></li>
              <li><a href="/#kalibrering" className="text-gray-300 hover:text-white transition-colors">Hvordan Kalibrere</a></li>
              <li><a href="/#regler" className="text-gray-300 hover:text-white transition-colors">Husregler</a></li>
              <li><a href="https://booking-suite--1390vollen.replit.app/login" target="_blank" rel="noreferrer" className="text-gray-300 hover:text-white transition-colors">Booking</a></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-secondary font-display text-lg mb-6">Kontakt Oss</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-gray-300">
                <MapPin className="w-5 h-5 text-secondary" />
                <span>Storgata 1, 0150 Oslo</span>
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <Mail className="w-5 h-5 text-secondary" />
                <a href="mailto:post@pensumgroup.no" className="hover:text-white transition-colors">post@pensumgroup.no</a>
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <Phone className="w-5 h-5 text-secondary" />
                <a href="tel:+4722000000" className="hover:text-white transition-colors">+47 22 00 00 00</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Pensum Golfsimulator. Alle rettigheter reservert.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-gray-300 transition-colors">Personvern</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Vilkår</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
