import { Link } from "wouter";
import { MapPin, Phone, MessageCircle, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { districts } from "@/data/districts";

export default function AllDistricts() {
  return (
    <div>
      <title>İstanbul Kombi Servisi İlçeleri - Tüm 39 İlçede Hizmet | 0212 212 67 26</title>
      <meta name="description" content="İstanbul'un tüm 39 ilçesinde 7/24 kombi servisi. Şişli, Beşiktaş, Kadıköy, Üsküdar ve daha fazlası için hemen arayın: 0212 212 67 26" />

      <section className="bg-gradient-to-br from-gray-900 to-orange-950 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-5 flex-wrap">
            <Link href="/"><span className="hover:text-white cursor-pointer">Anasayfa</span></Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">Tüm İlçeler</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-5">
            İstanbul <span className="text-orange-400">Kombi Servisi İlçeleri</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mb-8">
            İstanbul'un 39 ilçesinin tamamında 7/24 kombi tamir, bakım, montaj ve petek temizleme hizmetleri sunuyoruz.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="tel:02122126726" data-testid="link-districts-phone">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white font-bold gap-2.5 border-0">
                <Phone className="w-5 h-5" />
                0212 212 67 26
              </Button>
            </a>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Tüm İlçeler ({districts.length} İlçe)</h2>
            <p className="text-gray-500">Bulunduğunuz ilçeyi seçerek bölgeye özel kombi servis bilgilerine ulaşabilirsiniz.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {districts.map(d => (
              <Link href={`/${d.slug}-kombi-servisi`} key={d.slug} data-testid={`card-all-district-${d.slug}`}>
                <div className="group border border-gray-200 rounded-xl p-5 hover:border-orange-300 hover:shadow-md cursor-pointer transition-all duration-150 bg-white">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center group-hover:bg-orange-500 transition-colors">
                          <MapPin className="w-4 h-4 text-orange-500 group-hover:text-white transition-colors" />
                        </div>
                        <h3 className="font-bold text-gray-900">{d.name}</h3>
                      </div>
                      <p className="text-xs text-gray-500 leading-relaxed">{d.name} Kombi Servisi</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-orange-500 mt-1 flex-shrink-0 transition-colors" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-gradient-to-r from-orange-500 to-orange-600">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">İlçenizi Bulamadınız mı?</h2>
          <p className="text-orange-100 mb-6">Endişelenmeyin, İstanbul'un her noktasına hizmet veriyoruz. Hemen arayın!</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="tel:02122126726" data-testid="link-all-districts-cta">
              <Button size="lg" className="bg-white text-orange-600 font-bold gap-2.5 border-0 text-base px-8">
                <Phone className="w-5 h-5" />
                0212 212 67 26
              </Button>
            </a>
            <a href="https://wa.me/905323904547" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-green-500 hover:bg-green-600 text-white font-bold gap-2.5 border-0 text-base px-8">
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
