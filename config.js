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
      black: "color-black.jpg",
      blue:  "color-blue.jpg",
      brown: "color-brown.jpg"
    },
    heroImage: "hero-blue.jpg",
    gallery: [
      "hero-blue.jpg",
      "color-black.jpg",
      "color-brown.jpg",
      "color-blue.jpg",
      "gallery-1.jpg",
      "gallery-2.jpg",
      "gallery-3.jpg",
      "gallery-4.jpg"
    ]
  },

  colors: [
    { id: "black", labelFr: "Noir",       labelAr: "أسود",      hex: "#1a1a1a" },
    { id: "blue",  labelFr: "Bleu foncé", labelAr: "أزرق غامق", hex: "#1e3a5f" },
    { id: "brown", labelFr: "Marron",     labelAr: "بني",       hex: "#5c4033" }
  ],
  sizes: ["40", "41", "42", "43", "44"],

    delivery: {
    feesFr: "Livraison GRATUITE partout au Maroc (offre spéciale Nouvel An) 🎉",
    feesAr: "التوصيل مجاني لجميع أنحاء المغرب (عرض خاص بمناسبة السنة الجديدة) 🎉",
    timeFr: "Délai estimé : 24h à 72h selon la ville",
    timeAr: "المدة المتوقعة: 24 إلى 72 ساعة حسب المدينة",
    cityFree: "Fès",
    freeShipping: true,        // ← الشحن مجاني حالياً
    standardFee: 30,           // ← في حال رجوعك للإعداد القديم: غيّر freeShipping إلى false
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
  orderEndpoint: "https://script.google.com/macros/s/AKfycbxXl4sW6FiOQ56Yvixmv1s1HTxZxYCYAAeiXtgBFKQsNa6jK7ja-Zxli4emmSCpRGBZ7Q/exec",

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
