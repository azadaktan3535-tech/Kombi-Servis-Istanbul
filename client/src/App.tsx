import { useEffect } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import CookieConsent from "@/components/CookieConsent";
import Home from "@/pages/Home";
import DistrictPage from "@/pages/DistrictPage";
import ServicePage from "@/pages/ServicePage";
import AllDistricts from "@/pages/AllDistricts";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Privacy from "@/pages/Privacy";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/ilceler" component={AllDistricts} />
      <Route path="/hakkimizda" component={About} />
      <Route path="/iletisim" component={Contact} />
      <Route path="/gizlilik-politikasi" component={Privacy} />
      <Route path="/hizmet/:slug" component={ServicePage} />
      <Route path="/:slug" component={DistrictPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function useTrackClicks() {
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      const target = (e.target as HTMLElement).closest("a");
      if (!target) return;
      const href = target.getAttribute("href") || "";
      if (href.startsWith("tel:") && window.gtag) {
        window.gtag("event", "phone_call_click", {
          event_category: "iletisim",
          event_label: "Telefon",
        });
      }
      if (href.includes("wa.me") && window.gtag) {
        window.gtag("event", "whatsapp_click", {
          event_category: "iletisim",
          event_label: "WhatsApp",
        });
      }
    }
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);
}

function App() {
  useTrackClicks();
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">
            <Router />
          </main>
          <Footer />
        </div>
        <WhatsAppButton />
        <CookieConsent />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
