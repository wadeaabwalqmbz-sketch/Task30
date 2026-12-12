import { useI18n } from "../i18n.jsx";
import useFetch from "../useFetch.js";
import Status from "../components/Status.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import Reveal from "../components/Reveal.jsx";
import { wrap, gradientText } from "../ui.js";

export default function Services() {
  const { t } = useI18n();
  const { data, loading, error } = useFetch("https://dummyjson.com/products?limit=9&select=title,description,price,thumbnail");
  return (
    <div className={`${wrap} pt-14 md:pt-24`}>
      <Reveal><h1 className={`${gradientText} mb-10 text-4xl font-bold leading-snug md:text-5xl`}>{t("services_title")}</h1></Reveal>
      <Status loading={loading} error={error} empty={!!data && !data.products?.length} />
      {!!data?.products?.length && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.products.map((s, i) => <Reveal key={s.id} delay={(i % 3) * 80}><ServiceCard s={s} /></Reveal>)}
        </div>
      )}
    </div>
  );
}
