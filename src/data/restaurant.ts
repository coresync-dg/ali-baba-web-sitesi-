export type MenuCategoryId =
  | 'Tümü'
  | 'ALİ BABA SPECİAL'
  | 'IZGARALAR'
  | 'TANTUNİLER'
  | 'TAVUK IZGARA'
  | 'DÜRÜMLER'
  | 'YANCILAR'
  | 'SOĞUK İÇECEKLER'
  | 'SICAK İÇECEKLER'

export interface PortionOption {
  label: string
  price: number
}

export interface MenuItem {
  id: string
  category: Exclude<MenuCategoryId, 'Tümü'>
  name: string
  description: string
  image: string
  badge?: string
  variants: PortionOption[]
  defaultVariantIndex: number
}

export interface ExhibitionFrame {
  id: string
  number: string
  src: string
  title: string
  category: string
  caption: string
  orientation: 'tall' | 'wide'
}

export interface InstagramPost {
  id: string
  src: string
  date: string
  title: string
  tag: string
  caption: string
}

export interface ReviewItem {
  id: string
  author: string
  serviceTag: string
  rating: number
  text: string
  dateLabel: string
}

export const RESTAURANT_INFO = {
  brandName: 'ALİ BABA',
  brandFull: 'Ali Baba Kebap & Restaurant',
  subtitle: 'BİR ADANA MARKASI • KEBAP BİZİM İŞİMİZ',
  tagline: 'BENZERİ DEĞİL, TA KENDİSİ..!',
  logoSrc: './images/brand/logo.jpeg',
  coverSrc: './images/brand/cover.jpeg',
  addressShort: 'Çünür Mah., Süleyman Demirel Blv. No:213 (Yeni Otogar Karşısı), Isparta',
  addressFull:
    'Çünür Mahallesi, Süleyman Demirel Bulvarı, 102. Cadde No: 213 (Yeni Otogar Karşısı Yan Yol), Merkez / Isparta',
  phoneDisplay: '0538 255 01 32',
  phoneHref: 'tel:+905382550132',
  whatsappNumber: '905382550132',
  instagramHandle: '@alibabakebap01',
  instagramUrl: 'https://www.instagram.com/alibabakebap01/',
  instagramFollowers: '1.824',
  instagramPosts: '208',
  hoursDisplay: 'Her Gün • 10:00 – 03:00',
  priceRange: '₺400 – ₺600 Kişi Başı Ortalama',
  googleRating: 4.6,
  googleReviewCount: 435,
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Ali+Baba+Kebab+Tantuni+Cunur+Isparta',
} as const

export const NAV_LINKS = [
  { label: 'Hikayemiz', href: '#hikaye' },
  { label: 'Menü', href: '#menu' },
  { label: 'Galeri', href: '#galeri' },
  { label: 'Instagram', href: '#instagram' },
  { label: 'Yorumlar', href: '#yorumlar' },
  { label: 'Rezervasyon', href: '#rezervasyon' },
] as const

export const MENU_CATEGORIES: MenuCategoryId[] = [
  'Tümü',
  'ALİ BABA SPECİAL',
  'IZGARALAR',
  'TANTUNİLER',
  'TAVUK IZGARA',
  'DÜRÜMLER',
  'YANCILAR',
  'SOĞUK İÇECEKLER',
  'SICAK İÇECEKLER',
]

