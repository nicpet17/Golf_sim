import footerLogo from "@assets/Pensum_Logo_Footer.png";
import { CalendarClock, CircleDollarSign } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-white pt-14 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16 mb-12">
          <div className="flex flex-col items-center md:items-start">
            <img 
              src={footerLogo} 
              alt="Pensum" 
              className="h-20 w-auto mb-5 opacity-90"
            />
            <p className="text-gray-300 text-sm leading-relaxed text-center md:text-left max-w-xs">
              Intern infoside for ansatte som bruker St. Andrews golfsimulator hos Pensum.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-secondary font-display text-lg mb-5">Hurtiglenker</h4>
            <ul className="space-y-4 text-center md:text-left">
              <li><a href="/#informasjon" className="text-gray-300 hover:text-white transition-colors">Praktisk informasjon</a></li>
              <li><a href="/#veiledning" className="text-gray-300 hover:text-white transition-colors">Veiledning</a></li>
              <li><a href="/#etter-bruk" className="text-gray-300 hover:text-white transition-colors">Etter bruk</a></li>
              <li><a href="https://booking-suite--1390vollen.replit.app/login" target="_blank" rel="noreferrer" className="text-gray-300 hover:text-white transition-colors">Booking</a></li>
            </ul>
          </div>

          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-secondary font-display text-lg mb-5">Viktig å huske</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-gray-300">
                <CircleDollarSign className="w-5 h-5 text-secondary" />
                <span>Pris: 100,- per time (Vipps).</span>
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <CalendarClock className="w-5 h-5 text-secondary" />
                <span>Spill hovedsakelig etter kl. 16:00 på hverdager og i helger.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-7 flex justify-center items-center text-xs text-gray-400 text-center">
          <p>&copy; {new Date().getFullYear()} Pensum St. Andrews Golfsimulator</p>
        </div>
      </div>
    </footer>
  );
}
