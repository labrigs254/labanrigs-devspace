import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Moon, Sun } from "lucide-react";
import logo from "@/assets/logo.png";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Blog", href: "#blog" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(true);
  const navigate = useNavigate();
  
  // Track consecutive clicks and the last click time
  const clickData = useRef({ count: 0, lastTime: 0 });

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    // Stop event propagation to prevent any duplicate firing from bubbling
    e.stopPropagation();
    
    const now = Date.now();
    const timeDiff = now - clickData.current.lastTime;
    
    // Ignore ghost clicks/double-firing (clicks happening within 50ms of each other)
    if (timeDiff < 50) {
      return;
    }
    
    // If it's been more than 800ms since the last click, treat it as the first click
    if (timeDiff > 800) {
      clickData.current.count = 1;
    } else {
      clickData.current.count += 1;
    }
    
    clickData.current.lastTime = now;
    
    console.log(`Logo clicked. Current count: ${clickData.current.count}`);

    if (clickData.current.count >= 3) {
      console.log("Triple click detected! Navigating to admin...");
      clickData.current.count = 0;
      navigate("/admin");
    }
  };

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 nav-blur transition-all duration-300 ${
        scrolled ? "border-b border-border shadow-sm" : ""
      }`}
    >
      <div className="container mx-auto flex items-center justify-between h-16 px-6">
        <button
          onClick={handleLogoClick}
          className="flex items-center gap-2 font-bold text-lg text-gradient bg-transparent border-0 cursor-pointer p-0 select-none"
        >
          <img src={logo} alt="Laban Rigs logo" className="w-8 h-8 rounded-md" />
          Laban Rigs
        </button>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
          <motion.button
            onClick={() => setDark(!dark)}
            className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground relative overflow-hidden"
            aria-label="Toggle theme"
            whileTap={{ scale: 0.85, rotate: dark ? 180 : -180 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
          >
            <AnimatePresence mode="wait">
              {dark ? (
                <motion.div key="sun" initial={{ rotate: -90, opacity: 0, scale: 0 }} animate={{ rotate: 0, opacity: 1, scale: 1 }} exit={{ rotate: 90, opacity: 0, scale: 0 }} transition={{ duration: 0.25 }}>
                  <Sun size={18} />
                </motion.div>
              ) : (
                <motion.div key="moon" initial={{ rotate: 90, opacity: 0, scale: 0 }} animate={{ rotate: 0, opacity: 1, scale: 1 }} exit={{ rotate: -90, opacity: 0, scale: 0 }} transition={{ duration: 0.25 }}>
                  <Moon size={18} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Mobile */}
        <div className="flex md:hidden items-center gap-2">
          <motion.button
            onClick={() => setDark(!dark)}
            className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground relative overflow-hidden"
            aria-label="Toggle theme"
            whileTap={{ scale: 0.85, rotate: dark ? 180 : -180 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
          >
            <AnimatePresence mode="wait">
              {dark ? (
                <motion.div key="sun-m" initial={{ rotate: -90, opacity: 0, scale: 0 }} animate={{ rotate: 0, opacity: 1, scale: 1 }} exit={{ rotate: 90, opacity: 0, scale: 0 }} transition={{ duration: 0.25 }}>
                  <Sun size={18} />
                </motion.div>
              ) : (
                <motion.div key="moon-m" initial={{ rotate: 90, opacity: 0, scale: 0 }} animate={{ rotate: 0, opacity: 1, scale: 1 }} exit={{ rotate: -90, opacity: 0, scale: 0 }} transition={{ duration: 0.25 }}>
                  <Moon size={18} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg hover:bg-secondary transition-colors text-foreground"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-border nav-blur overflow-hidden"
          >
            <div className="container mx-auto px-6 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors py-1"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
