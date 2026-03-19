import { useState, useEffect } from "react";
import { X, Cookie } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  function accept() {
    localStorage.setItem("cookie-consent", "accepted");
    setVisible(false);
  }

  function reject() {
    localStorage.setItem("cookie-consent", "rejected");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-5"
      data-testid="cookie-consent-banner"
    >
      <div className="max-w-5xl mx-auto bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl p-5 md:p-6">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex items-start gap-3 flex-1">
            <Cookie className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-white font-semibold text-sm mb-1">
                Çerez ve Gizlilik Bildirimi
              </p>
              <p className="text-gray-400 text-xs leading-relaxed">
                Web sitemizde kullanıcı deneyimini iyileştirmek, site trafiğini analiz etmek ve reklam hizmetleri sunmak amacıyla çerezler kullanılmaktadır.{" "}
                <strong className="text-gray-300">KVKK</strong> kapsamında kişisel verileriniz işlenmektedir.{" "}
                <Link href="/gizlilik-politikasi">
                  <span className="text-orange-400 hover:text-orange-300 underline cursor-pointer">Gizlilik Politikası</span>
                </Link>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={reject}
              className="border-gray-600 text-gray-400 hover:text-white hover:border-gray-400 text-xs"
              data-testid="button-cookie-reject"
            >
              Reddet
            </Button>
            <Button
              size="sm"
              onClick={accept}
              className="bg-orange-500 hover:bg-orange-600 text-white border-0 text-xs font-semibold px-5"
              data-testid="button-cookie-accept"
            >
              Kabul Et
            </Button>
            <button
              onClick={reject}
              className="text-gray-500 hover:text-gray-300 transition-colors ml-1 p-1"
              data-testid="button-cookie-close"
              aria-label="Çerez bildirimini kapat"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
