export interface District {
  slug: string;
  name: string;
  title: string;
  description: string;
  metaDescription: string;
  keywords: string;
  uniqueContent: string;
}

export const districts: District[] = [
  {
    slug: "sisli",
    name: "Şişli",
    title: "Şişli Kombi Servisi",
    description: "Şişli'de 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Şişli kombi servisi - Şişli'de kombi arıza, bakım, tamir, montaj ve petek temizleme hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "şişli kombi servisi, şişli kombi tamiri, şişli kombi bakımı, şişli kombi montajı",
    uniqueContent: "Şişli, İstanbul'un en yoğun nüfuslu ilçelerinden biri olup çok katlı eski apartman stoğu nedeniyle kombi bakım ve tamir ihtiyacı oldukça yüksektir. Özellikle Bozkurt, Feriköy ve Gültepe mahallelerindeki eski binalarda uzun süredir kullanılan kombilerin yıllık bakımının aksatılması, kış ortasında ani arızalara yol açmaktadır. Şişli'de yoğun kent trafiğine rağmen teknisyenlerimiz en hızlı güzergahı kullanarak 2 saat içinde adresinize ulaşmaktadır."
  },
  {
    slug: "besiktas",
    name: "Beşiktaş",
    title: "Beşiktaş Kombi Servisi",
    description: "Beşiktaş'ta 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Beşiktaş kombi servisi - Beşiktaş'ta kombi arıza, bakım, tamir, montaj ve petek temizleme hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "beşiktaş kombi servisi, beşiktaş kombi tamiri, beşiktaş kombi bakımı, beşiktaş kombi montajı",
    uniqueContent: "Boğaz kıyısında yer alan Beşiktaş'ta denizden gelen nem, kombilerin ısı eşanjörü ve baca sistemlerini diğer ilçelere kıyasla daha hızlı aşındırmaktadır. Levent, Etiler ve Ortaköy gibi lüks konut bölgelerinde Vaillant ve Buderus marka kombiler yaygın olup bu markaların yetkili servisi dışında da güvenle tamir edilebilmektedir. Beşiktaş'ın dar sokaklarına ve köprü trafiğine hakim teknisyenlerimiz, ilçenin her noktasına hızlı ulaşım sağlamaktadır."
  },
  {
    slug: "kadikoy",
    name: "Kadıköy",
    title: "Kadıköy Kombi Servisi",
    description: "Kadıköy'de 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Kadıköy kombi servisi - Kadıköy'de kombi arıza, bakım, tamir, montaj ve petek temizleme hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "kadıköy kombi servisi, kadıköy kombi tamiri, kadıköy kombi bakımı, kadıköy kombi montajı",
    uniqueContent: "Anadolu yakasının merkezi konumundaki Kadıköy, hem eski dönem yapılarını hem de modern siteleri barındıran karma bir ilçedir. Moda, Caferağa ve Fenerbahçe mahallelerindeki çok katlı eski apartmanlarda kalorifer sisteminden kombi sistemine geçiş projelerinde sık hizmet vermekteyiz. Kadıköy'de Anadolu yakasına özgü sert kış koşulları nedeniyle Ekim ayı başında gerçekleştirilen kış öncesi kombi bakımı, mevsim boyunca kesintisiz ısınma sağlamak açısından kritik önem taşımaktadır."
  },
  {
    slug: "uskudar",
    name: "Üsküdar",
    title: "Üsküdar Kombi Servisi",
    description: "Üsküdar'da 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Üsküdar kombi servisi - Üsküdar'da kombi arıza, bakım, tamir, montaj ve petek temizleme hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "üsküdar kombi servisi, üsküdar kombi tamiri, üsküdar kombi bakımı, üsküdar kombi montajı",
    uniqueContent: "Üsküdar, İstanbul'un en köklü ilçelerinden biri olarak yüksek yapı yoğunluğu ve eski bina stoğuyla öne çıkmaktadır. Çengelköy, Kısıklı ve Bulgurlu gibi yüksek kesimlerde kış aylarında sıcaklık oldukça düşmekte, bu da kombilerin daha yoğun çalışmasına ve erken yıpranmasına neden olmaktadır. Üsküdar'ın engebeli yapısı ve trafik koşullarına hakim olan ekibimiz, ilçenin tüm mahallelerine etkin hizmet sunmaktadır."
  },
  {
    slug: "fatih",
    name: "Fatih",
    title: "Fatih Kombi Servisi",
    description: "Fatih'te 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Fatih kombi servisi - Fatih'te kombi arıza, bakım, tamir, montaj ve petek temizleme hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "fatih kombi servisi, fatih kombi tamiri, fatih kombi bakımı, fatih kombi montajı",
    uniqueContent: "Fatih, İstanbul'un tarihi yarımadasında yer aldığından büyük bölümü onlarca yıllık bina stoğundan oluşmakta; bu durum petek tıkanması ve eski baca sistemleri gibi sorunları daha sık gündeme getirmektedir. Aksaray, Topkapı ve Balat gibi yoğun mahallelerde kalorifer sisteminden kombi sistemine geçişlerde ve eski kombilerin yenilenmesinde sıklıkla hizmet vermekteyiz. Dar sokaklara ve tarihi doku içindeki adres yapısına hakim teknisyenlerimiz, Fatih'in her köşesine zamanında ulaşmaktadır."
  },
  {
    slug: "beyoglu",
    name: "Beyoğlu",
    title: "Beyoğlu Kombi Servisi",
    description: "Beyoğlu'nda 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Beyoğlu kombi servisi - Beyoğlu'nda kombi arıza, bakım, tamir, montaj ve petek temizleme hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "beyoğlu kombi servisi, beyoğlu kombi tamiri, beyoğlu kombi bakımı, beyoğlu kombi montajı",
    uniqueContent: "Beyoğlu'nda Pera ve Galata bölgelerindeki tarihi apartmanların baca sistemleri çoğunlukla orijinal yapıyı korumakta olup bu durum modern kombilerin montajında özel teknik bilgi gerektirmektedir. Özellikle kış aylarında Boğaz'dan esen sert rüzgarlar Beyoğlu'ndaki binaların ısı kaybını artırmakta, kombilerin daha uzun süreli ve yoğun çalışması arıza olasılığını yükseltmektedir. Kasımpaşa, Çukurcuma ve Tarlabaşı gibi bölgelerde uzun yıllardır hizmet veriyor, ilçenin yapısal özelliklerini iyi tanıyan kadromuzla hızlı çözüm sunuyoruz."
  },
  {
    slug: "bakirkoy",
    name: "Bakırköy",
    title: "Bakırköy Kombi Servisi",
    description: "Bakırköy'de 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Bakırköy kombi servisi - Bakırköy'de kombi arıza, bakım, tamir, montaj ve petek temizleme hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "bakırköy kombi servisi, bakırköy kombi tamiri, bakırköy kombi bakımı, bakırköy kombi montajı",
    uniqueContent: "Marmara kıyısında yer alan Bakırköy'de deniz nemine bağlı korozyon, kombi eşanjörlerini ve baca borularını hızla etkileyen başlıca faktördür. Ataköy, Yeşilköy ve Florya gibi yazlık ve daimi konutların iç içe geçtiği mahallelerde hem sezonluk bakım hem de acil tamir talebi yoğundur. Bakırköy'de özellikle kış başlangıcında çok sayıda talepte bulunan müşterilerimize öncelikli randevu imkânı sunmaktayız."
  },
  {
    slug: "sariyer",
    name: "Sarıyer",
    title: "Sarıyer Kombi Servisi",
    description: "Sarıyer'de 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Sarıyer kombi servisi - Sarıyer'de kombi arıza, bakım, tamir, montaj ve petek temizleme hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "sarıyer kombi servisi, sarıyer kombi tamiri, sarıyer kombi bakımı, sarıyer kombi montajı",
    uniqueContent: "İstanbul'un en kuzey ilçesi olan Sarıyer, Boğaz boyunca uzanan coğrafyası nedeniyle kış aylarında İstanbul ortalamasının üzerinde soğuk ve rüzgar almaktadır. Tarabya, Büyükdere ve Kilyos gibi bölgelerdeki lüks konutlarda Buderus ve Vaillant marka yerden ısıtma sistemleri ile kombiler yaygın olup bu sistemlerin bakımında uzmanlaşmış kadromuz hizmet vermektedir. Sarıyer'in uzun sahil şeridi boyunca farklı noktalara hızlı ulaşım için ilçeye özel teknisyen planlaması yapılmaktadır."
  },
  {
    slug: "atasehir",
    name: "Ataşehir",
    title: "Ataşehir Kombi Servisi",
    description: "Ataşehir'de 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Ataşehir kombi servisi - Ataşehir'de kombi arıza, bakım, tamir, montaj ve petek temizleme hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "ataşehir kombi servisi, ataşehir kombi tamiri, ataşehir kombi bakımı, ataşehir kombi montajı",
    uniqueContent: "Ataşehir, İstanbul'un en hızlı gelişen finans ve konut bölgelerinden biri olarak son on yılda çok sayıda yüksek katlı rezidans ve site projesiyle büyümüştür. Bu modern yapılarda yaygın olarak tercih edilen Baymak, Vaillant ve Ariston kombiler için periyodik bakım ve garanti kapsamı dışı tamir hizmetleri sunmaktayız. Ataşehir'deki site yönetimleriyle kurduğumuz uzun vadeli servis anlaşmaları sayesinde toplu bakım organizasyonu da gerçekleştiriyoruz."
  },
  {
    slug: "maltepe",
    name: "Maltepe",
    title: "Maltepe Kombi Servisi",
    description: "Maltepe'de 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Maltepe kombi servisi - Maltepe'de kombi arıza, bakım, tamir, montaj ve petek temizleme hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "maltepe kombi servisi, maltepe kombi tamiri, maltepe kombi bakımı, maltepe kombi montajı",
    uniqueContent: "Marmara kıyısı boyunca uzanan Maltepe, sahil şeridindeki eski binalarda yoğunlaşan nem sorunuyla birlikte iç kesimlerdeki modern siteleri de bünyesinde barındırmaktadır. Bağlarbaşı, Küçükyalı ve Altayçeşme mahallelerinde farklı dönemlerde inşa edilmiş konutlarda hem eski kalorifer dönüşüm projeleri hem de yeni kombi montajları gerçekleştiriyoruz. Maltepe'de TEM bağlantıları sayesinde teknisyenlerimiz ilçenin her noktasına kısa sürede ulaşmaktadır."
  },
  {
    slug: "pendik",
    name: "Pendik",
    title: "Pendik Kombi Servisi",
    description: "Pendik'te 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Pendik kombi servisi - Pendik'te kombi arıza, bakım, tamir, montaj ve petek temizleme hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "pendik kombi servisi, pendik kombi tamiri, pendik kombi bakımı, pendik kombi montajı",
    uniqueContent: "Pendik, İstanbul'un doğusunda yer alan ve hem sanayi hem de yoğun konut alanlarını bünyesinde barındıran geniş bir ilçedir. Yayalar, Kurtköy ve Kavakpınar gibi hızla büyüyen mahallelerinde yeni konut projelerinin yanı sıra eski gecekondu dönüşüm binaları da bulunmakta; bu çeşitlilik farklı marka ve model kombilere olan servis ihtiyacını artırmaktadır. Sabiha Gökçen Havalimanı çevresindeki yeni yapılaşma bölgelerine de hızla ulaşan teknisyenlerimiz tüm Pendik'e kesintisiz hizmet sunmaktadır."
  },
  {
    slug: "umraniye",
    name: "Ümraniye",
    title: "Ümraniye Kombi Servisi",
    description: "Ümraniye'de 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Ümraniye kombi servisi - Ümraniye'de kombi arıza, bakım, tamir, montaj ve petek temizleme hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "ümraniye kombi servisi, ümraniye kombi tamiri, ümraniye kombi bakımı, ümraniye kombi montajı",
    uniqueContent: "Ümraniye, son yıllarda İstanbul'un en çok göç alan ve hızlı büyüyen ilçelerinden biri haline gelmiş olup konut stoğu hem yeni sitelerden hem de 1980-2000'li yıllarda yapılmış eski apartmanlardan oluşmaktadır. Çakmak, Site ve Yukarıdudullu mahallelerindeki yoğun yapılaşma nedeniyle kombi montaj ve bakım talebinin en sık yaşandığı bölgeler arasındadır. Ümraniye'nin E-5 ve TEM kavşaklarına yakınlığı, teknisyenlerimizin tüm alt mahallelere hızlı ulaşmasını kolaylaştırmaktadır."
  },
  {
    slug: "gaziosmanpasa",
    name: "Gaziosmanpaşa",
    title: "Gaziosmanpaşa Kombi Servisi",
    description: "Gaziosmanpaşa'da 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Gaziosmanpaşa kombi servisi - Gaziosmanpaşa'da kombi arıza, bakım, tamir, montaj ve petek temizleme hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "gaziosmanpaşa kombi servisi, gaziosmanpaşa kombi tamiri, gaziosmanpaşa kombi bakımı",
    uniqueContent: "Gaziosmanpaşa, Avrupa yakasının en kalabalık ilçelerinden biri olup büyük çoğunluğu 1970-1990'lı yıllarda inşa edilmiş yoğun apartman bloklarından oluşmaktadır. Karadeniz kökenli nüfusun yoğun olduğu bu ilçede kış aylarının ağır geçmesi, kombi kullanımını yıl içinde en üst düzeye çıkarmakta ve bakım ihtiyacını kritik hale getirmektedir. Sarıgöl, Yıldıztabya ve Karadolap mahallelerinde uzun yıllardır sürdürdüğümüz hizmet deneyimiyle Gaziosmanpaşa'nın en güvenilir kombi servisi olarak biliniyoruz."
  },
  {
    slug: "bagcilar",
    name: "Bağcılar",
    title: "Bağcılar Kombi Servisi",
    description: "Bağcılar'da 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Bağcılar kombi servisi - Bağcılar'da kombi arıza, bakım, tamir, montaj ve petek temizleme hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "bağcılar kombi servisi, bağcılar kombi tamiri, bağcılar kombi bakımı, bağcılar kombi montajı",
    uniqueContent: "Bağcılar, İstanbul'un en kalabalık ilçelerinden biri olup sanayi ve konut alanlarının iç içe geçtiği yoğun bir yapıya sahiptir. İlçedeki eski apartman stoğunda kış sezonunda yoğunlaşan kombi arızaları, özellikle gaz vanası ve ateşleme sorunu olarak öne çıkmaktadır. Mahmutbey, Yenimahalle ve Bağlar gibi mahallelere aynı gün servis garantisiyle hizmet veren teknisyenlerimiz, Bağcılar'ın tüm kesimlerine kolayca ulaşmaktadır."
  },
  {
    slug: "kartal",
    name: "Kartal",
    title: "Kartal Kombi Servisi",
    description: "Kartal'da 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Kartal kombi servisi - Kartal'da kombi arıza, bakım, tamir, montaj ve petek temizleme hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "kartal kombi servisi, kartal kombi tamiri, kartal kombi bakımı, kartal kombi montajı",
    uniqueContent: "Kartal, Anadolu yakasında sanayi dönüşümünü tamamlamış ve yeni konut projelerinin hız kazandığı bir ilçe olarak öne çıkmaktadır. Sahil şeridindeki yeni yapılar ile arka mahallelerdeki eski binalarda farklı kombi markaları kullanılmakta olup her iki yapı tipine de uygun servis kadromuzla hizmet sunuyoruz. Kartal'da metro hattının uzandığı güzergah boyunca teknisyenlerimiz trafik yoğunluğundan bağımsız biçimde hızlı hareket etmektedir."
  },
  {
    slug: "tuzla",
    name: "Tuzla",
    title: "Tuzla Kombi Servisi",
    description: "Tuzla'da 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Tuzla kombi servisi - Tuzla'da kombi arıza, bakım, tamir, montaj ve petek temizleme hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "tuzla kombi servisi, tuzla kombi tamiri, tuzla kombi bakımı, tuzla kombi montajı",
    uniqueContent: "Tuzla, İstanbul'un en doğu ucunda yer alan ve tersaneler ile organize sanayi bölgelerinin yanı sıra geniş konut alanlarına ev sahipliği yapan bir ilçedir. Denize yakın konumu nedeniyle tuz içerikli nem, özellikle sahil kesimindeki konutlarda kombi dış ünitelerini ve baca sistemlerini hızla aşındırmaktadır. Tuzla'nın geniş coğrafyasına uygun olarak iki farklı güzergahta çalışan teknisyenlerimiz, tüm mahallelere aynı gün ulaşım garantisi vermektedir."
  },
  {
    slug: "kucukcekmece",
    name: "Küçükçekmece",
    title: "Küçükçekmece Kombi Servisi",
    description: "Küçükçekmece'de 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Küçükçekmece kombi servisi - Küçükçekmece'de kombi arıza, bakım, tamir, montaj hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "küçükçekmece kombi servisi, küçükçekmece kombi tamiri, küçükçekmece kombi bakımı",
    uniqueContent: "Küçükçekmece Gölü kıyısında yer alan bu ilçede göl nemi, bölgedeki konutlarda yoğunlaşma ve baca sorunlarına yol açan önemli bir faktördür. Halkalı, Florya ve Atakent gibi farklı yapı karakterine sahip mahallelerde hem eski hem de yeni nesil kombilere servis vermekteyiz. E-5 karayolu üzerindeki merkezi konumu sayesinde Küçükçekmece'nin tüm alt bölgelerine kısa sürede ulaşan ekibimiz, ilçede kesintisiz hizmet sunmaktadır."
  },
  {
    slug: "avcilar",
    name: "Avcılar",
    title: "Avcılar Kombi Servisi",
    description: "Avcılar'da 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Avcılar kombi servisi - Avcılar'da kombi arıza, bakım, tamir, montaj ve petek temizleme hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "avcılar kombi servisi, avcılar kombi tamiri, avcılar kombi bakımı, avcılar kombi montajı",
    uniqueContent: "Avcılar, İstanbul Üniversitesi Avcılar Kampüsü çevresinde gelişen yoğun öğrenci ve aile konutlarıyla birlikte Marmara kıyısında da yerleşim alanlarına sahip bir ilçedir. Deniz cephesindeki binalarda nem kaynaklı baca sorunları sıklıkla yaşanırken iç kesimlerdeki apartmanlarda eskiyen ısıtma sistemleri nedeniyle petek temizleme ve kombi bakım talepleri yoğunlaşmaktadır. Avcılar'da uygun fiyatlı servis politikamızla hem kiracı hem de ev sahibi müşterilerimize çözüm odaklı hizmet sunuyoruz."
  },
  {
    slug: "eyupsultan",
    name: "Eyüpsultan",
    title: "Eyüpsultan Kombi Servisi",
    description: "Eyüpsultan'da 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Eyüpsultan kombi servisi - Eyüpsultan'da kombi arıza, bakım, tamir, montaj ve petek temizleme hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "eyüpsultan kombi servisi, eyüpsultan kombi tamiri, eyüpsultan kombi bakımı, eyüpsultan kombi montajı",
    uniqueContent: "Eyüpsultan, Haliç kıyısında tarihi dokuyu koruyan yapılarıyla birlikte Alibeyköy ve Göktürk gibi modern konut alanlarını da bünyesinde barındıran geniş bir ilçedir. Haliç'in nem etkisi altındaki kıyı mahallelerinde baca ve eşanjör sorunları daha sık görülürken yüksek kesimlerdeki yeni yapılar hem montaj hem de periyodik bakım hizmeti talep etmektedir. Eyüpsultan'ın yoğun trafik noktalarına hakim teknisyenlerimiz, ilçenin tüm semtlerine etkin servis sağlamaktadır."
  },
  {
    slug: "basaksehir",
    name: "Başakşehir",
    title: "Başakşehir Kombi Servisi",
    description: "Başakşehir'de 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Başakşehir kombi servisi - Başakşehir'de kombi arıza, bakım, tamir, montaj ve petek temizleme hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "başakşehir kombi servisi, başakşehir kombi tamiri, başakşehir kombi bakımı, başakşehir kombi montajı",
    uniqueContent: "Başakşehir, son on beş yılda planlı yapılaşmayla İstanbul'un en düzenli konut bölgelerinden biri haline gelmiş; toplu konut projelerinde standart olarak kullanılan Baymak ve Vaillant kombiler bölgede en çok servis talep edilen markalar arasına girmiştir. Bölgedeki yapıların ortalama yaşının henüz 10-15 yıl olması nedeniyle servis talepleri daha çok garanti süresi dolan ekipmanlarda yaşanan arızalar ve ilk kapsamlı bakım hizmetleri üzerine yoğunlaşmaktadır. Başakşehir'deki geniş konut sitelerinde toplu bakım organizasyonu da gerçekleştirmekteyiz."
  },
  {
    slug: "zeytinburnu",
    name: "Zeytinburnu",
    title: "Zeytinburnu Kombi Servisi",
    description: "Zeytinburnu'nda 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Zeytinburnu kombi servisi - Zeytinburnu'nda kombi arıza, bakım, tamir, montaj hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "zeytinburnu kombi servisi, zeytinburnu kombi tamiri, zeytinburnu kombi bakımı",
    uniqueContent: "Zeytinburnu, tekstil sektörünün yoğunlaştığı sanayi alanlarının yanı sıra kentsel dönüşümle yenilenen konut bölgelerini de barındıran dinamik bir ilçedir. Merkezefendi ve Çırpıcı mahallelerinde eskiyen binaların yıkılarak yeni yapıların inşa edildiği bu süreçte kombi kurulum ve montaj taleplerinde belirgin bir artış yaşanmaktadır. Zeytinburnu'nun E-5 üzerindeki merkezi konumu, teknisyenlerimizin İstanbul'un farklı noktalarından hızla ulaşabilmesine olanak tanımaktadır."
  },
  {
    slug: "gungoren",
    name: "Güngören",
    title: "Güngören Kombi Servisi",
    description: "Güngören'de 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Güngören kombi servisi - Güngören'de kombi arıza, bakım, tamir, montaj ve petek temizleme hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "güngören kombi servisi, güngören kombi tamiri, güngören kombi bakımı, güngören kombi montajı",
    uniqueContent: "İstanbul'un en küçük yüz ölçümlü ilçelerinden biri olan Güngören, yüksek nüfus yoğunluğuyla birlikte çok katlı eski apartman bloklarının hâkim olduğu bir yapıya sahiptir. Güneştepe ve Haznedar mahallelerindeki bu binalarda on yılı aşan kombilerin ateşleyici, genleşme tankı ve baskı ventili gibi sarf malzemeleri düzenli aralıklarla yenilenmesi gerekmektedir. Güngören'de uygun fiyatlı orijinal ve OEM parça kullanımıyla kalıcı çözümler sunmaktayız."
  },
  {
    slug: "bahcelievler",
    name: "Bahçelievler",
    title: "Bahçelievler Kombi Servisi",
    description: "Bahçelievler'de 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Bahçelievler kombi servisi - Bahçelievler'de kombi arıza, bakım, tamir, montaj hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "bahçelievler kombi servisi, bahçelievler kombi tamiri, bahçelievler kombi bakımı",
    uniqueContent: "Bahçelievler, E-5 karayolu boyunca yoğunlaşan ticaret alanları ile iç sokaklardaki kalabalık konut mahallelerini bir arada bulunduran geniş bir ilçedir. Şirinevler, Yenibosna ve Çobançeşme gibi mahallelerde yaşayan ailelerin büyük bölümü onlarca yıllık apartmanlarda ikamet etmekte; bu durum yıpranmış ısıtma sistemleri için düzenli servis ihtiyacını doğurmaktadır. Bahçelievler merkezinde konuşlu teknisyen ekibimiz, ilçenin tüm sokaklarına ortalama 45-60 dakikada ulaşmaktadır."
  },
  {
    slug: "esenler",
    name: "Esenler",
    title: "Esenler Kombi Servisi",
    description: "Esenler'de 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Esenler kombi servisi - Esenler'de kombi arıza, bakım, tamir, montaj ve petek temizleme hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "esenler kombi servisi, esenler kombi tamiri, esenler kombi bakımı, esenler kombi montajı",
    uniqueContent: "Esenler, büyük otobüs terminali çevresinde konumlanan ve yoğun konut alanlarıyla bilinen bir ilçe olup eski yapı stoğu nedeniyle kombi arızaları özellikle kış aylarında yoğunlaşmaktadır. Davutpaşa ve Menderes mahallelerindeki çok katlı apartmanlarda yaşanan basınç düşüklüğü ve gaz sorunları, teknisyenlerimizin en sık karşılaştığı arıza türleri arasında yer almaktadır. Esenler'deki müşterilerimize hızlı müdahale ve şeffaf fiyatlandırma politikamızla güvenilir hizmet sunmaktayız."
  },
  {
    slug: "beykoz",
    name: "Beykoz",
    title: "Beykoz Kombi Servisi",
    description: "Beykoz'da 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Beykoz kombi servisi - Beykoz'da kombi arıza, bakım, tamir, montaj ve petek temizleme hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "beykoz kombi servisi, beykoz kombi tamiri, beykoz kombi bakımı, beykoz kombi montajı",
    uniqueContent: "Boğaz'ın Anadolu yakasında uzanan Beykoz, ormanlık arazileri ve yazlık yerleşim alanlarıyla İstanbul'un en yeşil ilçelerinden biridir. Yalıköy, Paşabahçe ve Anadoluhisarı gibi tarihi bölgelerde ahşap ve yığma kâgir yapılarda eski model kombilerin bakımı özel teknik uzmanlık gerektirmektedir. Beykoz'un dağlık ve uzak coğrafyasına aşina olan teknisyenlerimiz, ilçenin en uç mahallelerine dahi aynı gün servis imkânı sunmaktadır."
  },
  {
    slug: "sancaktepe",
    name: "Sancaktepe",
    title: "Sancaktepe Kombi Servisi",
    description: "Sancaktepe'de 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Sancaktepe kombi servisi - Sancaktepe'de kombi arıza, bakım, tamir, montaj hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "sancaktepe kombi servisi, sancaktepe kombi tamiri, sancaktepe kombi bakımı",
    uniqueContent: "Sancaktepe, kısa sürede büyüyen genç nüfusuyla İstanbul'un dinamik ilçelerinden biri olup son yıllarda yoğun konut yapılaşması yaşanmaktadır. Yeni teslim edilen konut projelerinde montaj hizmetinin yanı sıra, inşaatın yoğunlaştığı dönemde toz ve kirlilik nedeniyle filtreler tıkanan kombilerin bakımına olan talep de artış göstermektedir. Sancaktepe'deki geniş sitelere toplu bakım paketlerimizle hizmet vererek site yönetimlerine maliyet avantajı sunuyoruz."
  },
  {
    slug: "sultangazi",
    name: "Sultangazi",
    title: "Sultangazi Kombi Servisi",
    description: "Sultangazi'de 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Sultangazi kombi servisi - Sultangazi'de kombi arıza, bakım, tamir, montaj ve petek temizleme hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "sultangazi kombi servisi, sultangazi kombi tamiri, sultangazi kombi bakımı, sultangazi kombi montajı",
    uniqueContent: "Sultangazi, İstanbul'un kuzeyinde yer alan ve Karadeniz ikliminin etkisini yoğun hissettiren bir ilçe olduğundan kış ayları diğer ilçelere kıyasla daha soğuk ve uzun geçmektedir. Bu coğrafi özellik, bölgedeki kombilerin yılın sekiz ila dokuz ayı yoğun çalışmasına yol açarak bakım ve arıza müdahale gereksinimini artırmaktadır. Habipler, Uğur Mumcu ve Cebeci mahallelerinde sürdürdüğümüz düzenli servis hizmetiyle Sultangazi'de güvenilir isim olarak öne çıkıyoruz."
  },
  {
    slug: "kagithane",
    name: "Kağıthane",
    title: "Kağıthane Kombi Servisi",
    description: "Kağıthane'de 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Kağıthane kombi servisi - Kağıthane'de kombi arıza, bakım, tamir, montaj ve petek temizleme hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "kağıthane kombi servisi, kağıthane kombi tamiri, kağıthane kombi bakımı, kağıthane kombi montajı",
    uniqueContent: "Kağıthane, vadi konumunda yer aldığından nem birikimi diğer ilçelere kıyasla daha yüksektir; bu durum özellikle bodrum ve zemin katlardaki kombi tesisatlarını olumsuz etkilemektedir. Seyrantepe ve Çağlayan mahallelerinde tamamlanan kentsel dönüşüm projeleri nedeniyle yeni bina teslimlerinde kombi montaj hizmetine olan talep belirgin biçimde artmıştır. Kağıthane'nin merkezi konumu teknisyenlerimizin ilçeye ve komşu ilçelere eşit hız ve verimlilikle ulaşmasını mümkün kılmaktadır."
  },
  {
    slug: "sultanbeyli",
    name: "Sultanbeyli",
    title: "Sultanbeyli Kombi Servisi",
    description: "Sultanbeyli'de 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Sultanbeyli kombi servisi - Sultanbeyli'de kombi arıza, bakım, tamir, montaj hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "sultanbeyli kombi servisi, sultanbeyli kombi tamiri, sultanbeyli kombi bakımı",
    uniqueContent: "Sultanbeyli, İstanbul'un Anadolu yakasında hızla büyüyen ve yüksek nüfus yoğunluğuna ulaşan ilçelerinden biridir. İlçedeki konut stoğunun büyük bölümü 1990-2000'li yıllarda inşa edilmiş olup bu binalardaki kombilerin yaşı arttıkça arıza sıklığı da paralel olarak yükselmektedir. Sultanbeyli'de uygun ulaşım güzergahlarını kullanan teknisyenlerimiz, uzak mahalleler dahil tüm ilçeye etkin servis sunmaktadır."
  },
  {
    slug: "buyukcekmece",
    name: "Büyükçekmece",
    title: "Büyükçekmece Kombi Servisi",
    description: "Büyükçekmece'de 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Büyükçekmece kombi servisi - Büyükçekmece'de kombi arıza, bakım, tamir, montaj hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "büyükçekmece kombi servisi, büyükçekmece kombi tamiri, büyükçekmece kombi bakımı",
    uniqueContent: "Büyükçekmece Gölü ve Marmara Denizi kıyısında yer alan bu ilçede hem daimi konutlar hem de ikinci konut olarak kullanılan yazlık daireler yoğundur. Uzun süre kapalı kalan yazlık kombilerin ilk açılışında yaşanan çeşit çeşit arızalar, ilkbahar ve yaz dönemlerinde servis taleplerini belirgin biçimde artırmaktadır. Büyükçekmece'de sahil şeridinden iç kesimlere uzanan tüm konut alanlarına hızlı ulaşım sağlayan teknisyenlerimiz her mevsim hizmetinizdedir."
  },
  {
    slug: "arnavutkoy",
    name: "Arnavutköy",
    title: "Arnavutköy Kombi Servisi",
    description: "Arnavutköy'de 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Arnavutköy kombi servisi - Arnavutköy'de kombi arıza, bakım, tamir, montaj hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "arnavutköy kombi servisi, arnavutköy kombi tamiri, arnavutköy kombi bakımı",
    uniqueContent: "İstanbul Havalimanı'nın hizmete girmesiyle birlikte Arnavutköy'de konut ve ticari yapı yatırımları hız kazanmış, bölgede yeni kombi montaj talebi önemli ölçüde artmıştır. Havalimanı çevresindeki yeni konut projelerinde çoğunlukla modern ve yüksek verimli kombiler tercih edilmekte olup bu cihazların devreye alınması ve ilk bakımı konusunda deneyimli kadromuzla hizmet sunmaktayız. Arnavutköy'ün geniş coğrafyasına TEM bağlantıları üzerinden kısa sürede ulaşan teknisyenlerimiz tüm ilçeye etkin servis sağlamaktadır."
  },
  {
    slug: "catalca",
    name: "Çatalca",
    title: "Çatalca Kombi Servisi",
    description: "Çatalca'da 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Çatalca kombi servisi - Çatalca'da kombi arıza, bakım, tamir, montaj ve petek temizleme hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "çatalca kombi servisi, çatalca kombi tamiri, çatalca kombi bakımı, çatalca kombi montajı",
    uniqueContent: "Çatalca, İstanbul'un en batısında kırsal dokusuyla öne çıkan ve Karadeniz ikliminin yoğun etkisinde kalan bir ilçedir. Kış aylarında sık yaşanan donlar ve uzun süren soğuk hava dalgaları nedeniyle kombilerin buz çözme hatası ve gaz basınç sorunlarıyla karşılaşma riski diğer ilçelere oranla daha yüksektir. Çatalca'nın köy ve beldeleri dahil geniş coğrafyasına uzak mesafe servis politikamızla ulaşmakta, uzak noktalara ek ücret talep etmeden hizmet sunmaktayız."
  },
  {
    slug: "silivri",
    name: "Silivri",
    title: "Silivri Kombi Servisi",
    description: "Silivri'de 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Silivri kombi servisi - Silivri'de kombi arıza, bakım, tamir, montaj ve petek temizleme hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "silivri kombi servisi, silivri kombi tamiri, silivri kombi bakımı, silivri kombi montajı",
    uniqueContent: "Silivri, Marmara kıyısındaki yazlık ve daimi konutlarıyla birlikte özellikle yaz mevsiminde İstanbul merkezi nüfusunun sıklıkla tercih ettiği tatil ilçelerinden biridir. Uzun süre kullanılmayan yazlık kombilerin aktif hale getirilmesinde su kaçağı, çürüyen contalar ve kireç tıkanması gibi sorunlarla sıklıkla karşılaşıyoruz. Silivri'de sezon başında yoğun gelen montaj ve bakım taleplerine hızla yanıt verebilmek için yaz aylarında ek teknisyen kapasitesiyle çalışmaktayız."
  },
  {
    slug: "adalar",
    name: "Adalar",
    title: "Adalar Kombi Servisi",
    description: "Adalar'da 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Adalar kombi servisi - Adalar'da kombi arıza, bakım, tamir, montaj ve petek temizleme hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "adalar kombi servisi, adalar kombi tamiri, adalar kombi bakımı, adalar kombi montajı",
    uniqueContent: "İstanbul'un Marmara Denizi'ndeki adalarından oluşan bu ilçede yoğun deniz nemi, kombi ve ısıtma sistemleri üzerinde ciddi bir korozyon riski oluşturmaktadır. Büyükada, Heybeliada ve Burgazada'daki tarihi ahşap yapılarda kombi bakımı, baca izolasyonu ve gaz tesisatının özel koşullarla planlanmasını gerektirmektedir. Adalara tekne ile ulaşım sağlayan teknisyenlerimiz, olası gecikmeleri en aza indirmek için öncelikli randevu planlaması yaparak hizmet vermektedir."
  },
  {
    slug: "cekmeköy",
    name: "Çekmeköy",
    title: "Çekmeköy Kombi Servisi",
    description: "Çekmeköy'de 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Çekmeköy kombi servisi - Çekmeköy'de kombi arıza, bakım, tamir, montaj ve petek temizleme hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "çekmeköy kombi servisi, çekmeköy kombi tamiri, çekmeköy kombi bakımı, çekmeköy kombi montajı",
    uniqueContent: "Çekmeköy, İstanbul'un kuzey orman alanlarına yakın konumuyla yazları serin, kışları ise oldukça soğuk geçen bir ilçedir. Merkez, Nişantepe ve Alemdağ mahallelerindeki hem bireysel konutlar hem de villa tipi yapılarda ısıtma sistemleri yoğun çalışmakta, bu da periyodik bakımın önemini artırmaktadır. Çekmeköy'de M4 metro hattının uzandığı güzergah boyunca ulaşım kolaylaşmış olup teknisyenlerimiz bu avantajdan yararlanarak hızlı servis sunmaktadır."
  },
  {
    slug: "beylikduzu",
    name: "Beylikdüzü",
    title: "Beylikdüzü Kombi Servisi",
    description: "Beylikdüzü'nde 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Beylikdüzü kombi servisi - Beylikdüzü'nde kombi arıza, bakım, tamir, montaj ve petek temizleme hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "beylikdüzü kombi servisi, beylikdüzü kombi tamiri, beylikdüzü kombi bakımı, beylikdüzü kombi montajı",
    uniqueContent: "Beylikdüzü, İstanbul'un batısında son on yılda planlı yapılaşmayla büyüyen ve büyük ölçekli konut siteleriyle dolup taşan modern bir ilçedir. Bölgedeki yeni binalarda standart olarak tercih edilen yüksek verimli kombi modellerinin ilk büyük bakımları ortalama 5-7 yıl içinde gündeme gelmekte; biz de bu ihtiyaca zamanında yanıt veriyoruz. Beylikdüzü'nün geniş bulvarları üzerinde hızlı hareket eden teknisyenlerimiz, ilçenin en ucundaki sitelere dahi kısa sürede ulaşmaktadır."
  },
  {
    slug: "sile",
    name: "Şile",
    title: "Şile Kombi Servisi",
    description: "Şile'de 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Şile kombi servisi - Şile'de kombi arıza, bakım, tamir, montaj ve petek temizleme hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "şile kombi servisi, şile kombi tamiri, şile kombi bakımı, şile kombi montajı",
    uniqueContent: "Şile, Karadeniz kıyısında yer alması nedeniyle İstanbul'un en sert kış koşullarıyla karşılaşan ilçelerinden biri olup deniz nemi ve şiddetli rüzgarlar ısıtma sistemlerini yıl boyunca zorlamaktadır. Yazın tatil köyü, kışın daimi konut olarak kullanılan mülklerde her iki dönemde de farklı servis ihtiyaçları ortaya çıkmakta; biz de yaz açılış bakımından kış kapanış kontrolüne kadar tüm hizmetleri sunmaktayız. Şile'nin İstanbul merkezine uzak konumuna rağmen teknisyenlerimiz TEM-D100 güzergahını kullanarak randevu günü adreste olmayı garantilemektedir."
  },
  {
    slug: "esenyurt",
    name: "Esenyurt",
    title: "Esenyurt Kombi Servisi",
    description: "Esenyurt'ta 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Esenyurt kombi servisi - Esenyurt'ta kombi arıza, bakım, tamir, montaj ve petek temizleme hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "esenyurt kombi servisi, esenyurt kombi tamiri, esenyurt kombi bakımı, esenyurt kombi montajı",
    uniqueContent: "Esenyurt, İstanbul'un en kalabalık ilçelerinden biri olup son yıllarda hızla artan göç ve yoğun konut yapılaşmasıyla şekillenmektedir. İlçedeki yüksek katlı apartman bloklarında ECA ve Baymak marka kombiler yoğun olarak kullanılmakta; bu markaların periyodik bakımı ve yedek parça temini konusunda kapsamlı hizmet sunmaktayız. Esenyurt'un büyük nüfusuna hizmet edebilmek için bölgeye özgü hızlı randevu sistemi oluşturmuş ve ortalama bekleme süresini minimize etmiş bulunmaktayız."
  },
  {
    slug: "bayrampaşa",
    name: "Bayrampaşa",
    title: "Bayrampaşa Kombi Servisi",
    description: "Bayrampaşa'da 7/24 kombi servisi, bakım, tamir ve montaj hizmetleri.",
    metaDescription: "Bayrampaşa kombi servisi - Bayrampaşa'da kombi arıza, bakım, tamir, montaj ve petek temizleme hizmetleri. 7/24 acil servis: 0212 212 67 26",
    keywords: "bayrampaşa kombi servisi, bayrampaşa kombi tamiri, bayrampaşa kombi bakımı, bayrampaşa kombi montajı",
    uniqueContent: "Bayrampaşa, İstanbul'un önemli ulaşım kavşaklarından birinde yer alması nedeniyle hem Avrupa yakasının iç kesimleriyle hem de E-5 güzergahıyla bağlantılı, stratejik konumlu bir ilçedir. İlçedeki yoğun ticaret trafiği ve konut alanlarında Demirdöküm ve Ariston marka kombiler yaygın olup bu markaların her türlü arızasında hızlı yedek parça teminiyle onarım yapılmaktadır. Bayrampaşa'daki müşterilerimize aynı gün hizmet ve işçilik garantisiyle güven veren servis anlayışımızı sürdürmekteyiz."
  }
];

export const getDistrictBySlug = (slug: string): District | undefined =>
  districts.find(d => d.slug === slug);
