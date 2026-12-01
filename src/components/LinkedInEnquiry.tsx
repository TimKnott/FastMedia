import { useRef, useState, type Dispatch, type FormEvent, type SetStateAction } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import EnquiryDictation from '@/components/EnquiryDictation';
import { examples, styleAspects } from '@/data/linkedInStyles';
import { supabase } from '@/integrations/supabase/client';
import { clearDraft, emptyDraft, normaliseWebsite, type LinkedInDraft } from '@/lib/linkedInDraft';

export default function LinkedInEnquiry({ draft, setDraft }: {
  draft: LinkedInDraft; setDraft: Dispatch<SetStateAction<LinkedInDraft>>;
}) {
  const [dictating, setDictating] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [replyEmail, setReplyEmail] = useState('');
  const pending = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current || dictating) return;
    const website = normaliseWebsite(draft.website);
    const email = draft.email.trim();
    const siteField = event.currentTarget.elements.namedItem('website') as HTMLInputElement;
    const emailField = event.currentTarget.elements.namedItem('email') as HTMLInputElement;
    if (!website) {
      siteField.setCustomValidity('Enter a website address such as example.co.uk.');
      siteField.reportValidity();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      emailField.setCustomValidity('Enter your full email address, for example sam@company.com.');
      emailField.reportValidity();
      return;
    }

    pending.current = true;
    setStatus('sending');
    try {
      const { data, error } = await supabase.functions.invoke('submit-enquiry', {
        body: {
          kind: 'contact', type: 'LinkedIn website enquiry', name: email, email,
          message: draft.problem.trim() || `Please take a look at ${website}`,
          details: {
            'Website': website, 'Source page': '/linkedin',
            ...Object.fromEntries(styleAspects.map(aspect => [aspect,
              examples.filter(example => draft.styles.includes(example.name + ' · ' + aspect))
                .map(example => example.name).join(', '),
            ])),
          },
        },
      });
      if (error || data?.success !== true) throw new Error('Enquiry was not confirmed');
      clearDraft();
      setReplyEmail(email);
      setDraft(emptyDraft);
      setStatus('sent');
    } catch { setStatus('error'); }
    finally { pending.current = false; }
  }

  if (status === 'sent' && !draft.website && !draft.email && !draft.styles.length) return <div role="status" className="space-y-3 rounded-2xl border border-border bg-background p-8 text-foreground">
    <CheckCircle2 className="text-primary" aria-hidden="true" size={32} />
    <h3 className="font-display text-2xl font-bold">Your enquiry is in.</h3>
    <p>Thanks for sharing your website. I’ll reply to <strong className="break-all">{replyEmail}</strong>.</p>
  </div>;

  return <form onSubmit={submit} className="rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-lg sm:p-8">
    <fieldset disabled={status === 'sending'} className="min-w-0 space-y-5">
      <legend className="sr-only">Your website enquiry</legend>
      <div>
        <label htmlFor="li-website" className="mb-2 block font-semibold">Website address</label>
        <Input id="li-website" name="website" type="text" inputMode="url" required autoComplete="url" autoCapitalize="none" spellCheck={false}
          placeholder="yourcompany.co.uk" maxLength={500} value={draft.website} className="h-12 text-base"
          onChange={event => {
            event.currentTarget.setCustomValidity('');
            setDraft({ ...draft, website: event.currentTarget.value });
          }} />
      </div>
      <div>
        <label htmlFor="li-email" className="mb-2 block font-semibold">Your reply email</label>
        <Input id="li-email" name="email" type="email" required autoComplete="email" autoCapitalize="none" spellCheck={false}
          placeholder="you@company.com" maxLength={200} value={draft.email} className="h-12 text-base"
          onChange={event => {
            event.currentTarget.setCustomValidity('');
            setDraft({ ...draft, email: event.currentTarget.value });
          }} />
      </div>
      <div className="space-y-2">
        <label htmlFor="li-problem" className="block font-semibold">What would you like to improve? <span className="text-sm font-normal text-muted-foreground">(optional)</span></label>
        <Textarea id="li-problem" name="problem" value={draft.problem} maxLength={4500} rows={3}
          placeholder="For example, customers keep calling to check stock." className="min-h-24 text-base"
          onChange={event => setDraft({ ...draft, problem: event.currentTarget.value })} />
        <EnquiryDictation active={dictating} setActive={setDictating}
          append={words => setDraft(current => ({ ...current, problem: [current.problem, words].filter(Boolean).join(' ').slice(0, 4500) }))} />
      </div>
      <div className="space-y-2 text-sm">
        <p className="font-semibold">Style preferences <span className="font-normal text-muted-foreground">(optional)</span></p>
        {draft.styles.length > 0 && <ul aria-label="Selected styles" className="flex flex-wrap gap-2">
          {draft.styles.map(choice => <li key={choice}><button type="button" className="rounded-full bg-secondary px-3 py-1.5 text-secondary-foreground hover:underline" aria-label={'Remove ' + choice}
            onClick={() => setDraft(current => ({ ...current, styles: current.styles.filter(value => value !== choice) }))}>{choice} ×</button></li>)}
        </ul>}
        <a href="#examples" className="inline-block py-1 font-medium text-primary underline underline-offset-4">Choose from the examples below ↓</a>
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground">
        Your browser can keep your draft here for seven days. FastMedia receives it when you send.{' '}
        <Link to="/legal/privacy-policy" className="underline underline-offset-2">Privacy policy</Link>
      </p>
      {status === 'error' && <p role="alert" className="text-sm font-medium text-destructive">We couldn’t confirm receipt. Your entries are still here. Try again or email support@fastmedia.pro.</p>}
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={dictating || status === 'sending'}
          className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60">
          {status === 'sending' ? 'Sending…' : 'Send my enquiry'} <ArrowUpRight size={17} aria-hidden="true" />
        </button>
        {(draft.website || draft.email || draft.problem || draft.styles.length > 0) && <button type="button" disabled={dictating}
          className="min-h-11 text-sm text-muted-foreground underline underline-offset-4"
          onClick={event => { event.currentTarget.form?.reset(); clearDraft(); setDraft(emptyDraft); setStatus('idle');
            const fields = event.currentTarget.form?.querySelectorAll('input');
            fields?.forEach(field => field.setCustomValidity(''));
          }}>Clear draft</button>}
      </div>
    </fieldset>
  </form>;
}