export const MENU_ITEMS: MenuItem[] = [
  // ---- ALİ BABA SPECİAL ----
  {
    id: 'yagli-kara',
    category: 'ALİ BABA SPECİAL',
    name: 'YAĞLI KARA',
    description:
      'Özel dinlendirilmiş kuzu sırtından taş fırın lavaş ve 8 çeşit meze ikramı ile.',
    image: './images/menu/yagli-kara.jpg',
    badge: 'İmza Şef Seçimi',
    variants: [
      { label: 'Yarım Porsiyon', price: 750 },
      { label: 'Tam Porsiyon', price: 1400 },
    ],
    defaultVariantIndex: 1,
  },
  {
    id: 'madalyon',
    category: 'ALİ BABA SPECİAL',
    name: 'MADALYON',
    description:
      'Lokum kıvamında özenle dilimlenmiş bonfile madalyon, közlenmiş sebze ve 8 çeşit meze ile.',
    image: './images/menu/madalyon.jpg',
    badge: 'Özel Kesim',
    variants: [
      { label: 'Yarım Porsiyon', price: 750 },
      { label: 'Tam Porsiyon', price: 1400 },
    ],
    defaultVariantIndex: 1,
  },
  {
    id: 'lokum',
    category: 'ALİ BABA SPECİAL',
    name: 'LOKUM',
    description:
      'Tereyağında ve meşe közünde mühürlenmiş ağızda dağılan bonfile lokum; 8 çeşit meze ikramlı.',
    image: './images/menu/lokum.jpg',
    badge: 'Şefin Favorisi',
    variants: [
      { label: 'Yarım Porsiyon', price: 750 },
      { label: 'Tam Porsiyon', price: 1400 },
    ],
    defaultVariantIndex: 1,
  },
  {
    id: 'kazbasi',
    category: 'ALİ BABA SPECİAL',
    name: 'KAZBAŞI',
    description:
      'İri kuşbaşı formunda zırh ve şiş ustalığıyla hazırlanan et şöleni, 8 çeşit meze ikramı ile.',
    image: './images/menu/kazbasi.jpg',
    variants: [
      { label: 'Yarım Porsiyon', price: 750 },
      { label: 'Tam Porsiyon', price: 1400 },
    ],
    defaultVariantIndex: 1,
  },
  {
    id: 'mantar-kebap',
    category: 'ALİ BABA SPECİAL',
    name: 'MANTAR KEBAP',
    description:
      'Köz ateşinde et ve taze kestane mantarının özel uyumu; 8 çeşit meze ikramı ile.',
    image: './images/menu/mantar-kebap.jpg',
    variants: [
      { label: 'Yarım Porsiyon', price: 650 },
      { label: 'Tam Porsiyon', price: 1200 },
    ],
    defaultVariantIndex: 1,
  },

  // ---- IZGARALAR ----
  {
    id: 'adana-kebap',
    category: 'IZGARALAR',
    name: 'ADANA KEBAP',
    description:
      '150gr gerçek satır kıyması, meşe közünde pişmiş ve 8 çeşit meze ikramı ile servis edilir.',
    image: './images/menu/adana-kebap.jpg',
    badge: '%100 Zırh Kıyması',
    variants: [
      { label: 'Yarım Porsiyon', price: 400 },
      { label: 'Normal (150gr)', price: 600 },
      { label: '1.5 Porsiyon', price: 1000 },
    ],
    defaultVariantIndex: 1,
  },
  {
    id: 'adana-beyti',
    category: 'IZGARALAR',
    name: 'ADANA BEYTİ KEBAP',
    description:
      '225gr porsiyon, lavaşa sarılı özel soslu beyti sunumu ve 8 çeşit meze ikramı ile.',
    image: './images/menu/adana-beyti.jpg',
    badge: 'Çok Satan',
    variants: [
      { label: 'Yarım Porsiyon', price: 600 },
      { label: 'Normal (225gr)', price: 1000 },
      { label: '1.5 Porsiyon', price: 1500 },
    ],
    defaultVariantIndex: 1,
  },
  {
    id: 'kaburga-sis',
    category: 'IZGARALAR',
    name: 'KABURGA ŞİŞ',
    description:
      '7 çöp şiş porsiyon, çıtır lavaş ve 8 çeşit meze ikramı ile servis edilir.',
    image: './images/menu/kaburga-sis.jpg',
    variants: [
      { label: 'Yarım Porsiyon', price: 400 },
      { label: 'Normal (7 Şiş)', price: 600 },
      { label: '1.5 Porsiyon', price: 1000 },
    ],
    defaultVariantIndex: 1,
  },
  {
    id: 'kusbasi',
    category: 'IZGARALAR',
    name: 'KUŞBAŞI',
    description:
      '170gr porsiyon dinlendirilmiş kuzu kuşbaşı ve 8 çeşit meze ikramı ile servis edilir.',
    image: './images/menu/kusbasi.jpg',
    variants: [
      { label: 'Yarım Porsiyon', price: 400 },
      { label: 'Normal (170gr)', price: 700 },
      { label: '1.5 Porsiyon', price: 1100 },
    ],
    defaultVariantIndex: 1,
  },
  {
    id: 'ciger',
    category: 'IZGARALAR',
    name: 'CİĞER ŞİŞ',
    description:
      '7 şiş (1.5 porsiyonda 10 şiş) taze yaprak ciğer ve 8 çeşit meze ikramı ile.',
    image: './images/menu/ciger.jpg',
    badge: 'Adana Usulü',
    variants: [
      { label: 'Yarım Porsiyon', price: 400 },
      { label: 'Normal (7 Şiş)', price: 700 },
      { label: '1.5 Porsiyon (10 Şiş)', price: 1100 },
    ],
    defaultVariantIndex: 1,
  },
  {
    id: 'kuzu-pirzola',
    category: 'IZGARALAR',
    name: 'KUZU PİRZOLA',
    description:
      'Özel marine edilmiş kalem kuzu pirzola, 8 çeşit meze ikramı ile servis edilir.',
    image: './images/menu/kuzu-pirzola.jpg',
    variants: [{ label: 'Tam Porsiyon', price: 1400 }],
    defaultVariantIndex: 0,
  },
  {
    id: 'kulbasti',
    category: 'IZGARALAR',
    name: 'KÜLBASTI',
    description:
      'İnce dövülmüş özel kuzu sırt külbastı ve 8 çeşit meze ikramı ile servis edilir.',
    image: './images/menu/kulbasti.jpg',
    variants: [{ label: 'Tam Porsiyon', price: 1400 }],
    defaultVariantIndex: 0,
  },

  // ---- TANTUNİLER ----
  {
    id: 'tavuk-tantuni',
    category: 'TANTUNİLER',
    name: 'TAVUK TANTUNİ',
    description:
      'Mersin usulü sacda taze hazırlanan tavuk tantuni, 2 çeşit meze ikramı ile.',
    image: './images/menu/tavuk-tantuni.jpg',
    variants: [
      { label: 'Normal Porsiyon', price: 200 },
      { label: '1.5 Porsiyon', price: 325 },
    ],
    defaultVariantIndex: 0,
  },
  {
    id: 'yogurtlu-tavuk-tantuni',
    category: 'TANTUNİLER',
    name: 'YOĞURTLU TAVUK TANTUNİ',
    description:
      'Süzme sarımsaklı yoğurt, kızgın tereyağı sos ve 2 çeşit meze ikramı ile.',
    image: './images/menu/yogurtlu-tavuk-tantuni.png',
    variants: [
      { label: 'Normal Porsiyon', price: 300 },
      { label: '1.5 Porsiyon', price: 475 },
    ],
    defaultVariantIndex: 0,
  },
  {
    id: 'biftek-tantuni',
    category: 'TANTUNİLER',
    name: 'BİFTEK TANTUNİ',
    description:
      'İnce kıyılmış dana biftek, pamuk yağı ve baharat dengesiyle 2 çeşit meze eşliğinde.',
    image: './images/menu/biftek-tantuni.jpg',
    badge: 'Özel Biftek',
    variants: [
      { label: 'Normal Porsiyon', price: 400 },
      { label: '1.5 Porsiyon', price: 625 },
    ],
    defaultVariantIndex: 0,
  },
  {
    id: 'yogurtlu-biftek-tantuni',
    category: 'TANTUNİLER',
    name: 'YOĞURTLU BİFTEK TANTUNİ',
    description:
      'Lavaş dilimleri üzerinde dana biftek tantuni, yoğurt ve özel sos; 2 çeşit meze ile.',
    image: './images/menu/yogurtlu-biftek-tantuni.jpg',
    variants: [
      { label: 'Normal Porsiyon', price: 450 },
      { label: '1.5 Porsiyon', price: 675 },
    ],
    defaultVariantIndex: 0,
  },

  // ---- TAVUK IZGARA ----
  {
    id: 'tavuk-sis',
    category: 'TAVUK IZGARA',
    name: 'KEMİKSİZ TAVUK ŞİŞ',
    description:
      '300gr özel soslu kemiksiz tavuk şiş (1.5 porsiyonda 450gr) ve 8 çeşit meze ikramı.',
    image: './images/menu/tavuk-sis.png',
    variants: [
      { label: 'Yarım (150gr)', price: 300 },
      { label: 'Normal (300gr)', price: 500 },
      { label: '1.5 Porsiyon (450gr)', price: 750 },
    ],
    defaultVariantIndex: 1,
  },
  {
    id: 'kanat',
    category: 'TAVUK IZGARA',
    name: 'IZGARA KANAT',
    description:
      '300gr közde çıtır marine tavuk kanat ve 8 çeşit meze ikramı ile servis edilir.',
    image: './images/menu/tavuk-kanat.jpg',
    variants: [
      { label: 'Yarım (150gr)', price: 300 },
      { label: 'Normal (300gr)', price: 500 },
      { label: '1.5 Porsiyon (450gr)', price: 750 },
    ],
    defaultVariantIndex: 1,
  },

  // ---- DÜRÜMLER ----
  {
    id: 'adana-durum',
    category: 'DÜRÜMLER',
    name: 'ADANA KEBAP DÜRÜM',
    description:
      'Taze sıcak lavaşta zırh kıyma Adana kebap, sumaklı soğan ve 2 çeşit meze ikramı ile.',
    image: './images/menu/adana-durum.jpeg',
    badge: 'Gece Favorisi',
    variants: [{ label: 'Tek Dürüm', price: 400 }],
    defaultVariantIndex: 0,
  },
  {
    id: 'kusbasi-durum',
    category: 'DÜRÜMLER',
    name: 'KUŞBAŞI DÜRÜM',
    description:
      'Közde pişmiş kuzu kuşbaşı dürüm, köz biber/domates ve 2 çeşit meze ikramı ile.',
    image: './images/menu/kusbasi-durum.jpeg',
    variants: [{ label: 'Tek Dürüm', price: 450 }],
    defaultVariantIndex: 0,
  },
  {
    id: 'ciger-durum',
    category: 'DÜRÜMLER',
    name: 'CİĞER DÜRÜM',
    description:
      'Lokum kıvamında şiş ciğer dürüm, kimyon & sumaklı salata ve 2 çeşit meze ikramı ile.',
    image: './images/menu/ciger-durum.jpeg',
    variants: [{ label: 'Tek Dürüm', price: 450 }],
    defaultVariantIndex: 0,
  },
  {
    id: 'kaburga-durum',
    category: 'DÜRÜMLER',
    name: 'KABURGA ŞİŞ DÜRÜM',
    description:
      'Yumuşak kuzu kaburga şişten hazırlanan dürüm, 2 çeşit meze ikramı ile.',
    image: './images/menu/cover-durum.jpg',
    variants: [{ label: 'Tek Dürüm', price: 400 }],
    defaultVariantIndex: 0,
  },
  {
    id: 'tavuk-durum',
    category: 'DÜRÜMLER',
    name: 'TAVUK DÜRÜM',
    description:
      'Közlenmiş tavuk şiş parçaları, taze yeşillik ve garnitür ile sıcacık dürüm.',
    image: './images/maps/food-durum.jpg',
    variants: [{ label: 'Tek Dürüm', price: 300 }],
    defaultVariantIndex: 0,
  },

  // ---- YANCILAR ----
  {
    id: 'kor-mantar',
    category: 'YANCILAR',
    name: 'YOĞURT YATAĞINDA KÖZ MANTAR',
    description:
      'Közlenmiş mantarımız ve özel marine ettiğimiz sosuyla süzme yoğurt yatağında servis edilir.',
    image: './images/menu/kor-mantar.jpg',
    badge: 'Özel Başlangıç',
    variants: [{ label: 'Porsiyon', price: 250 }],
    defaultVariantIndex: 0,
  },
  {
    id: 'cigkofte',
    category: 'YANCILAR',
    name: 'ÇİĞKÖFTE',
    description:
      '200gr porsiyon el yapımı Adana/Antep usulü çiğköfte, marul ve nar ekşisi ile.',
    image: './images/menu/cigkofte.jpg',
    variants: [{ label: '200gr Porsiyon', price: 250 }],
    defaultVariantIndex: 0,
  },
  {
    id: 'patates',
    category: 'YANCILAR',
    name: 'PATATES KIZARTMASI',
    description: '300gr çıtır altın patates kızartması porsiyon.',
    image: './images/menu/patates.jpg',
    variants: [{ label: '300gr Porsiyon', price: 200 }],
    defaultVariantIndex: 0,
  },
  {
    id: 'corba',
    category: 'YANCILAR',
    name: 'GÜNÜN ÇORBASI',
    description: 'Her gün taze kaynayan sıcacık başlangıç çorbası.',
    image: './images/menu/corba.jpeg',
    variants: [{ label: 'Kase', price: 150 }],
    defaultVariantIndex: 0,
  },

  // ---- SOĞUK İÇECEKLER ----
  {
    id: 'salgam',
    category: 'SOĞUK İÇECEKLER',
    name: 'ŞALGAM (ACILI / ACISIZ)',
    description: 'Adana kebabın vazgeçilmez eşlikçisi acılı ve acısız şalgam.',
    image: './images/menu/salgam.jpg',
    variants: [{ label: 'Şişe', price: 75 }],
    defaultVariantIndex: 0,
  },
  {
    id: 'ayran',
    category: 'SOĞUK İÇECEKLER',
    name: 'AYRAN',
    description: 'Buz gibi bol köpüklü yayık ayran.',
    image: './images/menu/ayran.jpg',
    variants: [{ label: 'Bardak / Şişe', price: 75 }],
    defaultVariantIndex: 0,
  },
  {
    id: 'sariyer-kola',
    category: 'SOĞUK İÇECEKLER',
    name: 'SARIYER KOLA & SARI GAZOZ',
    description: 'Soğuk Sarıyer Kola veya Sarıyer Sarı Gazoz seçeneği.',
    image: './images/menu/cover-icecek.jpg',
    variants: [
      { label: 'Kola', price: 75 },
      { label: 'Sarı Gazoz', price: 75 },
    ],
    defaultVariantIndex: 0,
  },
  {
    id: 'meyveli-soda',
    category: 'SOĞUK İÇECEKLER',
    name: 'MEYVELİ SODA & JUSS TEA',
    description: 'Berry Hibiscus / Çilek / Karpuz-Çilek / Limon Soda veya Şeftali-Mango Juss Tea.',
    image: './images/instagram/post-09-drinks.jpg',
    variants: [
      { label: 'Meyveli Soda', price: 75 },
      { label: 'Juss Tea', price: 75 },
    ],
    defaultVariantIndex: 0,
  },
  {
    id: 'soda-su',
    category: 'SOĞUK İÇECEKLER',
    name: 'MADEN SUYU & SU',
    description: 'Sade doğal maden suyu veya soğuk şişe su.',
    image: './images/menu/cover-icecek.jpg',
    variants: [
      { label: 'Maden Suyu', price: 50 },
      { label: 'Su', price: 50 },
    ],
    defaultVariantIndex: 0,
  },

  // ---- SICAK İÇECEKLER ----
  {
    id: 'cay',
    category: 'SICAK İÇECEKLER',
    name: 'TAZE DEMLENMİŞ TÜRK ÇAYI',
    description: 'Kebap keyfinin ardından işletmemizin ikramı sıcacık taze çay.',
    image: './images/menu/cay.jpeg',
    badge: 'İşletme İkramı',
    variants: [{ label: 'İkram', price: 0 }],
    defaultVariantIndex: 0,
  },
  {
    id: 'turk-kahvesi',
    category: 'SICAK İÇECEKLER',
    name: 'TÜRK KAHVESİ & NESCAFE GOLD',
    description: '%100 köz tadında bol köpüklü Türk Kahvesi veya Nescafe Gold.',
    image: './images/menu/turk-kahvesi.jpg',
    variants: [
      { label: 'Türk Kahvesi', price: 150 },
      { label: 'Nescafe Gold', price: 150 },
    ],
    defaultVariantIndex: 0,
  },
]

