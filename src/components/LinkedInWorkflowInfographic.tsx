import { useEffect, useRef, useState } from 'react';
import { Mail, Workflow, Send, Database, CalendarCheck, ShoppingBag, Users, Bell } from 'lucide-react';

const steps = [
  { title: 'Enquiry arrives', icon: Mail, detail: 'A customer sends a question, asks for a quote or requests a viewing through your website.' },
  { title: 'Request is routed', icon: Workflow, detail: 'A rule or AI assistant identifies the service requested and alerts the right member of your team.' },
  { title: 'Customer gets a reply', icon: Send, detail: 'The customer receives an acknowledgement with the details they sent and the next step.' },
  { title: 'CRM is updated', icon: Database, detail: 'The enquiry, contact details and assigned owner are recorded together so your team can pick up the conversation.' },
  { title: 'Follow-up is scheduled', icon: CalendarCheck, detail: 'A reminder prompts the team to follow up. Customers who have opted in can receive relevant updates.' },
  { title: 'Outcome is recorded', icon: ShoppingBag, detail: 'A confirmed booking, accepted quote or completed order is linked to the original enquiry.' },
];

export default function LinkedInWorkflowInfographic() {
  const root = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const section = root.current;
    if (!section) return;
    let frame = 0;
    function update() {
      frame = 0;
      const rect = section!.getBoundingClientRect();
      if (rect.bottom <= 0 || rect.top >= innerHeight) return;
      const start = innerHeight * 0.83;
      const range = Math.max(220, Math.min(rect.height, start - 60));
      const progress = Math.max(0, Math.min(1, (start - rect.top) / range));
      const atEnd = document.documentElement.scrollHeight - (scrollY + innerHeight) < 3;
      setCurrent(atEnd ? steps.length - 1 : Math.round(progress * (steps.length - 1)));
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return <section id="automation" className="fm-flow" ref={root} aria-labelledby="fm-flow-title">
    <div className="fm-wrap">
      <p className="fm-eyebrow">Website automation</p>
      <h2 id="fm-flow-title">What happens after an enquiry?</h2>
      <p className="fm-flow-intro">Follow one enquiry from the website to your team. Select a step to see how it works.</p>
      <ol className="fm-flow-steps">
        {steps.map(({title, icon: Icon}, i) => <li key={title}>
          <button type="button" className={i === current ? 'fm-active' : ''} aria-pressed={current === i}
            aria-controls="fm-flow-detail" onClick={() => setCurrent(i)}>
            <span className="fm-node"><Icon size={28} aria-hidden="true" /></span><span>{title}</span>
          </button>
        </li>)}
      </ol>
      <div id="fm-flow-detail" className="fm-flow-detail"><strong>{steps[current].title}</strong><p>{steps[current].detail}</p></div>
      <div className="fm-branches"><span><Users aria-hidden="true" size={17} /> Team notification</span><span><Bell aria-hidden="true" size={17} /> Opt-in marketing follow-up</span></div>
      <a className="fm-flow-link" href="#enquiry">Discuss your workflow</a>
    </div>
  </section>;
}
