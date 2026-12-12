import { useState } from "react";
import { Target, Eye } from "lucide-react";
import { useI18n } from "../i18n.jsx";
import Reveal from "../components/Reveal.jsx";
import { wrap, card, cardHover, gradientText, iconBox } from "../ui.js";

export default function About() {
  const { t } = useI18n();
  const [stats] = useState([
    { n: "40+", label: "stat1" },
    { n: "25", label: "stat2" },
    { n: "5", label: "stat3" },
  ]);
  const [blocks] = useState([
    { h: "mission", p: "mission_t", icon: Target },
    { h: "vision", p: "vision_t", icon: Eye },
  ]);
  return (
    <div className={`${wrap} pt-14 md:pt-24`}>
      <Reveal><h1 className={`${gradientText} mb-5 text-4xl font-bold leading-snug md:text-5xl`}>{t("about_title")}</h1></Reveal>
      <Reveal delay={100}><p className="max-w-[65ch] text-lg text-zinc-400">{t("about_text")}</p></Reveal>

      <dl className="mt-14 grid gap-4 sm:grid-cols-3">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 100}>
            <div className={`h-full p-6 ${card} ${cardHover}`}>
              <dd className="text-5xl font-semibold tabular-nums"><span dir="ltr" className={`${gradientText} inline-block`}>{s.n}</span></dd>
              <dt className="mt-2 text-sm text-zinc-400">{t(s.label)}</dt>
            </div>
          </Reveal>
        ))}
      </dl>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {blocks.map(({ h, p, icon: Icon }, i) => (
          <Reveal key={h} delay={i * 100}>
            <div className={`group h-full p-8 ${card} ${cardHover}`}>
              <span className={`${iconBox} mb-5`}><Icon size={20} strokeWidth={1.5} aria-hidden /></span>
              <h2 className="mb-2 text-xl font-semibold leading-snug transition-colors duration-300 group-hover:text-cyan-400">{t(h)}</h2>
              <p className="max-w-[55ch] text-zinc-400">{t(p)}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
