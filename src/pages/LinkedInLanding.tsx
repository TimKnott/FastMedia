import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import SEOHead from '@/components/SEOHead';
import LinkedInEnquiry from '@/components/LinkedInEnquiry';
import LinkedInConceptShowcase from '@/components/LinkedInConceptShowcase';
import LinkedInWorkflowInfographic from '@/components/LinkedInWorkflowInfographic';
import { linkedInPage as page } from '@/data/linkedInPage';
import { examples, galleryCategories, styleAspects } from '@/data/linkedInStyles';
import { readDraft, saveDraft } from '@/lib/linkedInDraft';
import brand from '@/assets/logo.jpeg';
import './LinkedInLanding.css';

const shortcuts = [
  { slug: 'garden', title: 'Shops and garden centres' },
  { slug: 'builder', title: 'Builders and trades' },
  { slug: 'mechanic', title: 'Mechanics and garages' },
  { slug: 'property', title: 'Estate agents' },
];
const categoryLabels: Record<string, string> = { 'All': 'All designs', 'Apps & portals': 'Apps and portals' };

export default function LinkedInLanding() {
  const [draft, setDraft] = useState(readDraft);
  const lastDraft = useRef(draft);
  const [category, setCategory] = useState<string>('All');
  const [slug, setSlug] = useState(examples[0].slug);
  const [visibleCount, setVisibleCount] = useState(6);
  const filtered = examples.filter(item => category === 'All' || item.category === category);
  const example = filtered.find(item => item.slug === slug) ?? filtered[0];
  const index = filtered.indexOf(example);
  const ordered = [...filtered.slice(index), ...filtered.slice(0, index)];
  const scrollToRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (draft !== lastDraft.current) {
      saveDraft(draft);
      lastDraft.current = draft;
    }
  }, [draft]);

  useEffect(() => {
    function followHash() {
      const hash = window.location.hash.slice(1);
      const target = examples.find(item => item.slug === (hash === 'estate-agency' ? 'property' : hash));
      if (target) {
        setCategory('All');
        setSlug(target.slug);
        requestAnimationFrame(() => scrollToRef.current?.scrollIntoView());
      } else if (['examples', 'enquiry', 'automation'].includes(hash)) {
        requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView());
      }
    }
    followHash();
    window.addEventListener('hashchange', followHash);
    return () => window.removeEventListener('hashchange', followHash);
  }, []);

  function toggle(choice: string) {
    setDraft(current => ({ ...current, styles: current.styles.includes(choice)
      ? current.styles.filter(value => value !== choice) : [...current.styles, choice] }));
  }
  function chooseStyle(choices: string[]) {
    setDraft(current => ({ ...current, styles: [...new Set([...current.styles, ...choices])] }));
  }
  function openShortcut(next: string) {
    setCategory('All');
    setSlug(next);
    scrollToRef.current?.scrollIntoView();
  }
  function step(delta: number) {
    setSlug(filtered[(index + delta + filtered.length) % filtered.length].slug);
  }

  return <>
    <SEOHead title={page.title} description={page.description} canonical={page.path} pagePath={page.path}
      ogImage="https://media.base44.com/images/public/69df8fa5a94d72ab00654daf/ced7a393f_fastmedia-social-approved.jpg" />
    <main id="main-site" lang="en" className="fm-landing">
      <header className="fm-top"><div className="fm-wrap fm-header">
        <Link to="/" className="fm-brand"><img src={brand} width="36" height="36" alt="" />FastMedia<span>.Pro</span></Link>
        <nav aria-label="Page navigation"><a href="#examples">Designs</a><a href="#automation">Automation</a><a className="fm-header-enquiry" href="#enquiry">Enquire</a></nav>
      </div></header>
      <section className="fm-wrap fm-hero" aria-labelledby="fm-hero-title">
        <div className="fm-hero-copy">
          <p className="fm-eyebrow">FastMedia.Pro · Website design</p>
          <h1 id="fm-hero-title">{page.h1}</h1>
          <p className="fm-lead">{page.contentBlocks[0]}</p>
          <div className="fm-hero-actions"><a className="fm-primary" href="#examples">Explore the designs</a><a className="fm-text-link" href="#enquiry">Talk to Tim</a></div>
        </div>
        <figure className="fm-cover">
          <img src="/linkedin-styles/florist-cover.webp" alt="A florist preparing a bouquet with a customer in her flower shop" width="1150" height="860" fetchPriority="high" />
          <figcaption><span>Petal Post</span> Florist and local delivery concept</figcaption>
        </figure>
      </section>
      <section id="examples" className="fm-gallery" aria-labelledby="examples-title">
        <div className="fm-wrap">
          <div className="fm-gallery-heading"><h2 id="examples-title">Website designs by business</h2>
            <p>Explore {examples.length} concepts. Each shows what a customer sees and the pages your team can use behind the scenes.</p></div>
          <div className="fm-shortcuts">{shortcuts.map(item => <button type="button" key={item.slug} onClick={() => openShortcut(item.slug)}>
            <img src={'/linkedin-styles/' + item.slug + '-sector.webp'} alt="" width="420" height="220" loading="lazy" />
            <span>{item.title}<ChevronRight aria-hidden="true" size={18} /></span>
          </button>)}</div>
          <div className="fm-filters" role="group" aria-label="Filter by business type">
            {galleryCategories.map(item => <button key={item} type="button" aria-pressed={category === item}
              onClick={() => { setCategory(item); setVisibleCount(6); setSlug((examples.find(c => item === 'All' || c.category === item) ?? examples[0]).slug); }}>
              {categoryLabels[item] ?? item}</button>)}
          </div>
          <section className="fm-concept" ref={scrollToRef} id="concept" aria-label="Design gallery">
            <div className="fm-toolbar"><div className="fm-selector"><label htmlFor="fm-concept-select">Choose a business</label>
              <select id="fm-concept-select" value={example.slug} onChange={event => setSlug(event.target.value)}>
                {filtered.map(item => <option key={item.slug} value={item.slug}>{item.name}</option>)}
              </select></div>
              <div className="fm-pagination"><button type="button" aria-label="Previous design" onClick={() => step(-1)}><ChevronLeft aria-hidden="true" /></button>
                <span aria-live="polite">{index + 1} of {filtered.length}</span><button type="button" aria-label="Next design" onClick={() => step(1)}><ChevronRight aria-hidden="true" /></button></div>
            </div>
            {ordered.slice(0, visibleCount).map(example => {
              const choices = styleAspects.map(aspect => example.name + ' · ' + aspect);
              return <article className="fm-project" key={example.slug} aria-label={example.name + ' concept'}>
            <div className="fm-project-heading"><div><p className="fm-eyebrow">{example.name}</p><h3>{example.brand}</h3></div><p>{example.description}</p></div>
            <LinkedInConceptShowcase key={example.slug} example={example} />
            <div className="fm-style-row"><div className="fm-style-picks"><strong>What do you like?</strong>
              <div role="group" aria-label={'Choose features from ' + example.name}>{styleAspects.map((aspect,i) => {
                const chosen = draft.styles.includes(choices[i]);
                const Icon = chosen ? Check : Plus;
                return <button type="button" key={aspect} aria-pressed={chosen} onClick={() => toggle(choices[i])}><Icon size={15} aria-hidden="true" />{aspect}</button>;
              })}</div></div>
              <a className="fm-primary" href="#enquiry" onClick={() => chooseStyle(choices)}>Enquire about this style</a>
            </div>
              </article>;
            })}
            {visibleCount < ordered.length && <button type="button" className="fm-more" onClick={() => setVisibleCount(count => count + 6)}>Show {Math.min(6, ordered.length - visibleCount)} more designs</button>}
          </section>
        </div>
      </section>
      <section className="fm-enquiry" id="enquiry" aria-labelledby="fm-enquiry-heading">
        <div className="fm-wrap fm-enquiry-grid"><div>
          <p className="fm-eyebrow">Discuss your website</p>
          <h2 id="fm-enquiry-heading">Tell Tim what you need.</h2>
          <p>Send your website and the job you want it to do. I’ll suggest one practical place to start.</p>
          <div className="fm-offer"><strong>Websites under US$999</strong><p>At least five pages, with revisions until you’re happy with the design. Tell me which integrations you need and I’ll confirm the scope.</p></div>
          <a className="fm-text-link" href="mailto:support@fastmedia.pro">support@fastmedia.pro</a>
        </div><div className="fm-form"><LinkedInEnquiry draft={draft} setDraft={setDraft} /></div></div>
      </section>
      <LinkedInWorkflowInfographic />
    </main>
  </>;
}
