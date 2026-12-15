import { legalInfo as s } from "./legal-info";

export type LegalSection = { heading: string; text: string[]; bullets?: string[] };
export type LegalDocument = { title: string; description: string; sections: LegalSection[] };

export const legalLinks = [
  { slug: "kurumsal-bilgiler", label: "Satıcı Bilgileri" },
  { slug: "kvkk-aydinlatma", label: "KVKK Aydınlatma" },
  { slug: "gizlilik-politikasi", label: "Gizlilik Politikası" },
  { slug: "cerez-politikasi", label: "Çerez Politikası" },
  { slug: "teslimat-iade", label: "Teslimat ve İade" },
  { slug: "on-bilgilendirme", label: "Ön Bilgilendirme" },
  { slug: "mesafeli-satis", label: "Mesafeli Satış" },
  { slug: "kullanim-kosullari", label: "Kullanım Koşulları" },
] as const;

export const legalDocuments: Record<string, LegalDocument> = {
  "kurumsal-bilgiler": {
    title: "Satıcı ve İletişim Bilgileri",
    description: "Nil Mobilya web sitesinin işleteni ve sözleşmede satıcı sıfatını taşıyan gerçek kişi veya tüzel kişiye dair bilgiler.",
    sections: [
      { heading: "Resmî işletme kimliği", text: [`Marka: ${s.brand}`, `İşletmenin kullandığı ad: ${s.operatingName}`, `Satıcı unvanı: ${s.sellerName}`, `Resmî işletme adresi: ${s.sellerAddress}`, `Mağaza/atölye adresi: ${s.showroomAddress}`, `Resmî kayıt bilgileri: ${s.businessRegistration}`] },
      { heading: "İletişim", text: [`E-posta: ${s.email}`, `Telefon: ${s.phone}`, `İkinci telefon: ${s.additionalPhone}`] },
      { heading: "Satış yöntemi", text: ["Web sitemiz ürünlerin tanıtımı ve teklif talepleri içindir; sabit ürün fiyatı gösterilmez. Müşteriler WhatsApp üzerinden ürün, ölçü, malzeme, renk ve teslimat taleplerini paylaşır. Satıcı işletme, vergi dâhil fiyatı ve diğer koşulları yazılı teklif olarak iletir. Gerekli ön bilgilendirme ve sözleşme onaylarından sonra üretim ve teslimat planlanır."] },
    ],
  },
  "kvkk-aydinlatma": {
    title: "KVKK Aydınlatma Metni",
    description: "Nil Mobilya internet sitesi, ziyaretçi yorumları, teklif ve iletişim talepleri kapsamında kişisel verilerin işlenmesine ilişkin bilgilendirme. Güncelleme: 15 Aralık 2026. Veri sorumlusunun tam resmî kimliği ve yurt dışı aktarım dayanakları henüz teyit edilmemiştir.",
    sections: [
      { heading: "1. Veri sorumlusu ve iletişim", text: [`İşletme adı: ${s.operatingName} (Nil Mobilya markası). Tam resmî unvan ve veri sorumlusunun hukuki kimliği teyit beklemektedir. Site: ${s.website}.`, `Atölye ve iletişim adresi: ${s.showroomAddress}. E-posta: ${s.email}. Telefon: ${s.phone}. Bu adresin resmî tebligat adresiyle aynı olduğu henüz teyit edilmemiştir.`] },
      { heading: "2. İşlenen veriler ve toplama yöntemleri", text: ["Veriler, ziyaretçilerin web formlarına girdiği bilgiler, e-posta, telefon ve WhatsApp üzerinden başlattığı iletişim, sipariş görüşmeleri, isteğe bağlı görsel oluşturma aracı ve siteye yapılan teknik erişimler yoluyla elektronik ortamda; sipariş ve teslimat sırasında ayrıca fiziksel veya elektronik ortamda elde edilir."], bullets: ["Yorumlar: Görünen ad, ürün kategorisi, yıldız puanı, yorum metni, isteğe bağlı il, ilçe, semt/mahalle, yorum kimliği ve kayıt zamanı. GPS konumu, telefon veya sipariş kodu istenmez.", "İletişim ve teklif: Ad-soyad, e-posta, telefon, mesaj, proje türü, ölçüler, teslimat şehri, tasarım ve malzeme tercihleri ile sizin eklediğiniz notlar ve referans bağlantıları.", "Sipariş gerçekleşirse: Sözleşme, teslimat, adres, ödeme ve faturalandırma bilgileri, sipariş ve destek yazışmaları.", "Odanda Dene: Yüklediğiniz oda fotoğrafı, seçilen mobilya, yerleştirme noktası, ek not ve oluşturulan görsel.", "Teknik erişim: Barındırma ve güvenlik sağlayıcılarının işleyebildiği IP adresi, istek zamanı, tarayıcı/cihaz ve erişim günlükleri. Analitik kabul edildiğinde sayfa ve etkileşim kayıtları, Google Analytics tanımlayıcıları ve kullanım verileri."] },
      { heading: "3. İşleme amaçları ve hukuki sebepler", text: ["İletişim ve teklif bilgileriniz, talebinizi yanıtlamak ve talebinizle bağlantılı bir sözleşmeyi hazırlamak veya yerine getirmek için KVKK m.5/2(c); genel iletişim ve destek için temel haklarınıza zarar vermemek kaydıyla m.5/2(f) kapsamında işlenir.", "Sipariş, teslimat ve destek kayıtları sözleşmenin ifası (m.5/2(c)), muhasebe ve fatura yükümlülükleri (m.5/2(ç)) ile hukuki uyuşmazlıklarda hakların tesisi, kullanılması veya korunması (m.5/2(e)) için işlenir.", "Ziyaretçi yorumlarının görünen ad, puan, ürün, yorum ve isteğe bağlı konumuyla herkese açık yayımlanması, ayrı yayın rızanıza (m.5/1) dayanır. Yorumların güvenli yönetimi, tekrarlı gönderilerin ve kötüye kullanımın önlenmesi m.5/2(f); hukuki taleplerin değerlendirilmesi m.5/2(e) kapsamında yürütülür. Yorum yazmak alışveriş için şart değildir.", "Site güvenliği ve hizmetin çalışması için gerekli teknik erişim verileri, veri sorumlusunun meşru menfaati (m.5/2(f)); zorunlu yasal kayıtlar ilgili hukuki yükümlülük (m.5/2(ç)) kapsamında değerlendirilir. İsteğe bağlı analitik, yalnızca açık rıza (m.5/1) üzerine başlatılır.", "Odanda Dene aracının isteğe bağlı görsel işleme faaliyeti, aracı kullanmak için ayrıca verilen açık rıza (m.5/1) kapsamında yürütülmelidir. Başka kişilere ait fotoğrafları, açık adresleri, kimlik belgelerini veya özel nitelikli bilgileri yüklemeyin."] },
      { heading: "4. Veri alıcıları ve aktarım amaçları", text: ["Yorum kayıtları ve site olay kayıtları, veritabanı hizmeti için Supabase altyapısına iletilir. Yayımlanan yorumlar, gösterilen ad ve seçtiğiniz konumla birlikte site ziyaretçilerine açıktır; üçüncü kişiler bunları görebilir veya kopyalayabilir.", "Teklif görüşmeleri WhatsApp/Meta, e-posta mesajları Google/Gmail üzerinden yürütülür. Siteyi sunmak ve korumak için barındırma ve ağ altyapısı sağlayıcıları (Lovable ve Cloudflare), isteğe bağlı analitik için Google Analytics kullanılır. Odanda Dene aracında fotoğraflar ve notlar Lovable AI Gateway üzerinden Google görsel üretim modeline iletilir.", "Siparişin gerektirdiği ölçüde bilgiler teslimat/montaj hizmeti sağlayıcıları, muhasebe hizmeti sağlayıcıları ve yasal yetkileri kapsamında kamu kurumlarına aktarılabilir."] },
      { heading: "5. Yurt dışına veri aktarımı", text: ["Supabase projesi Singapur bölgesinde bulunur. Google, Meta, Lovable ve Cloudflare gibi sağlayıcıların hizmetleri de Türkiye dışında veri işlenmesine yol açabilir. KVKK m.9 kapsamındaki geçerli aktarım mekanizmaları (yeterlilik kararı veya uygulanabilir uygun güvence gibi) hizmet sağlayıcı bazında teyit edilmelidir. Bunların işletme tarafından tamamlandığı henüz doğrulanmamıştır. Yorum yayınlama rızası, tek başına düzenli yurt dışı aktarımının hukuki dayanağı değildir."] },
      { heading: "6. Saklama, güvenlik ve tercihler", text: ["Veriler işleme amacı ve geçerli yasal saklama yükümlülükleri gerektirdiği sürece saklanmalı; sebep ortadan kalktığında silinmeli, yok edilmeli veya anonimleştirilmelidir. Hizmet sağlayıcılara ait kesin saklama süreleri ve işletmenin saklama takvimi henüz teyit edilmemiştir.", "Yorumlar yalnızca yayımlanmış kayıtlar olarak ziyaretçilere gösterilir; yorumların yayından kaldırılması yönetici yetkisine bağlıdır. Yorumun kaldırılmasını veya yayın rızanızın geri alınmasını iletişim kanallarımızdan talep edebilirsiniz. Analitik tercihinizi sitedeki Analitik tercihleri düğmesinden değiştirebilirsiniz. Rızanın geri alınması önceki hukuka uygun işlemleri geriye dönük olarak etkilemez."] },
      { heading: "7. KVKK m.11 kapsamındaki haklarınız", text: ["Kişisel verilerinizin işlenip işlenmediğini öğrenme; işlenmişse bilgi isteme; işleme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme; yurt içi/yurt dışı alıcıları bilme; eksik veya yanlış verilerin düzeltilmesini ve şartları varsa silinmesini/yok edilmesini isteme; bu işlemlerin alıcılara bildirilmesini isteme; münhasıran otomatik analiz sonucunda aleyhinize doğan sonuca itiraz etme ve hukuka aykırı işleme nedeniyle zararınızın giderilmesini isteme haklarınız vardır."] },
      { heading: "8. Başvuru yöntemi", text: [`Bilgi almak için ${s.email} adresine yazabilirsiniz. KVKK başvurularınızı yazılı olarak atölye iletişim adresine veya daha önce işletmeye bildirdiğiniz ve işletmenin sisteminde kayıtlı e-posta adresinizden iletişim e-postasına gönderebilirsiniz. Kanunen geçerli diğer başvuru yolları saklıdır.`, "Başvurunuzda ad-soyad, yazılı başvuruda imza, mevzuatın gerektirdiği kimlik bilgileri, tebligat adresi, varsa bildirime esas iletişim bilgileri ve talebiniz yer almalıdır. Kimlik belgelerinizi herkese açık yorum alanına eklemeyin. Başvurular en geç 30 gün içinde sonuçlandırılır; mevzuattaki ücret istisnası saklıdır."] },
    ],
  },
  "gizlilik-politikasi": {
    title: "Gizlilik Politikası",
    description: "İletişim, sipariş ve site kullanımına ilişkin kişisel verilerin nasıl ele alınabileceğine dair genel bilgilendirme.",
    sections: [
      { heading: "Site işletmecisi", text: [`${s.website} sitesi ${s.operatingName} adıyla faaliyet gösteren işletmeye aittir. Resmî işletme unvanı teyit beklemektedir. İletişim: ${s.email}.`] },
      { heading: "Toplanan bilgiler", text: ["İletişim ve teklif taleplerinizde sağladığınız bilgiler, başvuru ve sipariş süreçlerinin yürütülmesi amacıyla işlenebilir. Sunucuların teknik günlükleri ve varsa üçüncü taraf araçların topladığı bilgiler ayrıca envantere alınmalıdır."] },
      { heading: "Üçüncü taraf hizmetler", text: [`Fiilen kullanılan hizmetler ve veri alıcıları: ${s.realDataRecipients}. Yurt dışına veri aktarımı ve saklama süreleri gerçek duruma göre ayrıca bildirilmelidir.`] },
      { heading: "Güvenlik ve haklar", text: ["Verilerin amaçla bağlantılı ve ölçülü işlenmesi, gerekli idari/teknik tedbirlerin alınması ve mevzuata uygun saklanması hedeflenir. Ayrıntılı haklar için KVKK Aydınlatma sayfasına bakabilirsiniz."] },
    ],
  },
  "cerez-politikasi": {
    title: "Çerez Politikası",
    description: "Sitedeki çerezler ve benzer teknolojilere ilişkin metin. Yayın öncesinde gerçek tarayıcı/sağlayıcı incelemesi gerekir.",
    sections: [
      { heading: "Çerezler ve kategoriler", text: ["Çerezler, internet sitesinin çalışmasına yardımcı olan küçük veri dosyalarıdır. Zorunlu olmayan analiz, işlevsellik veya pazarlama çerezleri için ilgili mevzuattaki şartlar değerlendirilmelidir."] },
      { heading: "Çerez envanteri", text: [`Doğrulanmış çerez ve benzeri teknoloji listesi: ${s.actualCookies}. Çerez adı, sağlayıcısı, amacı ve saklama süresi bu sayfada belirtilmelidir.`] },
      { heading: "Tercihler ve rıza", text: ["Zorunlu olmayan, açık rıza gerektiren çerezler rıza verilmeden önce çalıştırılmamalıdır. Kabul, ret ve sonradan rızayı geri alma seçenekleri erişilebilir olmalıdır. Yalnızca bir uyarı penceresi eklemek yeterli değildir."] },
    ],
  },
  "teslimat-iade": {
    title: "Teslimat, İade ve Cayma Hakkı",
    description: "Standart ürünler ile alıcının talebine göre özel hazırlanan mobilyalarda farklı kurallar uygulanabilir.",
    sections: [
      { heading: "Teslimat", text: ["Ölçü ve tasarım bilgileri WhatsApp üzerinden netleştirildikten sonra ürün özellikleri, vergiler dâhil toplam bedel, nakliye/montaj ücretleri ve taahhüt edilen teslim süresi her sipariş için önceden yazılı olarak bildirilir. Onaydan sonra ürün üretilir ve teslim edilir."] },
      { heading: "Cayma hakkı", text: ["Mesafeli satışlarda kural olarak tüketicinin 14 günlük cayma hakkı vardır. Cayma bildirimi, iade süreci, nakliye ve geri ödeme koşulları sipariş öncesinde açıklanır."] },
      { heading: "Kişiye özel üretim istisnası", text: ["Tüketicinin istekleri veya kişisel ihtiyaçları doğrultusunda hazırlanan mallarda cayma hakkı istisnası uygulanabilir. Her mobilya otomatik olarak istisna kapsamında değildir; somut siparişin kişiye özel niteliği değerlendirilmelidir."] },
      { heading: "Ayıplı ürünler", text: ["Cayma hakkına ilişkin bir istisna bulunması, 6502 sayılı Kanun kapsamında ayıplı mal için tanınan tüketici haklarını kaldırmaz."] },
      { heading: "İletişim", text: [`Talep kanalı: ${s.email}, ${s.phone} veya ${s.additionalPhone}. Satıcı adresi: ${s.sellerAddress}.`] },
    ],
  },
  "on-bilgilendirme": {
    title: "Ön Bilgilendirme",
    description: "Bu genel web sayfası tek başına yeterli değildir; her alıcıya siparişinden ÖNCE somut siparişe özel ön bilgilendirme verilmelidir.",
    sections: [
      { heading: "Siparişin temel bilgileri", text: ["Müşterinin WhatsApp üzerinden seçtiği ürün modeli, ölçüler, malzeme, renk, adet ve varsa kişiye özel üretim ayrıntıları sipariş öncesinde yazılı olarak kaydedilir."], bullets: ["Satıcının gerçek kimliği ve iletişim bilgileri", "Vergi dâhil toplam fiyat ve varsa nakliye/montaj ücretleri", "Ödeme yöntemi, teslimat adresi ve teslimat zamanı", "Cayma hakkı ve uygulanacak somut istisnalar", "Başvuru, şikâyet ve hak arama yolları"] },
      { heading: "Siparişin kesinleşmesi", text: ["Ön bilgilendirme, siparişin ödeme yükümlülüğü doğurduğu hususu ve müşterinin sipariş onayı kalıcı biçimde kayıt altına alınmalıdır. WhatsApp üzerinden gelen talep de somut koşullara göre mesafeli satış niteliğinde olabilir."] },
    ],
  },
  "mesafeli-satis": {
    title: "Mesafeli Satış Sözleşmesi",
    description: "Bu sayfa sözleşme koşullarının genel çerçevesidir; satışta kullanılacak sözleşme müşteri ve siparişe göre ayrıca doldurulmalıdır.",
    sections: [
      { heading: "Taraflar", text: [`Satıcı: ${s.sellerName}, adres: ${s.sellerAddress}, iletişim: ${s.email}. Alıcı bilgileri her sipariş için tamamlanır.`] },
      { heading: "Konu ve bedel", text: ["Ürün, özel ölçüler, malzeme, miktar, bedel, vergiler, nakliye/montaj, ödeme, teslimat tarihi ve adresi müşterinin kabul ettiği sipariş özelinde yazılır."] },
      { heading: "Cayma ve ayıplı mal", text: ["Yasal cayma hakkı, somut kişiye özel üretim istisnası ve ayıplı mala ilişkin tüketici hakları yürürlükteki mevzuata göre belirlenir."] },
      { heading: "Yazılı kayıt", text: ["Siparişin ön bilgilendirmesi ve sözleşmesi alıcıya kalıcı veri saklayıcısıyla iletilir. Sipariş ve kabul kayıtları korunur."] },
    ],
  },
  "kullanim-kosullari": {
    title: "Kullanım Koşulları",
    description: "Nil Mobilya web sitesinin genel kullanım ilkeleri.",
    sections: [
      { heading: "Bilgi ve ürün görselleri", text: ["Ürün fotoğrafları ve açıklamalar tanıtım amaçlıdır; gerçek üretim seçenekleri, özellikler, fiyat ve teslimat koşulları siparişten önce teyit edilir. Bu ifade tüketicinin yanıltıcı tanıtıma karşı haklarını sınırlandırmaz."] },
      { heading: "İçerik hakları", text: ["Fotoğraf, metin, marka ve tasarım gibi içerikler ilgili hak sahiplerinin izinleri ve mevzuata uygun kullanılmalıdır."] },
      { heading: "İletişim", text: [`İşletmenin kullandığı ad: ${s.operatingName}. Resmî unvan teyit beklemektedir. E-posta: ${s.email}.`] },
    ],
  },
};
