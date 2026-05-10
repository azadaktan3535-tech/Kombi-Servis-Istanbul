import { useParams } from "wouter";
import { Link } from "wouter";
import { Phone, MessageCircle, CheckCircle, MapPin, Clock, ChevronRight, ArrowLeft, Wrench, Shield, Zap, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getNeighborhoodDetail } from "@/data/neighborhoodDetails";
import { getDistrictBySlug } from "@/data/districts";
import NotFound from "@/pages/not-found";

const SERVICES = [
  { icon: Wrench, title: "Kombi Tamiri", desc: "Tüm marka ve modellerde arıza tespiti ve onarım" },
  { icon: CheckCircle, title: "Kombi Bakımı", desc: "Yıllık periyodik bakım ve performans kontrolü" },
  { icon: Zap, title: "Kombi Montajı", desc: "Yeni kombi kurulumu ve devreye alma" },
  { icon: Shield, title: "Petek Temizleme", desc: "Kimyasal ve mekanik petek temizliği" },
];

export default function NeighborhoodPage() {
  const params = useParams<{ districtSlug: string; neighborhoodSlug: string }>();
  const districtSlug = params.districtSlug || "";
  const rawNeighborhoodSlug = (params.neighborhoodSlug || "").replace("-kombi-servisi", "");

  const detail = getNeighborhoodDetail(districtSlug, rawNeighborhoodSlug);
  const district = getDistrictBySlug(districtSlug);

  if (!detail || !district) return <NotFound />;

  const pageUrl = `https://kombiservisi34.com/${districtSlug}/${rawNeighborhoodSlug}-kombi-servisi`;
  const pageTitle = `${detail.name} Kombi Servisi 7/24 | Tamir, Bakım, Petek Temizliği`;
  const h1 = `${detail.name} Kombi Servisi`;
  const mapQuery = encodeURIComponent(`${detail.name} ${detail.districtName} İstanbul`);

  const faqs = [
    {
      q: `${detail.name}'de kombi servisi ne kadar sürer?`,
      a: `${detail.name}'deki standart kombi arızaları genellikle 1-2 saat içinde giderilmektedir. Yedek parça gerektiren durumlarda parça temin süresi eklenmekle birlikte çoğu parçamız aynı gün teslim edilmektedir.`
    },
    {
      q: `${detail.name}'de 7/24 kombi servisi var mı?`,
      a: `Evet, ${detail.name} ve ${detail.districtName} genelinde haftanın 7 günü 24 saat kombi tamir ve bakım hizmetleri sunmaktayız. Gece ve tatil günlerinde de aynı kalitede servis sağlıyoruz.`
    },
    {
      q: `${detail.name}'de hangi kombi markaları servis edilir?`,
      a: `${detail.name}'de piyasadaki tüm marka ve model kombilere servis veriyoruz. Teknisyenlerimiz geniş marka yelpazesinde deneyimlidir; yedek parça temininde de destek sağlanmaktadır.`
    },
    {
      q: `${detail.name}'de kombi bakım ücreti nedir?`,
      a: `${detail.name}'deki kombi bakım ücreti kombinizin markasına, modeline ve bakım kapsamına göre değişmektedir. Sabit gizli ücret uygulamıyoruz; işe başlamadan önce net fiyat teklifi sunulur.`
    },
  ];

  return (
    <div>
      <title>{pageTitle}</title>
      <meta name="description" content={detail.metaDescription} />
      <meta name="keywords" content={detail.keywords} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={detail.metaDescription} />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="tr_TR" />
      <link rel="canonical" href={pageUrl} />
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": `KombiServisi34 - ${detail.name}`,
        "url": pageUrl,
        "telephone": "+902122126726",
        "description": detail.metaDescription,
        "areaServed": { "@type": "Place", "name": `${detail.name}, ${detail.districtName}, İstanbul` },
        "address": {
          "@type": "PostalAddress",
          "addressLocality": detail.name,
          "addressRegion": `${detail.districtName}, İstanbul`,
          "addressCountry": "TR"
        },
        "openingHours": "Mo-Su 00:00-23:59",
        "priceRange": "₺₺"
      })}</script>
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Anasayfa", "item": "https://kombiservisi34.com/" },
          { "@type": "ListItem", "position": 2, "name": `${detail.districtName} Kombi Servisi`, "item": `https://kombiservisi34.com/${districtSlug}-kombi-servisi` },
          { "@type": "ListItem", "position": 3, "name": h1, "item": pageUrl }
        ]
      })}</script>
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map(f => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": { "@type": "Answer", "text": f.a }
        }))
      })}</script>

      {/* HERO */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-orange-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-72 h-72 bg-orange-400 rounded-full filter blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-60 h-60 bg-orange-500 rounded-full filter blur-3xl translate-x-1/4 translate-y-1/4"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 py-14 lg:py-18">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-xs text-gray-400 mb-6" aria-label="Breadcrumb">
            <Link href="/"><span className="hover:text-orange-400 cursor-pointer transition-colors">Anasayfa</span></Link>
            <ChevronRight className="w-3 h-3" />
            <Link href={`/${districtSlug}-kombi-servisi`}><span className="hover:text-orange-400 cursor-pointer transition-colors">{detail.districtName} Kombi Servisi</span></Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-gray-300">{detail.name} Kombi Servisi</span>
          </nav>

          <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-400/30 rounded-full px-4 py-1.5 text-orange-300 text-sm font-medium mb-5">
            <Clock className="w-4 h-4" />
            7/24 Acil Kombi Servisi
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4">
            {detail.name} <span className="text-orange-400">Kombi Servisi</span>
          </h1>
          <p className="text-base md:text-lg text-gray-300 leading-relaxed mb-2 max-w-2xl">
            <MapPin className="w-4 h-4 inline mr-1 text-orange-400" />
            {detail.districtName} / {detail.name} — 7/24 Kombi Tamir, Bakım, Montaj
          </p>
          <p className="text-sm text-gray-400 leading-relaxed mb-7 max-w-2xl">
            Aynı gün servis · Garantili işçilik · Gizli ücret yok
          </p>

          <div className="flex flex-wrap gap-3 mb-8">
            <a href="tel:02122126726" data-testid="link-neighborhood-phone">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white font-bold gap-2.5 border-0 px-6">
                <Phone className="w-5 h-5" />
                0212 212 67 26
              </Button>
            </a>
            <a href="https://wa.me/905323904547?text=Merhaba%2C%20kombi%20servisi%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum." target="_blank" rel="noopener noreferrer" data-testid="link-neighborhood-whatsapp">
              <Button size="lg" variant="outline" className="border-green-400/50 text-green-300 bg-green-500/10 font-bold gap-2.5 px-6">
                <MessageCircle className="w-5 h-5" />
                WhatsApp ile Yaz
              </Button>
            </a>
          </div>

          {/* Lokal vaat bandı */}
          <div className="flex flex-wrap items-center gap-3 bg-white/10 border border-white/20 rounded-xl px-5 py-3 w-fit">
            <Timer className="w-5 h-5 text-orange-300 flex-shrink-0" />
            <span className="text-white font-semibold text-sm">{detail.name}'e en geç <span className="text-orange-300">1-2 saat</span> içinde geliyoruz</span>
            <span className="hidden sm:block text-gray-400 text-xs">· Gece, hafta sonu ve tatil günleri dahil</span>
          </div>
        </div>
      </section>

      {/* İÇERİK */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Sol: Metin içeriği */}
            <div className="lg:col-span-2 space-y-7">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {detail.name} Mahallesi Kombi Servisi
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  {detail.intro}
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  {detail.serviceContext} {detail.districtName} ilçesindeki tüm mahallelerde olduğu gibi {detail.name}'de de aynı gün servis garantisi sunmaktayız. Teknisyenlerimiz kombinin bulunduğu katı dahi aramaksızın doğrudan müdahale etmekte; iş bitiminde sahaya dökümünü içeren teknik raporu sizinle paylaşmaktadır.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Teknisyen kadromuz elektronik kart arızalarından gaz valfi değişimine, eşanjör temizliğinden termostat ayarına kadar geniş bir yelpazede hizmet vermektedir. İşe başlamadan önce net fiyat teklifimizi sunuyor; onay vermeden çalışmıyoruz.
                </p>
              </div>

              {/* Sokak isimleri - varsa göster */}
              {detail.streets && detail.streets.length > 0 && (
                <div className="bg-orange-50 border border-orange-100 rounded-xl p-5">
                  <h3 className="text-base font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-orange-500" />
                    {detail.name}'de Hizmet Verdiğimiz Başlıca Sokak ve Caddeler
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {detail.streets.join(", ")} ve çevre sokaklardaki tüm adreslere hizmet vermekteyiz.
                  </p>
                </div>
              )}

              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {detail.name}'de Kombi Arızaları ve Çözümleri
                </h3>
                <p className="text-gray-700 leading-relaxed mb-3">
                  Kombi arızaları beklenmedik anlarda ortaya çıkabilmektedir. {detail.name} Mahallesi'nde en sık karşılaştığımız sorunlar şunlardır: ateşleme problemi, düşük sistem basıncı, eşanjör kirlenmesi, genleşme tankı arızası ve elektronik kart hatası. Bu arızaların büyük çoğunluğu aynı ziyarette giderilmekte; nadir durumlarda özel parça temini gerekmektedir.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Acil çağrılarınızda teknisyenimiz <strong>en geç 1-2 saat içinde</strong> {detail.name}'deki adresinize ulaşmaktadır. Gece, hafta sonu ve resmi tatillerde de ek ücret talep etmeksizin acil servis garantisi veriyoruz.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Yıllık Kombi Bakımının Önemi
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Yıllık periyodik bakım, kombinin hem ömrünü uzatmakta hem de enerji verimliliğini artırmaktadır. {detail.name}'deki sakinlerimize kış sezonu öncesinde (Eylül-Ekim) veya kış sonrasında (Mart-Nisan) bakım yaptırmalarını öneriyoruz. Bakım esnasında filtreler temizlenir, baca kontrolü yapılır, su basıncı ayarlanır, tüm güvenlik supapları test edilir ve yakıt verimliliği ölçülür.
                </p>
              </div>
            </div>

            {/* Sağ: CTA kartı */}
            <div className="space-y-5">
              <div className="bg-orange-500 rounded-2xl p-6 text-white shadow-lg">
                <h3 className="text-lg font-bold mb-1">{detail.name} için Hemen Ara</h3>
                <p className="text-orange-200 text-xs mb-1 font-medium">⚡ En geç 1-2 saatte adresinizde</p>
                <p className="text-orange-100 text-sm mb-4 leading-relaxed">
                  7/24 acil kombi servisi için bizi arayın veya WhatsApp'tan yazın.
                </p>
                <a href="tel:02122126726" className="block mb-3" data-testid="link-cta-phone">
                  <Button className="w-full bg-white text-orange-600 hover:bg-orange-50 font-bold gap-2 border-0">
                    <Phone className="w-4 h-4" />
                    0212 212 67 26
                  </Button>
                </a>
                <a href="https://wa.me/905323904547?text=Merhaba%2C%20kombi%20servisi%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum." target="_blank" rel="noopener noreferrer" data-testid="link-cta-whatsapp">
                  <Button variant="outline" className="w-full border-white/40 text-white hover:bg-orange-600 font-bold gap-2">
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp ile Yaz
                  </Button>
                </a>
              </div>

              <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200">
                <h4 className="font-bold text-gray-900 mb-3 text-sm">Hizmet Detayları</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  {[
                    "Tüm marka kombiler",
                    "Aynı gün müdahale",
                    "Garantili işçilik",
                    "Orijinal / OEM yedek parça",
                    "Gizli ücret yok",
                    "7/24 acil servis",
                  ].map(item => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-orange-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200">
                <h4 className="font-bold text-gray-900 mb-3 text-sm">İlçe Sayfasına Git</h4>
                <Link href={`/${districtSlug}-kombi-servisi`}>
                  <span className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-medium text-sm cursor-pointer">
                    <ArrowLeft className="w-4 h-4" />
                    {detail.districtName} Kombi Servisi
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HİZMETLER */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            {detail.name}'de Sunduğumuz Hizmetler
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-xl p-5 shadow-sm border border-gray-200 hover:border-orange-300 hover:shadow-md transition-all">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5 text-orange-500" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1 text-sm">{title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HARİTA */}
      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-xl font-bold text-gray-900 mb-4 text-center">
            {detail.name} Mahallesi — Hizmet Bölgemiz
          </h2>
          <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm" style={{ height: 340 }}>
            <iframe
              title={`${detail.name} kombi servisi harita`}
              src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              width="100%"
              height="340"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* SSS */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Sık Sorulan Sorular — {detail.name}
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-2 text-sm">{faq.q}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA ALT */}
      <section className="py-14 bg-gradient-to-r from-orange-500 to-orange-600 text-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            {detail.name} Kombi Servis için Hemen Arayın
          </h2>
          <p className="text-orange-100 mb-2 leading-relaxed">
            {detail.districtName}/{detail.name} bölgesinde 7/24 kombi tamir, bakım ve montaj hizmetleri.
          </p>
          <p className="text-orange-200 text-sm mb-7">
            ⚡ En geç 1-2 saatte kapınızdayız · Özel teknik servis; yetkili servis değildir.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="tel:02122126726" data-testid="link-bottom-phone">
              <Button size="lg" className="bg-white text-orange-600 hover:bg-orange-50 font-bold gap-2 border-0 px-8">
                <Phone className="w-5 h-5" />
                0212 212 67 26
              </Button>
            </a>
            <a href="https://wa.me/905323904547?text=Merhaba%2C%20kombi%20servisi%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum." target="_blank" rel="noopener noreferrer" data-testid="link-bottom-whatsapp">
              <Button size="lg" variant="outline" className="border-white/50 text-white hover:bg-orange-600 font-bold gap-2 px-8">
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </Button>
            </a>
          </div>
          <div className="mt-6">
            <Link href={`/${districtSlug}-kombi-servisi`}>
              <span className="text-orange-200 hover:text-white text-sm cursor-pointer underline underline-offset-2 transition-colors">
                ← {detail.districtName} Kombi Servisi ana sayfasına dön
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
