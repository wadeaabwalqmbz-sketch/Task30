import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, Languages, Waves } from "lucide-react";
import { useI18n } from "../i18n.jsx";
import Weather from "./Weather.jsx";
import { wrap, navLink, btnGhostSm, fv } from "../ui.js";

const NAV = [
  { to: "/", key: "nav_home" },
  { to: "/about", key: "nav_about" },
  { to: "/services", key: "nav_services" },
  { to: "/blog", key: "nav_blog" },
  { to: "/contact", key: "nav_contact" },
];

export default function Header() {
  const { t, lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const link = ({ isActive }) => `${navLink} ${isActive ? "text-zinc-100" : "text-zinc-400 hover:text-zinc-100"}`;

  return (
    <header className="sticky top-0 z-[1100] border-b border-white/8 bg-[#0a0a0f]/70 backdrop-blur-md">
      <div className={`${wrap} flex h-16 items-center justify-between gap-4`}>
        <Link to="/" className={`group flex items-center gap-2.5 rounded-lg text-lg font-bold ${fv}`}>
          <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-cyan-400 to-indigo-400 text-[#05141a] transition-all duration-300 ease-out group-hover:-rotate-6 group-hover:scale-105">
            <Waves size={20} strokeWidth={1.8} aria-hidden />
          </span>
          {t("brand")}
        </Link>

        <nav className="hidden gap-1 md:flex">
          {NAV.map((n) => <NavLink key={n.to} to={n.to} end={n.to === "/"} className={link}>{t(n.key)}</NavLink>)}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden text-zinc-400 sm:block"><Weather /></div>
          <button onClick={() => setLang(lang === "ar" ? "en" : "ar")} className={btnGhostSm}>
            <Languages size={15} strokeWidth={1.5} aria-hidden /> {t("lang_btn")}
          </button>
          <button className={`rounded-xl p-1.5 text-zinc-400 transition-all duration-300 hover:bg-white/5 hover:text-zinc-100 md:hidden ${fv}`} onClick={() => setOpen(!open)} aria-label="menu" aria-expanded={open}>
            {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className={`${wrap} flex flex-col gap-1 border-t border-white/8 py-3 md:hidden`}>
          {NAV.map((n) => <NavLink key={n.to} to={n.to} end={n.to === "/"} className={link} onClick={() => setOpen(false)}>{t(n.key)}</NavLink>)}
        </nav>
      )}
    </header>
  );
}
