import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@assets/Pensum_Golfsimulator-3_1771312004531.png";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Hjem", href: "/" },
    { name: "Info", href: "/#informasjon" },
    { name: "Veiledning", href: "/#veiledning" },
    { name: "Etter bruk", href: "/#etter-bruk" },
  ];

  const bookingUrl = "https://booking-suite--1390vollen.replit.app/login";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "py-2.5 bg-primary/90 backdrop-blur-md shadow-sm border-b border-white/10"
          : "py-4 bg-primary/70 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/">
          <div className="cursor-pointer relative z-50">
            <img 
              src={logo} 
              alt="Pensum Golfsimulator" 
              className="h-20 md:h-24 w-auto object-contain" 
            />
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-white hover:text-white/80 transition-colors uppercase tracking-wider"
            >
              {link.name}
            </a>
          ))}
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 bg-white text-primary text-sm font-medium rounded hover:bg-white/90 transition-colors duration-300 uppercase tracking-wide"
          >
            Book Tid
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white z-50 p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-0 left-0 w-full bg-white shadow-xl flex flex-col items-center pt-24 pb-10 space-y-6 md:hidden border-b border-border"
            >
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium text-primary hover:text-secondary uppercase tracking-wider"
                >
                  {link.name}
                </a>
              ))}
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 px-8 py-3 bg-primary text-white text-base font-medium rounded w-3/4 text-center uppercase tracking-wide"
              >
                Book Tid
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
