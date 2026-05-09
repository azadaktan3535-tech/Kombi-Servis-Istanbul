import { lazy, Suspense, useEffect } from "react";
import { Switch, Route, useLocation } from "wouter";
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

const Home = lazy(() => import("@/pages/Home"));
const DistrictPage = lazy(() => import("@/pages/DistrictPage"));
const ServicePage = lazy(() => import("@/pages/ServicePage"));
const AllDistricts = lazy(() => import("@/pages/AllDistricts"));
const About = lazy(() => import("@/pages/About"));
const Contact = lazy(() => import("@/pages/Contact"));
const Privacy = lazy(() => import("@/pages/Privacy"));
const ArticlesPage = lazy(() => import("@/pages/ArticlesPage"));
const ArticlePage = lazy(() => import("@/pages/ArticlePage"));
const NeighborhoodPage = lazy(() => import("@/pages/NeighborhoodPage"));
const NotFound = lazy(() => import("@/pages/not-found"));

function Router() {
  return (
    <Suspense fallback={null}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/ilceler" component={AllDistricts} />
        <Route path="/hakkimizda" component={About} />
        <Route path="/iletisim" component={Contact} />
        <Route path="/gizlilik-politikasi" component={Privacy} />
        <Route path="/makaleler" component={ArticlesPage} />
        <Route path="/makale/:slug" component={ArticlePage} />
        <Route path="/hizmet/:slug" component={ServicePage} />
        <Route path="/:districtSlug/:neighborhoodSlug" component={NeighborhoodPage} />
        <Route path="/:slug" component={DistrictPage} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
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

function usePageViewTracking() {
  const [location] = useLocation();
  useEffect(() => {
    if (window.gtag) {
      window.gtag("event", "page_view", {
        page_path: location,
        page_title: document.title,
      });
    }
  }, [location]);
}

function App() {
  useTrackClicks();
  usePageViewTracking();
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
