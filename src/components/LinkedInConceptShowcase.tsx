import { useId, useState } from 'react';
import { Maximize2 } from 'lucide-react';

type Concept = { slug: string; brand: string; name: string; subPages: string[] };
type Frame = [number, number, number, number];

function Crop({ src, frame, label }: { src: string; frame: Frame; label: string }) {
  return <svg viewBox={frame.join(' ')} role="img" aria-label={label} className="fm-screen-crop"
    style={{ aspectRatio: frame[2] + ' / ' + frame[3], maxHeight: 'none' }}>
    <image href={src} width="1920" height="900" />
  </svg>;
}

export default function LinkedInConceptShowcase({ example }: { example: Concept }) {
  const [detail, setDetail] = useState<number | null>(null);
  const titleId = useId();
  const [actualSize, setActualSize] = useState(false);
  const src = '/linkedin-styles/' + example.slug + '-studio.webp';
  const labels = ['Homepage', ...example.subPages];
  const rows = example.subPages.length === 6 ? [53, 332, 611] : [161, 494];
  const frames: Frame[] = [[460, 140, 1000, 572], ...example.subPages.map((_, i): Frame =>
    [i % 2 ? 1488 : 38, rows[Math.floor(i / 2)], 394, 234])];
  const chosen = detail ?? 0;
  const label = example.brand + ' · ' + labels[chosen];
  const select = (i: number | null) => { setActualSize(false); setDetail(i); };
  const next = (delta: number) => select((chosen + delta + labels.length) % labels.length);

  return <figure className="fm-preview" aria-label={example.brand + ' website preview'}>
    <div className="fm-board" hidden={detail !== null}>
      <img src={src} alt={example.brand + ' homepage on a laptop with matching windows for ' + example.subPages.join(', ')}
        width="1920" height="900" decoding="async" loading="lazy" />
      {frames.map(([x, y, w, h], i) => <button key={labels[i]} type="button" className="fm-hotspot"
        aria-label={'Enlarge ' + example.brand + ' ' + labels[i]} onClick={() => select(i)}
        style={{ left: x / 19.2 + '%', top: y / 9 + '%', width: w / 19.2 + '%', height: h / 9 + '%' }} />)}
    </div>
    <div className={'fm-detail' + (detail === null ? ' fm-mobile-detail' : '')}>
      <div className="fm-detail-bar">
        <strong id={titleId}>{label}</strong>
        <a href={src} target="_blank" rel="noopener noreferrer" aria-label={'Open the original ' + example.brand + ' concept image in a new tab'}><Maximize2 size={16} aria-hidden="true" /> Full image</a>
      </div>
      <div className={'fm-detail-image' + (actualSize ? ' fm-actual-size' : '')} style={{ maxWidth: actualSize || chosen === 0 ? frames[chosen][2] : 640, marginInline: 'auto' }} tabIndex={actualSize ? 0 : undefined} aria-label={label}><div style={actualSize ? { width: frames[chosen][2] } : undefined}><Crop src={src} frame={frames[chosen]} label={label} /></div></div>
      <div className="fm-detail-actions">
        <button type="button" onClick={() => next(-1)}>Previous screen</button>
        <button type="button" aria-pressed={actualSize} onClick={() => setActualSize(value => !value)}>{actualSize ? 'Fit screen' : 'Actual size'}</button>
        <button type="button" className="fm-return" onClick={() => select(null)}>Show whole design</button>
        <button type="button" onClick={() => next(1)}>Next screen</button>
      </div>
    </div>
    <figcaption className="fm-screen-list"><span>View a screen</span>
      {labels.map((name, i) => <button key={name} type="button" aria-pressed={detail === i}
        onClick={() => select(i)}>{name}</button>)}
    </figcaption>
  </figure>;
}
