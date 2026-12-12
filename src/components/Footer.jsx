import { useI18n } from "../i18n.jsx";
import { wrap } from "../ui.js";

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="mt-28 border-t border-white/8">
      <div className={`${wrap} flex flex-col gap-1 py-8 text-sm text-zinc-400 sm:flex-row sm:items-center sm:justify-between`}>
        <span className="font-semibold text-zinc-100">{t("brand")}</span>
        <span>© {new Date().getFullYear()} {t("brand")} — {t("rights")}</span>
      </div>
    </footer>
  );
}
