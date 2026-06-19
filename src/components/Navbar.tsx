import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Menu, X, Globe } from 'lucide-react';
import { useSettings } from '../store/useSettings';

const navLinks = [
  { to: '/', label: 'Home', labelHi: 'Home' },
  { to: '/lessons', label: 'Lessons', labelHi: 'Lessons' },
  { to: '/quiz', label: 'Quiz', labelHi: 'Quiz' },
  { to: '/challenges', label: 'Challenges', labelHi: 'Challenges' },
  { to: '/games', label: 'Games', labelHi: 'Games' },
  { to: '/feelings', label: 'Vibe Meter', labelHi: 'Vibe Meter' },
  { to: '/dashboard', label: 'Dashboard', labelHi: 'Dashboard' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { language, setLanguage } = useSettings();
  const location = useLocation();

  return (
    <>
      <nav className="sticky top-0 z-50 glass border-b border-pink-200/30 dark:border-plum-700/30">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <motion.div whileHover={{ scale: 1.1, rotate: 10 }} className="text-pink-500">
              <Heart className="w-7 h-7 fill-pink-500" />
            </motion.div>
            <span className="font-heading font-bold text-lg gradient-text hidden sm:block">
              Flirt Audit
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  location.pathname === link.to
                    ? 'bg-gradient-to-r from-pink-500 to-plum-500 text-white'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-pink-50 dark:hover:bg-plum-900/30'
                }`}
              >
                {language === 'hi' ? link.labelHi : link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
              className="p-2 rounded-xl hover:bg-pink-50 dark:hover:bg-plum-900/30 transition-colors cursor-pointer"
              aria-label="Toggle language"
            >
              <Globe className="w-5 h-5 text-plum-500" />
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-xl hover:bg-pink-50 dark:hover:bg-plum-900/30 transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-16 z-40 glass md:hidden"
          >
            <div className="flex flex-col p-4 gap-2">
              {[
                ...navLinks,
                { to: '/reply-helper', label: 'Reply Helper', labelHi: 'Reply Helper' },
                { to: '/phrase-library', label: 'Phrases', labelHi: 'Phrases' },
                { to: '/flirt-detector', label: 'Flirt Detector', labelHi: 'Flirt Detector' },
                { to: '/date-mode', label: 'Date Mode', labelHi: 'Date Mode' },
                { to: '/feelings', label: 'Vibe Meter', labelHi: 'Vibe Meter' },
                { to: '/setup', label: 'Setup', labelHi: 'Setup' },
                { to: '/comfort-settings', label: 'Comfort', labelHi: 'Comfort' },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-3 rounded-2xl text-base font-medium transition-all ${
                    location.pathname === link.to
                      ? 'bg-gradient-to-r from-pink-500 to-plum-500 text-white'
                      : 'hover:bg-pink-50 dark:hover:bg-plum-900/30'
                  }`}
                >
                  {language === 'hi' ? link.labelHi : link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
