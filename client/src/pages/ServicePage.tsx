import { useParams } from "wouter";
import { Link } from "wouter";
import { Phone, MessageCircle, CheckCircle, Clock, ChevronRight, ArrowLeft, Wrench, Settings, Package, Droplets, Thermometer, Shield, ClipboardCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getServiceBySlug, services } from "@/data/services";
import { districts } from "@/data/districts";
import NotFound from "@/pages/not-found";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Wrench, Settings, Package, Droplets, Thermometer, Shield, ClipboardCheck
};

export default function ServicePage() {
  const params = useParams<{ slug: string }>();
  const service = getServiceBySlug(params.slug || "");

  if (!service) return <NotFound />;

  const Icon = iconMap[service.icon] || Wrench;
  const otherServices = services.filter(s => s.slug !== service.slug);

  return (
    <div>
      <title>{`${service.name} İstanbul - Profesyonel Servis | 0212 212 67 26`}</title>
      <meta name="description" content={service.metaDescription} />
      <meta property="og:title" content={`${service.name} İstanbul - Profesyonel Servis`} />
      <meta property="og:description" content={service.metaDescription} />
      <meta property="og:url" content={`https://kombiservisi34.com/hizmet/${service.slug}`} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="tr_TR" />
      <link rel="canonical" href={`https://kombiservisi34.com/hizmet/${service.slug}`} />
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Service",
        "name": service.name,
        "description": service.metaDescription,
        "provider": {
          "@type": "LocalBusiness",
          "name": "KombiServisi34",
          "telephone": "+902122126726",
          "url": "https://kombiservisi34.com"
        },
        "areaServed": { "@type": "City", "name": "İstanbul" },
        "url": `https://kombiservisi34.com/hizmet/${service.slug}`
      })}</script>
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Anasayfa", "item": "https://kombiservisi34.com/" },
          { "@type": "ListItem", "position": 2, "name": service.name, "item": `https://kombiservisi34.com/hizmet/${service.slug}` }
        ]
      })}</script>

      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-orange-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-72 h-72 bg-orange-400 rounded-full filter blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 py-16">
          <Link href="/">
            <span className="inline-flex items-center gap-1.5 text-gray-400 hover:text-white text-sm mb-6 cursor-pointer transition-colors" data-testid="link-back">
              <ArrowLeft className="w-4 h-4" />
              Anasayfa
            </span>
          </Link>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-orange-500/20 border border-orange-400/30 rounded-2xl flex items-center justify-center">
              <Icon className="w-8 h-8 text-orange-400" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-5">
            İstanbul <span className="text-orange-400">{service.name}</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl leading-relaxed mb-8">{service.description}</p>
          <div className="flex flex-wrap gap-4">
            <a href="tel:02122126726" data-testid="link-service-phone">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white font-bold gap-2.5 border-0 text-base px-7">
                <Phone className="w-5 h-5" />
                0212 212 67 26
              </Button>
            </a>
            <a href="https://wa.me/905323904547" target="_blank" rel="noopener noreferrer" data-testid="link-service-whatsapp">
              <Button size="lg" variant="outline" className="border-green-400/50 text-green-300 bg-green-500/10 font-bold gap-2.5 text-base px-7">
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </section>

      <section className="bg-orange-50 border-b border-orange-100 py-5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-gray-500 flex-wrap">
            <Link href="/"><span className="hover:text-orange-600 cursor-pointer">Anasayfa</span></Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-orange-600 font-medium">{service.name}</span>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-gray-900 mb-5">{service.name} Hakkında</h2>
              <p className="text-gray-600 leading-relaxed mb-6">{service.longDescription}</p>

              <h3 className="text-xl font-bold text-gray-900 mb-4">Hizmet Kapsamı</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {service.features.map((f, i) => (
                  <div key={i} className="flex items-center gap-2.5 bg-gray-50 rounded-lg p-3" data-testid={`feature-${i}`}>
                    <CheckCircle className="w-4 h-4 text-orange-500 flex-shrink-0" />
                    <span className="text-sm font-medium text-gray-700">{f}</span>
                  </div>
                ))}
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-4">İstanbul'un Tüm İlçelerinde Hizmet</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                İstanbul'un 39 ilçesinin tamamında {service.name} hizmetimizi sunuyoruz. Aşağıdan bulunduğunuz ilçeyi seçerek daha detaylı bilgi alabilirsiniz.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                {districts.slice(0, 16).map(d => (
                  <Link href={`/${d.slug}-kombi-servisi`} key={d.slug} data-testid={`link-service-district-${d.slug}`}>
                    <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-center hover:bg-orange-50 hover:border-orange-300 cursor-pointer transition-all">
                      <span className="text-xs font-medium text-gray-700">{d.name}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              <div className="bg-orange-50 border border-orange-200 rounded-2xl p-6">
                <h3 className="font-bold text-gray-900 text-lg mb-4">Hemen Servis Alın</h3>
                <div className="space-y-3">
                  <a href="tel:02122126726" className="flex items-center gap-3 bg-orange-500 text-white rounded-xl p-4 font-semibold hover:bg-orange-600 transition-colors" data-testid="link-service-sidebar-phone">
                    <Phone className="w-5 h-5" />
                    <div>
                      <div className="text-xs opacity-80">Telefon ile Ara</div>
                      <div>0212 212 67 26</div>
                    </div>
                  </a>
                  <a href="https://wa.me/905323904547" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-green-500 text-white rounded-xl p-4 font-semibold hover:bg-green-600 transition-colors" data-testid="link-service-sidebar-wa">
                    <MessageCircle className="w-5 h-5" />
                    <div>
                      <div className="text-xs opacity-80">WhatsApp ile Yaz</div>
                      <div>0532 390 45 47</div>
                    </div>
                  </a>
                </div>
                <div className="mt-4 flex items-center gap-2 text-sm text-orange-700 bg-orange-100 rounded-lg px-3 py-2">
                  <Clock className="w-4 h-4" />
                  <span>7/24 Acil Servis</span>
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Diğer Hizmetlerimiz</h3>
                <ul className="space-y-2">
                  {otherServices.map(s => (
                    <li key={s.slug}>
                      <Link href={`/hizmet/${s.slug}`} data-testid={`link-other-service-${s.slug}`}>
                        <span className="flex items-center gap-2 text-sm text-gray-600 hover:text-orange-600 cursor-pointer py-1.5 transition-colors">
                          <ChevronRight className="w-3.5 h-3.5 text-orange-400" />
                          {s.name}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gradient-to-r from-orange-500 to-orange-600">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">{service.name} için Hemen Arayın</h2>
          <p className="text-orange-100 mb-6">İstanbul'un tüm ilçelerinde aynı gün servis.</p>
          <a href="tel:02122126726" data-testid="link-service-cta">
            <Button size="lg" className="bg-white text-orange-600 font-bold gap-2.5 border-0 text-base px-8">
              <Phone className="w-5 h-5" />
              0212 212 67 26
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
}
