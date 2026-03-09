import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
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

function App() {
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
