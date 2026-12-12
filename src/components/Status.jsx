import { CircleAlert, Inbox } from "lucide-react";
import { useI18n } from "../i18n.jsx";

export default function Status({ loading, error, empty }) {
  const { t } = useI18n();
  if (loading)
    return (
      <div role="status" className="flex items-center justify-center gap-3 py-20 text-sm text-zinc-400">
        <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <path d="M12 3a9 9 0 1 0 9 9" strokeLinecap="round" />
        </svg>
        {t("loading")}
      </div>
    );
  if (error)
    return (
      <div role="alert" className="mx-auto flex max-w-md flex-col items-center gap-3 py-16 text-center">
        <CircleAlert size={24} strokeWidth={1.5} className="text-zinc-400" aria-hidden />
        <p className="text-zinc-400">{t("error")}</p>
      </div>
    );
  if (empty)
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-3 py-16 text-center">
        <Inbox size={24} strokeWidth={1.5} className="text-zinc-400" aria-hidden />
        <p className="font-medium">{t("empty_title")}</p>
        <p className="text-sm text-zinc-400">{t("empty_text")}</p>
      </div>
    );
  return null;
}
