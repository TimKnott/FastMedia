import { Building2, CalendarDays, ChartNoAxesCombined, Database, Globe2, MapPinned, Search, Users, Workflow, ShoppingCart, Truck, GraduationCap, ClipboardList, Mail, BriefcaseBusiness, Stethoscope, Package, BookOpen, Sparkles, Clock3 } from 'lucide-react';

type Example = {
  slug: string;
  name: string;
  brand: string;
  description: string;
  subPages: string[];
  modules?: string[];
};
type Props = { example: Example; imageSrc?: string };

const icons = [MapPinned, Users, Database, CalendarDays, ChartNoAxesCombined, Search, ShoppingCart, Truck, GraduationCap, ClipboardList, Mail, BriefcaseBusiness, Stethoscope, Package, BookOpen, Sparkles, Globe2, Workflow, Clock3, Building2];

export default function LinkedInConceptShowcase({ example, imageSrc }: Props) {
  const modules = (example.modules ?? [...example.subPages, 'Customer records', 'Connected systems']).slice(0, 4);
  const MainIcon = icons[icons.findIndex((_, i) => i === (example.slug.length % icons.length))] ?? Globe2;
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#07182b] p-3 shadow-[0_18px_50px_-24px_rgba(2,12,27,.7)] sm:p-4">
      <div className="mb-3 flex items-center justify-between gap-2 text-[11px] font-semibold tracking-wide text-slate-200 sm:text-xs">
        <span className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-cyan-400" />{example.brand}</span>
        <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-slate-300">Illustrative system preview</span>
      </div>
      <div className="grid gap-3 md:grid-cols-[1.25fr_.85fr]">
        <div className="relative min-h-[220px] overflow-hidden rounded-xl border border-cyan-300/25 bg-gradient-to-br from-[#102e4c] via-[#0b2037] to-[#10142c]">
          {imageSrc ? (
            <img src={imageSrc} alt={example.brand + ' website concept preview'} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-center" />
          ) : (
            <div className="relative flex h-full min-h-[220px] flex-col p-4 text-white sm:p-5">
              <div className="flex items-center justify-between border-b border-white/15 pb-3 text-[10px] text-slate-200 sm:text-xs">
                <span className="font-bold tracking-wide">{example.brand}</span><span>Overview　Services　Contact</span>
              </div>
              <div className="mt-4 grid flex-1 grid-cols-[1fr_.8fr] gap-3">
                <div className="flex flex-col justify-center">
                  <p className="text-[9px] font-semibold uppercase tracking-[.18em] text-cyan-300">Connected digital experience</p>
                  <h4 className="mt-2 text-lg font-bold leading-tight sm:text-2xl">{example.name}</h4>
                  <div className="mt-3 h-2 w-4/5 rounded-full bg-white/70" /><div className="mt-2 h-2 w-3/5 rounded-full bg-white/30" />
                  <div className="mt-4 inline-flex w-fit rounded-full bg-cyan-400 px-3 py-1.5 text-[10px] font-bold text-slate-950">Explore platform</div>
                </div>
                <div className="flex flex-col justify-center gap-2">
                  <div className="rounded-lg border border-white/15 bg-white/10 p-2"><MainIcon className="h-5 w-5 text-cyan-300" /><div className="mt-2 h-1.5 w-4/5 rounded bg-white/60" /><div className="mt-1 h-1.5 w-2/3 rounded bg-white/25" /></div>
                  <div className="grid grid-cols-3 gap-1"><span className="h-7 rounded bg-cyan-400/20" /><span className="h-7 rounded bg-violet-400/20" /><span className="h-7 rounded bg-emerald-400/20" /></div>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2 text-[9px] text-slate-300"><span>Responsive • Integrated • Custom-built</span><span className="flex -space-x-1.5"><i className="h-5 w-5 rounded-full border border-[#07182b] bg-[#70452f]" /><i className="h-5 w-5 rounded-full border border-[#07182b] bg-[#b87952]" /><i className="h-5 w-5 rounded-full border border-[#07182b] bg-[#d6a17b]" /></span></div>
            </div>
          )}
          {imageSrc && <div className="absolute bottom-2 left-2 rounded-full border border-white/20 bg-slate-950/75 px-3 py-1 text-[10px] font-semibold text-white backdrop-blur">Homepage + companion pages</div>}
        </div>
        <div className="grid grid-cols-2 gap-2">
          {modules.map((label, index) => {
            const Icon = icons[(example.slug.length + index * 3) % icons.length] ?? Workflow;
            return <div key={label} className="flex min-h-[100px] flex-col justify-between rounded-xl border border-white/10 bg-white/[0.055] p-2.5 text-white sm:min-h-[108px] sm:p-3">
              <div className="flex items-center justify-between gap-1"><Icon className="h-4 w-4 text-cyan-300" /><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /></div>
              <div><p className="text-[10px] font-semibold leading-snug sm:text-xs">{label}</p><div className="mt-2 flex gap-1"><span className="h-1.5 w-1/2 rounded bg-cyan-300/70" /><span className="h-1.5 w-1/4 rounded bg-white/20" /></div></div>
            </div>;
          })}
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-[10px] text-slate-300 sm:text-xs">
        <span className="inline-flex items-center gap-1.5"><Database className="h-3.5 w-3.5 text-cyan-300" /> CRM & data connections</span>
        <span className="inline-flex items-center gap-1.5"><Workflow className="h-3.5 w-3.5 text-violet-300" /> APIs & automated workflows</span>
      </div>
    </div>
  );
}
