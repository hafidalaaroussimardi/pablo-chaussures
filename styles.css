:root {
  --bg: #ffffff;
  --bg-alt: #f7f6f3;
  --text: #1a1a1a;
  --muted: #6b7280;
  --primary: #16a34a;
  --primary-dark: #15803d;
  --gold: #c9a961;
  --border: #e5e7eb;
  --radius: 14px;
  --shadow: 0 4px 20px rgba(0,0,0,.06);
  --container: 1120px;
}
* { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  color: var(--text); background: var(--bg); line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  padding-bottom: 60px;
}
html[dir="rtl"] body { font-family: 'Cairo', 'Inter', sans-serif; }
.container { max-width: var(--container); margin: 0 auto; padding: 0 20px; }
.container.narrow { max-width: 720px; }

/* TOPBAR */
.topbar {
  background: var(--primary); color: #fff; font-size: 13px; font-weight: 600;
  padding: 8px 16px; display: flex; justify-content: center;
  align-items: center; gap: 12px; text-align: center;
}
.lang-btn {
  background: rgba(255,255,255,.2); border: 1px solid rgba(255,255,255,.4);
  color: #fff; padding: 4px 10px; border-radius: 8px; font-size: 12px;
  cursor: pointer; font-weight: 600; font-family: inherit;
}

/* HERO */
.hero { padding: 28px 0 48px; }
.hero-grid { display: grid; grid-template-columns: 1fr; gap: 24px; }
.hero-media {
  position: relative; background: var(--bg-alt); border-radius: var(--radius);
  overflow: hidden; aspect-ratio: 1/1; box-shadow: var(--shadow);
}
.hero-media img { width: 100%; height: 100%; object-fit: cover; }
.brand-tag {
  position: absolute; top: 12px; inset-inline-start: 12px;
  background: rgba(0,0,0,.7); color: var(--gold);
  padding: 4px 10px; border-radius: 6px; font-size: 11px;
  font-weight: 800; letter-spacing: 1px;
}
.hero-content h1 { font-size: 26px; font-weight: 800; line-height: 1.25; margin-bottom: 12px; }
.price-row { display: flex; align-items: baseline; gap: 8px; margin-bottom: 12px; flex-wrap: wrap; }
.price-old { font-size: 16px; color: var(--muted); text-decoration: line-through; }
.price { font-size: 32px; font-weight: 800; color: var(--primary); }
.currency { font-size: 16px; color: var(--muted); font-weight: 600; }
.discount-badge {
  background: #fee2e2; color: #dc2626; padding: 3px 8px;
  border-radius: 6px; font-size: 13px; font-weight: 800;
}
.hero-desc { color: var(--muted); margin-bottom: 14px; font-size: 15px; }
.hero-bullets { list-style: none; margin-bottom: 16px; }
.hero-bullets li { font-size: 14px; font-weight: 600; margin-bottom: 6px; color: var(--text); }
.cod-badge {
  background: #ecfdf5; color: var(--primary-dark); border: 1px solid #a7f3d0;
  padding: 10px 14px; border-radius: 10px; font-size: 14px; font-weight: 600;
  margin-bottom: 18px; text-align: center;
}
.hero-ctas { display: flex; flex-direction: column; gap: 10px; }

