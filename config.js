// ============================================================
//  CONFIG — PABLO CHOES / SABO YA
//  عدّل كل شيء من هنا فقط
// ============================================================
window.CONFIG = {

  product: {
    name: "SABO YA – Chaussures Homme 100% Cuir",
    nameAr: "صابو يا – أحذية رجالية جلد 100%",
    price: 250,
    oldPrice: 300,
    currency: "MAD",
    description: "Chaussures artisanales 100% cuir, souples et légères. Fabrication locale marocaine, directement de notre atelier. Confort, élégance et qualité garantie.",
    descriptionAr: "أحذية جلدية 100% مصنوعة يدوياً، مرنة وخفيفة جداً. صناعة محلية مغربية مباشرة من ورشتنا. راحة وأناقة وجودة مضمونة.",
    images: {
      black: "images/color-black.jpg",
      blue:  "images/color-blue.jpg",
      brown: "images/color-brown.jpg"
    },
    heroImage: "images/hero-blue.jpg",
    gallery: [
      "images/hero-blue.jpg",
      "images/color-black.jpg",
      "images/color-brown.jpg",
      "images/color-blue.jpg",
      "images/gallery-1.jpg",
      "images/gallery-2.jpg",
      "images/gallery-3.jpg",
      "images/gallery-4.jpg"
    ]
  },

  colors: [
    { id: "black", labelFr: "Noir",       labelAr: "أسود",      hex: "#1a1a1a" },
    { id: "blue",  labelFr: "Bleu foncé", labelAr: "أزرق غامق", hex: "#1e3a5f" },
    { id: "brown", labelFr: "Marron",     labelAr: "بني",       hex: "#5c4033" }
  ],
  sizes: ["40", "41", "42", "43", "44"],

  delivery: {
    feesFr: "Livraison GRATUITE à Fès • 30 DH pour les autres villes du Maroc",
    feesAr: "التوصيل مجاني في فاس • 30 درهم لباقي المدن المغربية",
    timeFr: "Délai estimé : 24h à 72h selon la ville",
    timeAr: "المدة المتوقعة: 24 إلى 72 ساعة حسب المدينة",
    cityFree: "Fès"
  },

  returnPolicy: {
    titleFr: "Essayage à la réception & échange de taille",
    titleAr: "التجربة عند الاستلام وتبديل المقاس",
    textFr: "Vous pouvez essayer le produit à la réception. En cas de besoin d'une taille plus petite ou plus grande, l'échange est possible (50 DH d'acompte).",
    textAr: "يمكنك تجربة المنتج عند الاستلام. في حالة الحاجة لمقاس أصغر أو أكبر، يمكن التبديل (50 درهم كدفعة مسبقة)."
  },

  whatsapp: {
    number: "212712851636",
    messageFr: "Bonjour, j'ai une question sur SABO YA.",
    messageAr: "مرحباً، لدي سؤال حول منتج صابو يا."
  },

  instagram: {
    url: "https://www.instagram.com/pablochoes",
    handle: "@pablochoes"
  },

  // ⚠️ IMPORTANT: استبدل XXXXXXXX برابط Apps Script بعد النشر (المرحلة 4)
  orderEndpoint: "https://script.google.com/macros/s/https://script.google.com/macros/s/AKfycbxtJsQ5MyXBmvs9TdE5It1ZozV8Uzfb5qYSEGsZgCFHyP3DQisTy6PB6KhNpUvGwd3Ypg/exec/exec",

  tracking: {
    metaPixelId: "189764237857190",
    tiktokPixelId: "",
    ga4Id: ""
  },

  texts: {
    trustBadgeFr: "✅ Paiement à la livraison partout au Maroc — Livraison GRATUITE à Fès",
    trustBadgeAr: "✅ الدفع عند الاستلام في جميع أنحاء المغرب — توصيل مجاني في فاس",
    codMsgFr: "Paiement à la livraison – Aucun paiement en ligne nécessaire.",
    codMsgAr: "الدفع عند الاستلام – لا حاجة للدفع عبر الإنترنت.",
    successFr: "Merci ! Votre commande a bien été enregistrée. Notre équipe vous contactera pour confirmer les détails avant l'expédition.",
    successAr: "شكراً! تم تسجيل طلبك بنجاح. سيتواصل معك فريقنا لتأكيد التفاصيل قبل الإرسال."
  }
};