export const EXHIBITION_FRAMES: ExhibitionFrame[] = [
  {
    id: 'ex-1',
    number: '01',
    src: './images/maps/food-adana-board.jpg',
    title: 'Meşe Közünde Satır Adana Kebap',
    category: 'İMZA SUNUM',
    caption: 'Ahşap tahta üzerinde tereyağlı ızgara lavaş, köz domates, biber ve sumaklı soğan.',
    orientation: 'wide',
  },
  {
    id: 'ex-2',
    number: '02',
    src: './images/maps/interior-hall.jpg',
    title: 'Modern Salon & Loca Konforu',
    category: 'İÇ MEKAN MİMARİSİ',
    caption: 'Bordo ve koyu yeşil tavan detayları, geniş aile locaları ve sıcak sarkıt aydınlatma.',
    orientation: 'tall',
  },
  {
    id: 'ex-3',
    number: '03',
    src: './images/maps/food-beyti-cigkofte.jpg',
    title: 'Beyti Sarma & Çiğköfte Tabağı',
    category: 'OCAKBAŞI ŞÖLENİ',
    caption: 'Dilimlenmiş özel soslu lavaş beyti ve taze el yapımı çiğköfte sunumu.',
    orientation: 'tall',
  },
  {
    id: 'ex-4',
    number: '04',
    src: './images/maps/exterior-evening.jpg',
    title: 'Gece 03:00’e Kadar Işıldayan Adres',
    category: 'DIŞ CEPHE & VERANDA',
    caption: 'Süleyman Demirel Bulvarı üzerinde ferah açık alan ve ışıklı tabela.',
    orientation: 'wide',
  },
  {
    id: 'ex-5',
    number: '05',
    src: './images/maps/food-yogurtlu.jpg',
    title: 'Yoğurtlu Kebap & Tereyağı Sos',
    category: 'ŞEF TAVSİYESİ',
    caption: 'Sarımsaklı süzme yoğurt üzerinde sıcak soslu enfes kebap lezzeti.',
    orientation: 'tall',
  },
  {
    id: 'ex-6',
    number: '06',
    src: './images/maps/interior-evening.jpg',
    title: 'Canlı Akşam Atmosferi',
    category: 'SALON ENERJİSİ',
    caption: 'Neon Ali Baba duvar amblemi altında dostlarla buluşma akşamları.',
    orientation: 'tall',
  },
  {
    id: 'ex-7',
    number: '07',
    src: './images/maps/food-adana-plate.jpg',
    title: 'Siyah Taş Sunumda Adana & Lavaş',
    category: 'GERÇEK ZIRH KIYMASI',
    caption: 'İçi sulu, dışı köz mühürlü Adana kebap ve közlenmiş sebze eşlikçileri.',
    orientation: 'tall',
  },
  {
    id: 'ex-8',
    number: '08',
    src: './images/maps/food-durum.jpg',
    title: 'Sıcacık Ocakbaşı Dürüm',
    category: 'GECE & ÖĞRENCİ FAVORİSİ',
    caption: 'Taze maydanoz, domates ve köz biberle sarılı doyurucu dürüm.',
    orientation: 'tall',
  },
  {
    id: 'ex-9',
    number: '09',
    src: './images/maps/food-meze.jpg',
    title: '8 Çeşit Taze Meze İkramı',
    category: 'MASADA İKRAM',
    caption: 'Zeytinyağı, sumak ve pul biber dokunuşlu günlük hazırlanan soğuk mezeler.',
    orientation: 'tall',
  },
  {
    id: 'ex-10',
    number: '10',
    src: './images/maps/food-skewers-raw.jpg',
    title: 'Köz Öncesi Günlük Şiş Hazırlığı',
    category: 'TAZE ET DİSİPLİNİ',
    caption: 'Günlük zırhtan geçen Adana, kuşbaşı ve yağlı kara şiş hazırlıkları.',
    orientation: 'tall',
  },
]

