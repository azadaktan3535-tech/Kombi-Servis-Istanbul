import { Link } from "wouter";
import { Phone, MessageCircle, CheckCircle, Award, Users, Clock, Shield, Star, ChevronRight, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";

const team = [
  { name: "Mustafa Yılmaz", role: "Kurucu & Baş Teknisyen", exp: "15 yıl deneyim" },
  { name: "Hasan Demir", role: "Kombi Uzmanı", exp: "12 yıl deneyim" },
  { name: "Emre Kaya", role: "Doğalgaz Tesisatçısı", exp: "10 yıl deneyim" },
  { name: "Tolga Şahin", role: "Petek & Isıtma Uzmanı", exp: "8 yıl deneyim" }
];

export default function About() {
  return (
    <div>
      <title>Hakkımızda - İstanbul Kombi Servisi | 0212 212 67 26</title>
      <meta name="description" content="İstanbul Kombi Servisi hakkında bilgi edinin. 15 yılı aşkın deneyimimiz, uzman teknisyen kadromuz ve İstanbul genelinde sunduğumuz 7/24 hizmetimiz." />

      <section className="bg-gradient-to-br from-gray-900 to-orange-950 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-5">
            <Link href="/"><span className="hover:text-white cursor-pointer">Anasayfa</span></Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">Hakkımızda</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-5">
            <span className="text-orange-400">Hakkımızda</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl">
            2009 yılından bu yana İstanbul'un tüm ilçelerinde güvenilir kombi servisi hizmetleri sunuyoruz.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200 rounded-full px-4 py-1.5 text-orange-600 text-sm font-medium mb-5">
                <Flame className="w-4 h-4" />
                15+ Yıllık Deneyim
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-5">İstanbul'un Güvenilir Kombi Servis Firması</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                2009 yılında kurulan firmamız, İstanbul'da kombi servisi alanında köklü bir deneyime sahiptir. Müşteri memnuniyetini ön planda tutarak, kaliteli ve güvenilir hizmet anlayışıyla hareket ediyoruz.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Deneyimli ve sertifikalı teknisyen kadromuzla Bosch, Vaillant, Baymak, Demirdöküm ve daha pek çok markada servis hizmeti sunuyoruz. İstanbul'un tüm 39 ilçesinde 7/24 hizmet ağımızla kış ortasında bile yanınızdayız.
              </p>
              <div className="space-y-3">
                {[
                  "Lisanslı ve sertifikalı teknisyenler",
                  "Orijinal yedek parça garantisi",
                  "Tüm marka ve modellere servis",
                  "Şeffaf fiyatlandırma, gizli ücret yok",
                  "İşe başlamadan fiyat teklifi"
                ].map(item => (
                  <div key={item} className="flex items-center gap-2.5">
                    <CheckCircle className="w-4 h-4 text-orange-500 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-5">
              {[
                { icon: Award, label: "Yıllık Deneyim", value: "15+" },
                { icon: Users, label: "Mutlu Müşteri", value: "10.000+" },
                { icon: Clock, label: "Ortalama Yanıt", value: "< 2 Saat" },
                { icon: Shield, label: "İşçilik Garantisi", value: "1 Yıl" }
              ].map(stat => (
                <div key={stat.label} className="bg-orange-50 border border-orange-100 rounded-2xl p-6 text-center" data-testid={`stat-about-${stat.label}`}>
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <stat.icon className="w-6 h-6 text-orange-500" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Uzman Ekibimiz</h2>
            <p className="text-gray-500">Deneyimli ve sertifikalı teknisyenlerimiz her zaman hizmetinizde.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-2xl p-6 text-center" data-testid={`card-team-${i}`}>
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-orange-600 font-bold text-xl">{member.name[0]}</span>
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-orange-500 text-sm font-medium mb-1">{member.role}</p>
                <p className="text-gray-500 text-xs">{member.exp}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Neden Bizi Seçmelisiniz?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Clock, title: "Hızlı Yanıt", desc: "Çağrı aldıktan sonra ortalama 2 saat içinde kapınızdayız. Acil durumlarda daha da hızlı yanıt veriyoruz." },
              { icon: Shield, title: "Güvenilir Hizmet", desc: "Tüm onarım ve bakım işlemlerinde 1 yıl işçilik garantisi sunuyoruz. Orijinal yedek parça kullanıyoruz." },
              { icon: Star, title: "Müşteri Memnuniyeti", desc: "10.000'den fazla mutlu müşterimiz var. Referanslarımız müşterilerimizin tavsiyesiyle oluşan bir güven ağı." }
            ].map((item, i) => (
              <div key={i} className="bg-gray-50 border border-gray-100 rounded-2xl p-7" data-testid={`card-why-${i}`}>
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-orange-500" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-gradient-to-r from-orange-500 to-orange-600">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Hemen İletişime Geçin</h2>
          <p className="text-orange-100 mb-6">7/24 kombi servis için bizi arayın.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="tel:02122126726" data-testid="link-about-phone">
              <Button size="lg" className="bg-white text-orange-600 font-bold gap-2.5 border-0 text-base px-8">
                <Phone className="w-5 h-5" />
                0212 212 67 26
              </Button>
            </a>
            <a href="https://wa.me/905323904547" target="_blank" rel="noopener noreferrer" data-testid="link-about-wa">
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
