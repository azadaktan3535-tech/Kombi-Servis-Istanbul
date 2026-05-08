import { Link } from "wouter";
import { Phone, MessageCircle, MapPin, Clock, Flame, Mail } from "lucide-react";
import { districts } from "@/data/districts";
import { services } from "@/data/services";

export default function Footer() {
  const featuredDistricts = districts.slice(0, 16);

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 bg-orange-500 rounded-md flex items-center justify-center">
                <Flame className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-bold text-white text-base leading-tight">KombiServisi<span className="text-orange-400">34</span></div>
                <div className="text-xs text-gray-400 font-medium leading-tight">kombiservisi34.com</div>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              İstanbul'un tüm ilçelerinde 7/24 kombi servisi, bakım, tamir, montaj ve petek temizleme hizmetleri sunuyoruz.
            </p>
            <div className="space-y-3">
              <a href="tel:02122126726" className="flex items-center gap-2.5 text-sm hover:text-orange-400 transition-colors" data-testid="link-footer-phone">
                <Phone className="w-4 h-4 text-orange-400 flex-shrink-0" />
                <span>0212 212 67 26</span>
              </a>
              <a href="https://wa.me/905323904547" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-sm hover:text-green-400 transition-colors" data-testid="link-footer-whatsapp">
                <MessageCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                <span>0532 390 45 47</span>
              </a>
              <div className="flex items-center gap-2.5 text-sm">
                <Clock className="w-4 h-4 text-orange-400 flex-shrink-0" />
                <span>7/24 Acil Servis</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm">
                <MapPin className="w-4 h-4 text-orange-400 flex-shrink-0" />
                <span>İstanbul, Türkiye</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold text-base mb-4">Hizmetlerimiz</h3>
            <ul className="space-y-2">
              {services.map(s => (
                <li key={s.slug}>
                  <Link href={`/hizmet/${s.slug}`} data-testid={`link-footer-service-${s.slug}`}>
                    <span className="text-sm text-gray-400 hover:text-orange-400 transition-colors cursor-pointer">
                      {s.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-base mb-4">İlçe Servisleri (1)</h3>
            <ul className="space-y-2">
              {featuredDistricts.slice(0, 8).map(d => (
                <li key={d.slug}>
                  <Link href={`/${d.slug}-kombi-servisi`} data-testid={`link-footer-district-${d.slug}`}>
                    <span className="text-sm text-gray-400 hover:text-orange-400 transition-colors cursor-pointer">
                      {d.name} Kombi Servisi
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-base mb-4">İlçe Servisleri (2)</h3>
            <ul className="space-y-2">
              {featuredDistricts.slice(8, 16).map(d => (
                <li key={d.slug}>
                  <Link href={`/${d.slug}-kombi-servisi`} data-testid={`link-footer-district2-${d.slug}`}>
                    <span className="text-sm text-gray-400 hover:text-orange-400 transition-colors cursor-pointer">
                      {d.name} Kombi Servisi
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-gray-800 pb-6">
          <h3 className="text-white font-semibold text-sm mb-3">Kardeş Siteler</h3>
          <div className="flex flex-wrap gap-4">
            <a
              href="https://bahcelievlerkombiservis.com.tr/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-400 hover:text-orange-400 transition-colors"
              data-testid="link-sister-bahcelievler"
            >
              Bahçelievler Kombi Servis
            </a>
            <a
              href="https://sislikombiservis.com.tr/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-400 hover:text-orange-400 transition-colors"
              data-testid="link-sister-sisli"
            >
              Şişli Kombi Servis
            </a>
            <a
              href="https://besiktaskombiservis.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-400 hover:text-orange-400 transition-colors"
              data-testid="link-sister-besiktas"
            >
              Beşiktaş Kombi Servis
            </a>
            <a
              href="https://kombiarızakodu.com.tr/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-400 hover:text-orange-400 transition-colors"
              data-testid="link-sister-kombiarizakodu"
            >
              Kombi Arıza Kodu
            </a>
          </div>
        </div>

        <div className="pt-6 border-t border-gray-800">
          <p className="text-xs text-gray-600 text-center mb-4 leading-relaxed">
            KombiServisi34, özel teknik servis hizmeti vermektedir. Herhangi bir kombi markasının yetkili servisi değildir.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              © 2014 - {new Date().getFullYear()} KombiServisi34. Tüm hakları saklıdır.
            </p>
            <div className="flex flex-wrap gap-4 text-sm text-gray-500">
              <Link href="/hakkimizda"><span className="hover:text-orange-400 cursor-pointer transition-colors">Hakkımızda</span></Link>
              <Link href="/iletisim"><span className="hover:text-orange-400 cursor-pointer transition-colors">İletişim</span></Link>
              <Link href="/ilceler"><span className="hover:text-orange-400 cursor-pointer transition-colors">Tüm İlçeler</span></Link>
              <Link href="/gizlilik-politikasi"><span className="hover:text-orange-400 cursor-pointer transition-colors">Gizlilik Politikası</span></Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
