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
      feat1
