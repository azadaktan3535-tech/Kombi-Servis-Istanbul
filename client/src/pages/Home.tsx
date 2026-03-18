import { Link } from "wouter";
import { Phone, MessageCircle, CheckCircle, Star, Clock, MapPin, Award, Users, ArrowRight, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { services } from "@/data/services";
import { districts } from "@/data/districts";
import ServiceCard from "@/components/ServiceCard";

const faqs = [
  { q: "Mart ayında kombi bakımı yaptırmak mantıklı mı?", a: "Evet! Mart ayı, kış sezonu kapanmadan önce kombi bakımı için ideal dönemdir. Yoğunluğun düştüğü bu dönemde daha hızlı randevu alabilir, bir sonraki kış sezonuna hazırlıklı girebilirsiniz." },
  { q: "Kombi bakımı ne zaman yapılmalıdır?", a: "Yıllık kombi bakımını kış öncesi (Eylül-Ekim) veya kış sonrası (Mart-Nisan) yaptırabilirsiniz. Düzenli bakım kombinizin ömrünü uzatır, yakıt tüketimini azaltır ve olası arızaları önler." },
  { q: "Petek temizliği ne sıklıkla yapılmalıdır?", a: "Petek temizliği genellikle 2-3 yılda bir yapılması önerilir. Kış sonrasında peteklerde tortu birikimi olması normaldir; ilkbaharda yaptırılan temizlik bir sonraki kış dönemi için verimliliği artırır." },
  { q: "Kombi montajı ne kadar sürer?", a: "Standart bir kombi montajı ortalama 3-5 saat içinde tamamlanır. Baca veya boru hattı düzenlemesi gerektiren durumlarda bu süre uzayabilir." },
  { q: "7/24 acil servis verebiliyor musunuz?", a: "Evet, İstanbul'un tüm 39 ilçesinde 7/24 acil servis hizmeti sunuyoruz. Haftasonları ve resmi tatillerde de hizmetinizdeyiz." },
  { q: "Hangi kombi markalarına servis veriyorsunuz?", a: "Bosch, Vaillant, Baymak, Demirdöküm, Ariston, Buderus, Junkers, ECA, Ferroli başta olmak üzere tüm marka ve modellere servis veriyoruz." },
  { q: "Servis ücreti var mı?", a: "Onarım veya bakım ücreti yapılacak işe göre belirlenir ve işe başlamadan önce size fiyat teklifi sunulur. Gizli ücret uygulanmaz." }
];

export default function Home() {
  return (
    <div>
      <title>İstanbul Kombi Servisi - 7/24 Kombi Tamir, Bakım, Montaj | 0212 212 67 26</title>
      <meta name="description" content="İstanbul'un tüm 39 ilçesinde 7/24 kombi servisi. Kombi tamir, bakım, montaj ve petek temizleme. Aynı gün hizmet garantisi. Hemen arayın: 0212 212 67 26" />
      <meta name="keywords" content="istanbul kombi servisi, kombi tamiri, kombi bakımı, kombi montajı, petek temizleme, 7/24 kombi servisi" />
      <meta property="og:title" content="İstanbul Kombi Servisi - 7/24 Kombi Tamir, Bakım, Montaj" />
      <meta property="og:description" content="İstanbul'un tüm 39 ilçesinde 7/24 kombi servisi. Aynı gün hizmet garantisi. 0212 212 67 26" />
      <meta property="og:url" content="https://kombiservisi34.com/" />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="tr_TR" />
      <link rel="canonical" href="https://kombiservisi34.com/" />
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "KombiServisi34",
        "url": "https://kombiservisi34.com",
        "telephone": "+902122126726",
        "description": "İstanbul'un tüm 39 ilçesinde 7/24 kombi tamir, bakım, montaj ve petek temizleme hizmetleri.",
        "areaServed": {
          "@type": "City",
          "name": "İstanbul"
        },
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "İstanbul",
          "addressCountry": "TR"
        },
        "openingHours": "Mo-Su 00:00-23:59",
        "priceRange": "₺₺",
        "serviceType": ["Kombi Tamiri", "Kombi Bakımı", "Kombi Montajı", "Petek Temizleme"],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Kombi Servisi Hizmetleri",
          "itemListElement": [
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Kombi Tamiri" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Kombi Bakımı" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Kombi Montajı" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Petek Temizleme" } }
          ]
        },
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+902122126726",
          "contactType": "customer service",
          "availableLanguage": "Turkish",
          "hoursAvailable": "Mo-Su 00:00-23:59"
        }
      })}</script>
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          { "@type": "Question", "name": "Mart ayında kombi bakımı yaptırmak mantıklı mı?", "acceptedAnswer": { "@type": "Answer", "text": "Evet! Mart ayı, kış sezonu kapanmadan önce kombi bakımı için ideal dönemdir. Yoğunluğun düştüğü bu dönemde daha hızlı randevu alabilir, bir sonraki kış sezonuna hazırlıklı girebilirsiniz." } },
          { "@type": "Question", "name": "Kombi bakımı ne zaman yapılmalıdır?", "acceptedAnswer": { "@type": "Answer", "text": "Yıllık kombi bakımını kış öncesi (Eylül-Ekim) veya kış sonrası (Mart-Nisan) yaptırabilirsiniz. Düzenli bakım kombinizin ömrünü uzatır, yakıt tüketimini azaltır ve olası arızaları önler." } },
          { "@type": "Question", "name": "Petek temizliği ne sıklıkla yapılmalıdır?", "acceptedAnswer": { "@type": "Answer", "text": "Petek temizliği genellikle 2-3 yılda bir yapılması önerilir. Kış sonrasında peteklerde tortu birikimi olması normaldir; ilkbaharda yaptırılan temizlik bir sonraki kış dönemi için verimliliği artırır." } },
          { "@type": "Question", "name": "7/24 acil servis verebiliyor musunuz?", "acceptedAnswer": { "@type": "Answer", "text": "Evet, İstanbul'un tüm 39 ilçesinde 7/24 acil servis hizmeti sunuyoruz. Haftasonları ve resmi tatillerde de hizmetinizdeyiz." } },
          { "@type": "Question", "name": "Hangi kombi markalarına servis veriyorsunuz?", "acceptedAnswer": { "@type": "Answer", "text": "Bosch, Vaillant, Baymak, Demirdöküm, Ariston, Buderus, Junkers, ECA, Ferroli başta olmak üzere tüm marka ve modellere servis veriyoruz." } }
        ]
      })}</script>

      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-orange-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-orange-400 rounded-full filter blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-orange-500 rounded-full filter blur-3xl translate-x-1/4 translate-y-1/4"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 py-20 lg:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-400/30 rounded-full px-4 py-1.5 text-orange-300 text-sm font-medium mb-6">
              <Clock className="w-4 h-4" />
              7/24 Acil Kombi Servisi
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              İstanbul <span className="text-orange-400">Kombi Servisi</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-8 max-w-2xl">
              İstanbul'un tüm 39 ilçesinde kombi tamir, bakım, montaj ve petek temizleme hizmetleri. Deneyimli teknisyenlerimiz kapınızda.
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <a href="tel:02122126726" data-testid="link-hero-phone">
                <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white font-bold gap-2.5 border-0 text-base px-7">
                  <Phone className="w-5 h-5" />
                  0212 212 67 26
                </Button>
              </a>
              <a href="https://wa.me/905323904547?text=Merhaba%2C%20kombi%20servisi%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum." target="_blank" rel="noopener noreferrer" data-testid="link-hero-whatsapp">
                <Button size="lg" variant="outline" className="border-green-400/50 text-green-300 bg-green-500/10 font-bold gap-2.5 text-base px-7">
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp
                </Button>
              </a>
            </div>
            <div className="flex flex-wrap gap-5 text-sm text-gray-400">
              {["Aynı Gün Servis", "Garantili Onarım"].map(f => (
                <div key={f} className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-orange-400" />
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-orange-500 py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {[
              { icon: Clock, label: "7/24 Acil Servis" },
              { icon: MapPin, label: "İstanbul 39 İlçe" },
              { icon: Award, label: "15 Yıl Deneyim" },
              { icon: Users, label: "10.000+ Müşteri" },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-2.5 text-white">
                <item.icon className="w-5 h-5 opacity-90" />
                <span className="font-semibold text-sm md:text-base">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Hizmetlerimiz</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Kombi ve ısıtma sistemleri için ihtiyacınız olan her türlü teknik destek ve servis hizmetini sunuyoruz.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map(service => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">İstanbul İlçe Servisleri</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              İstanbul'un her ilçesinde hızlı ve güvenilir kombi servisi. İlçenizi seçin, anında iletişime geçin.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {districts.map(d => (
              <Link href={`/${d.slug}-kombi-servisi`} key={d.slug} data-testid={`card-district-${d.slug}`}>
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-center hover:bg-orange-50 hover:border-orange-300 cursor-pointer transition-all duration-150 group">
                  <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-2 group-hover:bg-orange-500 transition-colors">
                    <MapPin className="w-4 h-4 text-orange-500 group-hover:text-white transition-colors" />
                  </div>
                  <span className="text-sm font-medium text-gray-800 group-hover:text-orange-700">{d.name}</span>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/ilceler">
              <Button variant="outline" className="gap-2 border-orange-300 text-orange-600">
                Tüm İlçeleri Gör <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-orange-500 to-orange-600">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-white">
            {[
              { number: "15+", label: "Yıllık Deneyim" },
              { number: "10.000+", label: "Mutlu Müşteri" },
              { number: "39", label: "İlçede Hizmet" },
            ].map(stat => (
              <div key={stat.label} className="text-center" data-testid={`stat-${stat.label}`}>
                <div className="text-5xl font-bold mb-2">{stat.number}</div>
                <div className="text-orange-100 text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Müşterilerimiz Ne Diyor?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Ahmet K.", district: "Şişli", text: "Çok hızlı ve profesyonel hizmet. Sabah aradım, öğleden önce gelip kombi bakımımı yaptılar. Kesinlikle tavsiye ederim.", stars: 5 },
              { name: "Fatma Y.", district: "Beşiktaş", text: "Kombim hiç ısıtmıyordu, aynı gün geldiler ve 1 saatte hallettiler. Fiyatları da çok uygun. Teşekkürler!", stars: 5 },
              { name: "Mehmet D.", district: "Kadıköy", text: "Petek temizliği yaptırdım, artık çok daha verimli ısınıyor. Kaliteli iş çıkarıyorlar, tekrar arayacağım.", stars: 5 },
            ].map((r, i) => (
              <div key={i} className="bg-gray-50 border border-gray-100 rounded-xl p-6" data-testid={`card-review-${i}`}>
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: r.stars }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-orange-400 fill-orange-400" />
                  ))}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-4">"{r.text}"</p>
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-bold text-sm">
                    {r.name[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{r.name}</div>
                    <div className="text-gray-400 text-xs">{r.district}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Sıkça Sorulan Sorular</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-xl p-6" data-testid={`faq-${i}`}>
                <h3 className="font-semibold text-gray-900 mb-2 flex items-start gap-2">
                  <ChevronRight className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                  {faq.q}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed pl-7">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-gray-900 to-gray-800">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Hemen Arayın, Uzmanlarımız Yolda!
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            7/24 acil kombi servisi için bizi arayın veya WhatsApp'tan yazın.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="tel:02122126726" data-testid="link-cta-phone">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white font-bold gap-2.5 border-0 text-base px-8">
                <Phone className="w-5 h-5" />
                0212 212 67 26
              </Button>
            </a>
            <a href="https://wa.me/905323904547" target="_blank" rel="noopener noreferrer" data-testid="link-cta-whatsapp">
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
