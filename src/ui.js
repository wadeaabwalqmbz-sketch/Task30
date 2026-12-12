// ثوابت كلاسات Tailwind المشتركة — لا يوجد أي CSS مخصص في المشروع
export const fv = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400";
export const pad = "mx-auto w-full px-5 md:px-8";
export const wrap = `${pad} max-w-[68rem]`;
export const card = "rounded-2xl border border-white/8 bg-[#13131a] transition-all duration-300 ease-out motion-reduce:transition-none";
export const cardHover = "hover:-translate-y-1.5 hover:border-cyan-400/35 hover:bg-[#1a1a23] hover:shadow-[0_24px_48px_-28px_rgba(34,211,238,0.3)]";
const btnBase = `inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl font-medium transition-all duration-300 ease-out hover:scale-[1.02] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100 motion-reduce:transition-none ${fv}`;
export const btnPrimary = `${btnBase} px-5 py-2.5 bg-gradient-to-br from-cyan-400 to-indigo-400 text-[#05141a] hover:brightness-110 hover:shadow-[0_0_28px_-4px_rgba(34,211,238,0.55)]`;
export const btnGhost = `${btnBase} px-5 py-2.5 border border-white/8 bg-white/[0.02] text-zinc-100 hover:border-cyan-400/45 hover:bg-cyan-400/5 hover:text-cyan-400`;
export const btnGhostSm = `${btnBase} px-3 py-1.5 text-sm border border-white/8 bg-white/[0.02] text-zinc-400 hover:border-cyan-400/45 hover:bg-cyan-400/5 hover:text-cyan-400`;
export const field = "w-full rounded-xl border border-white/8 bg-white/[0.03] px-4 py-2.5 transition-all duration-300 ease-out hover:border-white/15 focus:border-cyan-400 focus:outline-none focus:ring-[3px] focus:ring-cyan-400/15";
export const badge = "inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-0.5 text-xs font-medium text-cyan-400";
export const gradientText = "bg-gradient-to-br from-white from-35% to-cyan-400 bg-clip-text text-transparent";
export const iconBox = "grid size-11 place-items-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-400";
export const navLink = `relative rounded-xl px-3 py-1.5 text-[15px] font-medium transition-all duration-300 ease-out hover:bg-white/5 after:absolute after:inset-x-3 after:bottom-0.5 after:h-px after:origin-center after:scale-x-0 after:bg-cyan-400 after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current=page]:after:scale-x-100 ${fv}`;
