import { useParams } from "wouter";
import { Link } from "wouter";
import { Phone, MessageCircle, CheckCircle, MapPin, Clock, ChevronRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getDistrictBySlug, districts } from "@/data/districts";
import { services } from "@/data/services";
import { neighborhoodsByDistrict } from "@/data/neighborhoods";
import { getNeighborhoodsByDistrict } from "@/data/neighborhoodDetails";
import ServiceCard from "@/components/ServiceCard";
import NotFound from "@/pages/not-found";

export default function DistrictPage() {
  const params = useParams<{ slug: string }>();
  const rawSlug = params.slug || "";
  const districtSlug = rawSlug.replace("-kombi-servisi", "");
  const district = getDistrictBySlug(districtSlug);

  if (!district) return <NotFound />;

  const nearbyDistricts = districts.filter(d => d.slug !== district.slug).slice(0, 8);
  const neighborhoods = neighborhoodsByDistrict[districtSlug] || [];
  const neighborhoodDetails = getNeighborhoodsByDistrict(districtSlug);

  const pageUrl = `https://kombiservisi34.com/${district.slug}-kombi-servisi`;
  const districtFaqs = [
    { q: `${district.name}'de ilkbahar kombi bakımı yaptırmalı mıyım?`, a: `Mart-Nisan dönemi ${district.name} için kombi bakımı yaptırmanın en uygun zamanıdır. Kış yükü biten kombinizin bakımını şimdi yaptırarak olası arızaları önleyebilir ve gelecek kış sezonuna hazır olabilirsiniz.` },
    { q: `${district.name}'de kombi tamiri ne kadar sürer?`, a: `${district.name} bölgesinde basit arızalar genellikle 1-2 saat içinde giderilir. Parça değişimi gerektiren işlemlerde parçanın temin süresine bağlı olarak bu süre uzayabilir.` },
    { q: `${district.name}'de kombi bakımı fiyatı nedir?`, a: `Kombi bakım fiyatı kombinin marka, model ve durumuna göre değişmektedir. ${district.name} için kesin fiyat almak üzere 0212 212 67 26 numaralı hattımızı arayabilirsiniz. İşe başlamadan önce fiyat teklifi sunulur.` },
    { q: `${district.name}'de acil kombi servisi var mı?`, a: `Evet, ${district.name} dahil İstanbul'un tüm ilçelerinde 7/24 acil kombi servisi sunuyoruz. Arama yapmanız durumunda en geç 2 saat içinde teknisyenimiz kapınızda olur.` },
    { q: `${district.name}'de hangi kombi markaları için servis veriyorsunuz?`, a: `${district.name}'de Bosch, Vaillant, Baymak, Demirdöküm, Ariston, Buderus, Junkers, ECA ve Ferroli başta olmak üzere tüm marka kombilere servis veriyoruz.` },
    { q: `${district.name}'de kombi montajı ne kadar sürer?`, a: `${district.name}'de standart bir kombi montajı 3-5 saat arasında tamamlanmaktadır. Montaj öncesinde doğalgaz tesisatı ve baca kontrolü yapılır; eski kombi sökülerek yerine yeni cihaz takılır ve çalışır şekilde teslim edilir.` },
    { q: `${district.name}'de petek temizleme ne zaman yapılmalı?`, a: `${district.name}'deki apartman ve dairelerde petek temizliğinin her 2-3 yılda bir yaptırılması önerilir. Peteğiniz ısınmıyorsa veya alt kısımları üst kısımlarına göre daha soğuksa hemen temizleme yapılması gerekmektedir.` },
    { q: `${district.name}'de garantili kombi tamiri yapıyor musunuz?`, a: `Evet, ${district.name}'de yaptığımız tüm kombi tamir ve bakım işlemleri için işçilik garantisi veriyoruz. Kullandığımız yedek parçalar orijinal veya OEM standartlarında olup parça garantisi üretici firmaya aittir.` },
  ];

  return (
    <div>
      <title>{`${district.title} - 7/24 Kombi Tamir, Bakım, Montaj | 0212 212 67 26`}</title>
      <meta name="description" content={district.metaDescription} />
      <meta name="keywords" content={district.keywords} />
      <meta property="og:title" content={`${district.title} - 7/24 Kombi Servisi`} />
      <meta property="og:description" content={district.metaDescription} />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="tr_TR" />
      <link rel="canonical" href={pageUrl} />
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": `KombiServisi34 - ${district.name}`,
        "url": pageUrl,
        "telephone": "+902122126726",
        "description": district.metaDescription,
        "areaServed": { "@type": "City", "name": `${district.name}, İstanbul` },
        "address": { "@type": "PostalAddress", "addressLocality": district.name, "addressRegion": "İstanbul", "addressCountry": "TR" },
        "openingHours": "Mo-Su 00:00-23:59"
      })}</script>
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Anasayfa", "item": "https://kombiservisi34.com/" },
          { "@type": "ListItem", "position": 2, "name": "İlçeler", "item": "https://kombiservisi34.com/ilceler" },
          { "@type": "ListItem", "position": 3, "name": `${district.name} Kombi Servisi`, "item": pageUrl }
        ]
      })}</script>
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": districtFaqs.map(f => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": { "@type": "Answer", "text": f.a }
        }))
      })}</script>

      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-orange-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-80 h-80 bg-orange-400 rounded-full filter blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-orange-500 rounded-full filter blur-3xl translate-x-1/4 translate-y-1/4"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 py-16 lg:py-20">
          <Link href="/">
            <span className="inline-flex items-center gap-1.5 text-gray-400 hover:text-white text-sm mb-6 cursor-pointer transition-colors" data-testid="link-breadcrumb-home">
              <ArrowLeft className="w-4 h-4" />
              Anasayfa
            </span>
          </Link>
          <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-400/30 rounded-full px-4 py-1.5 text-orange-300 text-sm font-medium mb-5">
            <MapPin className="w-4 h-4" />
            {district.name}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-5">
            {district.name} <span className="text-orange-400">Kombi Servisi</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl leading-relaxed mb-8">
            {district.name}'de 7/24 kombi tamir, bakım, montaj ve petek temizleme hizmetleri. Aynı gün hizmet garantisi.
          </p>
          <div className="flex flex-wrap gap-4 mb-8">
            <a href="tel:02122126726" data-testid="link-district-phone">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white font-bold gap-2.5 border-0 text-base px-7">
                <Phone className="w-5 h-5" />
                0212 212 67 26
              </Button>
            </a>
            <a href="https://wa.me/905323904547?text=Merhaba%2C%20{district.name}%20kombi%20servisi%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum." target="_blank" rel="noopener noreferrer" data-testid="link-district-whatsapp">
              <Button size="lg" variant="outline" className="border-green-400/50 text-green-300 bg-green-500/10 font-bold gap-2.5 text-base px-7">
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </Button>
            </a>
          </div>
          <div className="flex flex-wrap gap-5 text-sm text-gray-400">
            {["7/24 Acil Servis", "Aynı Gün Hizmet", "Garantili Onarım"].map(f => (
              <div key={f} className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-orange-400" />
                <span>{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-orange-50 border-b border-orange-100 py-5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-gray-500 flex-wrap">
            <Link href="/"><span className="hover:text-orange-600 cursor-pointer">Anasayfa</span></Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/ilceler"><span className="hover:text-orange-600 cursor-pointer">İlçeler</span></Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-orange-600 font-medium">{district.name} Kombi Servisi</span>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-gray-900 mb-5">{district.name} Kombi Servisi Hakkında</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600 leading-relaxed mb-4">
                  <strong>{district.name} kombi servisi</strong> olarak İstanbul {district.name} ve çevresinde yaşayan tüm müşterilerimize 7/24 profesyonel kombi hizmeti sunuyoruz. Deneyimli ve sertifikalı teknisyen kadromuzla {district.name}'deki arızanızı en kısa sürede gideriyor, konfor ve ısınma sorunlarınıza kalıcı çözümler üretiyoruz.
                </p>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {district.uniqueContent}
                </p>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {district.name} bölgesinde Bosch, Vaillant, Baymak, Demirdöküm, Ariston ve daha pek çok marka kombiye servis veriyoruz. Yıllık periyodik bakım, acil arıza giderme, sıfır kombi montajı ve petek temizleme hizmetlerimizle {district.name} sakinlerinin güvenilir kombi servis firması olarak hizmetinizdeyiz.
                </p>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Kış mevsiminde aniden bozulan kombiniz için saatler beklemenize gerek yok. {district.name} kombi servis hattımızı aradığınızda en geç 2 saat içinde teknisyenimiz kapınızda olacaktır.
                </p>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Ekim-Kasım döneminde kış öncesi {district.name} kombi bakımı yaptırmak hem enerji tasarrufu sağlar hem de olası acil arıza riskini büyük ölçüde azaltır. Yaz aylarında ise Mart-Nisan döneminde yapılacak ilkbahar bakımı, kombinizin bir sonraki ısınma sezonuna hazır olmasını garantiler.
                </p>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {district.name}'de verdiğimiz tüm kombi tamir ve bakım hizmetlerinde <strong>işçilik garantisi</strong> uyguluyoruz. Orijinal ve OEM standartlarındaki yedek parçalarla yapılan onarımlar, güvenilir ve uzun ömürlü bir ısınma sistemi sağlar. İşe başlamadan önce kesin fiyat teklifi sunulur; sürpriz fatura yoktur.
                </p>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{district.name}'de Sunduğumuz Hizmetler</h3>
                <ul className="space-y-2 mb-6">
                  {["Kombi arıza tespiti ve onarımı", "Yıllık kombi bakımı", "Sıfır kombi montajı", "Petek temizleme", "Kalorifer sistemi servisi", "Doğalgaz tesisatı"].map(item => (
                    <li key={item} className="flex items-center gap-2.5 text-gray-600">
                      <CheckCircle className="w-4 h-4 text-orange-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>

                {neighborhoods.length > 0 && (
                  <>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{district.name} Kombi Servisi Verdiğimiz Mahalleler</h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {district.name} ilçesinin tüm mahallelerinde kombi tamir, bakım ve montaj hizmeti sunuyoruz. Bulunduğunuz mahallede en hızlı şekilde kapınıza geliyoruz.
                    </p>
                    <div className="flex flex-wrap gap-2" data-testid="neighborhood-list">
                      {neighborhoods.map(n => (
                        <span
                          key={n}
                          className="bg-gray-50 border border-gray-200 text-gray-700 text-sm px-3 py-1.5 rounded-lg font-medium"
                          data-testid={`neighborhood-${n}`}
                        >
                          {n} Kombi Servisi
                        </span>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="space-y-5">
              <div className="bg-orange-50 border border-orange-200 rounded-2xl p-6">
                <h3 className="font-bold text-gray-900 text-lg mb-4">Hemen İletişime Geçin</h3>
                <div className="space-y-4">
                  <a href="tel:02122126726" className="flex items-center gap-3 bg-orange-500 text-white rounded-xl p-4 font-semibold hover:bg-orange-600 transition-colors" data-testid="link-sidebar-phone">
                    <Phone className="w-5 h-5" />
                    <div>
                      <div className="text-xs opacity-80">Telefon ile Ara</div>
                      <div>0212 212 67 26</div>
                    </div>
                  </a>
                  <a href="https://wa.me/905323904547" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-green-500 text-white rounded-xl p-4 font-semibold hover:bg-green-600 transition-colors" data-testid="link-sidebar-whatsapp">
                    <MessageCircle className="w-5 h-5" />
                    <div>
                      <div className="text-xs opacity-80">WhatsApp ile Yaz</div>
                      <div>0532 390 45 47</div>
                    </div>
                  </a>
                </div>
                <div className="mt-4 flex items-center gap-2 text-sm text-orange-700 bg-orange-100 rounded-lg px-3 py-2">
                  <Clock className="w-4 h-4" />
                  <span>7/24 Acil Servis Hattı</span>
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6">
                <h3 className="font-bold text-gray-900 text-base mb-3">Hizmet Bölgemiz</h3>
                <div className="flex items-start gap-2 text-sm text-gray-600 mb-3">
                  <MapPin className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5" />
                  <span>{district.name} ve çevresindeki tüm mahalle ve sokaklarda hizmet veriyoruz.</span>
                </div>
                {neighborhoods.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {neighborhoods.map(n => {
                      const detail = neighborhoodDetails.find(d => d.name === n);
                      if (detail) {
                        return (
                          <Link key={n} href={`/${districtSlug}/${detail.slug}-kombi-servisi`} data-testid={`link-neighborhood-${detail.slug}`}>
                            <span className="bg-orange-50 border border-orange-200 text-orange-700 text-xs px-2.5 py-1 rounded-full font-medium hover:bg-orange-100 cursor-pointer transition-colors">
                              {n}
                            </span>
                          </Link>
                        );
                      }
                      return (
                        <span key={n} className="bg-orange-50 border border-orange-100 text-orange-700 text-xs px-2.5 py-1 rounded-full font-medium">
                          {n}
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Tüm Hizmetlerimiz</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map(service => (
              <ServiceCard key={service.slug} service={service} compact />
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-orange-50 border-y border-orange-100">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-3 text-center">{district.name} Kombi Servisi Nasıl Çalışır?</h2>
          <p className="text-gray-500 text-center mb-10 max-w-xl mx-auto">Tek bir aramayla sorununuzu çözmek için 3 adımda hizmetinizdeyiz.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { step: "1", title: "Bizi Arayın", desc: `0212 212 67 26 numaralı hattı arayın. ${district.name} bölgeniz için müsait teknisyenimiz bilgilendirilir.` },
              { step: "2", title: "Teknisyen Gelsin", desc: `En geç 2 saat içinde sertifikalı teknisyenimiz ${district.name} adresinize ulaşır, arızayı tespit eder ve fiyat teklifi sunar.` },
              { step: "3", title: "Sorun Çözülsün", desc: "Onay vermeniz durumunda tamir veya bakım aynı gün tamamlanır. İşçilik garantimiz ile gönül rahatlığıyla kullanmaya devam edin." },
            ].map(({ step, title, desc }) => (
              <div key={step} className="bg-white rounded-2xl p-6 shadow-sm border border-orange-100 text-center">
                <div className="w-12 h-12 bg-orange-500 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">{step}</div>
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Yakın İlçelerde de Hizmet Veriyoruz</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {nearbyDistricts.map(d => (
              <Link href={`/${d.slug}-kombi-servisi`} key={d.slug} data-testid={`link-nearby-${d.slug}`}>
                <div className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-center hover:bg-orange-50 hover:border-orange-300 cursor-pointer transition-all">
                  <span className="text-sm font-medium text-gray-700">{d.name} Kombi Servisi</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">{district.name} Kombi Servisi - Sıkça Sorulan Sorular</h2>
          <div className="max-w-3xl space-y-4">
            {districtFaqs.map((faq, i) => (
              <div key={i} className="bg-gray-50 border border-gray-200 rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-gradient-to-r from-orange-500 to-orange-600">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            {district.name}'de Kombi Arızası mı?
          </h2>
          <p className="text-orange-100 mb-6">Hemen arayın, en geç 2 saat içinde kapınızda olalım.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="tel:02122126726" data-testid="link-district-cta-phone">
              <Button size="lg" className="bg-white text-orange-600 font-bold gap-2.5 border-0 text-base px-8">
                <Phone className="w-5 h-5" />
                0212 212 67 26
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
