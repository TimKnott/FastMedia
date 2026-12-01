import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, Check, Mail, Plus } from 'lucide-react';
import SEOHead from '@/components/SEOHead';
import LinkedInEnquiry from '@/components/LinkedInEnquiry';
import LinkedInConceptShowcase from '@/components/LinkedInConceptShowcase';
import LinkedInWorkflowInfographic from '@/components/LinkedInWorkflowInfographic';
import { linkedInPage as page } from '@/data/linkedInPage';
import { examples, galleryCategories, styleAspects } from '@/data/linkedInStyles';
import { readDraft, saveDraft } from '@/lib/linkedInDraft';
import brand from '@/assets/logo.jpeg';
const email = 'support@fastmedia.pro';
const legacyImageSlugs = new Set(['maker','accountancy','fashion','reception','property','skincare','salon','trade','home','trades','coffee','lessons','architecture','sport','directory','clinic','photo','calculator','flowers','operations']);

export default function LinkedInLanding() {
  const [draft, setDraft] = useState(readDraft);
  const [category, setCategory] = useState<string>('All');
  const [visibleCount, setVisibleCount] = useState(6);
  const filtered = examples.filter(example => category === 'All' || example.category === category);
  const lastDraft = useRef(draft);
  useEffect(() => {
    if (draft !== lastDraft.current) {
      saveDraft(draft);
      lastDraft.current = draft;
    }
  }, [draft]);

  function toggle(choice: string) {
    setDraft(current => ({ ...current, styles: current.styles.includes(choice)
      ? current.styles.filter(value => value !== choice) : [...current.styles, choice] }));
  }

  return <>
    <SEOHead title={page.title} description={page.description} canonical={page.path} pagePath={page.path} ogImage="https://media.base44.com/images/public/69df8fa5a94d72ab00654daf/ced7a393f_fastmedia-social-approved.jpg" />
    <main id="main-site" lang="en" className="bg-background text-foreground">
      <div className="bg-[#10243c] text-white" style={{ backgroundImage: 'radial-gradient(ellipse at 0% 50%, #254e70 0%, transparent 58%), radial-gradient(ellipse at 100% 100%, #383c5c 0%, transparent 55%)' }}>
        <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold"><img src={brand} width="34" height="34" alt="" className="rounded-lg" /><span>Fast<span className="text-[#ffa17a]">Media</span>.Pro</span></Link>
          <a href="#examples" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-slate-100 underline-offset-4 hover:underline">Explore styles <ArrowDown size={16} aria-hidden="true" /></a>
        </header>
        <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 pb-12 pt-5 sm:px-8 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:pb-16 lg:pt-8">
          <div className="max-w-xl">
            <p className="mb-4 text-sm font-semibold text-[#ffbd9e]">From LinkedIn to Tim at FastMedia.Pro</p>
            <h1 className="font-display text-[clamp(2.6rem,6vw,4.7rem)] font-bold leading-[1.03] tracking-[-0.05em]">{page.h1}</h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-100">{page.contentBlocks[0]}</p>
            <div className="my-6 border-l-2 border-[#ffa17a] pl-4">
              <p className="font-display text-2xl font-bold">Websites under US$999</p>
              <p className="mt-1 leading-relaxed text-slate-100">At least five pages, with revisions until you’re happy with the design.</p>
            </div>
            <a href={'mailto:' + email} className="inline-flex min-h-11 items-center gap-2 font-medium text-white underline decoration-[#ffa17a] underline-offset-4"><Mail aria-hidden="true" size={17} /> {email}</a>
          </div>
          <div id="enquiry" className="min-w-0 scroll-mt-6" tabIndex={-1}><LinkedInEnquiry draft={draft} setDraft={setDraft} /></div>
        </section>
      </div>
      <section id="examples" aria-labelledby="examples-title" className="mx-auto max-w-6xl scroll-mt-5 px-5 py-12 sm:px-8 sm:py-16">
        <h2 id="examples-title" className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Which style feels like your business?</h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">Explore 35 distinct website and platform concepts. Each showcases a homepage plus the connected screens, workflows and integrations that make the system useful. Choose a whole example, or mix the layout, imagery, feel and colours from different designs.</p>
        <div role="group" aria-label="Filter designs" className="mt-6 flex flex-wrap gap-2">
          {galleryCategories.map(item => <button key={item} type="button" aria-pressed={category === item}
            onClick={() => { setCategory(item); setVisibleCount(6); }}
            className={'min-h-11 rounded-full border px-4 text-sm font-semibold ' + (category === item ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card hover:border-primary')}>{item}</button>)}
        </div>
        <p role="status" className="mt-3 text-sm text-muted-foreground">Showing {Math.min(visibleCount, filtered.length)} of {filtered.length} concepts</p>
        <div className="mt-7 divide-y divide-border">
          {filtered.slice(0, visibleCount).map((example, index) => {
            const choices = styleAspects.map(aspect => example.name + ' · ' + aspect);
            function chooseStyle() {
              setDraft(current => current.styles.some(style => choices.includes(style)) ? current : { ...current, styles: [...current.styles, ...choices] });
            }
            return <article key={example.name} className="grid items-center gap-5 py-7 first:pt-0 md:grid-cols-2 md:gap-12">
              <figure className={'min-w-0 ' + (index % 2 ? 'md:order-2' : '')}>
                <LinkedInConceptShowcase example={example} imageSrc={legacyImageSlugs.has(example.slug) ? '/linkedin-styles/' + example.slug + '.webp' : undefined} />
                <figcaption className="mt-2 text-sm text-muted-foreground">{example.brand} · {example.subPages.join(' / ')}</figcaption>
              </figure>
              <div className="min-w-0">
                <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{example.name}</h3>
                <p className="my-3 leading-relaxed text-muted-foreground">{example.description}</p>
                <div role="group" aria-label={'Choose features from ' + example.name} className="flex flex-wrap gap-2">
                  {styleAspects.map((aspect, i) => {
                    const chosen = draft.styles.includes(choices[i]);
                    const Icon = chosen ? Check : Plus;
                    return <button type="button" key={aspect} aria-pressed={chosen} onClick={() => toggle(choices[i])}
                      className={'inline-flex min-h-10 items-center gap-1 rounded-full border px-3 text-sm focus-visible:ring-2 focus-visible:ring-ring ' + (chosen ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card hover:border-primary')}>
                      <Icon aria-hidden="true" size={13} />{aspect}
                    </button>;
                  })}
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-6">
                  <a href="#enquiry" onClick={chooseStyle} className="inline-flex min-h-11 items-center gap-1 font-semibold text-primary underline-offset-4 hover:underline">I like this style <ArrowUpRight size={16} aria-hidden="true" /></a>
                  {legacyImageSlugs.has(example.slug) && <a href={'/linkedin-styles/' + example.slug + '.webp'} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">Enlarge preview</a>}
                </div>
              </div>
            </article>;
          })}
        </div>
        {visibleCount < filtered.length && <button type="button" className="mb-4 mr-4 min-h-12 rounded-full border border-border px-6 font-semibold hover:bg-secondary" onClick={() => setVisibleCount(count => count + 6)}>Show {Math.min(6, filtered.length - visibleCount)} more designs</button>}
        <a href="#enquiry" className="mt-3 inline-flex min-h-12 items-center gap-3 rounded-full bg-primary px-6 font-semibold text-primary-foreground">Back to my enquiry <ArrowUpRight size={16} aria-hidden="true" /></a>
      </section>
      <LinkedInWorkflowInfographic />
    </main>
  </>;
}
