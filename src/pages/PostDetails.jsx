import { Link, useParams } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";
import { useI18n } from "../i18n.jsx";
import useFetch from "../useFetch.js";
import Status from "../components/Status.jsx";
import Reveal from "../components/Reveal.jsx";
import { pad, card, badge, gradientText, fv } from "../ui.js";

export default function PostDetails() {
  const { id } = useParams();
  const { t } = useI18n();
  const post = useFetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  const comments = useFetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`);
  const mins = post.data ? Math.max(1, Math.ceil(post.data.body.split(/\s+/).length / 200)) : 1;
  return (
    <div className={`${pad} max-w-3xl pt-12 md:pt-20`}>
      <Link to="/blog" className={`group inline-flex items-center gap-1.5 rounded-lg text-sm font-medium text-zinc-400 transition-colors duration-300 hover:text-cyan-400 ${fv}`}>
        <ArrowRight size={15} strokeWidth={1.5} className="rotate-180 transition-transform duration-300 rtl:rotate-0 group-hover:-translate-x-1 rtl:group-hover:translate-x-1" aria-hidden />{t("back")}
      </Link>
      <Status loading={post.loading} error={post.error} />
      {post.data && (
        <Reveal className="mt-8">
          <article dir="ltr">
            <div className="mb-5 flex items-center gap-3 text-sm text-zinc-400">
              <span className={badge}>{t("post_no")} {String(post.data.id).padStart(2, "0")}</span>
              <span className="flex items-center gap-1.5"><Clock size={14} strokeWidth={1.5} aria-hidden /> {mins} {t("read_min")}</span>
            </div>
            <h1 className={`${gradientText} max-w-[24ch] text-3xl font-bold capitalize leading-snug md:text-5xl`}>{post.data.title}</h1>
            <p className="mt-8 max-w-[65ch] text-lg leading-8 text-zinc-100/80 first-letter:text-3xl first-letter:font-semibold first-letter:text-cyan-400">{post.data.body}</p>
          </article>
        </Reveal>
      )}

      <section className="mt-16 border-t border-white/8 pt-8" dir="ltr">
        <h2 className="mb-5 flex items-baseline gap-2 text-xl font-semibold">
          {t("comments")}
          {!!comments.data?.length && <span className="text-sm font-normal tabular-nums text-zinc-400">{comments.data.length}</span>}
        </h2>
        <Status loading={comments.loading} error={comments.error} />
        {comments.data && !comments.data.length && <p className="py-6 text-zinc-400">{t("no_comments")}</p>}
        <ul className="space-y-3">
          {comments.data?.map((c) => (
            <li key={c.id} className={`p-5 hover:border-white/15 ${card}`}>
              <p className="font-medium">{c.name}</p>
              <p className="mb-2 text-sm text-cyan-400/80">{c.email}</p>
              <p className="max-w-[65ch] text-zinc-400">{c.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
