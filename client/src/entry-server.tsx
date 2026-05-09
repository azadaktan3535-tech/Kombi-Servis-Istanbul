import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import { Switch, Route } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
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
import ArticlesPage from "@/pages/ArticlesPage";
import ArticlePage from "@/pages/ArticlePage";
import NeighborhoodPage from "@/pages/NeighborhoodPage";
import NotFound from "@/pages/not-found";

export function render(url: string): string {
  const qc = new QueryClient({
    defaultOptions: { queries: { retry: false, staleTime: Infinity } },
  });

  const hook = () => [url, () => {}] as [string, (to: string) => void];

  return renderToString(
    <Router hook={hook}>
      <QueryClientProvider client={qc}>
        <TooltipProvider>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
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
            </main>
            <Footer />
          </div>
          <WhatsAppButton />
          <CookieConsent />
        </TooltipProvider>
      </QueryClientProvider>
    </Router>
  );
}
