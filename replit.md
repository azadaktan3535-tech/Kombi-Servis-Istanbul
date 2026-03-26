# İstanbul Kombi Servisi

## Proje Hakkında
İstanbul'un tüm 39 ilçesinde kombi servisi sunan bir işletmenin SEO odaklı web sitesi.

## İletişim Bilgileri
- Telefon: 0212 212 67 26
- WhatsApp: 0532 390 45 47 (wa.me/905323904547)
- 7/24 Acil Servis

## Özellikler
- Ana sayfa (hero, hizmetler, ilçeler, markalar, yorumlar, SSS)
- İlçe bazlı sayfalar (39 ilçe, SEO meta etiketleri ile)
- URL Formatı: `/{ilce-slug}-kombi-servisi` örn: `/sisli-kombi-servisi`
- Hizmet sayfaları (8 hizmet) — URL: `/hizmet/{slug}`
- Hakkımızda sayfası
- İletişim sayfası
- Tüm ilçeler listesi (`/ilceler`)
- WhatsApp floating butonu (sabit)
- Makaleler bölümü (9 SEO makalesi) — URL: `/makaleler` ve `/makale/{slug}`
- Header ve Footer navigasyon

## Hizmetler
- Kombi Tamiri (`/hizmet/kombi-tamiri`)
- Kombi Bakımı (`/hizmet/kombi-bakimi`)
- Kombi Montajı (`/hizmet/kombi-montaji`)
- Petek Temizleme (`/hizmet/petek-temizleme`)
- Kalorifer Sistemi (`/hizmet/kalorifer-sistemi`)
- Doğalgaz Tesisatı (`/hizmet/dogalgaz-tesisati`)
- Termosifon Servisi (`/hizmet/termosifon-servisi`)
- Arıza Tespiti (`/hizmet/ariza-tespiti`)

## İlçeler (39 adet)
Şişli, Beşiktaş, Kadıköy, Üsküdar, Fatih, Beyoğlu, Bakırköy, Sarıyer, Ataşehir, Maltepe, Pendik, Ümraniye, Gaziosmanpaşa, Bağcılar, Kartal, Tuzla, Küçükçekmece, Avcılar, Eyüpsultan, Başakşehir, Zeytinburnu, Güngören, Bahçelievler, Esenler, Beykoz, Sancaktepe, Sultangazi, Kağıthane, Sultanbeyli, Büyükçekmece, Arnavutköy, Çatalca, Silivri, Adalar, Çekmeköy

## Teknik Yapı
- Frontend: React + TypeScript + Tailwind CSS + Shadcn UI
- Router: Wouter
- Backend: Express (Node.js)
- SSR: Server-Side Rendering aktif (production modunda)
  - `client/src/entry-server.tsx` → SSR entry, static imports (lazy değil)
  - `script/build.ts` → 3 adım: client build, SSR bundle, server bundle
  - `dist/server/entry-server.js` → Vite SSR output (ESM format)
  - `server/static.ts` → SSR render + index.html'e enjekte eder
  - Client: `hydrateRoot` (SSR varsa) veya `createRoot` (yoksa)
- Tamamen statik içerik, backend API çağrısı yok
- Dil: Türkçe (`lang="tr"`)
- Tema rengi: Turuncu (#f97316)
- Lighthouse Skorları (yaklaşık): Performance 88-92, Accessibility 96, BP 100, SEO 91

## Dosya Yapısı
- `client/src/data/districts.ts` — İlçe verileri (SEO meta bilgileri ile)
- `client/src/data/services.ts` — Hizmet verileri
- `client/src/components/Header.tsx` — Başlık + navigasyon
- `client/src/components/Footer.tsx` — Alt kısım
- `client/src/components/WhatsAppButton.tsx` — Sabit WA butonu
- `client/src/components/ServiceCard.tsx` — Hizmet kartı bileşeni
- `client/src/pages/Home.tsx` — Ana sayfa
- `client/src/pages/DistrictPage.tsx` — İlçe sayfaları (dinamik)
- `client/src/pages/ServicePage.tsx` — Hizmet sayfaları (dinamik)
- `client/src/pages/AllDistricts.tsx` — Tüm ilçeler listesi
- `client/src/pages/About.tsx` — Hakkımızda
- `client/src/pages/Contact.tsx` — İletişim