/* BUTTONS */
.btn {
  display: inline-flex; align-items: center; justify-content: center;
  padding: 14px 22px; border-radius: 12px; font-weight: 700; font-size: 15px;
  text-decoration: none; cursor: pointer; border: none; font-family: inherit;
  transition: transform .15s, box-shadow .15s;
}
.btn:active { transform: scale(.98); }
.btn-primary { background: var(--primary); color: #fff; box-shadow: 0 6px 20px rgba(22,163,74,.3); }
.btn-primary:hover { background: var(--primary-dark); }
.btn-ghost { background: transparent; color: var(--text); border: 1.5px solid var(--border); }
.btn-block { width: 100%; }
.btn:disabled { opacity: .6; cursor: not-allowed; }

/* SECTIONS */
.section { padding: 44px 0; }
.section-alt { background: var(--bg-alt); }
.section-title { font-size: 22px; font-weight: 800; text-align: center; margin-bottom: 26px; }

/* GALLERY */
.gallery-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.gallery-item {
  position: relative; aspect-ratio: 1/1; border-radius: 12px; overflow: hidden;
  background: var(--bg-alt); box-shadow: var(--shadow); cursor: pointer;
}
.gallery-item img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .3s; }
.gallery-item:hover img { transform: scale(1.05); }
.gallery-item::after {
  content: "🔍"; position: absolute; bottom: 8px; inset-inline-end: 8px;
  width: 28px; height: 28px; background: rgba(0,0,0,.6); border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 12px; opacity: 0; transition: opacity .2s; pointer-events: none;
}
.gallery-item:hover::after { opacity: 1; }

/* FEATURES */
.features-grid { display: grid; grid-template-columns: 1fr; gap: 14px; }
.feature-card {
  background: #fff; border-radius: var(--radius); padding: 22px;
  box-shadow: var(--shadow); text-align: center;
}
.feature-icon { font-size: 32px; margin-bottom: 8px; }
.feature-card h3 { font-size: 16px; margin-bottom: 6px; font-weight: 700; }
.feature-card p { font-size: 14px; color: var(--muted); }

/* WHY US */
.why-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.why-item {
  background: #fff; border-radius: var(--radius); padding: 16px 10px;
  text-align: center; box-shadow: var(--shadow); border: 1px solid var(--border);
}
.why-item span { font-size: 24px; display: block; margin-bottom: 6px; }
.why-item p { font-size: 12.5px; font-weight: 600; }

/* STEPS */
.steps { display: grid; grid-template-columns: 1fr; gap: 14px; }
.step {
  background: #fff; border-radius: var(--radius); padding: 20px;
  box-shadow: var(--shadow); display: flex; gap: 14px; align-items: flex-start;
}
.step-num {
  flex-shrink: 0; width: 34px; height: 34px; background: var(--primary);
  color: #fff; border-radius: 50%; display: flex; align-items: center;
  justify-content: center; font-weight: 800;
}
.step p { font-size: 14px; }

/* ORDER */
.order-section { background: #fff; }
.cod-banner {
  background: #ecfdf5; border: 1px solid #a7f3d0; color: var(--primary-dark);
  padding: 12px 16px; border-radius: 10px; text-align: center;
  font-weight: 600; font-size: 14px; margin-bottom: 20px;
}
#orderForm {
  background: #fff; border: 1px solid var(--border); border-radius: var(--radius);
  padding: 22px; box-shadow: var(--shadow);
}
.form-block { margin-bottom: 16px; }
.form-label { display: block; font-size: 13px; font-weight: 700; margin-bottom: 8px; }
input[type="text"], input[type="tel"], input[type="email"],
input[type="number"], textarea {
  width: 100%; padding: 12px 14px; border: 1.5px solid var(--border);
  border-radius: 10px; font-family: inherit; font-size: 15px;
  background: #fff; color: var(--text); transition: border-color .15s;
}
input:focus, textarea:focus { outline: none; border-color: var(--primary); }
textarea { resize: vertical; }

.swatches { display: flex; gap: 12px; flex-wrap: wrap; }
.swatch {
  width: 44px; height: 44px; border-radius: 50%; border: 3px solid #fff;
  box-shadow: 0 0 0 2px var(--border); cursor: pointer;
  transition: transform .1s, box-shadow .1s; padding: 0;
}
.swatch:hover { transform: scale(1.05); }
.swatch.selected { box-shadow: 0 0 0 3px var(--primary); transform: scale(1.08); }

