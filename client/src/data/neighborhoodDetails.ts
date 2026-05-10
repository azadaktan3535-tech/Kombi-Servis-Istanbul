export interface NeighborhoodDetail {
  slug: string;
  name: string;
  districtSlug: string;
  districtName: string;
  metaDescription: string;
  intro: string;
  serviceContext: string;
  keywords: string;
  streets?: string[];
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
    keywords: "fulya kombi servisi, fulya kombi tamiri, fulya kombi bakımı, şişli fulya kombi",
    streets: ["Fulya Caddesi", "Şehit Muhtar Bey Caddesi", "Hakkı Yeten Caddesi", "Vişnezade Sokak", "Rumeli Caddesi"]
  },
  {
    slug: "mecidiyekoy",
    name: "Mecidiyeköy",
    districtSlug: "sisli",
    districtName: "Şişli",
    metaDescription: "Mecidiyeköy kombi servisi - Kombi arıza, bakım ve tamir. Aynı gün servis garantisi: 0212 212 67 26",
    intro: "Mecidiyeköy, İstanbul'un en yoğun iş ve yaşam merkezlerinden biri olarak hem ofis kulelerini hem de kalabalık konut bloklarını bünyesinde barındırmaktadır. Bölgenin büyük çoğunluğunu oluşturan 1980-2000 yapımı apartmanlarda kombiler yoğun kullanım nedeniyle sık arıza yapmaktadır. Mecidiyeköy'ün merkezi konumu teknisyenlerimizin ilçenin dört bir yanından kolayca ulaşmasını sağlamaktadır.",
    serviceContext: "Mecidiyeköy'de bina yönetimlerine toplu bakım anlaşması seçeneğimiz mevcuttur; birden fazla bağımsız bölüm için özel fiyat sunulmaktadır.",
    keywords: "mecidiyeköy kombi servisi, mecidiyeköy kombi tamiri, mecidiyeköy kombi bakımı",
    streets: ["Büyükdere Caddesi", "Eski Büyükdere Caddesi", "Şehit Asım Caddesi", "Mecidiyeköy Yolu Caddesi", "Darülaceze Caddesi"]
  },
  {
    slug: "nisantasi",
    name: "Nişantaşı",
    districtSlug: "sisli",
    districtName: "Şişli",
    metaDescription: "Nişantaşı kombi servisi - Lüks konut ve butik binalara özel kombi tamir, bakım. 7/24: 0212 212 67 26",
    intro: "Nişantaşı, İstanbul'un en prestijli yaşam bölgelerinden biri olup lüks butik konutlar ve bakımlı apartman binaları ile tanınmaktadır. Bu bölgede Buderus, Viessmann ve Junkers gibi üst segment marka kombiler tercih edilmekte; cihazların periyodik bakımına özellikle önem verilmektedir. Nişantaşı'nın sakin ve yerleşik yapısı, hizmet ekiplerimizin rahatlıkla park edip çalışmasına olanak tanımaktadır.",
    serviceContext: "Nişantaşı'nda üst segment kombi markalarına yönelik yedek parça stoğumuzu sürekli güncel tutmaktayız; Viessmann ve Buderus parçaları genellikle aynı gün temin edilebilmektedir.",
    keywords: "nişantaşı kombi servisi, nişantaşı kombi tamiri, nişantaşı kombi bakımı",
    streets: ["Abdi İpekçi Caddesi", "Vali Konağı Caddesi", "Teşvikiye Caddesi", "Mim Kemal Öke Caddesi", "Akkavak Sokak"]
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
    keywords: "osmanbey kombi servisi, osmanbey kombi tamiri, osmanbey kombi bakımı",
    streets: ["Rumeli Caddesi", "Halaskargazi Caddesi", "Ergenekon Caddesi", "Pangaltı Caddesi", "Meşrutiyet Caddesi"]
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
    keywords: "ortaköy kombi servisi, ortaköy kombi tamiri, beşiktaş ortaköy kombi",
    streets: ["Muallim Naci Caddesi", "İskele Meydanı Sokak", "Salhane Sokak", "Dereboyu Caddesi", "Çırağan Caddesi"]
  },
  {
    slug: "bebek",
    name: "Bebek",
    districtSlug: "besiktas",
    districtName: "Beşiktaş",
    metaDescription: "Bebek kombi servisi - Lüks Bebek konutlarında kombi tamir, bakım ve montaj hizmetleri. 0212 212 67 26",
    intro: "Bebek, Boğaz'ın Avrupa yakasındaki en gözde yerleşim bölgelerinden biri olup villa ve lüks rezidanslarıyla prestijli bir yaşam alanı sunmaktadır. Bu bölgedeki konutlarda Viessmann, Junkers ve Buderus gibi premium Avrupa markası kombiler tercih edilmekte; teknik servis beklentileri de buna uygun yüksek standarttadır. Bebek'in vilaları için özel randevu sistemi ile esneklik ve gizlilik konusunda tam destek sağlıyoruz.",
    serviceContext: "Bebek villalarında çok bölgeli sistem (multi-zone) ve yerden ısıtma entegrasyon hizmetimiz de sunulmaktadır; kombinin havuz ve kalorifer devresiyle uyumlu çalışması sağlanmaktadır.",
    keywords: "bebek kombi servisi, bebek kombi tamiri, beşiktaş bebek kombi bakımı",
    streets: ["Cevdet Paşa Caddesi", "İstanbul Caddesi", "Akdeniz Caddesi", "Dilek Sokak", "Bebek Sahil Yolu"]
  },
  {
    slug: "levent",
    name: "Levent",
    districtSlug: "besiktas",
    districtName: "Beşiktaş",
    metaDescription: "Levent kombi servisi - İş merkezi ve konutlarda kombi tamir, bakım. Hızlı servis: 0212 212 67 26",
    intro: "Levent, İstanbul'un finans ve kurumsal dünyasının kalbi konumundaki modern gökdelenleri ve rezidanslarıyla öne çıkan bir Beşiktaş mahallesidir. Plaza binalarındaki ofis katlarında merkezi kombi sistemleri yaygın olup arıza durumunda iş sürekliliğini korumak için acil müdahale kritik önem taşımaktadır. Levent'teki yüksek yapılarda teknisyenlerimiz kat saatlerine ve bina güvenlik sistemlerine uyumlu çalışmaktadır.",
    serviceContext: "Levent'te kurumsal binaların çatı katı veya bodrum katı makine dairelerindeki merkezi sistem kombinlerine periyodik bakım sözleşmesi sunulmaktadır.",
    keywords: "levent kombi servisi, levent kombi tamiri, beşiktaş levent kombi bakımı",
    streets: ["Nisbetiye Caddesi", "Büyükdere Caddesi", "Levent Caddesi", "Yapı Kredi Plaza Sokak", "Kanyon Caddesi"]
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
  },

  // ── KADIKÖy ──────────────────────────────────────────────────────────────
  {
    slug: "moda",
    name: "Moda",
    districtSlug: "kadikoy",
    districtName: "Kadıköy",
    metaDescription: "Moda kombi servisi - Kadıköy Moda'da kombi tamir, bakım ve montaj. 7/24 acil servis: 0212 212 67 26",
    intro: "Moda, Kadıköy'ün deniz kıyısında konumlanan, tarihi köşkleri ve Boğaz manzaralı apartmanlarıyla İstanbul'un en gözde semtlerinden biridir. Bölgedeki eski yapılar genellikle bacalı ya da hermetik dönüşüm geçirmiş kombi sistemlerine sahip olup düzenli bakım gerektirmektedir. Moda'nın dar sokaklarına hakim teknisyenlerimiz, arama yapılmasının ardından en kısa sürede adresinizde olur.",
    serviceContext: "Moda'daki tarihi apartmanlarda baca dönüşüm danışmanlığı ve eski sistem kombilerin modern hermetik cihazlarla değişimi konusunda ücretsiz keşif sunulmaktadır.",
    keywords: "moda kombi servisi, kadıköy moda kombi tamiri, moda kombi bakımı",
    streets: ["Moda Caddesi", "Caferağa Mektebi Sokak", "Bahariye Caddesi", "Serasker Caddesi", "Yoğurtçu Parkı Sokak"]
  },
  {
    slug: "goztepe",
    name: "Göztepe",
    districtSlug: "kadikoy",
    districtName: "Kadıköy",
    metaDescription: "Göztepe kombi servisi - Kadıköy Göztepe'de kombi tamir, bakım ve montaj hizmetleri. 0212 212 67 26",
    intro: "Göztepe, Kadıköy'ün iç kesimlerinde yoğun bir konut dokusuna sahip, çarşı ve sokak pazarlarıyla hareketli bir semttir. Bölgedeki orta ve büyük ölçekli apartmanlarda kombilere yoğun biçimde başvurulmakta; özellikle kış aylarında arıza çağrıları artış göstermektedir. Göztepe'de sabah erken saatlerden akşam geç saatlere kadar teknisyen ekibimiz hizmet vermektedir.",
    serviceContext: "Göztepe'de yoğun kış sezonunda kısa randevu bekleme süresi ve öncelikli servis ile aynı gün müdahale garantisi sunulmaktadır.",
    keywords: "göztepe kombi servisi, kadıköy göztepe kombi tamiri, göztepe kombi bakımı",
    streets: ["Bağdat Caddesi", "Dr. Esat Işık Caddesi", "Göztepe İstasyon Caddesi", "Şehit Oğuz Sokak", "Söğütlüçeşme Caddesi"]
  },
  {
    slug: "fenerbahce",
    name: "Fenerbahçe",
    districtSlug: "kadikoy",
    districtName: "Kadıköy",
    metaDescription: "Fenerbahçe kombi servisi - Kadıköy Fenerbahçe'de kombi tamir, bakım ve montaj. 0212 212 67 26",
    intro: "Fenerbahçe, Marmara kıyısında villa ve lüks residansların sıralandığı, yeşil dokusuyla İstanbul'un prestijli mahallelerinden biridir. Bu bölgedeki yüksek kaliteli konutlarda yerden ısıtma ve yoğuşmalı kombi sistemleri yaygın olup bakım ve kalibrasyon hassasiyeti önem taşımaktadır. Fenerbahçe'de özel randevu sistemi ile müşteri uygunluğuna göre esnek servis zamanlaması yapılmaktadır.",
    serviceContext: "Fenerbahçe'de villa ve rezidanslardaki yerden ısıtma entegre kombi sistemleri için özel bakım paketi ve yıllık periyodik kontrat seçeneği sunulmaktadır.",
    keywords: "fenerbahçe kombi servisi, kadıköy fenerbahçe kombi tamiri, fenerbahçe kombi bakımı",
    streets: ["Bağdat Caddesi", "Kızıltoprak Caddesi", "Parkiçi Yolu", "Fenerbahçe Parkı Sokak", "Fener Yolu"]
  },
  {
    slug: "acibadem",
    name: "Acıbadem",
    districtSlug: "kadikoy",
    districtName: "Kadıköy",
    metaDescription: "Acıbadem kombi servisi - Kadıköy Acıbadem'de kombi tamir ve bakım hizmetleri. 0212 212 67 26",
    intro: "Acıbadem, Kadıköy ile Üsküdar sınırında, yüksek yapı yoğunluğuyla dikkat çeken bir konut bölgesidir. Eğimli arazi üzerine kurulmuş yapılarda ısıtma verimliliği önem kazanmakta; düzensiz basınç kayıpları ve eşanjör kirliliği en sık karşılaşılan sorunların başında gelmektedir. Acıbadem'de merdiven altı kombilerden büyük merkezi sistemlere kadar her ölçekte servisi yapılmaktadır.",
    serviceContext: "Acıbadem'deki çok katlı binalarda kat başına basınç dengeleme ve petek havalandırma hizmetleri, kombi bakımıyla birlikte sunulmaktadır.",
    keywords: "acıbadem kombi servisi, kadıköy acıbadem kombi tamiri, acıbadem kombi bakımı"
  },
  {
    slug: "kosuyolu",
    name: "Koşuyolu",
    districtSlug: "kadikoy",
    districtName: "Kadıköy",
    metaDescription: "Koşuyolu kombi servisi - Kadıköy Koşuyolu'nda kombi tamir, bakım ve montaj. 0212 212 67 26",
    intro: "Koşuyolu, Kadıköy'ün yeşil ve sakin konutlardan oluşan, müstakil ev ile bahçeli villların yer aldığı köklü bir semtidir. Bu tür yapılarda kombi seçimi ve kurulumu kritik önem taşıdığından montaj öncesi ücretsiz kapasite hesaplama danışmanlığı sunulmaktadır. Koşuyolu'nun sessiz sokak yapısı sayesinde teknisyenlerimiz park sorunu yaşamadan her adrese kolayca erişmektedir.",
    serviceContext: "Koşuyolu'nda müstakil ev ve villa sahiplerine yönelik kombili ve merkezi sistem uyum analizi, montaj öncesi ücretsiz keşifle gerçekleştirilmektedir.",
    keywords: "koşuyolu kombi servisi, kadıköy koşuyolu kombi tamiri, koşuyolu kombi bakımı"
  },
  {
    slug: "bostanci",
    name: "Bostancı",
    districtSlug: "kadikoy",
    districtName: "Kadıköy",
    metaDescription: "Bostancı kombi servisi - Kadıköy Bostancı'da kombi tamir ve bakım hizmetleri. 0212 212 67 26",
    intro: "Bostancı, Kadıköy'ün sahil şeridindeki vapur iskele noktasına yakın konumuyla ticaret ve konutun iç içe geçtiği canlı bir semttir. Bölgedeki hem eski apartmanlar hem de yeni konut projeleri kombi çeşitliliği açısından zengin bir yelpazeye sahiptir. Bostancı'da deniz rutubetinin etkisiyle hızlanan korozyon nedeniyle eşanjör ve baca sistemleri daha sık kontrol gerektirmektedir.",
    serviceContext: "Bostancı'da deniz iklimine yakın konumun getirdiği kireç ve nem sorunlarına yönelik koruyucu kombi bakımı ile iç bileşen temizliği hizmeti sunulmaktadır.",
    keywords: "bostancı kombi servisi, kadıköy bostancı kombi tamiri, bostancı kombi bakımı"
  },

  // ── ÜSKÜDAR ──────────────────────────────────────────────────────────────
  {
    slug: "altunizade",
    name: "Altunizade",
    districtSlug: "uskudar",
    districtName: "Üsküdar",
    metaDescription: "Altunizade kombi servisi - Üsküdar Altunizade'de kombi tamir, bakım ve montaj. 7/24 servis: 0212 212 67 26",
    intro: "Altunizade, Üsküdar'ın en modern ve kurumsal kimliğe sahip mahallesidir; ofis kuleleri, alışveriş merkezi ve yüksek standartlı rezidanslarıyla bölgenin gelişim odağı konumundadır. Büyük rezidans ve ofis komplekslerinde merkezi ısıtma ile bireysel kombi sistemleri bir arada kullanılmakta, profesyonel bakım hizmeti talebi yüksek kalmaktadır. Altunizade'de kurumsal müşteriler için bakım sözleşmesi ve öncelikli servis hattı seçenekleri sunulmaktadır.",
    serviceContext: "Altunizade'deki rezidans ve ofis binalarına yönelik periyodik bakım sözleşmesi ile öncelikli müdahale garantisi sağlanmaktadır.",
    keywords: "altunizade kombi servisi, üsküdar altunizade kombi tamiri, altunizade kombi bakımı",
    streets: ["Altunizade Caddesi", "Kısıklı Caddesi", "Bulgurlu Caddesi", "Barbaros Caddesi", "Ayrılıkçeşme Sokak"]
  },
  {
    slug: "beylerbeyi",
    name: "Beylerbeyi",
    districtSlug: "uskudar",
    districtName: "Üsküdar",
    metaDescription: "Beylerbeyi kombi servisi - Üsküdar Beylerbeyi'nde kombi tamir ve bakım hizmetleri. 0212 212 67 26",
    intro: "Beylerbeyi, Boğaz kıyısında tarihi yalıları ve saraya komşu sokaklarıyla İstanbul'un özgün dokusunu en canlı biçimde koruyan mahallelerden biridir. Yalı ve köşklerdeki ısıtma sistemleri genellikle eski tip olup dönüşüm ve modernizasyon hizmetlerine sıkça ihtiyaç duyulmaktadır. Beylerbeyi'nin kıyı şeridindeki yapılarda deniz rutubeti nedeniyle baca ve hava kanallarının periyodik kontrolü özellikle önerilmektedir.",
    serviceContext: "Beylerbeyi'ndeki yalı ve tarihi yapılarda orijinal mimariyle uyumlu kombi kurulumu ve baca entegrasyonu için özel mühendislik danışmanlığı sunulmaktadır.",
    keywords: "beylerbeyi kombi servisi, üsküdar beylerbeyi kombi tamiri, beylerbeyi kombi bakımı",
    streets: ["İskele Caddesi", "Yalıboyu Caddesi", "Çengelköy Caddesi", "Nuhkuyusu Caddesi", "Mihrabat Caddesi"]
  },
  {
    slug: "cengelkoy",
    name: "Çengelköy",
    districtSlug: "uskudar",
    districtName: "Üsküdar",
    metaDescription: "Çengelköy kombi servisi - Üsküdar Çengelköy'de kombi tamir, bakım ve montaj hizmetleri. 0212 212 67 26",
    intro: "Çengelköy, Boğaz'ın Anadolu yakasında yer alan, yemyeşil tepeleri ve tarihi çınarlarıyla İstanbul'un en sakin semtlerinden biridir. Bölgenin büyük bölümü müstakil yapılardan oluştuğundan kombi seçimi ve kapasite belirleme süreci kritik önem taşımaktadır. Çengelköy'ün ulaşım açısından görece uzak konumuna rağmen teknisyenlerimiz belirlenen randevu saatine tam zamanında yetişmektedir.",
    serviceContext: "Çengelköy'deki müstakil evlerde uygun kapasite kombi seçimi ve doğalgaz tesisatı yenileme hizmetleri ücretsiz keşif ile başlamaktadır.",
    keywords: "çengelköy kombi servisi, üsküdar çengelköy kombi tamiri, çengelköy kombi bakımı"
  },
  {
    slug: "kandilli",
    name: "Kandilli",
    districtSlug: "uskudar",
    districtName: "Üsküdar",
    metaDescription: "Kandilli kombi servisi - Üsküdar Kandilli'de kombi tamir ve bakım hizmetleri. 0212 212 67 26",
    intro: "Kandilli, Boğaz manzaralı konumu ve sakin yaşam tarzıyla tercih edilen, lüks konutların yoğunlaştığı bir Üsküdar mahallesidir. Bölgedeki büyük villalarda yerden ısıtma ve yüksek kapasiteli kombi sistemleri yaygın olup teknisyenlerimiz bu sistem türlerinde özel uzmanlığa sahiptir. Kandilli'de kombi arızası yaşandığında 7/24 acil hattımızı arayarak en geç 2 saat içinde müdahale sağlayabilirsiniz.",
    serviceContext: "Kandilli'deki villa ve büyük konutlarda yerden ısıtma entegre kombi sistemleri için yıllık bakım ve optimizasyon paketi sunulmaktadır.",
    keywords: "kandilli kombi servisi, üsküdar kandilli kombi tamiri, kandilli kombi bakımı"
  },
  {
    slug: "kisikli",
    name: "Kısıklı",
    districtSlug: "uskudar",
    districtName: "Üsküdar",
    metaDescription: "Kısıklı kombi servisi - Üsküdar Kısıklı'da kombi tamir ve bakım hizmetleri. 0212 212 67 26",
    intro: "Kısıklı, Üsküdar'ın iç kesimlerinde Çamlıca tepeleri eteklerinde kurulu, bahçeli konutların yaygın olduğu sakin bir mahalledir. Yüksek rakım ve kışın daha sert yaşanan hava koşulları donma riskini artırdığından donma koruma sistemlerinin periyodik testi bu bölgede önem kazanmaktadır. Kısıklı'da tatil öncesi kombi donma hazırlığı ve uzaktan izleme çözümleri için arayabilirsiniz.",
    serviceContext: "Kısıklı'da yüksek kesimlerde yaşayan müşterilere tatil dönemi öncesi donma koruma testi ve sistemi devreye alma hizmeti sunulmaktadır.",
    keywords: "kısıklı kombi servisi, üsküdar kısıklı kombi tamiri, kısıklı kombi bakımı"
  },
  {
    slug: "kucukcamlica",
    name: "Küçükçamlıca",
    districtSlug: "uskudar",
    districtName: "Üsküdar",
    metaDescription: "Küçükçamlıca kombi servisi - Üsküdar Küçükçamlıca'da kombi tamir ve bakım. 0212 212 67 26",
    intro: "Küçükçamlıca, Üsküdar'ın Çamlıca semtine bağlı, yeşil dokusu ve sakin konut yapısıyla huzurlu bir yaşam alanı sunan mahallerden biridir. Bölgede ağırlıklı olarak site ve müstakil konutlar yer almakta; hem bireysel hem de ortak ısıtma sistemleri kullanılmaktadır. Küçükçamlıca'da site yönetimleriyle anlaşmalı toplu bakım programları uygulanmaktadır.",
    serviceContext: "Küçükçamlıca'daki sitelerde toplu kombi bakımı ile kat malikleri kuruluna sunulmak üzere teknik rapor ve maliyet analizi hazırlanmaktadır.",
    keywords: "küçükçamlıca kombi servisi, üsküdar küçükçamlıca kombi tamiri, küçükçamlıca kombi bakımı"
  },

  // ── ATAŞEHİR ──────────────────────────────────────────────────────────────
  {
    slug: "icerenkoy",
    name: "İçerenköy",
    districtSlug: "atasehir",
    districtName: "Ataşehir",
    metaDescription: "İçerenköy kombi servisi - Ataşehir İçerenköy'de kombi tamir, bakım ve montaj. 0212 212 67 26",
    intro: "İçerenköy, Ataşehir'in Kadıköy sınırına yakın, karma kullanım yapısıyla dikkat çeken dinamik bir semtidir. Bölgede hem eski siteler hem de yeni konut projeleri yer almakta; farklı nesil kombi sistemleri için kapsamlı servis imkânı sunulmaktadır. İçerenköy'de tüm marka ve model kombilere yedek parça temin ve tamiri yapılmaktadır.",
    serviceContext: "İçerenköy'deki karma yapı stoğunda eski nesil kombilerin bakımı ve yeni nesil cihazlara dönüşüm danışmanlığı birlikte sunulmaktadır.",
    keywords: "içerenköy kombi servisi, ataşehir içerenköy kombi tamiri, içerenköy kombi bakımı"
  },
  {
    slug: "unalan",
    name: "Ünalan",
    districtSlug: "atasehir",
    districtName: "Ataşehir",
    metaDescription: "Ünalan kombi servisi - Ataşehir Ünalan'da kombi tamir ve bakım hizmetleri. 0212 212 67 26",
    intro: "Ünalan, Ataşehir'in Üsküdar ilçesiyle kesişen sınırında, Bağdat Caddesi'ne yakın konumuyla ulaşım avantajına sahip gelişmiş bir mahalledir. Yeni yapı projelerinin yoğunlaştığı bu bölgede montaj hizmetleri ön plana çıkmakta; inşaat bitim aşamasındaki binalara yönelik kombi montaj paketleri sunulmaktadır. Ünalan'da müteahhit ve yapı yöneticileriyle toplu kurulum sözleşmeleri yapılabilmektedir.",
    serviceContext: "Ünalan'da yeni yapı teslim sürecindeki dairelere yönelik kombi montaj, devreye alma ve kullanıcı eğitimi paketi sunulmaktadır.",
    keywords: "ünalan kombi servisi, ataşehir ünalan kombi tamiri, ünalan kombi bakımı"
  },
  {
    slug: "kayisdagi",
    name: "Kayışdağı",
    districtSlug: "atasehir",
    districtName: "Ataşehir",
    metaDescription: "Kayışdağı kombi servisi - Ataşehir Kayışdağı'nda kombi tamir ve bakım hizmetleri. 0212 212 67 26",
    intro: "Kayışdağı, Ataşehir'in doğusunda Kadıköy ve Ümraniye arasında konumlanan, son yıllarda hızla gelişen karma yapılı bir mahalledir. Bölgede yeni inşaat dönemlerinde tercih edilen yoğuşmalı kombilerin yaygınlaşması, verimlilik odaklı bakım talebini artırmaktadır. Kayışdağı'nda cihaz devreye alımından yıllık bakıma kadar tüm süreçler tek servis firmasından yönetilebilir.",
    serviceContext: "Kayışdağı'nda yoğuşmalı kombi sahipleri için verimlilik bazlı yıllık bakım ve baca gazı analiz raporu hizmeti sunulmaktadır.",
    keywords: "kayışdağı kombi servisi, ataşehir kayışdağı kombi tamiri, kayışdağı kombi bakımı"
  },
  {
    slug: "bati-atasehir",
    name: "Batı",
    districtSlug: "atasehir",
    districtName: "Ataşehir",
    metaDescription: "Ataşehir Batı kombi servisi - Ataşehir merkezi bölgede kombi tamir ve bakım hizmetleri. 0212 212 67 26",
    intro: "Ataşehir Batı, ilçenin finans merkezi ile konut dokusunun iç içe geçtiği en dinamik bölgesini oluşturmaktadır. Plaza, residence ve alışveriş merkezlerini barındıran bu alanda kurumsal kombi bakımı ve acil servis talepleri yüksek seyretmektedir. Ataşehir Batı'da iş günleri 7.00-22.00, hafta sonları 9.00-18.00 saatleri arasında kesintisiz servis sunulmaktadır.",
    serviceContext: "Ataşehir Batı'daki plaza ve rezidanslara yönelik kurumsal bakım sözleşmesi ve SLA garantili öncelikli servis paketi mevcuttur.",
    keywords: "ataşehir kombi servisi, ataşehir batı kombi tamiri, ataşehir merkez kombi bakımı"
  },
  {
    slug: "kucukbakkalkoyu",
    name: "Küçükbakkalköy",
    districtSlug: "atasehir",
    districtName: "Ataşehir",
    metaDescription: "Küçükbakkalköy kombi servisi - Ataşehir Küçükbakkalköy'de kombi tamir ve bakım. 0212 212 67 26",
    intro: "Küçükbakkalköy, Ataşehir'in E-5 karayolu yakınında yer alan, hızlı dönüşüm geçiren bir konut ve ticaret alanıdır. Bölgedeki yeni yapılaşmayla birlikte modern kombi sistemleri yaygınlaşmış; montaj ve devreye alma hizmetlerine yoğun talep oluşmaktadır. Küçükbakkalköy'de kombi montajı sonrası kullanım eğitimi ve ilk bakım hatırlatma servisi ücretsiz olarak sağlanmaktadır.",
    serviceContext: "Küçükbakkalköy'de yeni taşınan daire sahiplerine kombi kontrolü, basınç ayarı ve kullanım eğitimi içeren hoşgeldin bakım paketi uygulanmaktadır.",
    keywords: "küçükbakkalköy kombi servisi, ataşehir küçükbakkalköy kombi tamiri, küçükbakkalköy kombi bakımı"
  },

  // ── MALTEPE ──────────────────────────────────────────────────────────────
  {
    slug: "baglarbasi-maltepe",
    name: "Bağlarbaşı",
    districtSlug: "maltepe",
    districtName: "Maltepe",
    metaDescription: "Maltepe Bağlarbaşı kombi servisi - Maltepe Bağlarbaşı'nda kombi tamir, bakım ve montaj. 0212 212 67 26",
    intro: "Bağlarbaşı, Maltepe'nin Üsküdar sınırına yakın, köklü konut dokusunun hâkim olduğu sakin bir semtidir. Bölgedeki apartman yapısı 1980-2000 yılları arasında inşa edilmiş olup kombilerin önemli bir kısmı bakım ve ömür sonu değerlendirmesi aşamasına yaklaşmıştır. Bağlarbaşı'nda eski kombi sahiplerine yıllık bakım ile birlikte ücretsiz yaşam süresi değerlendirmesi yapılmaktadır.",
    serviceContext: "Bağlarbaşı'nda 10 yılı geçmiş kombiler için ücretsiz teknik değerlendirme ve yenileme senaryoları karşılaştırması sunulmaktadır.",
    keywords: "bağlarbaşı kombi servisi, maltepe bağlarbaşı kombi tamiri, bağlarbaşı kombi bakımı"
  },
  {
    slug: "cevizli-maltepe",
    name: "Cevizli",
    districtSlug: "maltepe",
    districtName: "Maltepe",
    metaDescription: "Maltepe Cevizli kombi servisi - Maltepe Cevizli'de kombi tamir ve bakım hizmetleri. 0212 212 67 26",
    intro: "Cevizli, Maltepe'nin Bağdat Caddesi aksına bağlanan semtlerinden biri olup güçlü bir orta gelirli konut dokusuna sahiptir. Bölgedeki geniş aile konutlarında ısınma ihtiyacı yüksek olduğundan doğru kapasite ile çalışan kombinin verimliliği maddi tasarrufa doğrudan yansımaktadır. Cevizli'de teknisyenlerimiz kombi bakımı sırasında enerji tüketimini etkileyen tüm parametreleri raporlamaktadır.",
    serviceContext: "Cevizli'de geniş daire sakinlerine yönelik kombi verimlilik raporu ve enerji tasarrufu hesaplama hizmeti bakımla birlikte sunulmaktadır.",
    keywords: "cevizli maltepe kombi servisi, maltepe cevizli kombi tamiri, cevizli kombi bakımı"
  },
  {
    slug: "altintepe",
    name: "Altıntepe",
    districtSlug: "maltepe",
    districtName: "Maltepe",
    metaDescription: "Altıntepe kombi servisi - Maltepe Altıntepe'de kombi tamir ve bakım hizmetleri. 0212 212 67 26",
    intro: "Altıntepe, Maltepe'nin sahil şeridine yakın, yerleşik mahalle kültürüyle tanınan bir semtidir. Bölgede yoğun bir apartman dokusu hâkim olup kombi arızalarında hızlı müdahale talebi en öncelikli beklentiler arasındadır. Altıntepe'de arama yapıldıktan sonra en geç 2 saatte kapıda olma hedefi tüm iş günleri için geçerlidir.",
    serviceContext: "Altıntepe'de yoğun yerleşim düzeninde arıza gün içi çözüm garantisi ve tamir sonrası 30 gün işçilik güvencesi sunulmaktadır.",
    keywords: "altıntepe kombi servisi, maltepe altıntepe kombi tamiri, altıntepe kombi bakımı"
  },
  {
    slug: "kucukyali",
    name: "Küçükyalı",
    districtSlug: "maltepe",
    districtName: "Maltepe",
    metaDescription: "Küçükyalı kombi servisi - Maltepe Küçükyalı'da kombi tamir ve bakım hizmetleri. 0212 212 67 26",
    intro: "Küçükyalı, Maltepe'nin sahil kesiminde, plaj ve marina tesislerine yakın, deniz manzaralı konutlarıyla tercih edilen bir semttir. Sahile yakın yapılarda tuz ve nem içerikli hava, baca sistemlerinin daha hızlı korozyona uğramasına neden olmaktadır. Küçükyalı'da her yıl baca ve hava girişi kontrolü yapılması, olası karbonmonoksit riskini minimize etmek açısından kritik önem taşımaktadır.",
    serviceContext: "Küçükyalı'daki sahile yakın konutlarda korozyon kaynaklı baca hasarı ve eşanjör aşınmasına yönelik yıllık koruyucu bakım paketi sunulmaktadır.",
    keywords: "küçükyalı kombi servisi, maltepe küçükyalı kombi tamiri, küçükyalı kombi bakımı"
  },
  {
    slug: "aydinevler",
    name: "Aydınevler",
    districtSlug: "maltepe",
    districtName: "Maltepe",
    metaDescription: "Aydınevler kombi servisi - Maltepe Aydınevler'de kombi tamir ve bakım hizmetleri. 0212 212 67 26",
    intro: "Aydınevler, Maltepe'nin iç kesimlerinde, TEM otoyoluna yakın, orta ölçekli apartman sitelerinin yoğunlaştığı bir mahalledir. Bölgedeki konutlarda kombi arızalarının büyük çoğunluğu kış başlangıcında tespit edilmektedir; bu nedenle Eylül-Ekim döneminde bakım yaptırmak hem ekonomik hem de pratik bir önlem sunmaktadır. Aydınevler'de kış öncesi erken bakım rezervasyonu yapanlara öncelikli servis ve indirim uygulanmaktadır.",
    serviceContext: "Aydınevler'de kış öncesi bakım kampanyası kapsamında Eylül-Ekim aylarında rezervasyon yaptıran müşterilere öncelikli slot ve indirimli bakım fiyatı sunulmaktadır.",
    keywords: "aydınevler kombi servisi, maltepe aydınevler kombi tamiri, aydınevler kombi bakımı"
  },

  // ── ÜMRANİYE ──────────────────────────────────────────────────────────────
  {
    slug: "atakent",
    name: "Atakent",
    districtSlug: "umraniye",
    districtName: "Ümraniye",
    metaDescription: "Atakent kombi servisi - Ümraniye Atakent'te kombi tamir, bakım ve montaj. 0212 212 67 26",
    intro: "Atakent, Ümraniye'nin planlı kentleşmenin en başarılı örneklerinden birini sunan büyük ölçekli site mahallesinde yer almaktadır. Kapsamlı altyapısı ve yeşil alanlarıyla ailelerin yoğun olarak tercih ettiği bu bölgede site yönetimleri ile anlaşmalı toplu bakım programları uygulanmaktadır. Atakent'te site sakinlerine yönelik indirimli sezonluk bakım paketleri mevcuttur.",
    serviceContext: "Atakent'teki büyük sitelerde site yönetimi koordinasyonuyla toplu kombi bakımı ve arıza takip sistemi uygulanmaktadır.",
    keywords: "atakent kombi servisi, ümraniye atakent kombi tamiri, atakent kombi bakımı"
  },
  {
    slug: "cakmak-umraniye",
    name: "Çakmak",
    districtSlug: "umraniye",
    districtName: "Ümraniye",
    metaDescription: "Ümraniye Çakmak kombi servisi - Ümraniye Çakmak Mahallesi'nde kombi tamir ve bakım. 0212 212 67 26",
    intro: "Çakmak, Ümraniye'nin yoğun konut dokusuna sahip, farklı gelir gruplarından ailelerin bir arada yaşadığı köklü bir mahallesidir. Bölgede büyük çoğunluğu 15 yılı aşkın kombiler hizmet vermekte olup hem bakım hem de yenileme taleplerinde artış gözlemlenmektedir. Çakmak'ta saha teknisyenlerimiz mahallenin her köşesine tam vakitinde ulaşacak şekilde rotalandırılmaktadır.",
    serviceContext: "Çakmak'ta eski kombi stoğu için hem onarım hem de değişim seçenekleri maliyet karşılaştırmalı olarak müşteriye sunulmaktadır.",
    keywords: "çakmak ümraniye kombi servisi, ümraniye çakmak kombi tamiri, çakmak kombi bakımı"
  },
  {
    slug: "idealtepe",
    name: "İdealtepe",
    districtSlug: "umraniye",
    districtName: "Ümraniye",
    metaDescription: "İdealtepe kombi servisi - Ümraniye İdealtepe'de kombi tamir ve bakım hizmetleri. 0212 212 67 26",
    intro: "İdealtepe, Ümraniye'nin güneybatısında, TEM bağlantı yollarına yakın konumuyla erişim kolaylığı sağlayan bir konut bölgesidir. Bölgedeki orta ölçekli apartmanlar yoğun kullanım altında olup ısıtma sezonunda arıza oranları diğer dönemlere kıyasla belirgin şekilde artmaktadır. İdealtepe'de sezon başında kapsamlı bakım yaptıranlar, acil arıza durumlarında öncelikli müdahale hakkı kazanmaktadır.",
    serviceContext: "İdealtepe'de ısıtma sezonu öncesi yapılan bakımlar için iş garantisi bir sonraki yıl bakım tarihine kadar uzatılmaktadır.",
    keywords: "idealtepe kombi servisi, ümraniye idealtepe kombi tamiri, idealtepe kombi bakımı"
  },
  {
    slug: "alemdag",
    name: "Alemdağ",
    districtSlug: "umraniye",
    districtName: "Ümraniye",
    metaDescription: "Alemdağ kombi servisi - Ümraniye Alemdağ'da kombi tamir ve bakım hizmetleri. 0212 212 67 26",
    intro: "Alemdağ, Ümraniye'nin orman alanlarına yakın kuzey kesiminde yer alan, müstakil ev ve bahçeli yapıların hâkim olduğu sakin bir bölgedir. Yüksek kotlu bu alanda kış aylarında donma riski daha fazla hissedilmekte; kombilerin donma koruma modunun düzgün çalışıp çalışmadığının yıllık kontrolü kritik önem taşımaktadır. Alemdağ'da kış öncesi müdahale ekibi bölgeye özel rotasyon planlamasıyla görevlendirilmektedir.",
    serviceContext: "Alemdağ'ın yüksek kesimlerinde yaşayan sakinlere yönelik donma koruma testi ve boru izolasyon değerlendirmesi servis kapsamına dahildir.",
    keywords: "alemdağ kombi servisi, ümraniye alemdağ kombi tamiri, alemdağ kombi bakımı"
  },
  {
    slug: "parseller",
    name: "Parseller",
    districtSlug: "umraniye",
    districtName: "Ümraniye",
    metaDescription: "Parseller kombi servisi - Ümraniye Parseller'de kombi tamir ve bakım hizmetleri. 0212 212 67 26",
    intro: "Parseller, Ümraniye'nin doğusunda kentsel dönüşümün sürdüğü, yeni konutların yanı sıra eski yapıların da yer aldığı karma bir mahalledir. Dönüşüm sürecindeki binalarda eski kombi sistemleri ile yeni kurulumlar bir arada bulunmaktadır; bu durum kapsamlı servis uzmanlığı gerektirmektedir. Parseller'de kombi değişimini düşünenler için demo ziyareti ve yeni cihaz öneri hizmeti ücretsiz olarak sunulmaktadır.",
    serviceContext: "Parseller'de kentsel dönüşüm kapsamındaki binalarda eski kombinin sökümü, yeni cihaz montajı ve gaz tesisatı revizyonu tek seferde gerçekleştirilmektedir.",
    keywords: "parseller kombi servisi, ümraniye parseller kombi tamiri, parseller kombi bakımı"
  },

  // ── KARTAL ──────────────────────────────────────────────────────────────
  {
    slug: "soganlik",
    name: "Soğanlık",
    districtSlug: "kartal",
    districtName: "Kartal",
    metaDescription: "Soğanlık kombi servisi - Kartal Soğanlık'ta kombi tamir, bakım ve montaj hizmetleri. 0212 212 67 26",
    intro: "Soğanlık, Kartal'ın en kalabalık mahallelerinden biri olup geniş konut blokları ve cadde üzeri ticaret alanlarıyla yoğun bir kentsel dokuya sahiptir. Yüksek nüfus yoğunluğu ile birlikte kombi servis talebi de sürekli artış göstermekte; bölgeye ayrılmış sabit teknisyen rotamız sayesinde müdahale süreleri kısa tutulmaktadır. Soğanlık'ta hafta içi 08.00-20.00, hafta sonu 09.00-17.00 arası kesintisiz servis sunulmaktadır.",
    serviceContext: "Soğanlık'ta yoğun konut bölgesi avantajıyla gün içi birden fazla adrese hizmet verilebilmekte; bu durum randevu esnekliğini artırmaktadır.",
    keywords: "soğanlık kombi servisi, kartal soğanlık kombi tamiri, soğanlık kombi bakımı"
  },
  {
    slug: "yakacik",
    name: "Yakacık",
    districtSlug: "kartal",
    districtName: "Kartal",
    metaDescription: "Yakacık kombi servisi - Kartal Yakacık'ta kombi tamir ve bakım hizmetleri. 0212 212 67 26",
    intro: "Yakacık, Kartal'ın sanayi ve konut alanlarının iç içe geçtiği, çeşitli büyüklüklerde yapıların bulunduğu köklü bir mahallesidir. Sanayi tesislerinde çalışan aileler yoğun saatlerde eve döndüğünde acil servis talebinde bulunmakta; bu nedenle bölgeye yönelik akşam saati servisi planlaması özenle yapılmaktadır. Yakacık'ta 19.00-22.00 saatleri arasında mesai sonrası servis taleplerine karşılık verilmektedir.",
    serviceContext: "Yakacık'ta mesai saatleri dışı acil kombi tamiri için özel gece servis planlaması uygulanmakta; ek ücret öncesinde bilgilendirme yapılmaktadır.",
    keywords: "yakacık kombi servisi, kartal yakacık kombi tamiri, yakacık kombi bakımı"
  },
  {
    slug: "kordonboyu",
    name: "Kordonboyu",
    districtSlug: "kartal",
    districtName: "Kartal",
    metaDescription: "Kordonboyu kombi servisi - Kartal Kordonboyu'nda kombi tamir ve bakım hizmetleri. 0212 212 67 26",
    intro: "Kordonboyu, Kartal sahil şeridinde deniz manzaralı konumu ile konut ve ticaretin iç içe yaşandığı bir bölgedir. Sahil hattına yakın yapılarda nem ve tuzlu hava baca sistemlerini ve dış panelleri olumsuz etkilemekte; bu nedenle yıllık bakımlarda dış bileşen kontrolü özellikle önerilmektedir. Kordonboyu'nda sahil kesimindeki binalara hizmet veren teknisyenlerimiz bu bölgenin özelliklerini iyi bilmektedir.",
    serviceContext: "Kordonboyu'ndaki sahile yakın binalarda yıllık bakımda baca çıkışı, hava girişi ve dış panel korozyon kontrolü standart olarak yapılmaktadır.",
    keywords: "kordonboyu kombi servisi, kartal kordonboyu kombi tamiri, kordonboyu kombi bakımı"
  },
  {
    slug: "atalar",
    name: "Atalar",
    districtSlug: "kartal",
    districtName: "Kartal",
    metaDescription: "Atalar kombi servisi - Kartal Atalar'da kombi tamir ve bakım hizmetleri. 0212 212 67 26",
    intro: "Atalar, Kartal ile Maltepe sınırında yer alan, yerleşik aile mahallesi özelliğiyle sakin ve köklü bir yapıya sahiptir. Bölgede apartman yoğunluğu yüksek olup kış aylarında ısınma sorunu yaşayan sakinlerin arama yoğunluğu belirgin biçimde artmaktadır. Atalar'da kış sezonunda oluşabilecek yoğun talebe hazırlıklı olabilmek için Ekim ayında erken randevu oluşturmanızı öneririz.",
    serviceContext: "Atalar'da sezon başında erken bakım yaptıran sakinlere kış boyunca geçerli öncelikli arıza müdahale hakkı tanınmaktadır.",
    keywords: "atalar kombi servisi, kartal atalar kombi tamiri, atalar kombi bakımı"
  },

  // ── PENDİK ──────────────────────────────────────────────────────────────
  {
    slug: "kaynarca",
    name: "Kaynarca",
    districtSlug: "pendik",
    districtName: "Pendik",
    metaDescription: "Kaynarca kombi servisi - Pendik Kaynarca'da kombi tamir, bakım ve montaj hizmetleri. 0212 212 67 26",
    intro: "Kaynarca, Pendik'in merkez mahallelerinden biri olup köklü konut yapısı ve geniş nüfusuyla ilçenin en yaşlı semtlerinden biridir. Bölgedeki yapı stoğunun önemli bir kısmı 20+ yaşında olup kombi yenileme talebi sürekli artmaktadır. Kaynarca'da yeni kombi montajı için eski cihazın söküm ve bertarafı da hizmet kapsamına dahildir.",
    serviceContext: "Kaynarca'da eski yapılardaki kombi değişiminde doğalgaz tesisatı revizyonu ve yeni montaj aynı ekip tarafından tek seferlik ziyarette tamamlanmaktadır.",
    keywords: "kaynarca kombi servisi, pendik kaynarca kombi tamiri, kaynarca kombi bakımı"
  },
  {
    slug: "kurtkoy",
    name: "Kurtköy",
    districtSlug: "pendik",
    districtName: "Pendik",
    metaDescription: "Kurtköy kombi servisi - Pendik Kurtköy'de kombi tamir ve bakım hizmetleri. 0212 212 67 26",
    intro: "Kurtköy, Sabiha Gökçen Havalimanı'na yakın konumuyla Pendik'in gelişen ticaret ve lojistik merkezine dönüşmekte olan semtidir. Bölgede yeni konut projelerinin artmasıyla birlikte kombi montaj hizmetleri ön plana çıkmakta; inşaat bitim aşamasındaki binalara yönelik hızlı montaj kapasitesi sunulmaktadır. Kurtköy'de konut projesi müteahhitleriyle toplu montaj anlaşmaları yapılabilmektedir.",
    serviceContext: "Kurtköy'de yeni yapı stoğu için kombi montaj, baca bağlantısı ve doğalgaz hattı entegrasyonu kapsamlı kurulum paketiyle sunulmaktadır.",
    keywords: "kurtköy kombi servisi, pendik kurtköy kombi tamiri, kurtköy kombi bakımı"
  },
  {
    slug: "guzelyali-pendik",
    name: "Güzelyalı",
    districtSlug: "pendik",
    districtName: "Pendik",
    metaDescription: "Güzelyalı kombi servisi - Pendik Güzelyalı'da kombi tamir ve bakım hizmetleri. 0212 212 67 26",
    intro: "Güzelyalı, Pendik'in Marmara kıyısındaki sahil mahallesi olup deniz manzaralı site ve rezidanslarıyla öne çıkmaktadır. Sahil hattındaki yapılarda tuzlu hava bileşeni baca gazı çıkışlarını ve dış panelleri olumsuz etkilemekte; korozyon riski standart binalara göre daha yüksek seyretmektedir. Güzelyalı'da sahil konumlu binalara yönelik yıllık koruyucu bakım planlama rehberi ücretsiz paylaşılmaktadır.",
    serviceContext: "Güzelyalı'daki sahil sitelerinde yıllık bakımda tuzlu hava hasarlarına odaklı baca ve panel kontrolü standart servis kapsamındadır.",
    keywords: "güzelyalı kombi servisi, pendik güzelyalı kombi tamiri, güzelyalı kombi bakımı"
  },
  {
    slug: "yenimahalle-pendik",
    name: "Yenimahalle",
    districtSlug: "pendik",
    districtName: "Pendik",
    metaDescription: "Pendik Yenimahalle kombi servisi - Pendik Yenimahalle'de kombi tamir ve bakım. 0212 212 67 26",
    intro: "Yenimahalle, Pendik'in iç kesimlerinde hızlı büyüyen konut stoğuyla dikkat çeken, genç aile nüfusunun yoğunlaştığı bir mahalledir. Bölgede yeni yapılaşmalar devam ettiğinden hem montaj hem de devreye alma talepleri yüksek kalmaktadır. Yenimahalle'de yeni taşınan ailelere kombi kullanım kılavuzu eğitimi ve bakım takvimi hatırlatma hizmeti ücretsiz olarak sunulmaktadır.",
    serviceContext: "Pendik Yenimahalle'de yeni taşınan konut sahiplerine kombi kontrolü, kullanım eğitimi ve ilk yıl bakım planlama paketi uygulanmaktadır.",
    keywords: "pendik yenimahalle kombi servisi, pendik kombi tamiri, yenimahalle kombi bakımı"
  },

  // ── BEYKOZ ──────────────────────────────────────────────────────────────
  {
    slug: "pasabahce",
    name: "Paşabahçe",
    districtSlug: "beykoz",
    districtName: "Beykoz",
    metaDescription: "Paşabahçe kombi servisi - Beykoz Paşabahçe'de kombi tamir ve bakım hizmetleri. 0212 212 67 26",
    intro: "Paşabahçe, Beykoz'un Boğaz kıyısında tarihi cam fabrikasının miras alanına komşu, sakin ve köklü bir mahallesidir. Bölgedeki yapıların büyük bölümü eski olmakla birlikte son yıllarda modernizasyon çalışmaları hız kazanmış ve hermetik kombi sistemlerine geçiş artmıştır. Paşabahçe'de eski bacalı kombilerden hermetik sisteme dönüşüm için ücretsiz teknik fizibilite yapılmaktadır.",
    serviceContext: "Paşabahçe'de bacalı-hermetik sistem dönüşümünde baca mühendislik hesabı ve gerekli tadilat tahmini ücretsiz keşifle sunulmaktadır.",
    keywords: "paşabahçe kombi servisi, beykoz paşabahçe kombi tamiri, paşabahçe kombi bakımı"
  },
  {
    slug: "kavacik",
    name: "Kavacık",
    districtSlug: "beykoz",
    districtName: "Beykoz",
    metaDescription: "Kavacık kombi servisi - Beykoz Kavacık'ta kombi tamir ve bakım hizmetleri. 0212 212 67 26",
    intro: "Kavacık, TEM otoyolunun Anadolu yakasındaki çıkışına yakın konumuyla Beykoz'un en gelişmiş ticaret ve konut bölgelerinden biridir. Bölgedeki plaza ve lüks konut projelerinde yoğuşmalı ve yerden ısıtmalı sistemler tercih edilmekte; bu sistemlerin bakımı özel teknik bilgi gerektirmektedir. Kavacık'ta kurumsal ofis ve rezidanslara yönelik SLA bazlı periyodik bakım sözleşmesi sunulmaktadır.",
    serviceContext: "Kavacık'taki ofis ve rezidanslarda yıllık bakım sözleşmesiyle tüm arızalar belirlenmiş yanıt süresi içinde giderilmekte ve rapor düzenlenmektedir.",
    keywords: "kavacık kombi servisi, beykoz kavacık kombi tamiri, kavacık kombi bakımı"
  },

  // ── SANCAKTEPE ──────────────────────────────────────────────────────────────
  {
    slug: "samandira",
    name: "Samandıra",
    districtSlug: "sancaktepe",
    districtName: "Sancaktepe",
    metaDescription: "Samandıra kombi servisi - Sancaktepe Samandıra'da kombi tamir ve bakım hizmetleri. 0212 212 67 26",
    intro: "Samandıra, Sancaktepe'nin en kalabalık ve köklü mahallesi olup geniş konut sitelerinden müstakil evlere kadar çeşitli yapı türlerini barındırmaktadır. Bölge sakinlerinin büyük çoğunluğu uzun yıllardır burada ikamet etmekte; bu durum kombinlerin yaşlanmasını ve yoğun servis ihtiyacını beraberinde getirmektedir. Samandıra'da geniş coğrafi kapsam nedeniyle iki teknisyen rotası eş zamanlı olarak görevlendirilmektedir.",
    serviceContext: "Samandıra'da konut yoğunluğuna karşılık verebilmek için çift teknisyen rotası ile gün içi müdahale kapasitesi artırılmıştır.",
    keywords: "samandıra kombi servisi, sancaktepe samandıra kombi tamiri, samandıra kombi bakımı"
  },
  {
    slug: "sarigazi",
    name: "Sarıgazi",
    districtSlug: "sancaktepe",
    districtName: "Sancaktepe",
    metaDescription: "Sarıgazi kombi servisi - Sancaktepe Sarıgazi'de kombi tamir ve bakım hizmetleri. 0212 212 67 26",
    intro: "Sarıgazi, Sancaktepe'nin E-5 otoyoluna yakın, karma konut ve küçük sanayi alanlarından oluşan hareketli bir mahallesidir. Bölgede farklı gelir gruplarından sakinler ikamet etmekte; uygun fiyatlı ve hızlı müdahale kombine hizmetine olan talep yüksek kalmaktadır. Sarıgazi'de her bütçeye uygun tamir ve bakım seçenekleri sunulmakta; kredi kartıyla taksitli ödeme imkânı sağlanmaktadır.",
    serviceContext: "Sarıgazi'de ekonomik bakım paketleri ve taksitli ödeme seçeneği ile kombi servisinin erişilebilirliği artırılmaktadır.",
    keywords: "sarıgazi kombi servisi, sancaktepe sarıgazi kombi tamiri, sarıgazi kombi bakımı"
  },
  {
    slug: "fatih-sancaktepe",
    name: "Fatih",
    districtSlug: "sancaktepe",
    districtName: "Sancaktepe",
    metaDescription: "Sancaktepe Fatih kombi servisi - Sancaktepe Fatih Mahallesi'nde kombi tamir ve bakım. 0212 212 67 26",
    intro: "Sancaktepe Fatih Mahallesi, ilçenin yeni yerleşim alanlarından biri olup son on yılda hız kazanan konut üretimiyle büyük büyüme göstermiştir. Yeni yapıların ağırlıklı olduğu bu bölgede montaj ve devreye alma hizmetlerine yoğun talep yaşanmakta; garanti kapsamındaki ilk bakımlar da servis ekibimizce yürütülmektedir.",
    serviceContext: "Sancaktepe Fatih'te yeni teslim konutlarda devreye alma, ilk bakım ve kullanıcı eğitimi birlikte sunulmaktadır.",
    keywords: "sancaktepe fatih kombi servisi, sancaktepe kombi tamiri, fatih mahalle kombi bakımı"
  }
];

export function getNeighborhoodDetail(districtSlug: string, neighborhoodSlug: string): NeighborhoodDetail | null {
  return details.find(n => n.districtSlug === districtSlug && n.slug === neighborhoodSlug) || null;
}

export function getNeighborhoodsByDistrict(districtSlug: string): NeighborhoodDetail[] {
  return details.filter(n => n.districtSlug === districtSlug);
}

export const allNeighborhoodDetails: NeighborhoodDetail[] = details;
