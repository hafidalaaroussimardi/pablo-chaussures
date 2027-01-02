(function () {
  "use strict";

  const C = window.CONFIG;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);

  const state = { color: null, size: null, qty: 1, lang: "fr" };
  let lightboxImages = [];
  let lightboxIndex = 0;

  // ===== i18n =====
  const I18N = {
    fr: {
      trustBadge: C.texts.trustBadgeFr,
      codMsg: C.texts.codMsgFr,
      ctaMain: "Commander maintenant",
      ctaSecondary: "Découvrir le produit",
      bullet1: "✅ 100% cuir véritable",
      bullet2: "✅ Souples, légères et confortables",
      bullet3: "✅ Fabrication artisanale marocaine",
      galleryTitle: "Galerie du produit",
      featuresTitle: "Caractéristiques & avantages",
      feat1Title: "100% Cuir véritable",
      feat1Desc: "Toutes les parties sont en cuir véritable, pour une durabilité et un style intemporel.",
      feat2Title: "Ultra légères & souples",
      feat2Desc: "Confort immédiat dès la première utilisation. Parfaites pour un usage quotidien.",
      feat3Title: "Fabrication artisanale marocaine",
      feat3Desc: "Nous sommes le fabricant direct — de l'atelier jusqu'à vous.",
      feat4Title: "Cadeaux & fidélité",
      feat4Desc: "Cadeaux réguliers et avantages réservés à nos clients fidèles.",
      whyTitle: "Pourquoi commander chez nous ?",
      why1: "Paiement à la livraison",
      why2: "Livraison partout au Maroc",
      why3: "Fabricant direct — pas d'intermédiaire",
      why4: "Service client disponible",
      why5: "Échange de taille possible",
      why6: "Confirmation avant expédition",
      howTitle: "Comment commander ?",
      step1: "Choisissez votre couleur et votre taille.",
      step2: "Remplissez le formulaire de commande.",
      step3: "Nous vous contactons pour confirmer votre commande avant l'expédition.",
      orderTitle: "Passer votre commande",
      colorLabel: "Choisir la couleur *",
      sizeLabel: "Choisir la taille *",
      qtyLabel: "Quantité *",
      nameLabel: "Nom complet *",
      phoneLabel: "Numéro de téléphone *",
      emailLabelOpt: "Adresse e-mail (optionnel)",
      cityLabel: "Ville *",
      addressLabel: "Adresse complète *",
      notesLabel: "Notes supplémentaires (optionnel)",
      consentLabel: "J'accepte de recevoir des offres et des mises à jour par e-mail.",
      submitLabel: "Confirmer ma commande",
      successMsg: C.texts.successFr,
      codTitle: "Paiement à la livraison",
      codDesc: "Vous payez uniquement à la réception de votre commande. Aucun paiement en ligne n'est nécessaire.",
      deliveryTitle: "Informations de livraison",
      deliveryFees: C.delivery.feesFr,
      deliveryTime: C.delivery.timeFr,
      deliveryNote: "Livraison disponible partout au Maroc.",
      returnTitle: "Essayage & échange",
      returnText: C.returnPolicy.textFr,
      instaTitle: "Suivez notre atelier",
      instaSubtitle: "Photos réelles • Vidéos en plein air • Coulisses de l'atelier",
      instaDesc: "Découvrez la vraie qualité de nos chaussures à travers des photos et vidéos prises dans la rue, et voyez comment elles sont fabriquées dans notre atelier marocain.",
      instaBtn: "Suivre sur Instagram",
      instaHero: "Voir notre Instagram",
      faqTitle: "Questions fréquentes",
      footerText: "Fabricant direct de chaussures en cuir au Maroc."
    },
    ar: {
      trustBadge: C.texts.trustBadgeAr,
      codMsg: C.texts.codMsgAr,
      ctaMain: "اطلب الآن",
      ctaSecondary: "اكتشف المنتج",
      bullet1: "✅ جلد طبيعي 100%",
      bullet2: "✅ خفيفة ومرنة ومريحة",
      bullet3: "✅ صناعة مغربية تقليدية",
      galleryTitle: "معرض المنتج",
      featuresTitle: "المميزات والفوائد",
      feat1Title: "جلد طبيعي 100%",
      feat1Desc: "جميع أجزاء الحذاء من الجلد الطبيعي، لمتانة وأناقة تدوم.",
      feat2Title: "خفيفة ومرنة جداً",
      feat2Desc: "راحة فورية من أول استعمال. مثالية للاستخدام اليومي.",
      feat3Title: "صناعة مغربية تقليدية",
      feat3Desc: "نحن المصنع مباشرة — من الورشة إليك.",
      feat4Title: "هدايا وولاء",
      feat4Desc: "هدايا منتظمة ومزايا خاصة لزبنائنا الأوفياء.",
      whyTitle: "لماذا تطلب منا؟",
      why1: "الدفع عند الاستلام",
      why2: "التوصيل لجميع أنحاء المغرب",
      why3: "المصنع مباشرة — بدون وسيط",
      why4: "خدمة العملاء متاحة",
      why5: "تبديل المقاس ممكن",
      why6: "تأكيد الطلب قبل الإرسال",
      howTitle: "كيف تطلب؟",
      step1: "اختر اللون والمقاس.",
      step2: "املأ نموذج الطلب.",
      step3: "نتصل بك لتأكيد طلبك قبل الإرسال.",
      orderTitle: "تقديم طلبك",
      colorLabel: "اختر اللون *",
      sizeLabel: "اختر المقاس *",
      qtyLabel: "الكمية *",
      nameLabel: "الاسم الكامل *",
      phoneLabel: "رقم الهاتف *",
      emailLabelOpt: "البريد الإلكتروني (اختياري)",
      cityLabel: "المدينة *",
      addressLabel: "العنوان الكامل *",
      notesLabel: "ملاحظات إضافية (اختياري)",
      consentLabel: "أوافق على تلقي العروض والتحديثات عبر البريد الإلكتروني.",
      submitLabel: "تأكيد الطلب",
      successMsg: C.texts.successAr,
      codTitle: "الدفع عند الاستلام",
      codDesc: "تدفع فقط عند استلام طلبك. لا حاجة للدفع عبر الإنترنت.",
      deliveryTitle: "معلومات التوصيل",
      deliveryFees: C.delivery.feesAr,
      deliveryTime: C.delivery.timeAr,
      deliveryNote: "التوصيل متاح لجميع أنحاء المغرب.",
      returnTitle: "التجربة والتبديل",
      returnText: C.returnPolicy.textAr,
      instaTitle: "تابع ورشتنا على إنستغرام",
      instaSubtitle: "صور حقيقية • فيديوهات في الهواء الطلق • كواليس الورشة",
      instaDesc: "اكتشف الجودة الحقيقية لأحذيتنا من خلال صور وفيديوهات ملتقطة في الشارع، وشاهد كيف نصنعها في ورشتنا المغربية.",
      instaBtn: "تابعنا على إنستغرام",
      instaHero: "شاهد إنستغرام",
      faqTitle: "الأسئلة الشائعة",
      footerText: "المصنع المباشر للأحذية الجلدية في المغرب."
    }
  };

  // ===== FAQ =====
  const FAQ = {
    fr: [
      { q: "Le paiement se fait-il en ligne ?", a: "Non. Le paiement se fait uniquement à la livraison, en espèces, lorsque vous recevez votre commande." },
      { q: "Comment fonctionne le paiement à la livraison ?", a: "Vous commandez sans payer en ligne. Vous payez le livreur au moment de la réception de votre colis." },
      { q: "Livrez-vous partout au Maroc ?", a: "Oui, nous livrons partout au Maroc. La livraison est GRATUITE à Fès et coûte 30 DH pour les autres villes." },
      { q: "Comment ma commande est-elle confirmée ?", a: "Après avoir passé votre commande, notre équipe vous contacte par téléphone pour confirmer les détails avant l'expédition." },
      { q: "Puis-je modifier ma commande ?", a: "Contactez-nous dès que possible via WhatsApp pour modifier votre commande avant l'expédition." },
      { q: "Que se passe-t-il si je suis absent lors de la livraison ?", a: "Le livreur vous contactera pour convenir d'un autre moment de livraison." },
      { q: "Puis-je retourner ou échanger le produit ?", a: "Vous pouvez essayer le produit à la réception. En cas de besoin d'une taille plus petite ou plus grande, l'échange est possible (50 DH d'acompte)." }
    ],
    ar: [
      { q: "هل الدفع يتم عبر الإنترنت؟", a: "لا. الدفع يتم فقط عند الاستلام نقداً عند وصول طلبك." },
      { q: "كيف يعمل الدفع عند الاستلام؟", a: "تطلب دون دفع مسبق. تدفع للموصل عند استلام الطرد." },
      { q: "هل توصلون لجميع أنحاء المغرب؟", a: "نعم، نوصل لجميع أنحاء المغرب. التوصيل مجاني في فاس و30 درهم لباقي المدن." },
      { q: "كيف يتم تأكيد طلبي؟", a: "بعد تقديم الطلب، يتصل بك فريقنا هاتفياً لتأكيد التفاصيل قبل الإرسال." },
      { q: "هل يمكنني تعديل طلبي؟", a: "تواصل معنا عبر واتساب في أقرب وقت لتعديل طلبك قبل الإرسال." },
      { q: "ماذا يحدث إذا لم أكن متواجداً عند التوصيل؟", a: "سيتصل بك الموصل لتحديد موعد آخر للتوصيل." },
      { q: "هل يمكنني إرجاع أو استبدال المنتج؟", a: "يمكنك تجربة المنتج عند الاستلام. في حالة الحاجة لمقاس أصغر أو أكبر، يمكن التبديل (50 درهم كدفعة مسبقة)." }
    ]
  };

  // ===== Product =====
  function renderProduct() {
    const p = C.product;
    $("#productName").textContent = state.lang === "ar" ? p.nameAr : p.name;
    $("#productPrice").textContent = p.price;
    $("#oldPrice").textContent = p.oldPrice + " DH";
    $("#productDesc").textContent = state.lang === "ar" ? p.descriptionAr : p.description;
    $("#heroImage").src = p.heroImage;
    $("#heroImage").alt = p.name;
  }

  // ===== Gallery + Lightbox =====
  function renderGallery() {
    const grid = $("#galleryGrid");
    grid.innerHTML = "";
    lightboxImages = C.product.gallery;
    lightboxImages.forEach((src, i) => {
      const div = document.createElement("div");
      div.className = "gallery-item";
      const img = document.createElement("img");
      img.src = src; img.alt = `${C.product.name} – ${i + 1}`; img.loading = "lazy";
      div.appendChild(img);
      div.addEventListener("click", () => openLightbox(i));
      grid.appendChild(div);
    });
  }

  function openLightbox(index) {
    lightboxIndex = index;
    $("#lightbox").hidden = false;
    document.body.style.overflow = "hidden";
    buildThumbs();
    updateLightbox();
  }
  function closeLightbox() {
    $("#lightbox").hidden = true;
    document.body.style.overflow = "";
  }
  function updateLightbox() {
    $("#lbImage").src = lightboxImages[lightboxIndex];
    $("#lbImage").alt = `${C.product.name} – ${lightboxIndex + 1}`;
    $("#lbCounter").textContent = `${lightboxIndex + 1} / ${lightboxImages.length}`;
    $$("#lbThumbs .lightbox-thumb").forEach((t, i) => t.classList.toggle("active", i === lightboxIndex));
    const active = document.querySelector("#lbThumbs .lightbox-thumb.active");
    if (active) active.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }
  function buildThumbs() {
    const wrap = $("#lbThumbs");
    if (wrap.children.length === 0) {
      lightboxImages.forEach((src, i) => {
        const btn = document.createElement("button");
        btn.className = "lightbox-thumb"; btn.type = "button";
        btn.setAttribute("aria-label", `Image ${i + 1}`);
        const img = document.createElement("img");
        img.src = src; img.alt = `${C.product.name} – ${i + 1}`; img.loading = "lazy";
        btn.appendChild(img);
        btn.addEventListener("click", () => { lightboxIndex = i; updateLightbox(); });
        wrap.appendChild(btn);
      });
    }
  }
  function nextImage() { lightboxIndex = (lightboxIndex + 1) % lightboxImages.length; updateLightbox(); }
  function prevImage() { lightboxIndex = (lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length; updateLightbox(); }

  function initLightbox() {
    $("#lbClose").addEventListener("click", closeLightbox);
    $("#lightbox").addEventListener("click", (e) => { if (e.target.id === "lightbox") closeLightbox(); });
    $("#lbNext").addEventListener("click", (e) => { e.stopPropagation(); nextImage(); });
    $("#lbPrev").addEventListener("click", (e) => { e.stopPropagation(); prevImage(); });
    document.addEventListener("keydown", (e) => {
      if ($("#lightbox").hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    });
    let startX = 0;
    const lb = $("#lightbox");
    lb.addEventListener("touchstart", (e) => { startX = e.changedTouches[0].screenX; }, { passive: true });
    lb.addEventListener("touchend", (e) => {
      const diff = startX - e.changedTouches[0].screenX;
      if (Math.abs(diff) < 50) return;
      if (diff > 0) nextImage(); else prevImage();
    }, { passive: true });
  }

  // ===== Variants =====
  function renderSwatches() {
    const wrap = $("#colorSwatches"); wrap.innerHTML = "";
    C.colors.forEach((c) => {
      const btn = document.createElement("button");
      btn.type = "button"; btn.className = "swatch";
      btn.style.background = c.hex; btn.dataset.color = c.id;
      btn.setAttribute("aria-label", state.lang === "ar" ? c.labelAr : c.labelFr);
      btn.addEventListener("click", () => selectColor(c.id));
      wrap.appendChild(btn);
    });
  }
  function selectColor(id) {
    state.color = id;
    $$("#colorSwatches .swatch").forEach((b) => b.classList.toggle("selected", b.dataset.color === id));
    if (C.product.images[id]) $("#heroImage").src = C.product.images[id];
  }

  function renderSizes() {
    const wrap = $("#sizeButtons"); wrap.innerHTML = "";
    C.sizes.forEach((s) => {
      const btn = document.createElement("button");
      btn.type = "button"; btn.className = "size-btn"; btn.textContent = s; btn.dataset.size = s;
      btn.addEventListener("click", () => selectSize(s));
      wrap.appendChild(btn);
    });
  }
  function selectSize(s) {
    state.size = s;
    $$("#sizeButtons .size-btn").forEach((b) => b.classList.toggle("selected", b.dataset.size === s));
  }

  function initQty() {
    const qty = $("#qty");
    $("#qtyMinus").addEventListener("click", () => { const v = Math.max(1, parseInt(qty.value, 10) - 1); qty.value = v; state.qty = v; });
    $("#qtyPlus").addEventListener("click", () => { const v = Math.min(10, parseInt(qty.value, 10) + 1); qty.value = v; state.qty = v; });
  }

  // ===== FAQ =====
  function renderFaq() {
    const wrap = $("#faq"); wrap.innerHTML = "";
    (FAQ[state.lang] || FAQ.fr).forEach((item) => {
      const div = document.createElement("div");
      div.className = "faq-item";
      div.innerHTML = `<button class="faq-q" type="button">${item.q}</button><div class="faq-a"><p>${item.a}</p></div>`;
      div.querySelector(".faq-q").addEventListener("click", () => div.classList.toggle("open"));
      wrap.appendChild(div);
    });
  }

  // ===== Language =====
  function applyLanguage(lang) {
    state.lang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    const dict = I18N[lang];
    $$("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    $("#langSwitch").textContent = lang === "ar" ? "Français" : "العربية";
    renderProduct();
    renderSwatches();
    renderFaq();
    updateWhatsapp();
  }

  // ===== WhatsApp & Instagram =====
  function updateWhatsapp() {
    const msg = state.lang === "ar" ? C.whatsapp.messageAr : C.whatsapp.messageFr;
    $("#whatsappFloat").href = `https://wa.me/${C.whatsapp.number}?text=${encodeURIComponent(msg)}`;
  }
  function setupInstagramLinks() {
    ["#instaLink", "#instaHeroLink", "#instaFooterLink"].forEach((sel) => {
      const el = document.querySelector(sel);
      if (el) el.href = C.instagram.url;
    });
    const handle = document.getElementById("instaHandle");
    if (handle) handle.textContent = C.instagram.handle;
  }

  // ===== Validation =====
  function validateForm() {
    const L = state.lang === "ar";
    const errors = [];
    if (!state.color) errors.push(L ? "الرجاء اختيار اللون." : "Veuillez choisir une couleur.");
    if (!state.size) errors.push(L ? "الرجاء اختيار المقاس." : "Veuillez choisir une taille.");
    if (!$("#fullName").value.trim()) errors.push(L ? "الرجاء إدخال الاسم." : "Veuillez entrer votre nom.");
    if (!/^[0-9+\s-]{8,}$/.test($("#phone").value.trim())) errors.push(L ? "رقم هاتف غير صالح." : "Numéro de téléphone invalide.");
        const emailVal = $("#email").value.trim();
    if (emailVal && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) errors.push(L ? "بريد إلكتروني غير صالح." : "E-mail invalide.");
    if (!$("#city").value.trim()) errors.push(L ? "الرجاء إدخال المدينة." : "Veuillez entrer votre ville.");
    if (!$("#address").value.trim()) errors.push(L ? "الرجاء إدخال العنوان." : "Veuillez entrer votre adresse.");
    return errors;
  }

  // ===== Submit =====
  async function handleSubmit(e) {
    e.preventDefault();
    const errorBox = $("#formError");
    errorBox.hidden = true;
    const errors = validateForm();
    if (errors.length) {
      errorBox.textContent = errors.join(" ");
      errorBox.hidden = false;
      return;
    }

        const city = $("#city").value.trim();
    const cityNorm = city.toLowerCase().trim();
    const freeList = C.delivery.freeCities || [C.delivery.cityFree.toLowerCase()];
    const isFreeCity = freeList.some(c => cityNorm.includes(c));

    // إذا الشحن مجاني مؤقتاً (عرض السنة الجديدة) → 0
    // وإلا → 0 لفاس، 30 لباقي المدن
    let deliveryFee;
    if (C.delivery.freeShipping === true) {
      deliveryFee = 0;
    } else {
      deliveryFee = isFreeCity ? 0 : C.delivery.standardFee;
    }
    const total = C.product.price * state.qty + deliveryFee;

    const payload = {
      date: new Date().toISOString(),
      product: C.product.name,
      price: C.product.price,
      currency: C.product.currency,
      color: state.color,
      size: state.size,
      quantity: state.qty,
      deliveryFee,
      total,
      fullName: $("#fullName").value.trim(),
      phone: $("#phone").value.trim(),
      email: $("#email").value.trim(),
      city,
      address: $("#address").value.trim(),
      notes: $("#notes").value.trim(),
      marketingConsent: $("#marketingConsent").checked ? "OUI" : "NON",
      lang: state.lang,
      source: "landing-page",
      pageUrl: window.location.href
    };

    const btn = $("#submitBtn");
    btn.disabled = true;
    trackEvent("InitiateCheckout", { value: total, currency: payload.currency });

    try {
      if (C.orderEndpoint.includes("XXXXXXXX")) {
        console.log("MODE TEST — payload:", payload);
        await new Promise((r) => setTimeout(r, 800));
      } else {
        await fetch(C.orderEndpoint, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload)
        });
      }

      $("#orderForm").hidden = true;
      $("#successBox").hidden = false;
      $("#successBox").scrollIntoView({ behavior: "smooth", block: "center" });
      trackEvent("Purchase", { value: total, currency: payload.currency });

    } catch (err) {
      errorBox.textContent = state.lang === "ar"
        ? "حدث خطأ. الرجاء المحاولة مرة أخرى أو التواصل عبر واتساب."
        : "Une erreur s'est produite. Veuillez réessayer ou nous contacter sur WhatsApp.";
      errorBox.hidden = false;
      btn.disabled = false;
    }
  }

  // ===== Tracking =====
  function initTracking() {
    const { metaPixelId, tiktokPixelId, ga4Id } = C.tracking;
    if (metaPixelId) {
      !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
      n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
      document,'script','https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', metaPixelId);
      fbq('track', 'PageView');
      fbq('track', 'ViewContent', { content_name: C.product.name, value: C.product.price, currency: C.product.currency });
    }
    if (tiktokPixelId) {
      !function (w, d, t) {
        w.TiktokAnalyticsObject = t; var ttq = w[t] = w[t] || [];
        ttq.methods = ["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"];
        ttq.setAndDefer = function (t, e) { t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))) } };
        for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
        ttq.instance = function (t) { for (var e = ttq._i[t] || [], n = 0; n < ttq.methods.length; n++) ttq.setAndDefer(e, ttq.methods[n]); return e };
        ttq.load = function (e, n) {
          var i = "https://analytics.tiktok.com/i18n/pixel/events.js";
          ttq._i = ttq._i || {}; ttq._i[e] = []; ttq._i[e]._u = i;
          ttq._t = ttq._t || {}; ttq._t[e] = +new Date;
          ttq._o = ttq._o || {}; ttq._o[e] = n || {};
          var o = d.createElement("script"); o.type = "text/javascript"; o.async = !0;
          o.src = i + "?sdkid=" + e + "&lib=" + t;
          var a = d.getElementsByTagName("script")[0]; a.parentNode.insertBefore(o, a);
        };
        ttq.load(tiktokPixelId);
        ttq.page();
      }(window, document, "ttq");
    }
    if (ga4Id) {
      const s = document.createElement("script");
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${ga4Id}`;
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      gtag("js", new Date());
      gtag("config", ga4Id);
    }
  }

  function trackEvent(name, params) {
    if (window.fbq) {
      const map = { InitiateCheckout: "InitiateCheckout", Purchase: "Purchase" };
      if (map[name]) fbq("track", map[name], params);
    }
    if (window.ttq) {
      const map = { InitiateCheckout: "InitiateCheckout", Purchase: "CompletePayment" };
      if (map[name]) ttq.track(map[name], params);
    }
    if (window.gtag) {
      const map = { InitiateCheckout: "begin_checkout", Purchase: "purchase" };
      if (map[name]) gtag("event", map[name], params);
    }
  }

  // ===== Init =====
  function init() {
    renderProduct();
    renderGallery();
    renderSwatches();
    renderSizes();
    initQty();
    initLightbox();
    initTracking();
    setupInstagramLinks();
    applyLanguage("fr");
    $("#langSwitch").addEventListener("click", () => {
      applyLanguage(state.lang === "fr" ? "ar" : "fr");
    });
    $("#orderForm").addEventListener("submit", handleSubmit);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