.sizes { display: flex; gap: 10px; flex-wrap: wrap; }
.size-btn {
  min-width: 52px; padding: 10px 14px; border: 1.5px solid var(--border);
  background: #fff; border-radius: 10px; font-weight: 700; font-size: 15px;
  cursor: pointer; font-family: inherit; color: var(--text); transition: all .15s;
}
.size-btn:hover { border-color: var(--primary); }
.size-btn.selected { background: var(--primary); color: #fff; border-color: var(--primary); }

.qty-control {
  display: inline-flex; align-items: center; gap: 4px;
  border: 1.5px solid var(--border); border-radius: 10px; overflow: hidden;
}
.qty-control button {
  width: 40px; height: 40px; background: var(--bg-alt); border: none;
  font-size: 20px; cursor: pointer; font-weight: 700; color: var(--text);
}
.qty-control input {
  width: 50px; text-align: center; border: none; font-size: 16px;
  font-weight: 700; background: #fff; padding: 0;
}
.divider { border: none; border-top: 1px solid var(--border); margin: 22px 0; }
.consent {
  display: flex; gap: 10px; align-items: flex-start; font-size: 13px;
  color: var(--muted); margin: 14px 0 18px; cursor: pointer;
}
.consent input { margin-top: 3px; width: 16px; height: 16px; }
.form-error { color: #dc2626; font-size: 13px; margin-top: 10px; text-align: center; font-weight: 600; }

.success-box {
  background: #ecfdf5; border: 1px solid #a7f3d0; border-radius: var(--radius);
  padding: 28px 22px; text-align: center; margin-top: 20px;
}
.success-icon { font-size: 40px; margin-bottom: 10px; }
.success-box p { color: var(--primary-dark); font-weight: 600; font-size: 15px; }

/* COD */
.cod-section { text-align: center; }
.cod-desc { font-size: 16px; color: var(--text); max-width: 520px; margin: 0 auto; font-weight: 500; }

/* DELIVERY */
.delivery-list { list-style: none; max-width: 520px; margin: 0 auto; }
.delivery-list li {
  padding: 14px 18px; background: var(--bg-alt); border-radius: 10px;
  margin-bottom: 10px; font-size: 14px; font-weight: 500;
  border-inline-start: 4px solid var(--primary);
}

/* RETURN */
.return-card {
  background: #fff; border: 1px solid var(--border); border-radius: var(--radius);
  padding: 22px; box-shadow: var(--shadow); font-size: 14.5px; line-height: 1.7;
}

/* FAQ */
.faq-item {
  background: #fff; border: 1px solid var(--border); border-radius: 10px;
  margin-bottom: 10px; overflow: hidden;
}
.faq-q {
  width: 100%; background: #fff; border: none; padding: 16px 18px;
  text-align: start; font-weight: 700; font-size: 14px; cursor: pointer;
  font-family: inherit; color: var(--text); display: flex;
  justify-content: space-between; align-items: center; gap: 12px;
}
.faq-q::after {
  content: "+"; font-size: 22px; font-weight: 700; color: var(--primary);
  transition: transform .2s; flex-shrink: 0;
}
.faq-item.open .faq-q::after { transform: rotate(45deg); }
.faq-a { max-height: 0; overflow: hidden; transition: max-height .25s ease; padding: 0 18px; color: var(--muted); font-size: 14px; }
.faq-item.open .faq-a { max-height: 400px; padding: 0 18px 16px; }

/* FOOTER */
.footer { background: #111; color: #aaa; padding: 28px 0; text-align: center; font-size: 13px; }
.footer-content { display: flex; flex-direction: column; align-items: center; gap: 12px; }
.footer-insta {
  display: inline-flex; align-items: center; gap: 8px;
  color: #ff6b9d; font-weight: 700; font-size: 14px; text-decoration: none;
  padding: 8px 14px; border-radius: 10px; background: rgba(255,107,157,.12);
  transition: background .15s;
}
.footer-insta:hover { background: rgba(255,107,157,.22); }

/* FLOATING WHATSAPP */
.whatsapp-float {
  position: fixed; bottom: 90px; inset-inline-end: 16px;
  width: 56px; height: 56px; background: #25d366; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 6px 20px rgba(37,211,102,.4); z-index: 90;
  transition: transform .2s;
}
.whatsapp-float:hover { transform: scale(1.08); }

/* MOBILE CTA */
.mobile-cta {
  position: fixed; bottom: 0; left: 0; right: 0;
  background: var(--primary); color: #fff; text-align: center;
  padding: 16px; font-weight: 800; font-size: 16px;
  text-decoration: none; z-index: 80;
  box-shadow: 0 -4px 20px rgba(0,0,0,.1);
}
.mobile-cta:hover { background: var(--primary-dark); }

/* INSTAGRAM HERO LINK */
.insta-hero-link {
  display: inline-flex; align-items: center; gap: 8px;
  margin-top: 14px; color: #d62976; font-weight: 700; font-size: 14px;
  text-decoration: none; padding: 8px 14px; border-radius: 10px;
  background: #fff5fa; border: 1px solid #fbcfe8;
  transition: background .15s, transform .15s;
}
.insta-hero-link:hover { background: #fce7f3; transform: translateY(-1px); }
html[dir="rtl"] .insta-hero-link { flex-direction: row-reverse; }

/* INSTAGRAM SECTION */
.insta-section { background: #fff; }
.insta-card {
  background: linear-gradient(135deg, #fff5fa 0%, #fef3c7 100%);
  border: 1px solid #fbcfe8; border-radius: var(--radius);
  padding: 26px 22px; text-align: center; box-shadow: var(--shadow);
}
.insta-header {
  display: flex; align-items: center; justify-content: center;
  gap: 14px; margin-bottom: 16px; flex-wrap: wrap;
}
.insta-avatar {
  width: 64px; height: 64px; border-radius: 50%; background: #fff;
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 4px 14px rgba(214,41,118,.2); flex-shrink: 0;
}
.insta-info h3 { font-size: 20px; font-weight: 800; color: #d62976; margin-bottom: 4px; }
.insta-info p { font-size: 13px; color: var(--muted); font-weight: 600; }
.insta-desc { font-size: 14.5px; color: var(--text); margin-bottom: 20px; line-height: 1.6; }
.btn-insta {
  display: inline-flex; align-items: center; justify-content: center; gap: 10px;
  background: linear-gradient(135deg, #fa7e1e 0%, #d62976 50%, #962fbf 100%);
  color: #fff; padding: 14px 26px; border-radius: 12px;
  font-weight: 800; font-size: 15px; text-decoration: none;
  box-shadow: 0 6px 20px rgba(214,41,118,.35);
  transition: transform .15s, box-shadow .15s;
}
.btn-insta:hover { transform: translateY(-2px); box-shadow: 0 10px 26px rgba(214,41,118,.45); }
.btn-insta svg { flex-shrink: 0; }

/* ===== LIGHTBOX ===== */
.lightbox {
  position: fixed; inset: 0; background: rgba(0,0,0,.92); z-index: 999;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  padding: 20px; animation: lbFadeIn .2s ease;
}
.lightbox[hidden] { display: none; }
@keyframes lbFadeIn { from { opacity: 0; } to { opacity: 1; } }

.lightbox-content {
  position: relative; max-width: 900px; max-height: 75vh; width: 100%;
  display: flex; align-items: center; justify-content: center;
}
.lightbox-content img {
  max-width: 100%; max-height: 75vh; object-fit: contain;
  border-radius: 12px; box-shadow: 0 20px 60px rgba(0,0,0,.5);
  animation: lbZoomIn .25s ease;
}
@keyframes lbZoomIn { from { transform: scale(.92); opacity: 0; } to { transform: scale(1); opacity: 1; } }

.lightbox-counter {
  position: absolute; bottom: -40px; left: 50%; transform: translateX(-50%);
  color: #fff; background: rgba(255,255,255,.15); padding: 6px 14px;
  border-radius: 20px; font-size: 13px; font-weight: 700;
  letter-spacing: 1px; backdrop-filter: blur(6px);
}

.lightbox-close {
  position: absolute; top: 16px; inset-inline-end: 16px;
  width: 44px; height: 44px; background: rgba(255,255,255,.15);
  border: none; border-radius: 50%; color: #fff; font-size: 20px;
  font-weight: 700; cursor: pointer; display: flex; align-items: center;
  justify-content: center; transition: background .15s, transform .15s;
  z-index: 10; backdrop-filter: blur(6px);
}
.lightbox-close:hover { background: rgba(255,255,255,.3); transform: rotate(90deg); }

.lightbox-nav {
  position: absolute; top: 50%; transform: translateY(-50%);
  width: 48px; height: 48px; background: rgba(255,255,255,.15);
  border: none; border-radius: 50%; color: #fff; font-size: 32px;
  font-weight: 300; line-height: 1; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: background .15s, transform .15s; z-index: 10;
  backdrop-filter: blur(6px); user-select: none;
}
.lightbox-nav:hover { background: rgba(255,255,255,.3); transform: translateY(-50%) scale(1.08); }
.lightbox-prev { inset-inline-start: 16px; }
.lightbox-next { inset-inline-end: 16px; }

.lightbox-thumbs {
  position: absolute; bottom: 20px; left: 50%; transform: translateX(-50%);
  display: flex; gap: 8px; max-width: 95vw; overflow-x: auto;
  padding: 8px 12px; background: rgba(0,0,0,.4); border-radius: 12px;
  backdrop-filter: blur(8px); scrollbar-width: thin;
}
.lightbox-thumbs::-webkit-scrollbar { height: 4px; }
.lightbox-thumbs::-webkit-scrollbar-thumb { background: rgba(255,255,255,.4); border-radius: 4px; }
.lightbox-thumb {
  width: 56px; height: 56px; border-radius: 8px; overflow: hidden;
  cursor: pointer; border: 2px solid transparent; flex-shrink: 0;
  transition: border-color .15s, transform .15s; padding: 0; background: #333;
}
.lightbox-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
.lightbox-thumb:hover { transform: scale(1.06); }
.lightbox-thumb.active { border-color: var(--primary); transform: scale(1.08); }

@media (max-width: 640px) {
  .lightbox-nav { width: 40px; height: 40px; font-size: 26px; }
  .lightbox-prev { inset-inline-start: 8px; }
  .lightbox-next { inset-inline-end: 8px; }
  .lightbox-close { top: 10px; inset-inline-end: 10px; width: 40px; height: 40px; }
  .lightbox-thumb { width: 44px; height: 44px; }
  .lightbox-counter { bottom: -34px; font-size: 12px; }
}

/* RESPONSIVE */
@media (min-width: 768px) {
  .hero { padding: 60px 0 80px; }
  .hero-grid { grid-template-columns: 1fr 1fr; align-items: center; gap: 48px; }
  .hero-content h1 { font-size: 34px; }
  .price { font-size: 40px; }
  .hero-ctas { flex-direction: row; }
  .features-grid { grid-template-columns: repeat(2, 1fr); }
  .steps { grid-template-columns: repeat(3, 1fr); }
  .why-grid { grid-template-columns: repeat(3, 1fr); }
  .section { padding: 64px 0; }
  .section-title { font-size: 28px; }
  .mobile-cta { display: none; }
  .whatsapp-float { bottom: 24px; }
  body { padding-bottom: 0; }
  .footer-content { flex-direction: row; justify-content: center; gap: 24px; }
}
@media (min-width: 1024px) {
  .features-grid { grid-template-columns: repeat(4, 1fr); }
}
