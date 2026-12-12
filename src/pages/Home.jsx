import { useState } from "react";
import { Link } from "react-router-dom";
import { Zap, Eye, LifeBuoy, ArrowRight, Waves } from "lucide-react";
import { useI18n } from "../i18n.jsx";
import useFetch from "../useFetch.js";
import Status from "../components/Status.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import PostCard from "../components/PostCard.jsx";
import Reveal from "../components/Reveal.jsx";
import { wrap, card, cardHover, badge, gradientText, iconBox, btnPrimary, btnGhost, fv } from "../ui.js";

function Head({ title, to }) {
  const { t } = useI18n();
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <h2 className="text-2xl font-bold leading-snug md:text-3xl">{title}</h2>
      <Link to={to} className={`group flex items-center gap-1.5 rounded-lg text-sm font-medium text-zinc-400 transition-colors duration-300 hover:text-cyan-400 ${fv}`}>
        {t("all")}<ArrowRight size={15} strokeWidth={1.5} className="transition-transform duration-300 rtl:rotate-180 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" aria-hidden />
      </Link>
    </div>
  );
}

export default function Home() {
  const { t } = useI18n();
  // أقسام "لماذا موجة" من الـ state
  const [features] = useState([
    { icon: Zap, title: "f1t", desc: "f1d" },
    { icon: Eye, title: "f2t", desc: "f2d" },
    { icon: LifeBuoy, title: "f3t", desc: "f3d" },
  ]);
  const services = useFetch("https://dummyjson.com/products?limit=3&select=title,description,price,thumbnail");
  const posts = useFetch("https://jsonplaceholder.typicode.com/posts?_limit=3");

  return (
    <>
      <section className={`${wrap} pt-16 md:pt-28`}>
        <Reveal className="mb-6"><span className={badge}><Waves size={14} aria-hidden /> {t("brand")}</span></Reveal>
        <Reveal delay={80}><h1 className={`${gradientText} max-w-3xl text-4xl font-bold leading-snug md:text-6xl md:leading-[1.2]`}>{t("hero_title")}</h1></Reveal>
        <Reveal delay={160}><p className="mt-6 max-w-[55ch] text-lg text-zinc-400">{t("hero_sub")}</p></Reveal>
        <Reveal delay={240} className="mt-9">
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className={btnPrimary}>{t("hero_cta")}<ArrowRight size={16} strokeWidth={1.8} className="rtl:rotate-180" aria-hidden /></Link>
            <Link to="/services" className={btnGhost}>{t("services_title")}</Link>
          </div>
        </Reveal>
        <Reveal delay={320} className="mt-14">
          <div className="flex items-center" aria-hidden>
            <span className="h-px flex-1 bg-white/8" />
            <svg width="112" height="36" viewBox="0 0 112 36" fill="none" stroke="#22d3ee" strokeWidth="1.5" strokeLinecap="round"><path d="M2 18c9 0 9-10 18-10s9 20 18 20 9-20 18-20 9 20 18 20 9-10 18-10h18" /></svg>
            <span className="h-px flex-1 bg-white/8" />
          </div>
        </Reveal>
      </section>

      <section className={`${wrap} pt-24`}>
        <Reveal><h2 className="mb-8 text-2xl font-bold leading-snug md:text-3xl">{t("why_title")}</h2></Reveal>
        <div className="grid gap-4 md:grid-cols-3 md:grid-rows-2">
          {features.map(({ icon: Icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 100} className={i === 0 ? "md:col-span-2 md:row-span-2" : ""}>
              <div className={`group flex h-full flex-col justify-between gap-8 p-6 ${card} ${cardHover} ${i === 0 ? "md:p-10" : ""}`}>
                <div className="flex items-start justify-between">
                  <span className={`${iconBox} transition-transform duration-300 group-hover:scale-110`}><Icon size={20} strokeWidth={1.5} aria-hidden /></span>
                  <span className="text-sm tabular-nums text-zinc-400" dir="ltr">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div>
                  <h3 className={`font-semibold leading-snug transition-colors duration-300 group-hover:text-cyan-400 ${i === 0 ? "text-2xl md:text-3xl" : "text-lg"}`}>{t(title)}</h3>
                  <p className="mt-2 max-w-[45ch] text-zinc-400">{t(desc)}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={`${wrap} pt-24`}>
        <Reveal><Head title={t("services_title")} to="/services" /></Reveal>
        <Status {...services} empty={!!services.data && !services.data.products?.length} />
        {!!services.data?.products?.length && (
          <div className="grid gap-4 md:grid-cols-3">
            {services.data.products.map((s, i) => (
              <Reveal key={s.id} delay={i * 100} className={i === 0 ? "md:col-span-2 md:row-span-2" : ""}>
                <ServiceCard s={s} featured={i === 0} />
              </Reveal>
            ))}
          </div>
        )}
      </section>

      <section className={`${wrap} pt-24`}>
        <Reveal><Head title={t("latest")} to="/blog" /></Reveal>
        <Status {...posts} empty={!!posts.data && !posts.data.length} />
        {!!posts.data?.length && (
          <div className="grid gap-4 md:grid-cols-3">
            {posts.data.map((p, i) => <Reveal key={p.id} delay={i * 100}><PostCard p={p} /></Reveal>)}
          </div>
        )}
      </section>
    </>
  );
}
