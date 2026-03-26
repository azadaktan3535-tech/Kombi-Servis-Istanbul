import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Phone, Menu, X, ChevronDown, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { districts } from "@/data/districts";
import { services } from "@/data/services";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [districtOpen, setDistrictOpen] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);
  const [location] = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" data-testid="link-logo" aria-label="KombiServisi34 ana sayfa">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="w-9 h-9 bg-orange-500 rounded-md flex items-center justify-center" aria-hidden="true">
                <Flame className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-bold text-gray-900 text-base leading-tight">KombiServisi<span className="text-orange-500">34</span></div>
                <div className="text-xs text-gray-500 font-medium leading-tight">kombiservisi34.com</div>
              </div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Ana navigasyon">
            <Link href="/" data-testid="link-nav-home">
              <span className={`px-3 py-2 rounded-md text-sm font-medium cursor-pointer transition-colors ${location === "/" ? "text-orange-600 bg-orange-50" : "text-gray-700 hover:text-orange-600 hover:bg-orange-50"}`}>
                Anasayfa
              </span>
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setServiceOpen(true)}
              onMouseLeave={() => setServiceOpen(false)}
            >
              <button
                className="flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-orange-600 hover:bg-orange-50 cursor-pointer transition-colors"
                data-testid="nav-services"
                aria-haspopup="true"
                aria-expanded={serviceOpen}
              >
                Hizmetler <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              {serviceOpen && (
                <div className="absolute top-full left-0 w-64 bg-white border border-gray-200 rounded-lg shadow-xl z-50 py-2" role="menu">
                  {services.map(s => (
                    <Link href={`/hizmet/${s.slug}`} key={s.slug} data-testid={`link-service-${s.slug}`}>
                      <span className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 cursor-pointer transition-colors" role="menuitem">
                        {s.name}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div
              className="relative"
              onMouseEnter={() => setDistrictOpen(true)}
              onMouseLeave={() => setDistrictOpen(false)}
            >
              <button
                className="flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-orange-600 hover:bg-orange-50 cursor-pointer transition-colors"
                data-testid="nav-districts"
                aria-haspopup="true"
                aria-expanded={districtOpen}
              >
                İlçeler <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              {districtOpen && (
                <div className="absolute top-full left-0 w-72 bg-white border border-gray-200 rounded-lg shadow-xl z-50 py-2 grid grid-cols-2" role="menu">
                  {districts.map(d => (
                    <Link href={`/${d.slug}-kombi-servisi`} key={d.slug} data-testid={`link-district-${d.slug}`}>
                      <span className="block px-4 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 cursor-pointer transition-colors" role="menuitem">
                        {d.name}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/makaleler" data-testid="link-nav-articles">
              <span className={`px-3 py-2 rounded-md text-sm font-medium cursor-pointer transition-colors ${location === "/makaleler" || location.startsWith("/makale/") ? "text-orange-600 bg-orange-50" : "text-gray-700 hover:text-orange-600 hover:bg-orange-50"}`}>
                Makaleler
              </span>
            </Link>

            <Link href="/hakkimizda" data-testid="link-nav-about">
              <span className={`px-3 py-2 rounded-md text-sm font-medium cursor-pointer transition-colors ${location === "/hakkimizda" ? "text-orange-600 bg-orange-50" : "text-gray-700 hover:text-orange-600 hover:bg-orange-50"}`}>
                Hakkımızda
              </span>
            </Link>

            <Link href="/iletisim" data-testid="link-nav-contact">
              <span className={`px-3 py-2 rounded-md text-sm font-medium cursor-pointer transition-colors ${location === "/iletisim" ? "text-orange-600 bg-orange-50" : "text-gray-700 hover:text-orange-600 hover:bg-orange-50"}`}>
                İletişim
              </span>
            </Link>
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a href="tel:02122126726" data-testid="link-phone-header" aria-label="Telefon: 0212 212 67 26">
              <Button size="default" className="bg-orange-500 hover:bg-orange-600 text-white font-semibold gap-2 border-0">
                <Phone className="w-4 h-4" aria-hidden="true" />
                0212 212 67 26
              </Button>
            </a>
          </div>

          <button
            className="lg:hidden p-2 rounded-md text-gray-700 min-w-[44px] min-h-[44px] flex items-center justify-center"
            onClick={() => setMenuOpen(!menuOpen)}
            data-testid="button-mobile-menu"
            aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
          </button>
        </div>

        {menuOpen && (
          <div id="mobile-menu" className="lg:hidden border-t border-gray-100 py-4 space-y-1" role="navigation" aria-label="Mobil navigasyon">
            <Link href="/" data-testid="link-mobile-home">
              <span className="block px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-md cursor-pointer" onClick={() => setMenuOpen(false)}>
                Anasayfa
              </span>
            </Link>
            <div className="px-4 py-2">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Hizmetler</p>
              <div className="grid grid-cols-2 gap-1">
                {services.map(s => (
                  <Link href={`/hizmet/${s.slug}`} key={s.slug}>
                    <span className="block px-3 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded cursor-pointer" onClick={() => setMenuOpen(false)}>
                      {s.name}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
            <Link href="/makaleler">
              <span className="block px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-md cursor-pointer" onClick={() => setMenuOpen(false)}>
                Makaleler
              </span>
            </Link>
            <Link href="/hakkimizda">
              <span className="block px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-md cursor-pointer" onClick={() => setMenuOpen(false)}>
                Hakkımızda
              </span>
            </Link>
            <Link href="/iletisim">
              <span className="block px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-md cursor-pointer" onClick={() => setMenuOpen(false)}>
                İletişim
              </span>
            </Link>
            <div className="px-4 pt-2">
              <a href="tel:02122126726" className="block" aria-label="Telefon: 0212 212 67 26">
                <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold gap-2 border-0">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  0212 212 67 26
                </Button>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
