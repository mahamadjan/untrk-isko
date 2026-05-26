import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, PlayCircle, Trophy, Activity, LayoutGrid, CalendarDays, Video, Phone } from 'lucide-react';
import { useState } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const navLinks = [
  { name: 'Главная', path: '/', icon: LayoutGrid },
  { name: 'Новости', path: '/news', icon: Activity },
  { name: 'Live', path: '/live', icon: PlayCircle },
  { name: 'Матчи', path: '/matches', icon: CalendarDays },
  { name: 'Таблицы', path: '/standings', icon: Trophy },
  { name: 'Видео', path: '/videos', icon: Video },
  { name: 'Контакты', path: '/contact', icon: Phone },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 glass-panel border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-accent-red rounded-lg flex items-center justify-center transform group-hover:scale-105 transition-transform duration-300 shadow-[0_0_15px_rgba(239,68,68,0.5)]">
                <span className="text-white font-bold text-xl italic">U</span>
              </div>
              <span className="font-bold text-2xl tracking-wider text-white">
                UTRK<span className="text-accent-red">SPORT</span>
              </span>
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-1 lg:space-x-4">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                const Icon = link.icon;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={cn(
                      "relative px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 group flex items-center gap-2",
                      isActive ? "text-white" : "text-gray-300 hover:text-white"
                    )}
                  >
                    <Icon className={cn("w-4 h-4", isActive ? "text-accent-red" : "text-gray-400 group-hover:text-accent-red")} />
                    {link.name}
                    {isActive && (
                      <motion.div
                        layoutId="navbar-indicator"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent-red"
                        initial={false}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
          
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-white/10 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <motion.div
        initial={false}
        animate={isOpen ? "open" : "closed"}
        variants={{
          open: { opacity: 1, height: "auto" },
          closed: { opacity: 0, height: 0 }
        }}
        className="md:hidden overflow-hidden bg-[#0f172a]/95 backdrop-blur-xl border-b border-white/10"
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            const Icon = link.icon;
            return (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "block px-3 py-2 rounded-md text-base font-medium flex items-center gap-3",
                  isActive ? "bg-white/10 text-white" : "text-gray-300 hover:bg-white/5 hover:text-white"
                )}
              >
                <Icon className={cn("w-5 h-5", isActive ? "text-accent-red" : "text-gray-400")} />
                {link.name}
              </Link>
            );
          })}
        </div>
      </motion.div>
    </nav>
  );
}
