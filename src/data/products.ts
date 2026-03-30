export type InstallmentOption = {
  months: number;
  monthly: number;
};

export type Brand = "apple" | "samsung" | "xiaomi";

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: Brand;
  basePrice: number;
  downPayment?: number;
  badge?: string;
  image?: string;
  shortDescription: string;
  installments: InstallmentOption[];
  whatsappMessageTemplate: string;
  featured?: boolean;
};

export const products: Product[] = [
  // iPhone 12 Serisi (256GB)
  {
    id: "iphone-12-256",
    slug: "iphone-12-256gb",
    name: "iPhone 12 256GB",
    brand: "apple",
    basePrice: 24750,
    downPayment: 5000,
    badge: "Popüler model",
    image: "/urun-fotograflari/iphone-12-256gb.jpg",
    shortDescription: "iPhone 12, 256GB depolama ile uzun vadeli kullanım için ideal.",
    installments: [{ months: 18, monthly: 1097 }],
    whatsappMessageTemplate:
      "Merhaba, iPhone 12 256GB için 18 ay taksit ve peşinat detaylarını öğrenmek istiyorum.",
  },
  {
    id: "iphone-12-pro-256",
    slug: "iphone-12-pro-256gb",
    name: "iPhone 12 Pro 256GB",
    brand: "apple",
    basePrice: 26000,
    downPayment: 5000,
    image: "/urun-fotograflari/iphone-12-pro-256gb.jpg",
    shortDescription: "Pro kamera ve performans ile 256GB depolama.",
    installments: [{ months: 18, monthly: 1167 }],
    whatsappMessageTemplate:
      "Merhaba, iPhone 12 Pro 256GB için 18 ay taksit ve peşinat detaylarını öğrenmek istiyorum.",
  },
  {
    id: "iphone-12-pro-max-256",
    slug: "iphone-12-pro-max-256gb",
    name: "iPhone 12 Pro Max 256GB",
    brand: "apple",
    basePrice: 27000,
    downPayment: 5000,
    image: "/urun-fotograflari/iphone-12-pro-max-256gb.jpg",
    shortDescription: "Büyük ekran ve güçlü pil ile üst seviye 12 Pro Max.",
    installments: [{ months: 18, monthly: 1222 }],
    whatsappMessageTemplate:
      "Merhaba, iPhone 12 Pro Max 256GB için 18 ay taksit ve peşinat detaylarını öğrenmek istiyorum.",
  },

  // iPhone 13 Serisi (256GB)
  {
    id: "iphone-13-256",
    slug: "iphone-13-256gb",
    name: "iPhone 13 256GB",
    brand: "apple",
    basePrice: 27500,
    downPayment: 5000,
    badge: "Fiyat/performans",
    image: "/urun-fotograflari/iphone-13-256gb.jpg",
    shortDescription: "Güncel tasarım ve güçlü performans, 256GB depolama.",
    installments: [{ months: 18, monthly: 1250 }],
    whatsappMessageTemplate:
      "Merhaba, iPhone 13 256GB için 18 ay taksit ve peşinat detaylarını öğrenmek istiyorum.",
  },
  {
    id: "iphone-13-pro-256",
    slug: "iphone-13-pro-256gb",
    name: "iPhone 13 Pro 256GB",
    brand: "apple",
    basePrice: 28750,
    downPayment: 5000,
    image: "/urun-fotograflari/iphone-13-pro-256gb.jpg",
    shortDescription: "ProMotion ekran ve gelişmiş kamera sistemi.",
    installments: [{ months: 18, monthly: 1319 }],
    whatsappMessageTemplate:
      "Merhaba, iPhone 13 Pro 256GB için 18 ay taksit ve peşinat detaylarını öğrenmek istiyorum.",
  },
  {
    id: "iphone-13-pro-max-256",
    slug: "iphone-13-pro-max-256gb",
    name: "iPhone 13 Pro Max 256GB",
    brand: "apple",
    basePrice: 30500,
    downPayment: 5000,
    image: "/urun-fotograflari/iphone-13-pro-max-256gb.jpg",
    shortDescription: "Uzun pil ömrü, büyük ekran ve profesyonel kamera.",
    installments: [{ months: 18, monthly: 1417 }],
    whatsappMessageTemplate:
      "Merhaba, iPhone 13 Pro Max 256GB için 18 ay taksit ve peşinat detaylarını öğrenmek istiyorum.",
  },

  // iPhone 14 Serisi (256GB)
  {
    id: "iphone-14-256",
    slug: "iphone-14-256gb",
    name: "iPhone 14 256GB",
    brand: "apple",
    basePrice: 31500,
    downPayment: 5000,
    image: "/urun-fotograflari/iphone-14-256gb.jpg",
    shortDescription: "Güçlü performans ve kamera, 256GB depolama.",
    installments: [{ months: 18, monthly: 1472 }],
    whatsappMessageTemplate:
      "Merhaba, iPhone 14 256GB için 18 ay taksit ve peşinat detaylarını öğrenmek istiyorum.",
  },
  {
    id: "iphone-14-pro-256",
    slug: "iphone-14-pro-256gb",
    name: "iPhone 14 Pro 256GB",
    brand: "apple",
    basePrice: 34500,
    downPayment: 5000,
    badge: "Popüler Pro model",
    image: "/urun-fotograflari/iphone-14-pro-256gb.jpg",
    shortDescription: "Dynamic Island ve Pro kamera sistemi.",
    installments: [{ months: 18, monthly: 1639 }],
    whatsappMessageTemplate:
      "Merhaba, iPhone 14 Pro 256GB için 18 ay taksit ve peşinat detaylarını öğrenmek istiyorum.",
  },
  {
    id: "iphone-14-pro-max-256",
    slug: "iphone-14-pro-max-256gb",
    name: "iPhone 14 Pro Max 256GB",
    brand: "apple",
    basePrice: 38500,
    downPayment: 5000,
    badge: "En çok tercih edilen",
    image: "/urun-fotograflari/iphone-14-pro-max-256gb.jpg",
    shortDescription: "Büyük ekranlı Pro Max deneyimi, 256GB depolama.",
    installments: [{ months: 18, monthly: 1861 }],
    whatsappMessageTemplate:
      "Merhaba, iPhone 14 Pro Max 256GB için 18 ay taksit ve peşinat detaylarını öğrenmek istiyorum.",
    featured: true,
  },

  // iPhone 15 Serisi (256GB)
  {
    id: "iphone-15-256",
    slug: "iphone-15-256gb",
    name: "iPhone 15 256GB",
    brand: "apple",
    basePrice: 47500,
    downPayment: 5000,
    image: "/urun-fotograflari/iphone-15-256gb.jpg",
    shortDescription: "USB‑C ve modern tasarım ile güncel iPhone deneyimi.",
    installments: [{ months: 18, monthly: 2361 }],
    whatsappMessageTemplate:
      "Merhaba, iPhone 15 256GB için 18 ay taksit ve peşinat detaylarını öğrenmek istiyorum.",
  },
  {
    id: "iphone-15-pro-256",
    slug: "iphone-15-pro-256gb",
    name: "iPhone 15 Pro 256GB",
    brand: "apple",
    basePrice: 50000,
    downPayment: 5000,
    badge: "Yeni Pro seri",
    image: "/urun-fotograflari/iphone-15-pro-256gb.jpg",
    shortDescription: "Titanyum kasa, güçlü işlemci, 256GB depolama.",
    installments: [{ months: 18, monthly: 2500 }],
    whatsappMessageTemplate:
      "Merhaba, iPhone 15 Pro 256GB için 18 ay taksit ve peşinat detaylarını öğrenmek istiyorum.",
  },
  {
    id: "iphone-15-pro-max-256",
    slug: "iphone-15-pro-max-256gb",
    name: "iPhone 15 Pro Max 256GB",
    brand: "apple",
    basePrice: 54500,
    downPayment: 5000,
    badge: "Üst seviye Pro Max",
    image: "/urun-fotograflari/iphone-15-pro-max-256gb.jpg",
    shortDescription: "En büyük ekran ve en iyi kamera deneyimi.",
    installments: [{ months: 18, monthly: 2750 }],
    whatsappMessageTemplate:
      "Merhaba, iPhone 15 Pro Max 256GB için 18 ay taksit ve peşinat detaylarını öğrenmek istiyorum.",
    featured: true,
  },

  // iPhone 16 Serisi (256GB)
  {
    id: "iphone-16-256",
    slug: "iphone-16-256gb",
    name: "iPhone 16 256GB",
    brand: "apple",
    basePrice: 60500,
    downPayment: 5000,
    image: "/urun-fotograflari/iphone-16-256gb.jpg",
    shortDescription: "Yeni nesil işlemci ve kamera, 256GB depolama.",
    installments: [{ months: 18, monthly: 3083 }],
    whatsappMessageTemplate:
      "Merhaba, iPhone 16 256GB için 18 ay taksit ve peşinat detaylarını öğrenmek istiyorum.",
  },
  {
    id: "iphone-16-pro-256",
    slug: "iphone-16-pro-256gb",
    name: "iPhone 16 Pro 256GB",
    brand: "apple",
    basePrice: 63500,
    downPayment: 5000,
    image: "/urun-fotograflari/iphone-16-pro-256gb.jpg",
    shortDescription: "Profesyonel kullanıcılar için 16 Pro performansı.",
    installments: [{ months: 18, monthly: 3250 }],
    whatsappMessageTemplate:
      "Merhaba, iPhone 16 Pro 256GB için 18 ay taksit ve peşinat detaylarını öğrenmek istiyorum.",
  },
  {
    id: "iphone-16-pro-max-256",
    slug: "iphone-16-pro-max-256gb",
    name: "iPhone 16 Pro Max 256GB",
    brand: "apple",
    basePrice: 65000,
    downPayment: 5000,
    badge: "Yeni nesil Pro Max",
    image: "/urun-fotograflari/iphone-16-pro-max-256gb.jpg",
    shortDescription: "Serinin en üst modeli, büyük ekranlı Pro Max.",
    installments: [{ months: 18, monthly: 3333 }],
    whatsappMessageTemplate:
      "Merhaba, iPhone 16 Pro Max 256GB için 18 ay taksit ve peşinat detaylarını öğrenmek istiyorum.",
    featured: true,
  },

  // iPhone 17 Serisi (256GB)
  {
    id: "iphone-17-256",
    slug: "iphone-17-256gb",
    name: "iPhone 17 256GB",
    brand: "apple",
    basePrice: 68000,
    downPayment: 5000,
    image: "/urun-fotograflari/iphone-17-256gb.jpg",
    shortDescription: "iPhone 17 serisine giriş modeli, 256GB depolama.",
    installments: [{ months: 18, monthly: 3500 }],
    whatsappMessageTemplate:
      "Merhaba, iPhone 17 256GB için 18 ay taksit ve peşinat detaylarını öğrenmek istiyorum.",
  },
  {
    id: "iphone-17-air-256",
    slug: "iphone-17-air-256gb",
    name: "iPhone 17 Air 256GB",
    brand: "apple",
    basePrice: 70500,
    downPayment: 5000,
    image: "/urun-fotograflari/phone-17-air-256gb.jpg",
    shortDescription: "Hafif tasarım ve güçlü performans bir arada.",
    installments: [{ months: 18, monthly: 3638 }],
    whatsappMessageTemplate:
      "Merhaba, iPhone 17 Air 256GB için 18 ay taksit ve peşinat detaylarını öğrenmek istiyorum.",
  },
  {
    id: "iphone-17-pro-256",
    slug: "iphone-17-pro-256gb",
    name: "iPhone 17 Pro 256GB",
    brand: "apple",
    basePrice: 73500,
    downPayment: 5000,
    badge: "Yeni Pro model",
    image: "/urun-fotograflari/iphone-17-pro-256gb.jpg",
    shortDescription: "Profesyonel segmentte iPhone 17 Pro deneyimi.",
    installments: [{ months: 18, monthly: 3805 }],
    whatsappMessageTemplate:
      "Merhaba, iPhone 17 Pro 256GB için 18 ay taksit ve peşinat detaylarını öğrenmek istiyorum.",
    featured: true,
  },
  {
    id: "iphone-17-pro-max-256",
    slug: "iphone-17-pro-max-256gb",
    name: "iPhone 17 Pro Max 256GB",
    brand: "apple",
    basePrice: 75000,
    downPayment: 5000,
    badge: "En çok tercih edilen",
    image: "/urun-fotograflari/iphone-17-pro-max-256gb.jpg",
    shortDescription:
      "Serinin en üst modeli, 256GB depolama ile iPhone 17 Pro Max.",
    installments: [{ months: 18, monthly: 3888 }],
    whatsappMessageTemplate:
      "Merhaba, iPhone 17 Pro Max 256GB için 18 ay taksit ve peşinat detaylarını öğrenmek istiyorum.",
    featured: true,
  },
  {
    id: "s25-ultra",
    slug: "samsung-s25-ultra",
    name: "Samsung S25 Ultra",
    brand: "samsung",
    basePrice: 74999,
    badge: "En çok tercih edilen Android",
    image: "/urun-fotograflari/samsung-s25-ultra.jpg",
    shortDescription: "Üst seviye kamera ve performans isteyenler için.",
    installments: [
      { months: 6, monthly: 12699 },
      { months: 9, monthly: 9199 },
      { months: 12, monthly: 7499 },
      { months: 18, monthly: 5299 },
    ],
    whatsappMessageTemplate:
      "Merhaba, Samsung S25 Ultra için 18 aya kadar vade farksız taksit seçenekleri hakkında bilgi almak istiyorum.",
    featured: true,
  },
  {
    id: "s25",
    slug: "samsung-s25",
    name: "Samsung S25",
    brand: "samsung",
    basePrice: 59999,
    badge: "Popüler model",
    image: "/urun-fotograflari/samsung-s25.jpg",
    shortDescription: "Güçlü performans, şık tasarım.",
    installments: [
      { months: 6, monthly: 10299 },
      { months: 9, monthly: 7499 },
      { months: 12, monthly: 5999 },
      { months: 18, monthly: 4199 },
    ],
    whatsappMessageTemplate:
      "Merhaba, Samsung S25 için 18 aya kadar vade farksız taksit seçenekleri hakkında bilgi almak istiyorum.",
    featured: true,
  },
  {
    id: "s24",
    slug: "samsung-s24",
    name: "Samsung S24",
    brand: "samsung",
    basePrice: 45999,
    image: "/urun-fotograflari/samsung-s24.jpg",
    shortDescription: "Güncel Samsung deneyimini uygun fiyata yaşayın.",
    installments: [
      { months: 6, monthly: 7999 },
      { months: 9, monthly: 5699 },
      { months: 12, monthly: 4599 },
      { months: 18, monthly: 3199 },
    ],
    whatsappMessageTemplate:
      "Merhaba, Samsung S24 için 18 aya kadar vade farksız taksit seçenekleri hakkında bilgi almak istiyorum.",
  },

  // Xiaomi modelleri
  {
    id: "xiaomi-14-pro",
    slug: "xiaomi-14-pro",
    name: "Xiaomi 14 Pro",
    brand: "xiaomi",
    basePrice: 31999,
    badge: "Popüler Xiaomi",
    image: "/urun-fotograflari/xiaomi-14-pro.jpg",
    shortDescription: "Güçlü donanım, uygun fiyat.",
    installments: [
      { months: 6, monthly: 5599 },
      { months: 9, monthly: 3999 },
      { months: 12, monthly: 3199 },
      { months: 18, monthly: 2199 },
    ],
    whatsappMessageTemplate:
      "Merhaba, Xiaomi 14 Pro için 18 aya kadar vade farksız taksit seçenekleri hakkında bilgi almak istiyorum.",
  },
  {
    id: "xiaomi-redmi-note-14",
    slug: "xiaomi-redmi-note-14",
    name: "Xiaomi Redmi Note 14",
    brand: "xiaomi",
    basePrice: 18999,
    image: "/urun-fotograflari/xiaomi-redmi-note-14.jpg",
    shortDescription: "Günlük kullanım için ideal fiyat/performans cihazı.",
    installments: [
      { months: 6, monthly: 3299 },
      { months: 9, monthly: 2399 },
      { months: 12, monthly: 1899 },
      { months: 18, monthly: 1399 },
    ],
    whatsappMessageTemplate:
      "Merhaba, Xiaomi Redmi Note 14 için 18 aya kadar vade farksız taksit seçenekleri hakkında bilgi almak istiyorum.",
  },
];


