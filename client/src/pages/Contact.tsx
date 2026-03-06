import { Link } from "wouter";
import { Phone, MessageCircle, MapPin, Clock, Mail, ChevronRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Contact() {
  return (
    <div>
      <title>İletişim - İstanbul Kombi Servisi | 0212 212 67 26</title>
      <meta name="description" content="İstanbul Kombi Servisi ile iletişime geçin. 7/24 acil servis hattı: 0212 212 67 26. WhatsApp: 0532 390 45 47" />

      <section className="bg-gradient-to-br from-gray-900 to-orange-950 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-5">
            <Link href="/"><span className="hover:text-white cursor-pointer">Anasayfa</span></Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">İletişim</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-5">
            <span className="text-orange-400">İletişim</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-xl">
            7/24 kombi servisi için hemen arayın veya WhatsApp'tan mesaj gönderin.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-8">İletişim Bilgilerimiz</h2>
              <div className="space-y-5">
                <a
                  href="tel:02122126726"
                  className="flex items-center gap-5 bg-orange-500 text-white rounded-2xl p-6 hover:bg-orange-600 transition-colors group"
                  data-testid="link-contact-phone"
                >
                  <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-7 h-7" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-orange-100 mb-1">Telefon ile Ara</div>
                    <div className="text-2xl font-bold">0212 212 67 26</div>
                    <div className="text-xs text-orange-200 mt-0.5">7/24 Acil Servis Hattı</div>
                  </div>
                </a>

                <a
                  href="https://wa.me/905323904547?text=Merhaba%2C%20kombi%20servisi%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-5 bg-green-500 text-white rounded-2xl p-6 hover:bg-green-600 transition-colors"
                  data-testid="link-contact-whatsapp"
                >
                  <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-7 h-7" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-green-100 mb-1">WhatsApp ile Yaz</div>
                    <div className="text-2xl font-bold">0532 390 45 47</div>
                    <div className="text-xs text-green-200 mt-0.5">Hızlı Mesajlaşma</div>
                  </div>
                </a>

                <div className="flex items-center gap-5 bg-gray-50 border border-gray-200 rounded-2xl p-6">
                  <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-7 h-7 text-orange-500" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-500 mb-1">Hizmet Bölgesi</div>
                    <div className="text-xl font-bold text-gray-900">İstanbul, Türkiye</div>
                    <div className="text-xs text-gray-500 mt-0.5">Tüm 39 İlçe</div>
                  </div>
                </div>

                <div className="flex items-center gap-5 bg-gray-50 border border-gray-200 rounded-2xl p-6">
                  <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-7 h-7 text-orange-500" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-500 mb-1">Çalışma Saatleri</div>
                    <div className="text-xl font-bold text-gray-900">7/24 Hizmet</div>
                    <div className="text-xs text-gray-500 mt-0.5">Hafta sonu ve tatil günleri dahil</div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="bg-orange-50 border border-orange-200 rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-3">Nasıl Yardımcı Olabiliriz?</h2>
                <p className="text-gray-500 mb-6">Aşağıdaki bilgileri hazırlayarak bizi aradığınızda daha hızlı hizmet alabilirsiniz.</p>
                <div className="space-y-4">
                  {[
                    "Kombinizdeki arıza ya da isteğinizi belirtin",
                    "Bulunduğunuz ilçe ve adresi paylaşın",
                    "Mevcut ise kombi marka ve modelini söyleyin",
                    "En uygun randevu zamanını belirtin"
                  ].map((step, i) => (
                    <div key={i} className="flex items-start gap-3" data-testid={`contact-step-${i}`}>
                      <div className="w-7 h-7 bg-orange-500 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                        {i + 1}
                      </div>
                      <p className="text-gray-700 text-sm pt-0.5">{step}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-orange-200">
                  <h3 className="font-bold text-gray-900 mb-3">Hizmet Garanti Koşullarımız</h3>
                  <div className="space-y-2">
                    {["1 Yıl işçilik garantisi", "Orijinal yedek parça", "Şeffaf fiyatlandırma", "Memnuniyet garantisi"].map(g => (
                      <div key={g} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-orange-500 flex-shrink-0" />
                        {g}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">İstanbul Genelinde Hizmet Verdiğimiz Bazı İlçeler</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {["Şişli", "Beşiktaş", "Kadıköy", "Üsküdar", "Fatih", "Beyoğlu", "Bakırköy", "Sarıyer", "Ataşehir", "Maltepe", "Kartal", "Pendik", "Ümraniye", "Gaziosmanpaşa", "Bağcılar", "Kağıthane"].map(d => (
              <div key={d} className="bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm font-medium text-gray-700">
                {d}
              </div>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link href="/ilceler">
              <Button variant="outline" className="gap-2 border-orange-300 text-orange-600">
                Tüm İlçeleri Gör <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
