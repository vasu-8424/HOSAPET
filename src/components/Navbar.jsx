import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Programmes', path: '/programs' },
  { name: 'Admissions', path: '/admissions' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Locate Us', path: '/contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 w-full z-50 pt-4">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo area */}
          <Link to="/" className="flex items-center gap-2 relative z-50 bg-white/80 px-4 py-2 rounded-full shadow drop-shadow-sm">
             <img src="/logo.png" alt="Delhi Public Play School Logo" className="h-10 md:h-12 w-auto object-contain" onError={(e) => { e.target.style.display='none' }} />
             <div className="flex flex-col leading-none">
                 <div className="text-lg md:text-xl font-bold tracking-tight text-[#2e266d]">
                    DPPS Hospet
                 </div>
             </div>
          </Link>

          {/* Desktop Nav - Thin Yellow Box Outline Style */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-10 border-2 border-[#fae30a] py-3 px-10 rounded-full font-bold text-[14px] text-slate-800 bg-white/40 backdrop-blur-sm">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `flex items-center gap-1 transition-colors ${
                    isActive ? 'text-[#eab308]' : 'hover:text-[#eab308]'
                  }`
                }
              >
                {link.name} 
              </NavLink>
            ))}
          </nav>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden relative z-50 p-2 text-slate-800 bg-[#fae30a] rounded-md shadow"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-[#fce7f3] lg:hidden flex flex-col font-medium text-lg shadow-xl pb-6 border-t border-[#fae30a]/30 mt-4 z-50"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `px-6 py-4 border-b border-[#fae30a]/20 flex justify-between items-center ${
                    isActive ? 'text-[#eab308] bg-white/50' : 'text-slate-800'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