export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'ig-1',
    src: './images/instagram/post-02-zirh-adana.jpg',
    date: '23 Kasım 2026',
    title: '%100 Zırh Adana Kebap',
    tag: 'REELS • OCAKBAŞI',
    caption: 'Satır ve zırh ustalığıyla günlük hazırlanan gerçek Adana kebap.',
  },
  {
    id: 'ig-2',
    src: './images/instagram/post-08-grillmaster.jpg',
    date: '12 Kasım 2026',
    title: 'Köz Başında Ustalık',
    tag: 'MUTFAKTAN',
    caption: 'Ali Baba önlüklü kebap ustamız ateşin başında dumanı üstünde şişleri çeviriyor.',
  },
  {
    id: 'ig-3',
    src: './images/instagram/post-07-platter.jpg',
    date: '13 Kasım 2026',
    title: 'Karışık Şiş & Beyti Ziyafeti',
    tag: 'SUNUM',
    caption: 'Rulo beyti, köz sebzeler ve çöp şişlerle dolu masa şöleni.',
  },
  {
    id: 'ig-4',
    src: './images/instagram/post-10-grill.jpg',
    date: '31 Ekim 2026',
    title: 'Meşe Ateşi Ritüeli',
    tag: 'OCAKBAŞI',
    caption: 'Doğru ısıda mühürlenen etlerin lezzet sırrı.',
  },
  {
    id: 'ig-5',
    src: './images/instagram/post-11-meat.jpg',
    date: '29 Ekim 2026',
    title: 'Ali Baba Special Kesimler',
    tag: 'SPECİAL',
    caption: 'Yağlı kara, lokum ve kazbaşı porsiyonlarımız günlük taze kesimdir.',
  },
  {
    id: 'ig-6',
    src: './images/instagram/post-05-hall.jpg',
    date: '13 Kasım 2026',
    title: 'Misafirlerimizle İç Mekandan',
    tag: 'SALONDAN',
    caption: 'Güler yüzlü servisimiz ve ferah aile salonumuzla Çünür’deyiz.',
  },
  {
    id: 'ig-7',
    src: './images/instagram/post-01-outdoor.jpg',
    date: 'Sabitlenen Gönderi',
    title: 'Açık Hava Bahçe & Veranda',
    tag: 'SABİTLENDİ',
    caption: 'Açık hava oturma alanı, çocuk oyun alanı ve özel otopark ayrıcalığı.',
  },
  {
    id: 'ig-8',
    src: './images/instagram/post-09-drinks.jpg',
    date: '4 Kasım 2026',
    title: 'Soğuk Eşlikçiler & İçecekler',
    tag: 'İÇECEK BARI',
    caption: 'Şalgam, yayık ayran, meyveli sodalar ve sıcak çay ikramı.',
  },
]

