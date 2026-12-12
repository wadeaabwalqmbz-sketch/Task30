import { createContext, useContext, useEffect, useState } from "react";

const dict = {
  ar: {
    brand: "موجة", nav_home: "الرئيسية", nav_about: "من نحن", nav_services: "الخدمات",
    nav_blog: "المقالات", nav_contact: "اتصل بنا", lang_btn: "English",
    hero_title: "نصنع تجارب رقمية بموجة مختلفة", hero_sub: "فريق صغير يصمّم ويطوّر مواقع وتطبيقات سريعة وواضحة لعملاء من غزة إلى العالم.",
    hero_cta: "تواصل معنا", why_title: "لماذا موجة؟",
    f1t: "سرعة", f1d: "صفحات خفيفة تفتح فوراً حتى مع الإنترنت الضعيف.",
    f2t: "وضوح", f2d: "تصميم بسيط يوصّل الفكرة بدون تعقيد.",
    f3t: "دعم", f3d: "نبقى معك بعد التسليم لحد ما يشتغل كل شي.",
    latest: "أحدث المقالات", services_title: "خدماتنا", all: "عرض الكل", read_more: "اقرأ المزيد",
    back: "رجوع للمقالات", loading: "جارٍ التحميل...", error: "تعذّر تحميل البيانات. تأكد من الاتصال وحاول مرة ثانية.",
    about_title: "من نحن", about_text: "موجة فريق تطوير ويب بدأ بفكرة بسيطة: كل مشروع يستحق موقعاً سريعاً ومرتباً. نشتغل بـ React وأدوات حديثة، ونهتم بالتفاصيل.",
    mission: "مهمتنا", mission_t: "نسهّل على أي صاحب مشروع الوصول لعملائه عبر الإنترنت.",
    vision: "رؤيتنا", vision_t: "أن نكون الاسم الأول للمواقع العربية السريعة والبسيطة.",
    stat1: "مشروع منجز", stat2: "عميل", stat3: "سنوات خبرة",
    comments: "التعليقات", contact_title: "اتصل بنا", contact_sub: "اكتب لنا وبنرد عليك بأقرب وقت.",
    name: "الاسم", email: "البريد الإلكتروني", message: "رسالتك", send: "أرسل الرسالة", sending: "جارٍ الإرسال...",
    sent: "وصلتنا رسالتك، شكراً لك.", fail: "ما انرسلت الرسالة. تأكد من إعدادات EmailJS وحاول مرة ثانية.",
    our_location: "موقعنا", city: "غزة", weather: "الطقس", rights: "جميع الحقوق محفوظة",
    empty_title: "لا يوجد شيء لعرضه بعد", empty_text: "لم نجد عناصر هنا حالياً. جرّب لاحقاً.",
    read_min: "دقيقة قراءة", post_no: "مقال", no_comments: "لا توجد تعليقات على هذا المقال حتى الآن.",
  },
  en: {
    brand: "Mawja", nav_home: "Home", nav_about: "About", nav_services: "Services",
    nav_blog: "Articles", nav_contact: "Contact", lang_btn: "العربية",
    hero_title: "Digital experiences on a different wavelength", hero_sub: "A small team designing and developing fast, clear websites and apps for clients from Gaza to the world.",
    hero_cta: "Get in touch", why_title: "Why Mawja?",
    f1t: "Speed", f1d: "Light pages that open instantly, even on weak connections.",
    f2t: "Clarity", f2d: "Simple design that gets the idea across.",
    f3t: "Support", f3d: "We stay with you after delivery until everything works.",
    latest: "Latest articles", services_title: "Our services", all: "View all", read_more: "Read more",
    back: "Back to articles", loading: "Loading...", error: "Couldn't load the data. Check your connection and try again.",
    about_title: "About us", about_text: "Mawja is a web development team that started with a simple idea: every project deserves a fast, tidy website. We work with React and modern tools, and we care about details.",
    mission: "Our mission", mission_t: "Make it easy for any business owner to reach customers online.",
    vision: "Our vision", vision_t: "To be the first name in fast, simple Arabic websites.",
    stat1: "Projects delivered", stat2: "Clients", stat3: "Years of experience",
    comments: "Comments", contact_title: "Contact us", contact_sub: "Write to us and we'll reply as soon as we can.",
    name: "Name", email: "Email", message: "Your message", send: "Send message", sending: "Sending...",
    sent: "We received your message. Thank you.", fail: "The message wasn't sent. Check your EmailJS settings and try again.",
    our_location: "Our location", city: "Gaza", weather: "Weather", rights: "All rights reserved",
    empty_title: "Nothing to show yet", empty_text: "We couldn't find any items here right now. Try again later.",
    read_min: "min read", post_no: "Article", no_comments: "No comments on this article yet.",
  },
};

const Ctx = createContext(null);
export const useI18n = () => useContext(Ctx);

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem("lang") || "ar");
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    localStorage.setItem("lang", lang);
  }, [lang]);
  const t = (k) => dict[lang][k] ?? k;
  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}
