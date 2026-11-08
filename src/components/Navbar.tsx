import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const navLinks = [
  { name: 'Le app', path: '/#apps' },
  { name: 'Documenti', path: '/documenti' },
  { name: 'Chi siamo', path: '/chi-siamo' },
  { name: 'Contatti', path: '/#contatti' },
];

// Marchio: quattro strisce del piano, nei colori giorno/notte.
function StripMark() {
  return (
    <svg viewBox="0 0 20 24" className="h-6 w-5" aria-hidden>
      <rect x="0.5" y="0.5" width="3.5" height="23" fill="#fff" stroke="#1C1C1C" strokeWidth="1" />
      <rect x="5" y="0" width="4" height="24" fill="#F7D44C" />
      <rect x="10" y="0" width="4" height="24" fill="#3B5BA9" />
      <rect x="15" y="0" width="4" height="24" fill="#3F7A45" />
    </svg>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setIsOpen(false), [location.pathname, location.hash]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-paper transition-colors duration-200 ${
        scrolled || isOpen ? 'border-ink' : 'border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5" aria-label="SmartSet, torna alla home">
          <StripMark />
          <span className="font-display text-3xl font-extrabold leading-none">SmartSet</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principale">
          {navLinks.map((link) => (
            <Link key={link.name} to={link.path} className="text-sm font-medium decoration-2 underline-offset-[6px] hover:underline">
              {link.name}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="-mr-2 p-2 md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="menu-mobile"
          aria-label={isOpen ? 'Chiudi il menu' : 'Apri il menu'}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            id="menu-mobile"
            aria-label="Principale"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.12 } }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="border-t border-ink bg-paper md:hidden"
          >
            <ul className="flex flex-col px-4 py-3">
              {navLinks.map((link) => (
                <li key={link.name} className="border-b border-ink/15 last:border-0">
                  <Link to={link.path} className="font-display block py-3 text-3xl font-bold">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