export const VENUE_FACILITIES = [
  {
    number: '01',
    title: '8 Çeşit Meze İkramı',
    description:
      'Tüm kebap ve ızgara porsiyonları taze salata, soğan, acılı ezme ve günlük 8 çeşit mezeyle gelir.',
  },
  {
    number: '02',
    title: 'Açık Alan & Bahçe Veranda',
    description:
      'Ferahlama isteyen misafirlerimiz için geniş açık hava oturma ve özel sigara içme alanı mevcuttur.',
  },
  {
    number: '03',
    title: 'Özel Otopark & Arabaya Servis',
    description:
      'Yeni Otogar karşısı yan yolda park sorunu yaşamadan aracınızı bırakabilir veya arabaya servis alabilirsiniz.',
  },
  {
    number: '04',
    title: 'Çocuk Oyun Alanı',
    description:
      'Ailece keyifli bir akşam geçirmeniz için çocuklara özel güvenli oyun alanı düşünülmüştür.',
  },
  {
    number: '05',
    title: 'Gece 03:00’e Kadar Açık',
    description:
      'Her gün 10:00’dan gece 03:00’e kadar dumanı üstünde sıcak kebap, dürüm ve tantuni servisi.',
  },
  {
    number: '06',
    title: 'Komisyonsuz WhatsApp Sipariş',
    description:
      'Aracı platformlara komisyon ödemeden doğrudan 0538 255 01 32 hattımızdan sıcacık paket sipariş verin.',
  },
]

