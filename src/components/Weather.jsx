import { Sun, CloudSun, CloudFog, CloudRain, Snowflake, CloudDrizzle, CloudLightning } from "lucide-react";
import useFetch from "../useFetch.js";
import { useI18n } from "../i18n.jsx";

const URL = "https://api.open-meteo.com/v1/forecast?latitude=31.5&longitude=34.47&current=temperature_2m,weather_code";

const icon = (c) => (c === 0 ? Sun : c <= 3 ? CloudSun : c <= 48 ? CloudFog : c <= 67 ? CloudRain : c <= 77 ? Snowflake : c <= 82 ? CloudDrizzle : CloudLightning);

export default function Weather() {
  const { t } = useI18n();
  const { data, loading, error } = useFetch(URL);
  if (loading) return <span className="text-sm opacity-70">{t("loading")}</span>;
  if (error || !data?.current) return null;
  const { temperature_2m, weather_code } = data.current;
  const Icon = icon(weather_code);
  return (
    <span className="flex items-center gap-1.5 text-sm" title={t("weather")}>
      <Icon size={16} strokeWidth={1.5} aria-hidden />
      <span dir="ltr" className="font-medium text-zinc-100">{Math.round(temperature_2m)}°C</span>
      <span>{t("city")}</span>
    </span>
  );
}
