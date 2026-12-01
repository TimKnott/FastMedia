import { ArrowRight, Bell, CalendarCheck, CheckCircle2, Database, Mail, MessageSquareText, ShoppingBag, Sparkles, Users, Workflow } from 'lucide-react';

const steps = [
  { title: 'Enquiry received', detail: 'Website form or email', Icon: MessageSquareText },
  { title: 'Trigger detected', detail: 'New enquiry event', Icon: Sparkles },
  { title: 'Instant reply', detail: 'Personalised acknowledgement', Icon: Mail },
  { title: 'CRM updated', detail: 'Lead and source recorded', Icon: Database },
  { title: 'Follow-up scheduled', detail: 'Task or appointment reminder', Icon: CalendarCheck },
  { title: 'Outcome tracked', detail: 'Quote, booking or sale', Icon: CheckCircle2 },
];

export default function LinkedInWorkflowInfographic() {
  return (
    <section aria-labelledby="workflow-title" className="mx-auto max-w-6xl px-5 pb-16 pt-8 sm:px-8">
      <div className="rounded-3xl border border-slate-200 bg-[#07182b] p-5 text-white shadow-[0_22px_60px_-32px_rgba(2,12,27,.75)] sm:p-8">
        <style>{`
          @keyframes workflow-travel { from { transform: translateX(0); opacity: .35; } 45% { opacity: 1; } to { transform: translateX(100%); opacity: .35; } }
          .workflow-light { animation: workflow-travel 4.8s ease-in-out infinite; }
          .workflow-light.delay-1 { animation-delay: .8s; }
          .workflow-light.delay-2 { animation-delay: 1.6s; }
          .workflow-light.delay-3 { animation-delay: 2.4s; }
          .workflow-light.delay-4 { animation-delay: 3.2s; }
          @media (prefers-reduced-motion: reduce) { .workflow-light { animation: none !important; display: none; } }
        `}</style>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-xs font-bold uppercase tracking-[.2em] text-cyan-300">Included automation • Example workflow</p><h2 id="workflow-title" className="mt-2 font-display text-2xl font-bold sm:text-3xl">One enquiry. A connected workflow.</h2><p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">A practical example of how a bespoke website can connect enquiries, AI-assisted actions, your CRM and the next customer step.</p></div>
          <span className="rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1.5 text-xs font-semibold text-cyan-200">Triggers → Actions → Outcomes</span>
        </div>
        <div className="mt-8 overflow-x-auto pb-2">
          <div className="flex min-w-[880px] items-start">
            {steps.map(({title,detail,Icon}, index) => <div key={title} className="flex flex-1 items-start">
              <div className="flex w-[132px] shrink-0 flex-col items-center text-center">
                <div className={'flex h-14 w-14 items-center justify-center rounded-2xl border ' + (index === 5 ? 'border-violet-300/60 bg-violet-400/15 text-violet-200' : 'border-cyan-300/45 bg-cyan-300/10 text-cyan-200')}><Icon className="h-6 w-6" strokeWidth={1.7} /></div>
                <p className="mt-3 text-sm font-bold">{title}</p><p className="mt-1 max-w-[125px] text-xs leading-relaxed text-slate-400">{detail}</p>
              </div>
              {index < steps.length - 1 && <div className="relative mt-7 h-px min-w-[22px] flex-1 bg-gradient-to-r from-cyan-300/70 via-cyan-300/35 to-violet-300/60"><span className={'workflow-light absolute -top-[2px] left-0 h-1 w-8 rounded-full bg-cyan-200 shadow-[0_0_12px_3px_rgba(103,232,249,.7)] ' + (index === 1 ? 'delay-1' : index === 2 ? 'delay-2' : index === 3 ? 'delay-3' : index === 4 ? 'delay-4' : '')} /></div>}
            </div>)}
          </div>
        </div>
        <div className="mt-5 grid gap-3 border-t border-white/10 pt-5 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[.04] p-3"><Users className="h-5 w-5 text-cyan-300" /><div><p className="text-sm font-semibold">Notify the right team</p><p className="text-xs text-slate-400">Assign and alert the relevant person</p></div></div>
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[.04] p-3"><Bell className="h-5 w-5 text-violet-300" /><div><p className="text-sm font-semibold">Marketing follow-up</p><p className="text-xs text-slate-400">Consent-aware nurture sequence</p></div></div>
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[.04] p-3"><ShoppingBag className="h-5 w-5 text-emerald-300" /><div><p className="text-sm font-semibold">Booking or sale</p><p className="text-xs text-slate-400">Record the outcome and report it</p></div></div>
        </div>
        <div className="mt-5 flex items-center gap-2 text-xs text-slate-400"><Workflow className="h-4 w-4 text-cyan-300" />The diagram is fixed; only the progress light moves slowly along the connector lines.</div>
      </div>
    </section>
  );
}
