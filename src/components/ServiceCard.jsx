import { card, cardHover } from "../ui.js";

export default function ServiceCard({ s, featured = false }) {
  return (
    <article className={`group flex h-full flex-col overflow-hidden ${card} ${cardHover}`}>
      <div className={`overflow-hidden bg-[#1a1a23] ${featured ? "min-h-56 flex-1" : "aspect-[4/3]"}`}>
        <img src={s.thumbnail} alt="" loading="lazy" className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-105" />
      </div>
      <div className="flex flex-col p-6">
        <h3 className={`font-semibold leading-snug transition-colors duration-300 group-hover:text-cyan-400 ${featured ? "text-xl" : ""}`} dir="auto">{s.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-zinc-400" dir="auto">{s.description}</p>
        <p className="mt-4 font-semibold tabular-nums text-cyan-400" dir="ltr">${s.price}</p>
      </div>
    </article>
  );
}
