// Replace these 3 URLs with your live links before publishing to Cloudflare Pages
const CONFIG = {
  CHECKOUT_PRO_URL: "https://freelance-ai-os.mysellauth.com/product/dev-freelance-ai-os-aren",
  FREE_LITE_URL: "https://github.com/blando-dz/dev-freelance-ai-os",
  OMNITOOLS_URL: "https://omnitools-free.ai.studio/"
};

const I18N = {
  en: {
    dir: "ltr",
    langBtn: "العربية",
    nav_inside: "What's Inside",
    nav_tools: "Free Tools",
    nav_pricing: "Pricing",
    nav_faq: "FAQ",
    hero_pill: "⚡ Launch Offer · Pay once in USDT · Zero subscriptions",
    hero_title: "Run Your Dev & Freelance Workflow Like a System.",
    hero_sub:
      "A complete bilingual (English + Arabic) operating system combining a 5-database Notion Blueprint, Obsidian Vault + Canvas, 4 n8n automation JSONs, and 50 tested AI prompts.",
    cta_pro: "Get Pro Bundle — $9 USDT",
    cta_lite: "Download Free Lite ($0)",
    trust_1: "✓ Instant digital delivery",
    trust_2: "✓ Crypto (LTC / BTC) · 0% platform fee",
    trust_3: "✓ Lifetime updates",
    inside_title: "Everything Inside the Pro Bundle",
    inside_sub: "Built for zero blank-page anxiety — import, duplicate, and start shipping in 5 minutes.",
    f1_title: "5-Database Notion Blueprint",
    f1_desc: "Projects, Tasks, Clients CRM, Finance & Crypto Ledger (USDT), and AI Prompt Vault with formulas and sample data.",
    f2_title: "Obsidian Vault + Canvas",
    f2_desc: "Local-first Markdown system with bilingual notes and a visual Dashboard.canvas connecting your entire flywheel.",
    f3_title: "4 n8n Automation JSONs",
    f3_desc: "Daily focus digest, landing-page lead capture to Notion, crypto sale alerts, and weekly content repurposing.",
    f4_title: "50 Bilingual AI Prompts",
    f4_desc: "Battle-tested English & Arabic prompts for coding, debugging, freelance outreach, SEO, and digital products.",
    omni_pill: "Free Bonus Ecosystem",
    omni_title: "Paired with OmniTools Free (1,000+ Browser Tools)",
    omni_desc:
      "Every buyer gets direct links to our privacy-first collection of developer, SEO, math, finance, image, and PDF tools that run 100% locally in your browser — no sign-up, no server limits, $0 forever.",
    omni_cta: "Explore OmniTools Free ↗",
    pricing_title: "Simple One-Time Pricing",
    pricing_sub: "No monthly fees. Pay directly in USDT via SellAuth / Crypt.pe with instant download.",
    lite_label: "Starter",
    lite_name: "Free Lite Edition",
    l_1: "✓ Quick Project & Task schema",
    l_2: "✓ 5 starter AI prompts (AR/EN)",
    l_3: "✓ Access to OmniTools Free",
    lite_btn: "Get Free Lite on GitHub",
    pro_badge: "Early-Bird · First 20 Buyers",
    pro_name: "Complete Pro Bundle (AR/EN)",
    p_1: "✓ Full 5-Database Notion Blueprint + Formulas",
    p_2: "✓ Complete Obsidian Vault + Dashboard.canvas",
    p_3: "✓ 4 Ready-to-Import n8n Automation JSONs",
    p_4: "✓ 50 Tested Bilingual AI Prompts (AR + EN)",
    p_5: "✓ Crypto Income Ledger & Lifetime Updates",
    pro_btn: "Buy Now with USDT — $9",
    pro_note: "Accepts Crypto (LTC / BTC) via SellAuth · Instant file delivery",
    faq_title: "Frequently Asked Questions",
    q1: "How do I pay with Crypto (USDT)?",
    a1: "Click \"Buy Now with USDT\" to open our zero-fee checkout (SellAuth / Crypt.pe). Pick your preferred network (BEP20 or Polygon recommended for tiny fees), send the exact USDT amount, and your download unlocks immediately after confirmation.",
    q2: "Is it in both Arabic and English?",
    a2: "Yes! Every core dashboard, database label, quick-start guide, and prompt category includes both English and Arabic versions in one bundle.",
    q3: "Do I need paid Notion or n8n plans?",
    a3: "No. Everything runs smoothly on Notion's free plan, Obsidian (100% free), and self-hosted/local n8n.",
    q4: "Is this a subscription?",
    a4: "Never. Pay once, keep the files forever, and receive future v1.x updates at no extra cost.",
    footer_note: "No seed phrases or private keys are ever requested."
  },
  ar: {
    dir: "rtl",
    langBtn: "English",
    nav_inside: "محتويات الباقة",
    nav_tools: "أدوات مجانية",
    nav_pricing: "الأسعار",
    nav_faq: "الأسئلة الشائعة",
    hero_pill: "⚡ عرض الإطلاق · دفعة واحدة بـ USDT · بدون اشتراك شهري",
    hero_title: "أدِر عملك البرمجي والحرّ كنظام احترافي متكامل.",
    hero_sub:
      "نظام تشغيل ثنائي اللغة (عربي + إنجليزي) يجمع مخطط Notion من 5 قواعد بيانات، خزنة Obsidian + خريطة Canvas، 4 قوالب أتمتة n8n، و50 أمر ذكاء اصطناعي مختبر.",
    cta_pro: "احصل على باقة Pro — 9$ USDT",
    cta_lite: "تحميل النسخة المجانية ($0)",
    trust_1: "✓ تسليم رقمي فوري",
    trust_2: "✓ كريبتو (LTC / BTC) · 0% عمولة منصة",
    trust_3: "✓ تحديثات مدى الحياة",
    inside_title: "كل ما ستحصل عليه داخل باقة Pro",
    inside_sub: "مصمم بدون تعقيد أو صفحات فارغة — استورد النظام وابدأ العمل خلال 5 دقائق.",
    f1_title: "مخطط Notion من 5 قواعد بيانات",
    f1_desc: "المشاريع، المهام، إدارة العملاء CRM، سجل المالية والكريبتو (USDT)، ومكتبة أوامر AI مع المعادلات والبيانات التجريبية.",
    f2_title: "خزنة Obsidian + خريطة Canvas",
    f2_desc: "نظام Markdown محلي ثنائي اللغة مع خريطة Dashboard.canvas بصرية تربط كامل سير عملك.",
    f3_title: "4 قوالب أتمتة n8n جاهزة",
    f3_desc: "ملخص التركيز اليومي، حفظ العملاء من صفحة الهبوط إلى Notion، تنبيهات مبيعات الكريبتو، وإعادة تدوير المحتوى أسبوعياً.",
    f4_title: "50 أمر ذكاء اصطناعي (عربي/إنجليزي)",
    f4_desc: "أوامر مجرّبة للبرمجة وتشخيص الأخطاء وجلب العملاء والـ SEO وبناء المنتجات الرقمية.",
    omni_pill: "منظومة إضافية مجانية",
    omni_title: "مرتبط مع OmniTools Free (+1,000 أداة متصفح)",
    omni_desc:
      "ستحصل على وصول مباشر إلى مجموعتنا من أدوات المبرمجين والـ SEO والرياضيات والمالية والصور وPDF التي تعمل محلياً 100% داخل المتصفح — مجانية للأبد وبدون تسجيل.",
    omni_cta: "تصفّح OmniTools Free ↗",
    pricing_title: "تسعير بسيط لمرة واحدة",
    pricing_sub: "بدون اشتراكات شهرية. ادفع مباشرة بـ USDT عبر SellAuth / Crypt.pe واستلم الملف فوراً.",
    lite_label: "بداية سريعة",
    lite_name: "النسخة المجانية Lite",
    l_1: "✓ هيكل سريع للمشاريع والمهام",
    l_2: "✓ 5 أوامر ذكاء اصطناعي (عربي/إنجليزي)",
    l_3: "✓ وصول إلى OmniTools Free",
    lite_btn: "تحميل Lite مجاناً من GitHub",
    pro_badge: "عرض مبكر · لأول 20 مشترياً",
    pro_name: "باقة Pro الكاملة (AR/EN)",
    p_1: "✓ مخطط Notion الكامل (5 قواعد بيانات + معادلات)",
    p_2: "✓ خزنة Obsidian كاملة + Dashboard.canvas",
    p_3: "✓ 4 ملفات أتمتة n8n JSON جاهزة للاستيراد",
    p_4: "✓ 50 أمر ذكاء اصطناعي مختبر (عربي + إنجليزي)",
    p_5: "✓ سجل دخل الكريبتو + تحديثات مدى الحياة",
    pro_btn: "اشترِ الآن بـ USDT — 9$",
    pro_note: "يدعم الكريبتو (LTC / BTC) عبر SellAuth · تسليم فوري للملفات",
    faq_title: "الأسئلة الشائعة",
    q1: "كيف أدفع باستخدام الكريبتو (USDT)؟",
    a1: "اضغط على «اشترِ الآن بـ USDT» لفتح صفحة الدفع بدون رسوم منصة (SellAuth / Crypt.pe). اختر الشبكة (يُنصح بـ BEP20 أو Polygon لرسوم شبه صفرية)، أرسل المبلغ، وسيُفتح لك التحميل فور التأكيد.",
    q2: "هل المنتج باللغتين العربية والإنجليزية؟",
    a2: "نعم! جميع اللوحات وقواعد البيانات والأدلة ومكتبة الأوامر متوفرة بالعربية والإنجليزية داخل نفس الباقة.",
    q3: "هل أحتاج إلى خطة Notion أو n8n مدفوعة؟",
    a3: "لا. كل شيء يعمل بكفاءة على الخطة المجانية من Notion، وبرنامج Obsidian المجاني، وn8n المحلي.",
    q4: "هل يوجد اشتراك شهري؟",
    a4: "أبداً. دفعة واحدة فقط، وتحتفظ بالملفات للأبد مع تحديثات الإصدار الأول مجاناً.",
    footer_note: "لا نطلب أبداً عبارات الاسترداد (Seed Phrases) أو المفاتيح الخاصة."
  }
};

let currentLang = localStorage.getItem("aios_lang") || "en";

function applyLanguage(lang) {
  currentLang = lang === "ar" ? "ar" : "en";
  localStorage.setItem("aios_lang", currentLang);
  const dict = I18N[currentLang];
  document.documentElement.lang = currentLang;
  document.documentElement.dir = dict.dir;
  document.getElementById("langToggle").textContent = dict.langBtn;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
}

function wireLinks() {
  document.getElementById("ctaOmniTools").href = CONFIG.OMNITOOLS_URL;
  document.getElementById("btnLite").href = CONFIG.FREE_LITE_URL;
  document.getElementById("ctaLiteHero").href = CONFIG.FREE_LITE_URL;
  document.getElementById("btnBuyPro").href = CONFIG.CHECKOUT_PRO_URL;
  if (CONFIG.CHECKOUT_PRO_URL.startsWith("http")) {
    document.getElementById("ctaBuyHero").href = CONFIG.CHECKOUT_PRO_URL;
  }
}

document.getElementById("langToggle").addEventListener("click", () => {
  applyLanguage(currentLang === "en" ? "ar" : "en");
});

wireLinks();
applyLanguage(currentLang);
