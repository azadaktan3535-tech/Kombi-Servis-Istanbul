export interface NeighborhoodDetail {
  slug: string;
  name: string;
  districtSlug: string;
  districtName: string;
  metaDescription: string;
  intro: string;
  serviceContext: string;
  keywords: string;
}

const details: NeighborhoodDetail[] = [
  // ── ŞİŞLİ ──────────────────────────────────────────────────────────────
  {
    slug: "fulya",
    name: "Fulya",
    districtSlug: "sisli",
    districtName: "Şişli",
    metaDescription: "Fulya kombi servisi - Şişli Fulya'da kombi tamir, bakım ve montaj. 7/24 acil servis, aynı gün hizmet: 0212 212 67 26",
    intro: "Fulya, Şişli'nin Mecidiyeköy sınırında yer alan, yüksek katlı ofis ve konut projelerinin iç içe geçtiği dinamik bir mahalledir. Bölgedeki modern yapılarda merkezi ısıtma sistemleri yerini kombilere bırakmış olup yıllık bakım ihtiyacı oldukça yüksektir. Fulya'nın yoğun ulaşım ağı sayesinde teknisyenlerimiz mahalle içindeki her adrese en kısa sürede ulaşmaktadır.",
    serviceContext: "Fulya'da özellikle Bosch ve Vaillant marka kombiler yaygın olup eşanjör ve baskı kayıpları en sık karşılaşılan arızalar arasındadır.",
    keywords: "fulya kombi servisi, fulya kombi tamiri, fulya kombi bakımı, şişli fulya kombi"
  },
  {
    slug: "mecidiyekoy",
    name: "Mecidiyeköy",
    districtSlug: "sisli",
    districtName: "Şişli",
    metaDescription: "Mecidiyeköy kombi servisi - Kombi arıza, bakım ve tamir. Aynı gün servis garantisi: 0212 212 67 26",
    intro: "Mecidiyeköy, İstanbul'un en yoğun iş ve yaşam merkezlerinden biri olarak hem ofis kulelerini hem de kalabalık konut bloklarını bünyesinde barındırmaktadır. Bölgenin büyük çoğunluğunu oluşturan 1980-2000 yapımı apartmanlarda kombiler yoğun kullanım nedeniyle sık arıza yapmaktadır. Mecidiyeköy'ün merkezi konumu teknisyenlerimizin ilçenin dört bir yanından kolayca ulaşmasını sağlamaktadır.",
    serviceContext: "Mecidiyeköy'de bina yönetimlerine toplu bakım anlaşması seçeneğimiz mevcuttur; birden fazla bağımsız bölüm için özel fiyat sunulmaktadır.",
    keywords: "mecidiyeköy kombi servisi, mecidiyeköy kombi tamiri, mecidiyeköy kombi bakımı"
  },
  {
    slug: "nisantasi",
    name: "Nişantaşı",
    districtSlug: "sisli",
    districtName: "Şişli",
    metaDescription: "Nişantaşı kombi servisi - Lüks konut ve butik binalara özel kombi tamir, bakım. 7/24: 0212 212 67 26",
    intro: "Nişantaşı, İstanbul'un en prestijli yaşam bölgelerinden biri olup lüks butik konutlar ve bakımlı apartman binaları ile tanınmaktadır. Bu bölgede Buderus, Viessmann ve Junkers gibi üst segment marka kombiler tercih edilmekte; cihazların periyodik bakımına özellikle önem verilmektedir. Nişantaşı'nın sakin ve yerleşik yapısı, hizmet ekiplerimizin rahatlıkla park edip çalışmasına olanak tanımaktadır.",
    serviceContext: "Nişantaşı'nda üst segment kombi markalarına yönelik yedek parça stoğumuzu sürekli güncel tutmaktayız; Viessmann ve Buderus parçaları genellikle aynı gün temin edilebilmektedir.",
    keywords: "nişantaşı kombi servisi, nişantaşı kombi tamiri, nişantaşı kombi bakımı"
  },
  {
    slug: "harbiye",
    name: "Harbiye",
    districtSlug: "sisli",
    districtName: "Şişli",
    metaDescription: "Harbiye kombi servisi - Şişli Harbiye'de kombi arıza giderme, bakım ve montaj. Hemen arayın: 0212 212 67 26",
    intro: "Harbiye, Şişli ile Beşiktaş sınırında, İstanbul'un en işlek caddeleri üzerinde yer alan karma bir mahalledir. Bölgede oteller, kültür merkezi ve eski dönemden kalma konut binaları bir arada bulunmakta; bu yapılarda onlarca yıllık kombi sistemlerine sık müdahale gerekmektedir. Harbiye'deki yoğun trafik için alternatif güzergahları bilen teknisyenlerimiz randevu saatine sadık kalmaktadır.",
    serviceContext: "Harbiye'de eski tip bina tesisatlarında gaz basınç düşüklüğü kaynaklı arızalar sıkça görülmekte olup ilk müdahalede tesisatı da kontrol etmekteyiz.",
    keywords: "harbiye kombi servisi, harbiye kombi tamiri, harbiye kombi bakımı"
  },
  {
    slug: "bozkurt",
    name: "Bozkurt",
    districtSlug: "sisli",
    districtName: "Şişli",
    metaDescription: "Bozkurt kombi servisi - Şişli Bozkurt Mahallesi kombi tamir, bakım ve montaj hizmetleri. 0212 212 67 26",
    intro: "Bozkurt Mahallesi, Şişli'nin kuzey kesiminde yer alan, yoğun nüfuslu ve ağırlıklı olarak orta katlı konut binalarından oluşan bir bölgedir. Mahallede 1970-1990 yılları arasında inşa edilmiş ve yıllar içinde kalorifer sisteminden kombi sistemine dönüştürülmüş çok sayıda bina bulunmaktadır. Bu binalardaki dönüşüm tesisatları zaman içinde yenilenmesi gereken noktalara ulaşmakta, teknisyenlerimiz tesisat sorunlarını da birlikte çözmektedir.",
    serviceContext: "Bozkurt'ta eski dönüşüm tesisatlarındaki debi düşüklüğü ve pas sorunu için tesisat temizleme hizmetimiz de sunulmaktadır.",
    keywords: "bozkurt kombi servisi, şişli bozkurt kombi tamiri, bozkurt kombi bakımı"
  },
  {
    slug: "ferikoy",
    name: "Feriköy",
    districtSlug: "sisli",
    districtName: "Şişli",
    metaDescription: "Feriköy kombi servisi - Şişli Feriköy'de 7/24 kombi tamir ve bakım. Aynı gün servis: 0212 212 67 26",
    intro: "Feriköy, çeşitli toplulukların bir arada yaşadığı, sahici İstanbul mahallesi dokusunu koruyan tarihi bir bölgedir. Eski döneme ait konut stoğunun fazlalığı nedeniyle bölgedeki kombiler çoğunlukla bakım ve onarım açısından kritik yaşa ulaşmıştır. Feriköy'de uzun vadeli müşterilerimiz için öncelikli randevu sistemi uygulanmaktadır.",
    serviceContext: "Feriköy'de eski bina bacalarının duman çekişini olumsuz etkilediği durumlarda baca temizleme ve yönlendirme hizmetimiz de verilmektedir.",
    keywords: "feriköy kombi servisi, feriköy kombi tamiri, şişli feriköy kombi bakımı"
  },
  {
    slug: "osmanbey",
    name: "Osmanbey",
    districtSlug: "sisli",
    districtName: "Şişli",
    metaDescription: "Osmanbey kombi servisi - Osmanbey'de kombi arıza, bakım, tamir ve montaj. 7/24 servis: 0212 212 67 26",
    intro: "Osmanbey, tekstil ve moda sektörünün kalbinin attığı, ticari binaların yanı sıra çok sayıda konut apartmanını da barındıran canlı bir Şişli mahallesidir. Hem iş yerleri hem de konutlar için kombiye olan yüksek talep, bölgede düzenli bakım hizmetini vazgeçilmez kılmaktadır. Osmanbey'in yoğun gündüz trafiğini dikkate alarak sabah erken ve akşam saatlerinde randevu avantajı sunmaktayız.",
    serviceContext: "Osmanbey'deki ticari binalarda birden fazla kombi bulunan işyerleri için toplu bakım paketlerimizden yararlanabilirsiniz.",
    keywords: "osmanbey kombi servisi, osmanbey kombi tamiri, osmanbey kombi bakımı"
  },
  {
    slug: "tesvikiye",
    name: "Teşvikiye",
    districtSlug: "sisli",
    districtName: "Şişli",
    metaDescription: "Teşvikiye kombi servisi - Nişantaşı Teşvikiye bölgesinde kombi tamir ve bakım. Hızlı servis: 0212 212 67 26",
    intro: "Teşvikiye, Nişantaşı ile organik bütünlük oluşturan, sanat galerileri ve prestijli konutlarıyla tanınan bir Şişli mahallesidir. Bölgedeki yüksek gelirli konut stoğunda premium marka kombiler yaygın olup düzenli yıllık bakım kültürü yerleşmiştir. Teşvikiye'nin sakin sokak yapısı, teknisyenlerimizin araç park problemleri yaşamadan hızla müdahale etmesini kolaylaştırmaktadır.",
    serviceContext: "Teşvikiye'de yüksek katlı rezidans projelerindeki çok kombili sitelere yönelik yönetici mutabakatlı toplu servis anlaşmalarımız mevcuttur.",
    keywords: "teşvikiye kombi servisi, teşvikiye kombi tamiri, nişantaşı teşvikiye kombi"
  },

  // ── BEŞİKTAŞ ────────────────────────────────────────────────────────────
  {
    slug: "ortakoy",
    name: "Ortaköy",
    districtSlug: "besiktas",
    districtName: "Beşiktaş",
    metaDescription: "Ortaköy kombi servisi - Boğaz kıyısında kombi tamir, bakım ve montaj. 7/24 acil: 0212 212 67 26",
    intro: "Boğaz kıyısında cami ve köprü manzarasıyla ünlü Ortaköy, geleneksel konut dokusu ile modern yapıları bir arada barındırmaktadır. Boğaz'dan esen nemli rüzgarlar, özellikle baca çıkışlarının açık olduğu konutlarda kombi eşanjörlerinin hızla paslanmasına yol açmaktadır. Ortaköy'ün sahil şeridindeki yoğun turizm trafiğine karşın teknisyenlerimiz alternatif giriş güzergahlarını kullanarak zamanında hizmet vermektedir.",
    serviceContext: "Ortaköy'de denize yakın yapılarda eşanjör ve branşman borularında yoğun kireç ve korozyon görülmekte; kimyasal temizleme hizmetimiz bu sorunu etkin biçimde çözmektedir.",
    keywords: "ortaköy kombi servisi, ortaköy kombi tamiri, beşiktaş ortaköy kombi"
  },
  {
    slug: "bebek",
    name: "Bebek",
    districtSlug: "besiktas",
    districtName: "Beşiktaş",
    metaDescription: "Bebek kombi servisi - Lüks Bebek konutlarında kombi tamir, bakım ve montaj hizmetleri. 0212 212 67 26",
    intro: "Bebek, Boğaz'ın Avrupa yakasındaki en gözde yerleşim bölgelerinden biri olup villa ve lüks rezidanslarıyla prestijli bir yaşam alanı sunmaktadır. Bu bölgedeki konutlarda Viessmann, Junkers ve Buderus gibi premium Avrupa markası kombiler tercih edilmekte; teknik servis beklentileri de buna uygun yüksek standarttadır. Bebek'in vilaları için özel randevu sistemi ile esneklik ve gizlilik konusunda tam destek sağlıyoruz.",
    serviceContext: "Bebek villalarında çok bölgeli sistem (multi-zone) ve yerden ısıtma entegrasyon hizmetimiz de sunulmaktadır; kombinin havuz ve kalorifer devresiyle uyumlu çalışması sağlanmaktadır.",
    keywords: "bebek kombi servisi, bebek kombi tamiri, beşiktaş bebek kombi bakımı"
  },
  {
    slug: "levent",
    name: "Levent",
    districtSlug: "besiktas",
    districtName: "Beşiktaş",
    metaDescription: "Levent kombi servisi - İş merkezi ve konutlarda kombi tamir, bakım. Hızlı servis: 0212 212 67 26",
    intro: "Levent, İstanbul'un finans ve kurumsal dünyasının kalbi konumundaki modern gökdelenleri ve rezidanslarıyla öne çıkan bir Beşiktaş mahallesidir. Plaza binalarındaki ofis katlarında merkezi kombi sistemleri yaygın olup arıza durumunda iş sürekliliğini korumak için acil müdahale kritik önem taşımaktadır. Levent'teki yüksek yapılarda teknisyenlerimiz kat saatlerine ve bina güvenlik sistemlerine uyumlu çalışmaktadır.",
    serviceContext: "Levent'te kurumsal binaların çatı katı veya bodrum katı makine dairelerindeki merkezi sistem kombinlerine periyodik bakım sözleşmesi sunulmaktadır.",
    keywords: "levent kombi servisi, levent kombi tamiri, beşiktaş levent kombi bakımı"
  },
  {
    slug: "etiler",
    name: "Etiler",
    districtSlug: "besiktas",
    districtName: "Beşiktaş",
    metaDescription: "Etiler kombi servisi - Akmerkez çevresi konutlarda kombi tamir ve bakım. 7/24: 0212 212 67 26",
    intro: "Etiler, Akmerkez'in çevresinde konumlanan, üst gelir grubuna hitap eden lüks konutların yoğunlaştığı seçkin bir Beşiktaş mahallesidir. Bölgedeki konutlarda yerden ısıtma, çok bölgeli kalorifer ve kombi sistemlerinin bir arada kullanılması teknisyenler açısından uzmanlık gerektiren durumlar oluşturmaktadır. Etiler'de müşterilerimize sistemin tamamını değerlendiren kapsamlı teknik muayene hizmeti sunulmaktadır.",
    serviceContext: "Etiler'de yerden ısıtmalı kombilerin devre dengeleme ve basınç ayarı sorunlarına yönelik uzman teknisyen desteği sağlıyoruz.",
    keywords: "etiler kombi servisi, etiler kombi tamiri, beşiktaş etiler kombi bakımı"
  },
  {
    slug: "arnavutkoy-besiktas",
    name: "Arnavutköy",
    districtSlug: "besiktas",
    districtName: "Beşiktaş",
    metaDescription: "Arnavutköy kombi servisi - Tarihi Boğaz köyünde kombi tamir ve bakım. Acil servis: 0212 212 67 26",
    intro: "Beşiktaş'ın Arnavutköy mahallesi, Boğaz kıyısındaki ahşap yalıları ve tarihi yapılarıyla İstanbul'un tescilli en güzel semtlerinden birini oluşturmaktadır. Tarihi yapıların tescilli cepheleri nedeniyle baca ve tesisat değişimleri özel teknik bilgi gerektirmekte; alanında deneyimli teknisyenlerimiz bu konuda eksiksiz hizmet sunmaktadır. Arnavutköy sahil şeridinin eğimli sokaklarına hakim olan ekibimiz zamanında müdahale garantisi vermektedir.",
    serviceContext: "Arnavutköy'deki tarihi yapılarda tescil kısıtlamaları gözetilerek baca ve dış tesisat çalışmaları titizlikle planlanmaktadır.",
    keywords: "arnavutköy kombi servisi, arnavutköy beşiktaş kombi tamiri, tarihi arnavutköy kombi"
  },
  {
    slug: "gayrettepe",
    name: "Gayrettepe",
    districtSlug: "besiktas",
    districtName: "Beşiktaş",
    metaDescription: "Gayrettepe kombi servisi - Beşiktaş Gayrettepe'de kombi tamir, bakım ve montaj. 0212 212 67 26",
    intro: "Gayrettepe, Beşiktaş'ın ticaret ve konut sektörlerinin birbirine yakın konumlandığı, metro bağlantısıyla ulaşımı son derece kolay bir mahallesidir. Bölgedeki karma yapı stoku hem yeni hem de orta yaşlı kombi sistemlerini barındırmakta, teknisyenlerimiz her iki dönemin cihazlarına da hakimdir. Gayrettepe metrosunun yakınlığı, parçacı ve malzeme temininde de hız avantajı sağlamaktadır.",
    serviceContext: "Gayrettepe'deki plaza ve rezidanslarda yılda iki kez yapılan kış ve yaz bakımı paketi en çok tercih edilen hizmetimizdir.",
    keywords: "gayrettepe kombi servisi, gayrettepe kombi tamiri, beşiktaş gayrettepe kombi"
  },
  {
    slug: "balmumcu",
    name: "Balmumcu",
    districtSlug: "besiktas",
    districtName: "Beşiktaş",
    metaDescription: "Balmumcu kombi servisi - Beşiktaş Balmumcu'da kombi tamir ve bakım hizmetleri. 0212 212 67 26",
    intro: "Balmumcu, TRT binasının da bulunduğu, ticari ve konut kullanımının iç içe geçtiği stratejik konumdaki bir Beşiktaş mahallesidir. Hem küçük ölçekli işyerleri hem de konut binaları için sürekli çalışan kombi sistemleri hayati önem taşımaktadır. Balmumcu'nun E-5 otoyoluna yakınlığı, acil müdahalelerinde lojistik avantajı teknisyenlerimize sunmaktadır.",
    serviceContext: "Balmumcu'da işyeri kombinlerinde kısa süreli acil müdahale için iş saatleri içi öncelikli servis hizmetimiz mevcuttur.",
    keywords: "balmumcu kombi servisi, balmumcu kombi tamiri, beşiktaş balmumcu kombi"
  },

  // ── SARIYER ──────────────────────────────────────────────────────────────
  {
    slug: "maslak",
    name: "Maslak",
    districtSlug: "sariyer",
    districtName: "Sarıyer",
    metaDescription: "Maslak kombi servisi - Gökdelenler ve rezidanslarda kombi tamir, bakım. Acil servis: 0212 212 67 26",
    intro: "Maslak, İstanbul'un en hızlı büyüyen finans ve teknoloji merkezi konumunda olup onlarca gökdelen, rezidans kulesi ve kurumsal kampüsü barındırmaktadır. Bu yapıların mekanik tesisat sistemleri oldukça karmaşık olup çatı katı makine dairelerindeki endüstriyel kombilerin servisinde özelleşmiş deneyim gerekmektedir. Teknisyenlerimiz Maslak'ın büyük yapılarındaki bina yönetimleriyle koordineli çalışma konusunda deneyimlidir.",
    serviceContext: "Maslak plaza ve kulelerinde çok sayıda kombiden oluşan kaskad sistemlerin bakım ve balanslaması uzman ekibimiz tarafından gerçekleştirilmektedir.",
    keywords: "maslak kombi servisi, maslak kombi tamiri, sarıyer maslak kombi bakımı"
  },
  {
    slug: "tarabya",
    name: "Tarabya",
    districtSlug: "sariyer",
    districtName: "Sarıyer",
    metaDescription: "Tarabya kombi servisi - Boğaz kıyısı Tarabya'da kombi tamir ve bakım. 7/24: 0212 212 67 26",
    intro: "Tarabya, Boğaz kıyısındaki köklü balıkçı köyü kimliğini korurken lüks oteller ve konsolosluklarla çevrili prestijli bir Sarıyer yerleşim bölgesidir. Denize yakın konumdaki yapılarda tuz ve nem kaynaklı eşanjör korozyonu, diğer semtlere kıyasla daha erken ortaya çıkmaktadır. Tarabya'da ekibimiz kombi bakımlarında rutin olarak anti-korozif işlem ve baca muayenesi de uygulamaktadır.",
    serviceContext: "Tarabya'daki villa ve lüks dairelerde kondenzli kombi sistemlerinin yoğuşma suyu tahliyesi kontrolü bakım sürecimize dahildir.",
    keywords: "tarabya kombi servisi, tarabya kombi tamiri, sarıyer tarabya kombi bakımı"
  },
  {
    slug: "istinye",
    name: "İstinye",
    districtSlug: "sariyer",
    districtName: "Sarıyer",
    metaDescription: "İstinye kombi servisi - İstinye Park çevresi ve konutlarda kombi tamir, bakım. 0212 212 67 26",
    intro: "İstinye, İstinye Park AVM'nin çevresinde yükselen modern konut projeleri ve geleneksel Boğaz mahallesi dokusunu bir arada sunan Sarıyer'e bağlı köklü bir yerleşim bölgesidir. Bölgedeki yeni yapı stoğunda yüksek verimli kondenzli kombiler yaygınlaşmış olup bu sistemlerin servisinde özel eğitimli teknik personel gerekmektedir. İstinye'de teknisyenlerimiz yeni nesil kombi sistemlerinde yazılım tabanlı arıza teşhisi yapabilmektedir.",
    serviceContext: "İstinye'deki yeni konut projelerinde yerden ısıtma ve kombinin entegre çalışmasında ortaya çıkan uyumsuzluk sorunları uzman kadromuz tarafından çözülmektedir.",
    keywords: "istinye kombi servisi, istinye kombi tamiri, sarıyer istinye kombi bakımı"
  },
  {
    slug: "emirgan",
    name: "Emirgan",
    districtSlug: "sariyer",
    districtName: "Sarıyer",
    metaDescription: "Emirgan kombi servisi - Lale bahçesi ve korubaşındaki konutlarda kombi tamir, bakım. 0212 212 67 26",
    intro: "Emirgan, İstanbul'un eşsiz lale bahçeleri ve körubaşı manzarasıyla ünlü, ağaçlık arazi üzerinde inşa edilmiş villa ve yalıların yoğunlaştığı sakin bir Sarıyer mahallesindedir. Yeşil alan içindeki yapıların bodrum ve müştemilat bölümlerinde nem birikimi kombinlerin çalışma performansını düşürmektedir. Emirgan'ın eğimli ve dar yollarını çok iyi bilen teknisyenlerimiz her mevsim güvenle hizmet vermektedir.",
    serviceContext: "Emirgan'daki villa ve yalılarda nem kaynaklı eşanjör tıkanması ve baskı düşümü sorununa karşı yıllık önleyici bakım programı öneriyoruz.",
    keywords: "emirgan kombi servisi, emirgan kombi tamiri, sarıyer emirgan kombi bakımı"
  },
  {
    slug: "yenikos",
    name: "Yeniköy",
    districtSlug: "sariyer",
    districtName: "Sarıyer",
    metaDescription: "Yeniköy kombi servisi - Boğaz kıyısı Yeniköy'de kombi tamir ve bakım. 7/24 servis: 0212 212 67 26",
    intro: "Yeniköy, Boğaz kıyısındaki tarihi sahil evleri ve yalılarıyla İstanbul'un en güzel semtlerinden birini oluşturan Sarıyer'e bağlı köklü bir mahalledir. Tarihî yapılardaki doğalgaz tesisatı çoğunlukla eski dönemden kalmış olup kombiye bağlantı noktalarının revize edilmesi zaman zaman gerekmektedir. Yeniköy'de teknik ekibimiz tarihi yapılar için müdahale öncesinde tesisat değerlendirmesi yapmaktadır.",
    serviceContext: "Yeniköy yalılarında çift devre kombi sistemlerinin deniz suyu soğutma hatlarıyla girişimini önlemek için özel yalıtım kontrolü yapılmaktadır.",
    keywords: "yeniköy kombi servisi, yeniköy kombi tamiri, sarıyer yeniköy kombi bakımı"
  },
  {
    slug: "zekeriyakoy",
    name: "Zekeriyaköy",
    districtSlug: "sariyer",
    districtName: "Sarıyer",
    metaDescription: "Zekeriyaköy kombi servisi - Sarıyer Zekeriyaköy'de villa ve konutlarda kombi tamir, bakım. 0212 212 67 26",
    intro: "Zekeriyaköy, İstanbul'un kuzeyinde Belgrad Ormanı eteklerinde konumlanan, yazlık villalar ve gated community projelerinin yoğunlaştığı sakin bir Sarıyer yerleşim bölgesidir. Ormanlık alanda yer alan villalarda nemli hava ve düşük kış sıcaklıkları, kombi sistemlerini daha fazla zorlamakta ve kış öncesi bakımı kritik hale getirmektedir. Zekeriyaköy'de site yönetimleriyle koordineli çalışarak site sakinlerine toplu bakım avantajı sunuyoruz.",
    serviceContext: "Zekeriyaköy'deki villa sitelerinde kış öncesi (Ekim) toplu kombi bakımı için site yönetimiyle özel indirim anlaşması yapılabilmektedir.",
    keywords: "zekeriyaköy kombi servisi, zekeriyaköy kombi tamiri, sarıyer zekeriyaköy kombi"
  },
  {
    slug: "bahcekoy",
    name: "Bahçeköy",
    districtSlug: "sariyer",
    districtName: "Sarıyer",
    metaDescription: "Bahçeköy kombi servisi - Belgrad Ormanı girişinde kombi tamir ve bakım. Servis: 0212 212 67 26",
    intro: "Bahçeköy, Belgrad Ormanı'nın kuzey girişinde yer alan, kır yaşamı ile şehrin sunduğu konforu bir arada arayan sakinlerin tercih ettiği yeşil bir Sarıyer mahallesidir. Orman yakınındaki yapılarda nem ve yoğuşma sorunları kombilerde standart kentsel alanlara kıyasla daha erken kendini göstermektedir. Bahçeköy'de teknisyenlerimiz hava koşullarından bağımsız olarak kararlı ulaşım planıyla 7/24 hizmet vermektedir.",
    serviceContext: "Bahçeköy'de orman yakınındaki konutlarda nem kaynaklı eşanjör ve baca arızaları için kapsamlı bakım programı öneriyoruz.",
    keywords: "bahçeköy kombi servisi, bahçeköy kombi tamiri, sarıyer bahçeköy kombi"
  },

  // ── KAĞITHANE ───────────────────────────────────────────────────────────
  {
    slug: "caglayan",
    name: "Çağlayan",
    districtSlug: "kagithane",
    districtName: "Kağıthane",
    metaDescription: "Çağlayan kombi servisi - İstanbul Adalet Sarayı çevresinde kombi tamir ve bakım. 0212 212 67 26",
    intro: "Çağlayan, İstanbul Adalet Sarayı'nın konumuyla ilçenin en tanınan mahallesi olup çok katlı konut binaları ve ticari alanları bir arada barındırmaktadır. Bölgedeki yoğun nüfus ve yüksek katlı yapı stoku, kombi servis talebini sürekli yüksek tutmaktadır. Çağlayan'da öncelikli müşterilerimiz için aynı gün servis garantimiz mevcuttur.",
    serviceContext: "Çağlayan'daki çok katlı binalarda alt ve üst katlardaki basınç dengesizliğinden kaynaklanan ısınma verimsizliğini gidermek için sistem balans ayarı yapılmaktadır.",
    keywords: "çağlayan kombi servisi, çağlayan kombi tamiri, kağıthane çağlayan kombi"
  },
  {
    slug: "seyrantepe",
    name: "Seyrantepe",
    districtSlug: "kagithane",
    districtName: "Kağıthane",
    metaDescription: "Seyrantepe kombi servisi - Kağıthane Seyrantepe'de kombi tamir ve bakım. 7/24: 0212 212 67 26",
    intro: "Seyrantepe, Vodafone Park Stadyumu'na yakınlığı ve son yıllarda hız kazanan kentsel dönüşüm projeleriyle Kağıthane'nin en dinamik mahallelerinden biri haline gelmiştir. Kentsel dönüşümle yenilenen binalarda kurulan yeni kombi sistemlerinde garanti kapsamındaki arızaların tespiti ve yerli yedek parça temini konusunda tam destek sunulmaktadır. Seyrantepe'deki inşaat yoğunluğuna karşın teknisyenlerimiz şantiye güzergahlarını dikkate alarak zamanında ulaşım sağlamaktadır.",
    serviceContext: "Seyrantepe'de kentsel dönüşüm kapsamında kurulan yeni kombilerde devreye alma ve ilk yıl bakım hizmeti öncelikli olarak sunulmaktadır.",
    keywords: "seyrantepe kombi servisi, seyrantepe kombi tamiri, kağıthane seyrantepe kombi"
  },
  {
    slug: "hamidiye-kagithane",
    name: "Hamidiye",
    districtSlug: "kagithane",
    districtName: "Kağıthane",
    metaDescription: "Hamidiye kombi servisi - Kağıthane Hamidiye Mahallesi'nde kombi tamir, bakım. 0212 212 67 26",
    intro: "Hamidiye, Kağıthane ilçesinin merkezi mahallelerinden biri olup hem köklü aile konutlarını hem de son yıllarda yükselen modern yapıları bünyesinde barındırmaktadır. Mahallede iki farklı dönemin kombi anlayışı bir arada görülmekte; eski münferit kombilerden yeni çift devre sistemlere geçişte yol gösterici danışmanlık hizmeti sunulmaktadır. Hamidiye'de teknisyenlerimiz hem klasik hem de modern kombi modellerine eşit hakimiyetle müdahale etmektedir.",
    serviceContext: "Hamidiye'de eski kombi sahiplerine uygun maliyetli yenileme seçenekleri sunarak enerji verimliliğini artırma konusunda tavsiyede bulunuyoruz.",
    keywords: "hamidiye kombi servisi, kağıthane hamidiye kombi tamiri, hamidiye kombi bakımı"
  },
  {
    slug: "nurtepe-kagithane",
    name: "Nurtepe",
    districtSlug: "kagithane",
    districtName: "Kağıthane",
    metaDescription: "Nurtepe kombi servisi - Kağıthane Nurtepe'de 7/24 kombi tamir ve bakım hizmetleri. 0212 212 67 26",
    intro: "Nurtepe, Kağıthane'nin kuzey yamaçlarında yer alan, geniş konut alanlarıyla sıkışık kentsel dokunun birbiriyle buluştuğu hareketli bir mahalledir. Yamaca kurulu yapılarda doğalgaz hattının yeterli baskıda ulaşması zaman zaman sorun çıkarabilmekte, bu durum kombinin tam verimle çalışmasını olumsuz etkilemektedir. Nurtepe'de hizmet başlamadan önce gaz basınç ölçümünü rutin olarak gerçekleştirmekteyiz.",
    serviceContext: "Nurtepe'de eğimli arazi nedeniyle oluşan gaz basınç sorunlarına yönelik basınç regülatörü kurulumu ve ayar hizmetimiz de bulunmaktadır.",
    keywords: "nurtepe kombi servisi, nurtepe kombi tamiri, kağıthane nurtepe kombi"
  },
  {
    slug: "talatpasa-kagithane",
    name: "Talatpaşa",
    districtSlug: "kagithane",
    districtName: "Kağıthane",
    metaDescription: "Talatpaşa kombi servisi - Kağıthane Talatpaşa Caddesi bölgesinde kombi tamir ve bakım. 0212 212 67 26",
    intro: "Talatpaşa, Kağıthane'nin ana arterlerinden birinin kenarında uzanan, ticaret ve konutun iç içe geçtiği ana cadde mahallesidir. Caddedeki yoğun araç trafiği ve egzoz kaynaklı dış hava kirliliği, baca çıkışları cepheye yakın olan kombileri olumsuz etkileyebilmektedir. Teknisyenlerimiz Talatpaşa'da baca yönlendirme sorunlarını da değerlendiren kapsamlı bir kontrol listesi uygulayarak hizmet vermektedir.",
    serviceContext: "Talatpaşa Caddesi boyunca yüksek katlı binalarda çatı bacası mesafesinin standart dışı olduğu durumlarda uzatma baca çözümleri sunuyoruz.",
    keywords: "talatpaşa kombi servisi, kağıthane talatpaşa kombi tamiri, talatpaşa kombi bakımı"
  },
  {
    slug: "yahya-kemal-kagithane",
    name: "Yahya Kemal",
    districtSlug: "kagithane",
    districtName: "Kağıthane",
    metaDescription: "Yahya Kemal kombi servisi - Kağıthane Yahya Kemal Mahallesi'nde kombi tamir, bakım. 0212 212 67 26",
    intro: "Yahya Kemal Mahallesi, ünlü Türk şairine adanmış bir Kağıthane semti olup genellikle orta ölçekli aile konutlarından oluşmaktadır. Mahalle sakinlerinin büyük bölümü uzun süredir aynı konutta ikamet ettiğinden kombiler belirli yaşa ulaşmış ve düzenli bakım ihtiyacı artmaktadır. Yahya Kemal Mahallesi'nde sakinlere yönelik yıllık bakım hatırlatma programı sunuyoruz.",
    serviceContext: "Yahya Kemal'de 10 yaşını geçen kombiler için kapsamlı teknik muayene ve yenileme danışmanlığı hizmeti verilmektedir.",
    keywords: "yahya kemal kombi servisi, kağıthane yahya kemal kombi tamiri, yahya kemal kombi bakımı"
  },

  // ── BEYOĞLU ─────────────────────────────────────────────────────────────
  {
    slug: "cihangir",
    name: "Cihangir",
    districtSlug: "beyoglu",
    districtName: "Beyoğlu",
    metaDescription: "Cihangir kombi servisi - Sanatçılar mahallesinde kombi tamir, bakım ve montaj. 7/24: 0212 212 67 26",
    intro: "Cihangir, galerileri, sanatçıları ve kafeleriyle İstanbul'un en özgün mahallelerinden biri olup yüzyıllık tarihi apartmanlarda yaşamın sürdüğü eşsiz bir dokuya sahiptir. Bu eski yapılarda doğalgaz tesisatı sınırlı kapasitede kalmakta; kombilerin verimli çalışması için özelleşmiş teknik yaklaşım gerekmektedir. Cihangir'in dik ve dar sokaklarına alışkın teknisyenlerimiz yaya ulaşımıyla bile müdahale yapabilmektedir.",
    serviceContext: "Cihangir'deki tarihi apartmanlarda baca sistemleri standart dışı olabilmekte; uygun çözüm için baca muayenesi ve uzatma baca tesisi hizmetimiz sunulmaktadır.",
    keywords: "cihangir kombi servisi, cihangir kombi tamiri, beyoğlu cihangir kombi bakımı"
  },
  {
    slug: "galata",
    name: "Galata",
    districtSlug: "beyoglu",
    districtName: "Beyoğlu",
    metaDescription: "Galata kombi servisi - Galata Kulesi çevresinde kombi tamir ve bakım. 7/24 servis: 0212 212 67 26",
    intro: "Galata, Cenevizlilerden kalma tarihi kulesi ve dönüşüm geçiren yüzyıllık yapılarıyla Beyoğlu'nun en köklü semtlerinden birini oluşturmaktadır. Bölgedeki binaların önemli bir kısmı restore edilmekte olup bu süreçte doğalgaz altyapısının yenilenmesi ve yeni kombi sistemleri kurulması gündeme gelmektedir. Galata'nın tarihi yapılarında restorasyon ekipleriyle uyumlu çalışarak kombi montajı ve tesisat işleri gerçekleştirilmektedir.",
    serviceContext: "Galata'da restorasyon kapsamındaki binalara kombi seçiminden devreye almaya kadar uçtan uca proje desteği sunulmaktadır.",
    keywords: "galata kombi servisi, galata kombi tamiri, beyoğlu galata kombi bakımı"
  },
  {
    slug: "taksim",
    name: "Taksim",
    districtSlug: "beyoglu",
    districtName: "Beyoğlu",
    metaDescription: "Taksim kombi servisi - Taksim ve İstiklal Caddesi bölgesinde kombi tamir, bakım. 0212 212 67 26",
    intro: "Taksim, İstanbul'un kalbinde yer alan yoğun turistik ve ticari yapısıyla birlikte geride kalan konut binalarında da önemli bir kombi servisi talebi doğurmaktadır. Merkezi konumun getirdiği yüksek konut kira değerleri, binaların bakımını cazip kılmakta; mülk sahipleri kombilerini işlevsel tutmaya özen göstermektedir. Taksim'deki yoğun pedestrian trafiği nedeniyle teknisyenlerimiz araç dışı yöntemlerle de hızlı müdahale gerçekleştirebilmektedir.",
    serviceContext: "Taksim çevresindeki pansiyon ve apart dairelerde çift devre kombi sistemi kurulumu ve kapasitelendirme danışmanlığı sunulmaktadır.",
    keywords: "taksim kombi servisi, taksim kombi tamiri, beyoğlu taksim kombi bakımı"
  },
  {
    slug: "asmalimescit",
    name: "Asmalımescit",
    districtSlug: "beyoglu",
    districtName: "Beyoğlu",
    metaDescription: "Asmalımescit kombi servisi - Beyoğlu Asmalımescit'te kombi tamir ve bakım. 0212 212 67 26",
    intro: "Asmalımescit, İstiklal Caddesi'nin hareketli ortamıyla küçük lokanta ve sanat mekanlarının iç içe geçtiği, gece hayatıyla ünlü Beyoğlu'nun özgün mahallesidir. Bölgedeki tarihi binaların büyük çoğunluğu depreme dayanıklılık çalışmaları kapsamında güçlendirilmekte; bu süreçte doğalgaz ve kombi sistemleri yenilenmektedir. Asmalımescit'in taş döşemeli daracık sokaklarında yıllarca deneyim kazanmış ekibimiz müdahale süresini minimum düzeyde tutmaktadır.",
    serviceContext: "Asmalımescit'te bodrum ve yarı-bodrum kattaki işyeri kombilerinde yeterli hava girişi sağlanması ve CO güvenliğine özel önem verilmektedir.",
    keywords: "asmalımescit kombi servisi, asmalımescit kombi tamiri, beyoğlu asmalımescit kombi"
  },
  {
    slug: "kasimpasa",
    name: "Kasımpaşa",
    districtSlug: "beyoglu",
    districtName: "Beyoğlu",
    metaDescription: "Kasımpaşa kombi servisi - Beyoğlu Kasımpaşa'da 7/24 kombi tamir, bakım ve montaj. 0212 212 67 26",
    intro: "Kasımpaşa, tarihi tersane mirasıyla dönüşüm sürecindeki Beyoğlu'nun önemli bir mahallesidir; eski tersane işçilerinin yaşadığı konutlardan modern yapılara uzanan geniş bir konut yelpazesi sunmaktadır. Tersane çevresindeki yenileme projeleriyle birlikte yüzlerce bağımsız birimde kombi montajı ve tesisat altyapısı kurulumu gerçekleştirilmektedir. Teknisyenlerimiz Kasımpaşa'nın kentsel dönüşüm bölgelerinde inşaat aşamasında bile montaj hizmeti vermektedir.",
    serviceContext: "Kasımpaşa'da yeni yapılan binalarda kombi devreye alma ve test işlemleri anahtar teslim hizmetimizin bir parçasıdır.",
    keywords: "kasımpaşa kombi servisi, kasımpaşa kombi tamiri, beyoğlu kasımpaşa kombi"
  },
  {
    slug: "piyalepasa",
    name: "Piyalepaşa",
    districtSlug: "beyoglu",
    districtName: "Beyoğlu",
    metaDescription: "Piyalepaşa kombi servisi - Beyoğlu Piyalepaşa'da kombi tamir ve bakım hizmetleri. 0212 212 67 26",
    intro: "Piyalepaşa, Beyoğlu'nun kuzey kesiminde yer alan, yoğun konut dokusunun arasında ticari birimlerle beraber şekillenmiş köklü bir mahalledir. Bölgede on yılı aşan kombi kullanım süreleri nedeniyle ısı eşanjörü ve genleşme tankı arızaları en sık karşılaşılan sorunların başında gelmektedir. Piyalepaşa'da teknisyenlerimiz arıza öncesi riskleri değerlendiren önleyici servis yaklaşımıyla hizmet vermektedir.",
    serviceContext: "Piyalepaşa'daki konutlarda iç basınç düşümü ve büyüme tankı sorunları için hızlı parça değişim kapasitemiz aynı gün çözüm sağlamaktadır.",
    keywords: "piyalepaşa kombi servisi, piyalepaşa kombi tamiri, beyoğlu piyalepaşa kombi"
  },

  // ── FATİH ────────────────────────────────────────────────────────────────
  {
    slug: "sultanahmet",
    name: "Sultanahmet",
    districtSlug: "fatih",
    districtName: "Fatih",
    metaDescription: "Sultanahmet kombi servisi - Tarihi yarımadada kombi tamir ve bakım hizmetleri. 7/24: 0212 212 67 26",
    intro: "Sultanahmet, Ayasofya ve Mavi Cami'nin gölgesinde yüzyıllık yapıların korunaklı bir arada yaşadığı, İstanbul'un kalbi sayılan tarihi yarımada mahallesidir. Tescilli tarihi yapıların yoğunluğu, doğalgaz tesisatı değişikliklerinde özel izin ve deneyimli teknik yaklaşım gerektirmektedir. Sultanahmet'teki apart oteller ve özel konutlara hizmet eden teknisyenlerimiz tarihi yapı kısıtlamalarına tam hakimdir.",
    serviceContext: "Sultanahmet'te tescilli yapılarda baca ve tesisat değişikliklerinde gerekli yasal süreçler konusunda rehberlik hizmetimiz de sunulmaktadır.",
    keywords: "sultanahmet kombi servisi, sultanahmet kombi tamiri, fatih sultanahmet kombi"
  },
  {
    slug: "carsamba",
    name: "Çarşamba",
    districtSlug: "fatih",
    districtName: "Fatih",
    metaDescription: "Çarşamba kombi servisi - Fatih Çarşamba'da kombi tamir, bakım ve montaj. 7/24: 0212 212 67 26",
    intro: "Çarşamba, Fatih Camii'nin çevresinde konumlanan, geleneksel İstanbul mahallesi dokusunu en saf haliyle koruyan yoğun nüfuslu bir bölgedir. Mahallede genellikle uzun süredir ikamet eden aileler bulunmakta; bu ailelerin kullandığı eski kombi sistemleri periyodik bakım ve yenileme ihtiyacı duymaktadır. Çarşamba'da Cuma günleri dahil her gün düzenli servis hizmetimiz kesintisizdir.",
    serviceContext: "Çarşamba'da kullanıcı alışkanlıkları açısından kombi programlama ve termostat ayarı konusunda da ücretsiz kullanım danışmanlığı verilmektedir.",
    keywords: "çarşamba kombi servisi, çarşamba kombi tamiri, fatih çarşamba kombi bakımı"
  },
  {
    slug: "samatya",
    name: "Samatya",
    districtSlug: "fatih",
    districtName: "Fatih",
    metaDescription: "Samatya kombi servisi - Fatih Samatya'da kombi tamir ve bakım hizmetleri. 0212 212 67 26",
    intro: "Samatya, Bizans döneminden bu yana yerleşim yeri olan, Marmara kıyısına yakın Fatih'in tarihi mahallelerinden biridir. Denize yakın konumun getirdiği nemli iklim, mahallede özellikle bodrum katlı kombi kurulumlarında yoğuşma ve paslanma sorununu ön plana çıkarmaktadır. Samatya'daki eski yapılarda baca sistemi yenilemesini de kapsayan kapsamlı servis sunulmaktadır.",
    serviceContext: "Samatya'da denize sıfır yapılardaki kombilerde Marmara Denizi'nden gelen nem etkisiyle oluşan baca korozyonunu önleyici anti-korozif kaplama uygulanmaktadır.",
    keywords: "samatya kombi servisi, samatya kombi tamiri, fatih samatya kombi bakımı"
  },
  {
    slug: "capa",
    name: "Çapa",
    districtSlug: "fatih",
    districtName: "Fatih",
    metaDescription: "Çapa kombi servisi - İstanbul Üniversitesi Tıp Fakültesi çevresinde kombi tamir, bakım. 0212 212 67 26",
    intro: "Çapa, İstanbul Üniversitesi Cerrahpaşa Tıp Fakültesi Hastanesi'nin çevresinde şekillenen, öğrenci ve sağlık çalışanları başta olmak üzere geniş bir kitleye ev sahipliği yapan Fatih mahallesidir. Kiracı nüfusunun yoğun olduğu bölgede kombiler yoğun kullanım ve bakımsızlık nedeniyle hızla aşınmakta; mülk sahipleri hızlı tamir talebinde bulunmaktadır. Çapa'da acil müdahale süremiz ilçe içinde ortalama 90 dakikadır.",
    serviceContext: "Çapa'da kiracı değişimlerinde ev teslimi öncesi kombi muayenesi ve sertifikasyon hizmetimiz mülk sahiplerine yönelik özel bir seçenek olarak sunulmaktadır.",
    keywords: "çapa kombi servisi, çapa kombi tamiri, fatih çapa kombi bakımı"
  },
  {
    slug: "karagumruk",
    name: "Karagümrük",
    districtSlug: "fatih",
    districtName: "Fatih",
    metaDescription: "Karagümrük kombi servisi - Fatih Karagümrük'te kombi tamir ve bakım. 7/24: 0212 212 67 26",
    intro: "Karagümrük, ünlü futbol takımının kadim yuvası olan, Fatih'in yerel yaşamın en yoğun olduğu, köklü ve canlı bir mahallesidir. Mahalledeki çok katlı eski konut yapılarında kalorifer sisteminden bireysel kombiye geçiş sürecinin devam ettiği görülmekte; dönüşüm işlemlerinde komple tesisat revizyonu da yapılmaktadır. Karagümrük'te teknisyenlerimiz dönüşüm projelerinde ön keşif ve maliyet tahmini ile süreci yönetmektedir.",
    serviceContext: "Karagümrük'te kalorifer sisteminden kombiye geçiş projelerinde hesaplı anahtar teslim çözüm sunulmaktadır.",
    keywords: "karagümrük kombi servisi, karagümrük kombi tamiri, fatih karagümrük kombi"
  },
  {
    slug: "cerrahpasa",
    name: "Cerrahpaşa",
    districtSlug: "fatih",
    districtName: "Fatih",
    metaDescription: "Cerrahpaşa kombi servisi - Fatih Cerrahpaşa'da kombi tamir, bakım ve montaj. 0212 212 67 26",
    intro: "Cerrahpaşa, Türkiye'nin en köklü tıp fakültelerinden birine ev sahipliği yaparken çevresinde yoğun konut kullanımının da sürdüğü Fatih'in merkezi mahallelerinden biridir. Hastane çevresindeki apartman bloklarında yüksek kullanım yoğunluğu kombilerin erken yorulmasına yol açmakta; acil müdahaleler zaman zaman gece saatlerini de kapsamaktadır. Cerrahpaşa'da gece servis talebine yanıt veren 7/24 ekibimiz her zaman hazır durumdadır.",
    serviceContext: "Cerrahpaşa'da hasta yakınlarına yönelik kısa süreli kiralık konutlardaki kombilerin hızlı onarımına özel akşam ve hafta sonu randevusu sunulmaktadır.",
    keywords: "cerrahpaşa kombi servisi, cerrahpaşa kombi tamiri, fatih cerrahpaşa kombi"
  },
  {
    slug: "yedikule",
    name: "Yedikule",
    districtSlug: "fatih",
    districtName: "Fatih",
    metaDescription: "Yedikule kombi servisi - Tarihi Bizans surları yakınında kombi tamir ve bakım. 0212 212 67 26",
    intro: "Yedikule, Bizans döneminden kalma muhteşem surların gölgesinde Marmara Denizi kıyısına yakın konumlanan, Fatih'in en tarihi ve sessiz mahallelerinden biridir. Tarihi surlara yakın yapılardaki yüksek nem değerleri, özellikle kış aylarında kombilerin kondens sorunuyla karşılaşma ihtimalini artırmaktadır. Yedikule'de hem konut hem de küçük ölçekli ticari kullanıcılara esnek randevu imkanı sunulmaktadır.",
    serviceContext: "Yedikule'de Marmara cephesindeki yapılardaki yüksek nem ortamı için rutin baca ve branşman kontrolü bakım paketimize dahildir.",
    keywords: "yedikule kombi servisi, yedikule kombi tamiri, fatih yedikule kombi bakımı"
  },

  // ── BAKIRKÖY ─────────────────────────────────────────────────────────────
  {
    slug: "florya",
    name: "Florya",
    districtSlug: "bakirkoy",
    districtName: "Bakırköy",
    metaDescription: "Florya kombi servisi - Sahil villaları ve konutlarda kombi tamir, bakım. 7/24: 0212 212 67 26",
    intro: "Florya, İstanbul'un Avrupa yakasındaki Marmara kıyısında konumlanan, sahil villaları ve yeşil alanlara yakın konutlarıyla seçkin bir Bakırköy mahallesidir. Denize sıfır konumdaki villa ve apartmanlarda tuzlu deniz havası eşanjör ve baca sistemlerini standart iç semtlere kıyasla çok daha hızlı aşındırmaktadır. Florya'da yıllık bakımda deniz cephesine özel korozyon kontrol protokolü uygulanmaktadır.",
    serviceContext: "Florya'daki sahil villalarında yıllık bakımda paslanma ve kireç temizliğine ek olarak baca çıkış açısı ve nem önleyici çözümler de değerlendirilmektedir.",
    keywords: "florya kombi servisi, florya kombi tamiri, bakırköy florya kombi bakımı"
  },
  {
    slug: "yesilkoy",
    name: "Yeşilköy",
    districtSlug: "bakirkoy",
    districtName: "Bakırköy",
    metaDescription: "Yeşilköy kombi servisi - Havalimanına yakın tarihi Yeşilköy'de kombi tamir, bakım. 0212 212 67 26",
    intro: "Yeşilköy, İstanbul Havalimanı yakınındaki konumuyla stratejik bir Bakırköy mahallesi olup Bizans döneminden bu yana kesintisiz yerleşim yeri olan tarihi bir bölgedir. Tarihi yapıların yoğun olduğu sahil kesiminde yeni doğalgaz tesisatı çalışmaları özenli planlama gerektirmektedir. Yeşilköy'de hem tarihi doku hem de yeni yapılaşma alanlarındaki kombilere eşit hizmet kapasitesi sunulmaktadır.",
    serviceContext: "Yeşilköy'de havalimanına yakınlık nedeniyle gürültü yönergelerine uygun, motor sesi düşük kombi alternatifleri hakkında danışmanlık veriyoruz.",
    keywords: "yeşilköy kombi servisi, yeşilköy kombi tamiri, bakırköy yeşilköy kombi"
  },
  {
    slug: "atakoy",
    name: "Ataköy",
    districtSlug: "bakirkoy",
    districtName: "Bakırköy",
    metaDescription: "Ataköy kombi servisi - Modern Ataköy sitelerinde kombi tamir, bakım ve montaj. 0212 212 67 26",
    intro: "Ataköy, Bakırköy'ün modern planlı konut alanı olarak 1960'lardan bu yana gelişmiş, blok sitelerin düzenli urban dokusunu barındıran prestijli bir mahalledir. Büyük site yönetimleri altında faaliyet gösteren blok yapılarda toplu bakım anlaşması yapılması hem maliyet hem de koordinasyon açısından büyük avantaj sağlamaktadır. Ataköy'de site yönetimleriyle yıllık sözleşme sistemimiz aracılığıyla tüm bağımsız birimlere planlı servis sunulmaktadır.",
    serviceContext: "Ataköy sitelerinde toplu bakım sözleşmesinde tüm birimlere birim başına indirimli fiyat ve öncelikli acil servis güvencesi sunulmaktadır.",
    keywords: "ataköy kombi servisi, ataköy kombi tamiri, bakırköy ataköy kombi bakımı"
  },
  {
    slug: "senlik",
    name: "Şenlikköy",
    districtSlug: "bakirkoy",
    districtName: "Bakırköy",
    metaDescription: "Şenlikköy kombi servisi - Bakırköy Şenlikköy'de kombi tamir ve bakım hizmetleri. 0212 212 67 26",
    intro: "Şenlikköy, Bakırköy'ün Yeşilköy ile Ataköy arasında kalan, sakin ve yerleşik bir ailenin bir arada yaşadığı köklü bir mahallesidir. Mahallede orta yaşlı konut stoğunun belirgin olduğu bu bölgede kombilerin yıllık kontrol eksikliği nedeniyle küçük sorunların büyümeden önlenmesi kritiktir. Şenlikköy'deki sakinlere yönelik mevsim öncesi bakım hatırlatma hizmetimiz mevcuttur.",
    serviceContext: "Şenlikköy'de 8-15 yaş arası kombilerde kapsamlı teknik muayene ve tahmini kalan ömür raporu sunulmaktadır.",
    keywords: "şenlikköy kombi servisi, şenlikköy kombi tamiri, bakırköy şenlikköy kombi"
  },
  {
    slug: "kartaltepe-bakirkoy",
    name: "Kartaltepe",
    districtSlug: "bakirkoy",
    districtName: "Bakırköy",
    metaDescription: "Kartaltepe kombi servisi - Bakırköy Kartaltepe'de kombi tamir, bakım ve montaj. 0212 212 67 26",
    intro: "Kartaltepe, Bakırköy'ün iç kesiminde yer alan, orta gelirli ailelerin tercih ettiği çok katlı konut binalarından oluşan bir mahalledir. Bölgedeki yapı stoku 1985-2005 aralığında yoğunlaşmakta olup bu dönemin kombileri artık yenileme veya kapsamlı bakım gerektiren yaşa gelmiştir. Kartaltepe'de eski kombi sahiplerine ekonomik yenileme paketi önerisi sunulmaktadır.",
    serviceContext: "Kartaltepe'de eski modelo kombi yerine enerji verimli yeni cihaz kurulumunda eski cihaz sökümü ve bertarafı da hizmetimize dahildir.",
    keywords: "kartaltepe kombi servisi, bakırköy kartaltepe kombi tamiri, kartaltepe kombi bakımı"
  },
  {
    slug: "yesilyurt",
    name: "Yeşilyurt",
    districtSlug: "bakirkoy",
    districtName: "Bakırköy",
    metaDescription: "Yeşilyurt kombi servisi - Bakırköy Yeşilyurt'ta kombi tamir ve bakım hizmetleri. 0212 212 67 26",
    intro: "Yeşilyurt, Florya'ya komşu konumda, Marmara Denizi manzarasına yakın yoğun konut dokusu ile öne çıkan bir Bakırköy mahallesidir. Deniz cephesine yakın yapılarda nem etkisi diğer iç semtlere kıyasla belirgin biçimde daha yüksektir; bu durum eşanjör ömrünü kısaltmaktadır. Yeşilyurt'ta bakım sonrası yazılı teknik rapor hazırlanarak sakinlere iletilmektedir.",
    serviceContext: "Yeşilyurt'ta nem oranı yüksek olan bodrum katlardaki kombi kurulumlarında yalıtım ve havalandırma çözümleri de pakete dahil edilebilmektedir.",
    keywords: "yeşilyurt kombi servisi, yeşilyurt kombi tamiri, bakırköy yeşilyurt kombi"
  },

  // ── ESENYURT ─────────────────────────────────────────────────────────────
  {
    slug: "ardicli",
    name: "Ardıçlı",
    districtSlug: "esenyurt",
    districtName: "Esenyurt",
    metaDescription: "Ardıçlı kombi servisi - Esenyurt Ardıçlı'da kombi tamir, bakım ve montaj. 7/24: 0212 212 67 26",
    intro: "Ardıçlı, Esenyurt'un en geniş ve en kalabalık mahallelerinden biri olup son yıllarda hızla büyüyen konut projelerinin yoğunlaştığı bir bölgedir. Yeni inşaat yapıları yanında eski konut bloklarının da yer aldığı bu karma mahalledeki kombi ihtiyacı her geçen yıl artmaktadır. Ardıçlı'da geniş coğrafyayı kapsayan servis bölgesi için birden fazla teknisyen eş zamanlı çalışmaktadır.",
    serviceContext: "Ardıçlı'daki yeni konut projelerinde devreye alma ve ilk yıl bakımını kapsayan başlangıç bakım paketi sunulmaktadır.",
    keywords: "ardıçlı kombi servisi, ardıçlı kombi tamiri, esenyurt ardıçlı kombi bakımı"
  },
  {
    slug: "cumhuriyet-esenyurt",
    name: "Cumhuriyet",
    districtSlug: "esenyurt",
    districtName: "Esenyurt",
    metaDescription: "Esenyurt Cumhuriyet kombi servisi - 7/24 kombi tamir ve bakım. Hızlı servis: 0212 212 67 26",
    intro: "Cumhuriyet Mahallesi, Esenyurt'un merkezi konumundaki, büyük çoğunluğu kiracı nüfusundan oluşan yoğun yerleşim bölgesidir. Sık kiracı değişimi yaşanan bu mahalledeki konutlarda kombiler zaman zaman bakımsız kalmakta; ev sahipleri kiracı değişimi öncesinde kapsamlı servis talep etmektedir. Cumhuriyet Mahallesi'nde aynı gün randevu ve hızlı müdahale önceliğimizdir.",
    serviceContext: "Esenyurt Cumhuriyet'te ev sahiplerine yönelik kiracı değişimi öncesi kombi muayenesi ve sertifikasyon paketi sunulmaktadır.",
    keywords: "esenyurt cumhuriyet kombi servisi, esenyurt kombi tamiri, cumhuriyet mahalle kombi"
  },
  {
    slug: "kirac",
    name: "Kıraç",
    districtSlug: "esenyurt",
    districtName: "Esenyurt",
    metaDescription: "Kıraç kombi servisi - Esenyurt Kıraç'ta kombi tamir, bakım ve montaj hizmetleri. 0212 212 67 26",
    intro: "Kıraç, Esenyurt'un batı kesiminde yer alan, yeni konut projelerinin birbirini izlediği ve nüfusun süratle arttığı gelişmekte olan bir mahalledir. Bölgedeki yeni yapı stoğu büyük ölçüde 2015 sonrası inşa edildiğinden kombiler henüz ilk bakım dönemindedir; doğru periyodik bakım bu kombilerin ömrünü önemli ölçüde uzatacaktır. Kıraç'ta inşaat firmalarıyla protokol çerçevesinde yeni projeler için toplu bakım anlaşması yapılabilmektedir.",
    serviceContext: "Kıraç'taki yeni projelerde inşaat firmasıyla yapılacak toplu bakım protokolü kapsamında anahtar teslim sonrası 3 yıllık periyodik bakım planı sunulmaktadır.",
    keywords: "kıraç kombi servisi, kıraç kombi tamiri, esenyurt kıraç kombi bakımı"
  },
  {
    slug: "mehtercessme",
    name: "Mehterçeşme",
    districtSlug: "esenyurt",
    districtName: "Esenyurt",
    metaDescription: "Mehterçeşme kombi servisi - Esenyurt Mehterçeşme'de kombi tamir ve bakım. 0212 212 67 26",
    intro: "Mehterçeşme, Esenyurt'un yoğun nüfuslu mahallelerinden biri olup çok katlı konut blokları ve sosyal donatı alanlarıyla şekillenmektedir. Kalabalık apartman bloklarında çok sayıda kombi bulunması, aynı binada toplu bakım yapılmasını hem pratik hem de ekonomik açıdan avantajlı kılmaktadır. Mehterçeşme'de bina sakinlerinin organize toplu talebi durumunda blok indirim uygulanmaktadır.",
    serviceContext: "Mehterçeşme'de en az 5 bağımsız birim içeren toplu bakım taleplerine özel fiyat ve öncelikli randevu verilmektedir.",
    keywords: "mehterçeşme kombi servisi, mehterçeşme kombi tamiri, esenyurt mehterçeşme kombi"
  },
  {
    slug: "fatih-esenyurt",
    name: "Fatih",
    districtSlug: "esenyurt",
    districtName: "Esenyurt",
    metaDescription: "Esenyurt Fatih kombi servisi - 7/24 kombi tamir, bakım ve montaj hizmetleri. 0212 212 67 26",
    intro: "Esenyurt'un Fatih Mahallesi, iç göçle birlikte hızla büyümüş, çok katlı konut bloklarının yoğunlaştığı ve farklı şehirlerden gelen sakinlerin bir arada yaşadığı canlı bir bölgedir. Yoğun nüfus yoğunluğu ve sürekli kullanım kombilerin standart bakım döngüsünün dışına çıkmasına neden olmakta; teknisyenlerimiz bu mahalledeki haftalık müdahale sayısında en üst sıralarda yer almaktadır. Esenyurt Fatih'te olası aksaklıklara karşı aktif teknisyen rotasyonu uygulanmaktadır.",
    serviceContext: "Esenyurt Fatih Mahallesi'nde yüksek talep nedeniyle sabah 07:00-21:00 arası kesintisiz servis ekibi bulundurmaktayız.",
    keywords: "esenyurt fatih kombi servisi, esenyurt fatih kombi tamiri, esenyurt kombi bakımı"
  },

  // ── BAŞAKŞEHİR ──────────────────────────────────────────────────────────
  {
    slug: "kayabasi",
    name: "Kayabaşı",
    districtSlug: "basaksehir",
    districtName: "Başakşehir",
    metaDescription: "Kayabaşı kombi servisi - TOKİ ve büyük konut projelerinde kombi tamir, bakım. 7/24: 0212 212 67 26",
    intro: "Kayabaşı, TOKİ konutları ve büyük müteahhit projelerinin yoğunlaştığı, kısa sürede on binlerce kişinin yerleştiği Başakşehir'in en büyük mahallelerinden biridir. Bu ölçekteki toplu konut projelerinde kombiler tekdüze model ve marka olup seri bakım ve parça stoğu konusunda lojistik üstünlük sağlanabilmektedir. Kayabaşı'nda site yönetimleriyle yıllık toplu sözleşme yapılarak tüm birimlere planlı servis sunulmaktadır.",
    serviceContext: "Kayabaşı TOKİ sitelerinde tek sözleşmeyle tüm bağımsız birimlerin yıllık bakımını kapsayan site yönetimi anlaşması imzalanabilmektedir.",
    keywords: "kayabaşı kombi servisi, kayabaşı kombi tamiri, başakşehir kayabaşı kombi"
  },
  {
    slug: "ikitelli",
    name: "İkitelli",
    districtSlug: "basaksehir",
    districtName: "Başakşehir",
    metaDescription: "İkitelli kombi servisi - OSB ve konutlarda kombi tamir, bakım ve montaj. 0212 212 67 26",
    intro: "İkitelli, Başakşehir OSB'nin (Organize Sanayi Bölgesi) merkezinde yer alması nedeniyle hem sanayi hem de çevresinde şekillenen konut dokusunun bir arada bulunduğu karma yapılı bir mahalledir. OSB'deki fabrika ve atölyelerin proses ısıtma sistemlerinden konut kombilerine kadar geniş bir yelpazede teknik servis talebi karşılanmaktadır. İkitelli'de endüstriyel ve konut tipi ısıtma sistemleri için çift yetkinlikli teknisyen ekibi bulunmaktadır.",
    serviceContext: "İkitelli'deki fabrika ve atölye birimlerinde sanayi tipi su ısıtma ve kombi sistemleri için özel endüstriyel servis protokolümüz mevcuttur.",
    keywords: "ikitelli kombi servisi, ikitelli kombi tamiri, başakşehir ikitelli kombi"
  },
  {
    slug: "sahintepe-basaksehir",
    name: "Şahintepe",
    districtSlug: "basaksehir",
    districtName: "Başakşehir",
    metaDescription: "Şahintepe kombi servisi - Başakşehir Şahintepe'de kombi tamir ve bakım. 7/24: 0212 212 67 26",
    intro: "Şahintepe, Başakşehir'in yeni mahallelerinden biri olup büyük ölçekli konut projelerinin peş peşe tamamlandığı ve nüfusun hızla arttığı gelişmekte olan bir bölgedir. Yeni taşınan ailelerin hem devreye alma hem de ilk dönem teknik destek talebini karşılamak amacıyla bölgede aktif teknisyen kapasitesi artırılmıştır. Şahintepe'de ilk kurulum sonrasında kapsamlı bir kullanım bilgilendirmesi ve garanti takip hizmeti sunulmaktadır.",
    serviceContext: "Şahintepe'de yeni taşınacak ailelere kombinleri için ücretsiz teknik tanıtım ve ısınma sistemi kullanım danışmanlığı sağlıyoruz.",
    keywords: "şahintepe kombi servisi, şahintepe başakşehir kombi tamiri, şahintepe kombi bakımı"
  },
  {
    slug: "guvercintepe-basaksehir",
    name: "Güvercintepe",
    districtSlug: "basaksehir",
    districtName: "Başakşehir",
    metaDescription: "Güvercintepe kombi servisi - Başakşehir Güvercintepe'de kombi tamir ve bakım. 0212 212 67 26",
    intro: "Güvercintepe, Başakşehir'in İkitelli'ye yakın kesiminde yer alan, konut ve küçük ticaret alanlarının birlikte şekillendiği gelişen bir mahalledir. Bölgedeki konut projelerinin büyük çoğunluğu 2010 sonrası inşa edilmiş olup kombiler artık ilk büyük bakım dönemine girmiştir. Güvercintepe'de 5 yılını dolduran kombilere yönelik kapsamlı teknik muayene ve güvenlik kontrolü hizmeti sunulmaktadır.",
    serviceContext: "Güvercintepe'de 5 yaşını dolduran kombiler için kapsamlı CO güvenlik testi ve ısınma performans değerlendirmesi yapılmaktadır.",
    keywords: "güvercintepe kombi servisi, güvercintepe kombi tamiri, başakşehir güvercintepe kombi"
  },
  {
    slug: "basak-basaksehir",
    name: "Başak",
    districtSlug: "basaksehir",
    districtName: "Başakşehir",
    metaDescription: "Başakşehir Başak kombi servisi - İlçe merkezinde kombi tamir, bakım ve montaj. 0212 212 67 26",
    intro: "Başak Mahallesi, Başakşehir ilçe merkezinin çekirdeğini oluşturan, modern planlı kentsel dokunun en belirgin hissedildiği prestijli bir yerleşim bölgesidir. Planlı yapılaşmanın getirdiği düzenli sokak ağı ve geniş yollar, teknisyenlerin her adrese hızla ulaşmasını ve çalışma kolaylığı sağlamasını mümkün kılmaktadır. Başak Mahallesi'nde düzenli bakım yaptıran müşterilerimize öncelikli servis ve indirimli fiyat avantajı tanınmaktadır.",
    serviceContext: "Başak Mahallesi'nde modern yapılarda kullanılan yoğuşmalı kombi sistemleri için yıllık verimlilik raporu ile enerji tasarrufu analizi sunulmaktadır.",
    keywords: "başakşehir kombi servisi, başak mahalle kombi tamiri, başakşehir merkez kombi"
  },
  {
    slug: "onurkent",
    name: "Onurkent",
    districtSlug: "basaksehir",
    districtName: "Başakşehir",
    metaDescription: "Onurkent kombi servisi - Başakşehir Onurkent'te kombi tamir ve bakım hizmetleri. 0212 212 67 26",
    intro: "Onurkent, Başakşehir'in köklü mahallelerinden biri olup planlı kentleşmenin izlerini taşıyan, bakımlı konut bloklarıyla çevrili sakin bir yerleşim alanıdır. Bölge sakinlerinin büyük çoğunluğunun uzun süredir ikamet etmesi, kombilerin yaşlanmasını ve kapsamlı yenileme gereksinimini beraberinde getirmektedir. Onurkent'te 10 yaşını geçen kombiler için kombi değişim danışmanlığı ve en ekonomik yenileme seçenekleri sunulmaktadır.",
    serviceContext: "Onurkent'te eski kombi sahiplerine yeni nesil A sınıfı enerji verimli cihazlara geçiş için karşılaştırmalı maliyet analizi yapılmaktadır.",
    keywords: "onurkent kombi servisi, onurkent kombi tamiri, başakşehir onurkent kombi bakımı"
  }
];

export function getNeighborhoodDetail(districtSlug: string, neighborhoodSlug: string): NeighborhoodDetail | null {
  return details.find(n => n.districtSlug === districtSlug && n.slug === neighborhoodSlug) || null;
}

export function getNeighborhoodsByDistrict(districtSlug: string): NeighborhoodDetail[] {
  return details.filter(n => n.districtSlug === districtSlug);
}

export const allNeighborhoodDetails: NeighborhoodDetail[] = details;
