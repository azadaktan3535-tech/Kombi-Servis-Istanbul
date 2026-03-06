import { Wrench, Settings, Thermometer, Droplets, Shield, Zap, ClipboardCheck, Package } from "lucide-react";

export interface Service {
  slug: string;
  name: string;
  shortDesc: string;
  description: string;
  longDescription: string;
  icon: string;
  features: string[];
  metaDescription: string;
}

export const services: Service[] = [
  {
    slug: "kombi-tamiri",
    name: "Kombi Tamiri",
    shortDesc: "Her marka ve model kombi için hızlı arıza giderme.",
    description: "Kombinizdeki arızayı en kısa sürede tespit edip onarıyoruz.",
    longDescription: "Deneyimli teknisyenlerimiz Bosch, Vaillant, Baymak, Demirdöküm, Ariston, Buderus ve daha birçok marka kombide arıza tespiti ve onarım gerçekleştirmektedir. Isınmama, su ısıtmama, ateşleme sorunu, sensör arızası gibi tüm problemlerde hızlı çözüm sunuyoruz.",
    icon: "Wrench",
    features: ["Ateşleme arızası onarımı", "Sensör değişimi", "Fan motoru tamiri", "Devre kartı onarımı", "Gaz valfi değişimi", "Pompa tamiri"],
    metaDescription: "İstanbul kombi tamiri - Tüm marka ve model kombilerde arıza tespiti ve onarım. 7/24 acil servis hattı: 0212 212 67 26"
  },
  {
    slug: "kombi-bakimi",
    name: "Kombi Bakımı",
    shortDesc: "Yıllık periyodik bakımla kombinizte uzun ömürlü verimlilik.",
    description: "Düzenli bakım ile kombinizin ömrünü uzatın, yakıt tasarrufu sağlayın.",
    longDescription: "Yıllık periyodik kombi bakımı; ısı eşanjörü temizliği, brülör ayarı, gaz basıncı kontrolü, emniyet valfı testi, filtre temizliği ve genel sistem kontrolünü kapsar. Bakımlı bir kombi hem daha az arıza yapar hem de %15-20 daha verimli çalışır.",
    icon: "Settings",
    features: ["Isı eşanjörü temizliği", "Brülör ayarı", "Gaz basıncı kontrolü", "Emniyet valfı testi", "Filtre temizliği", "Sistem basıncı ayarı"],
    metaDescription: "İstanbul kombi bakımı - Periyodik kombi bakım hizmeti. Yıllık bakımla yakıt tasarrufu ve uzun ömür. 0212 212 67 26"
  },
  {
    slug: "kombi-montaji",
    name: "Kombi Montajı",
    shortDesc: "Sıfır kombi kurulum ve eski kombi söküm-montaj hizmetleri.",
    description: "Yeni kombi alımından kuruluma kadar tam hizmet.",
    longDescription: "Sıfır kombi montajı veya eski kombinin değiştirilmesi işlemlerini standartlara uygun şekilde gerçekleştiriyoruz. Bağlantı boruları, baca düzenlemesi, gaz bağlantısı ve ilk çalıştırma dahil eksiksiz kurulum yapıyoruz. Tüm büyük markalarla çalışıyoruz.",
    icon: "Package",
    features: ["Sıfır kombi kurulumu", "Eski kombi söküm", "Baca düzenlemesi", "Gaz bağlantısı", "İlk devreye alma", "Kullanım eğitimi"],
    metaDescription: "İstanbul kombi montajı - Sıfır kombi kurulum, eski kombi söküm ve montaj hizmetleri. Tüm markalar. 0212 212 67 26"
  },
  {
    slug: "petek-temizleme",
    name: "Petek Temizleme",
    shortDesc: "Pis ve tıkanan peteklerinizi temizleyerek ısıtma verimliliğini artırın.",
    description: "Kimyasal veya mekanik yöntemlerle petek temizleme.",
    longDescription: "Zamanla içinde kireç ve çamur biriken petekler ısıtma veriminizi düşürür. Kimyasal temizleme, basınçlı su ile yıkama veya ultrasonik temizleme yöntemleriyle peteklerinizi fabrika çıkışı gibi temizliyoruz. Isıtma masraflarınızı önemli ölçüde azaltır.",
    icon: "Droplets",
    features: ["Kimyasal temizleme", "Basınçlı su yıkama", "Kireç giderme", "Çamur temizleme", "Renk kontrolü", "Sızıntı testi"],
    metaDescription: "İstanbul petek temizleme - Kimyasal ve mekanik petek temizleme hizmeti. Isıtma verimliliğinizi artırın. 0212 212 67 26"
  },
  {
    slug: "kalorifer-sistemi",
    name: "Kalorifer Sistemi",
    shortDesc: "Merkezi ısıtma ve kalorifer sistemi kurulum ve onarımı.",
    description: "Kalorifer kazanı, boru hattı ve radyatör sistemleri için kapsamlı hizmet.",
    longDescription: "Merkezi ısıtma sistemleri, kalorifer kazanı onarımı ve bakımı, boru hattı yenileme, radyatör ekleme/çıkarma, genleşme tankı değişimi ve sistem balanslaması hizmetlerini profesyonel ekibimizle sunuyoruz.",
    icon: "Thermometer",
    features: ["Kalorifer kazanı bakımı", "Boru hattı tamiri", "Radyatör montajı", "Genleşme tankı", "Sistem balanslaması", "Pompa değişimi"],
    metaDescription: "İstanbul kalorifer sistemi servisi - Kalorifer kazanı onarım, bakım ve kurulum hizmetleri. 0212 212 67 26"
  },
  {
    slug: "dogalgaz-tesisati",
    name: "Doğalgaz Tesisatı",
    shortDesc: "Doğalgaz iç tesisat ve bağlantı işlemleri güvenle yapılır.",
    description: "Doğalgaz bağlantısı, iç tesisat ve güvenlik kontrolleri.",
    longDescription: "Lisanslı teknisyenlerimiz doğalgaz iç tesisat kurulumu, boru değişimi, gaz kaçak tespiti, sayaç önü bağlantısı ve kombi gaz bağlantı işlemlerini IGDAŞ standartlarına uygun olarak gerçekleştirmektedir.",
    icon: "Shield",
    features: ["İç tesisat kurulumu", "Boru hattı değişimi", "Gaz kaçak tespiti", "Sayaç önü bağlantısı", "Emniyet kontrolü", "IGDAŞ standartları"],
    metaDescription: "İstanbul doğalgaz tesisatı - Doğalgaz iç tesisat kurulum ve onarım. Lisanslı teknisyen. 0212 212 67 26"
  },
  {
    slug: "termosifon-servisi",
    name: "Termosifon Servisi",
    shortDesc: "Termosifon tamir, bakım ve değişim hizmetleri.",
    description: "Her marka termosifon için hızlı servis.",
    longDescription: "Elektrikli ve gazlı termosifon tamir, bakım ve değişim hizmetleri sunuyoruz. Rezistans değişimi, emniyet valfi tamiri, thermostat değişimi ve boyler temizliği başlıca hizmetlerimiz arasındadır.",
    icon: "Zap",
    features: ["Rezistans değişimi", "Thermostat tamiri", "Emniyet valfi", "Boyler temizliği", "Anode değişimi", "Sızdırmazlık kontrolü"],
    metaDescription: "İstanbul termosifon servisi - Elektrikli ve gazlı termosifon tamir ve bakım hizmetleri. 0212 212 67 26"
  },
  {
    slug: "ariza-tespiti",
    name: "Arıza Tespiti",
    shortDesc: "Gelişmiş ekipmanlarla hızlı ve doğru arıza tespiti.",
    description: "Dijital cihazlarla her türlü ısıtma sistemi arızasını tespit ediyoruz.",
    longDescription: "Modern dijital test ekipmanları ve boru kamerası ile kombi, kalorifer, doğalgaz tesisatı ve petek sistemlerindeki arızaları hızla tespit ediyoruz. Tespiti takiben ücretsiz fiyat teklifi sunuyoruz.",
    icon: "ClipboardCheck",
    features: ["Dijital arıza analizi", "Boru kamerası", "Gaz kaçak dedektörü", "Basınç testleri", "Ücretsiz keşif", "Detaylı rapor"],
    metaDescription: "İstanbul kombi arıza tespiti - Dijital ekipmanlarla hızlı ve doğru arıza tespiti. Ücretsiz keşif. 0212 212 67 26"
  }
];

export const getServiceBySlug = (slug: string): Service | undefined =>
  services.find(s => s.slug === slug);
