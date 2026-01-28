import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "/contact", label: "Contact" },
  { href: "/education", label: "Edu" },
  { href: "/skills", label: "Skills" },
  { href: "/experience", label: "EXP" },
  { href: "/about", label: "About" },
  { href: "/", label: "Home" },
];

export function Navigation() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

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
      <nav className="fixed left-0 top-0 bottom-0 z-40 hidden md:flex flex-col justify-end items-start pl-8 pb-12 w-24 mix-blend-difference pointer-events-none">
        <div className="flex flex-col gap-8 pointer-events-auto">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="group relative flex items-center">
              <span className={cn(
                "font-mono text-sm tracking-widest writing-vertical-rl transition-all duration-300",
                location === link.href ? "text-primary neon-glow font-bold" : "text-white/50 group-hover:text-white"
              )}>
                {link.label}
              </span>
              {location === link.href && (
                <motion.div 
                  layoutId="activeNav"
                  className="absolute -left-4 w-1 h-full bg-primary shadow-[0_0_10px_#ff1ead]"
                />
              )}
            </Link>
          ))}
        </div>
      </nav>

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
