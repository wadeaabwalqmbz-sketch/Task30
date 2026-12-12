import { Link } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";
import { useI18n } from "../i18n.jsx";
import { card, cardHover, badge, fv } from "../ui.js";

export default function PostCard({ p }) {
  const { t } = useI18n();
  const mins = Math.max(1, Math.ceil(p.body.split(/\s+/).length / 200));
  return (
    <article className="h-full">
      <Link to={`/blog/${p.id}`} className={`group flex h-full flex-col p-6 ${card} ${cardHover} ${fv}`}>
        <span className={`${badge} self-start`}>{t("post_no")} <span dir="ltr">{String(p.id).padStart(2, "0")}</span></span>
        <h3 className="mt-5 text-lg font-semibold capitalize leading-snug transition-colors duration-300 group-hover:text-cyan-400" dir="ltr">{p.title}</h3>
        <p className="mt-3 line-clamp-2 text-zinc-400" dir="ltr">{p.body}</p>
        <div className="mt-auto pt-6">
          <div className="flex items-center justify-between border-t border-white/8 pt-4 text-sm">
            <span className="flex items-center gap-1.5 text-zinc-400"><Clock size={14} strokeWidth={1.5} aria-hidden /> {mins} {t("read_min")}</span>
            <span className="flex items-center gap-1.5 font-medium transition-colors duration-300 group-hover:text-cyan-400">
              {t("read_more")}
              <ArrowRight size={16} strokeWidth={1.5} className="transition-transform duration-300 ease-out rtl:rotate-180 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" aria-hidden />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
