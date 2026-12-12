import { useI18n } from "../i18n.jsx";
import useFetch from "../useFetch.js";
import Status from "../components/Status.jsx";
import PostCard from "../components/PostCard.jsx";
import Reveal from "../components/Reveal.jsx";
import { wrap, gradientText } from "../ui.js";

export default function Blog() {
  const { t } = useI18n();
  const { data, loading, error } = useFetch("https://jsonplaceholder.typicode.com/posts?_limit=12");
  return (
    <div className={`${wrap} pt-14 md:pt-24`}>
      <Reveal><h1 className={`${gradientText} mb-10 text-4xl font-bold leading-snug md:text-5xl`}>{t("nav_blog")}</h1></Reveal>
      <Status loading={loading} error={error} empty={!!data && !data.length} />
      {!!data?.length && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((p, i) => <Reveal key={p.id} delay={(i % 3) * 80}><PostCard p={p} /></Reveal>)}
        </div>
      )}
    </div>
  );
}
