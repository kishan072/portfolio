import { useState, useEffect } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { AnimatePresence, motion } from "framer-motion";

// Components
import { NeuralLoader } from "@/components/NeuralLoader";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CustomCursor } from "@/components/CustomCursor";
import { RaveBackground } from "@/components/RaveBackground";
import { Navigation } from "@/components/Navigation";

// Pages
import Home from "@/pages/Home";
import NotFound from "@/pages/not-found";

function MainPortfolioView() {
  const [location] = useLocation();

  useEffect(() => {
    // If route matches /about, /skills, /experience, /projects, /contact, auto-scroll to that section
    const sectionId = location.replace("/", "");
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 300);
    }
  }, [location]);

  return <Home />;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={MainPortfolioView} />
      <Route path="/about" component={MainPortfolioView} />
      <Route path="/skills" component={MainPortfolioView} />
      <Route path="/experience" component={MainPortfolioView} />
      <Route path="/projects" component={MainPortfolioView} />
      <Route path="/research" component={MainPortfolioView} />
      <Route path="/leadership" component={MainPortfolioView} />
      <Route path="/certifications" component={MainPortfolioView} />
      <Route path="/education" component={MainPortfolioView} />
      <Route path="/contact" component={MainPortfolioView} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="relative min-h-screen bg-[#030712] text-foreground font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
        <AnimatePresence>
          {loading && <NeuralLoader onComplete={() => setLoading(false)} />}
        </AnimatePresence>

        <ScrollProgress />
        <CustomCursor />
        <RaveBackground />
        <Navigation />

        <main className="w-full relative z-10">
          <Router />
        </main>

        <Toaster />
      </div>
    </QueryClientProvider>
  );
}
