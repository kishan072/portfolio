import { Link, useLocation } from "wouter";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "EXP" },
  { href: "/skills", label: "Skills" },
  { href: "/education", label: "Edu" },
  { href: "/contact", label: "Contact" },
];

export function Navigation() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const { scrollYProgress } = useScroll();

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // If we're at the very bottom (latest > 0.98), show the nav
    // Or if the page is not scrollable (latest === 0 and we're not scrolling)
    if (latest > 0.98) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  });

  // Handle non-scrollable pages
  useEffect(() => {
    const checkScrollable = () => {
      const isScrollable = document.documentElement.scrollHeight > window.innerHeight;
      if (!isScrollable) {
        setIsVisible(true);
      }
    };
    
    checkScrollable();
    window.addEventListener('resize', checkScrollable);
    return () => window.removeEventListener('resize', checkScrollable);
  }, []);

  return (
    <>
      {/* Mobile Menu Toggle */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-6 right-6 z-50 p-3 bg-black/50 backdrop-blur-md border border-white/10 rounded-full md:hidden text-white"
      >
        {isOpen ? <X /> : <Menu />}
      </button>

      {/* Desktop Navigation */}
      <motion.nav 
        initial={{ y: 100, opacity: 0 }}
        animate={{ 
          y: isVisible ? 0 : 100, 
          opacity: isVisible ? 1 : 0 
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="fixed left-0 right-0 bottom-0 z-40 hidden md:flex flex-row justify-center items-center pb-8 h-24 mix-blend-difference pointer-events-none"
      >
        <div className="flex flex-row gap-12 pointer-events-auto bg-black/20 backdrop-blur-sm px-8 py-4 rounded-full border border-white/5">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="group relative flex flex-col items-center">
              <span className={cn(
                "font-mono text-sm tracking-widest transition-all duration-300",
                location === link.href ? "text-primary neon-glow font-bold" : "text-white/50 group-hover:text-white"
              )}>
                {link.label}
              </span>
              {location === link.href && (
                <motion.div 
                  layoutId="activeNav"
                  className="absolute -bottom-4 h-1 w-full bg-primary shadow-[0_0_10px_#ff1ead]"
                />
              )}
            </Link>
          ))}
        </div>
      </motion.nav>

      {/* Mobile Navigation Overlay */}
      <motion.div
        initial={false}
        animate={isOpen ? { x: "0%" } : { x: "100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl md:hidden flex flex-col items-center justify-center gap-8 border-l border-white/10"
      >
        {links.map((link) => (
          <Link 
            key={link.href} 
            href={link.href} 
            className="text-4xl font-display font-bold uppercase text-white hover:text-primary transition-colors"
            onClick={() => setIsOpen(false)}
          >
            {link.label}
          </Link>
        ))}
      </motion.div>
    </>
  );
}
