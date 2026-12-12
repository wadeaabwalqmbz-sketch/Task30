import { useState } from "react";
import emailjs from "@emailjs/browser";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import { CircleCheck, CircleAlert, Send } from "lucide-react";
import { useI18n } from "../i18n.jsx";
import Reveal from "../components/Reveal.jsx";
import { wrap, card, field, gradientText, btnPrimary } from "../ui.js";

L.Marker.prototype.options.icon = L.icon({
  iconUrl: markerIcon, iconRetinaUrl: markerIcon2x, shadowUrl: markerShadow,
  iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34],
});

const POSITION = [31.5017, 34.4668]; 

export default function Contact() {
  const { t } = useI18n();
  const [form, setForm] = useState({ from_name: "", reply_to: "", message: "" });
  const [status, setStatus] = useState("idle"); 
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form,
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
      );
      setStatus("sent");
      setForm({ from_name: "", reply_to: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const input = `${field} mt-1.5`;
  return (
    <div className={`${wrap} pt-14 md:pt-24`}>
      <Reveal><h1 className={`${gradientText} mb-3 text-4xl font-bold leading-snug md:text-5xl`}>{t("contact_title")}</h1></Reveal>
      <Reveal delay={100}><p className="mb-10 max-w-[55ch] text-lg text-zinc-400">{t("contact_sub")}</p></Reveal>
      <Reveal delay={200}>
        <div className="grid gap-4 md:grid-cols-2">
          <form onSubmit={submit} className={`space-y-5 p-6 md:p-8 ${card}`}>
            <label className="block"><span className="text-sm font-medium">{t("name")}</span>
              <input required className={input} value={form.from_name} onChange={set("from_name")} /></label>
            <label className="block"><span className="text-sm font-medium">{t("email")}</span>
              <input required type="email" dir="ltr" className={input} value={form.reply_to} onChange={set("reply_to")} /></label>
            <label className="block"><span className="text-sm font-medium">{t("message")}</span>
              <textarea required rows={5} className={`${input} resize-y`} value={form.message} onChange={set("message")} /></label>
            <button disabled={status === "sending"} className={`${btnPrimary} w-full sm:w-auto`}>
              <Send size={16} strokeWidth={1.8} className="rtl:-scale-x-100" aria-hidden />
              {status === "sending" ? t("sending") : t("send")}
            </button>
            {status === "sent" && <p role="status" className="flex items-center gap-2 text-sm font-medium text-emerald-400"><CircleCheck size={16} strokeWidth={1.5} aria-hidden />{t("sent")}</p>}
            {status === "error" && <p role="alert" className="flex items-center gap-2 text-sm font-medium text-red-400"><CircleAlert size={16} strokeWidth={1.5} aria-hidden />{t("fail")}</p>}
          </form>
          <div className="h-80 min-h-80 overflow-hidden rounded-2xl border border-white/8 md:h-auto [&_.leaflet-tile-pane]:[filter:invert(1)_hue-rotate(180deg)_brightness(.85)_contrast(.9)_saturate(.5)]">
            <MapContainer center={POSITION} zoom={13} scrollWheelZoom={false} className="size-full bg-[#13131a]">
              <TileLayer attribution='&copy; OpenStreetMap' url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <Marker position={POSITION}><Popup>{t("our_location")}</Popup></Marker>
            </MapContainer>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