export const RESTAURANT_STATS = [
  { value: 4.6, decimals: 1, suffix: '★', label: 'Google Haritalar Puanı' },
  { value: 435, decimals: 0, suffix: '+', label: 'Doğrulanmış Müşteri Yorumu' },
  { value: 8, decimals: 0, suffix: ' Çeşit', label: 'Kebap Yanında Meze İkramı' },
  { value: 3, decimals: 0, suffix: ':00', label: 'Gece Geç Saate Kadar Servis' },
]

export const REAL_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Muhammet Emre Yeşil',
    serviceTag: 'Karışık Menü & Ciğer • 8 Meze',
    rating: 5,
    dateLabel: 'Google Haritalar',
    text: 'Isparta’da yediğimiz en iyi et.. karışık bir menü söyledik eşim ciğer sevmezdi sadece buradaki ciğeri yedi. Mezeler harikaydı. Salata solmamıştı.. ilgileri de bizi mutlu etti daha önceden de gelmiştik bağımlılık yaptı. Eşe dosta herkese tavsiye ediyoruz.',
  },
  {
    id: 'rev-2',
    author: 'Bahar Erdoğan',
    serviceTag: 'Adana Kebap • Adrese Paket Servis',
    rating: 5,
    dateLabel: 'Google Haritalar',
    text: 'Canımız Adana istediğinde mutlaka burayı tercih ediyorum. Gerçek satır kıymasından yapılıyor. Isparta’da üstüne yok. Eve sipariş verdim ilk kez. Sıcacık yanında bir sürü mezesiyle bol lavaşıyla geldi. Teşekkür ederiz böyle güzel yemekler için.',
  },
  {
    id: 'rev-3',
    author: 'Tayfun Şahin',
    serviceTag: 'Aile Salonu & Hizmet Kalitesi',
    rating: 5,
    dateLabel: 'Google Haritalar',
    text: 'Isparta’mıza böyle güzel nezih ve hijyen ortamında profesyonel ekibi ile güzel bir restaurant getiren ALİ BABA RESTAURANT hizmetleri ve damak tadı ile gerçekten takdire şayan. Her şey için TEŞEKKÜRLER.',
  },
  {
    id: 'rev-4',
    author: 'Gny Elt',
    serviceTag: 'Lezzet & Fiyat Dengesi',
    rating: 5,
    dateLabel: 'Google Haritalar',
    text: 'Isparta’daysanız ya da Isparta’ya gelip yemek yenebilecek bir yer arıyorsunuz burası tam yeri. Yemekleri, lezzeti ve fiyatı süper. Mutlaka deneyin.',
  },
  {
    id: 'rev-5',
    author: 'M.',
    serviceTag: 'Adana Kebap',
    rating: 5,
    dateLabel: 'Google Haritalar',
    text: 'Samimi ve sıcak bir işletme. Adana kebabı Isparta’da yenilebilecek en iyi yerlerden birisi. Gideceklere Adana, Urfa vs. kesinlikle öneriyorum.',
  },
]

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`
}
