import { Switch, Route } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import { Loader } from "@/components/ui/Loader";
import { useEffect, useState } from "react";
import CustomCursor from "@/components/ui/CustomCursor";
import ScrollReveal from "@/utils/ScrollReveal";
import WhatsAppWidget from "@/components/WhatsAppWidget";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initial page loader with slightly longer time to ensure all animations load
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    // Apply dark theme to body
    document.body.classList.add('bg-background');
    
    return () => {
      clearTimeout(timer);
    };
  }, []);

  return (
    <TooltipProvider>
      {loading && <Loader />}
      <Toaster />
      <CustomCursor />
      <ScrollReveal />
      <Router />
      <WhatsAppWidget />
    </TooltipProvider>
  );
}

export default App;
