import { useEffect, useRef, useState } from 'react';
import { Mic, Square } from 'lucide-react';

interface Recognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: { resultIndex: number; results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}

type SpeechWindow = Window & {
  SpeechRecognition?: new () => Recognition;
  webkitSpeechRecognition?: new () => Recognition;
};

export default function EnquiryDictation({ append, active, setActive }: {
  append: (value: string) => void; active: boolean; setActive: (value: boolean) => void;
}) {
  const recognition = useRef<Recognition | null>(null);
  const [notice, setNotice] = useState('');
  const browser = typeof window !== 'undefined' ? window as SpeechWindow : undefined;
  const Speech = browser?.SpeechRecognition ?? browser?.webkitSpeechRecognition;

  useEffect(() => () => {
    const current = recognition.current;
    if (current) {
      current.onresult = current.onend = current.onerror = null;
      current.abort();
    }
  }, []);

  if (!Speech) return <p className="text-sm text-muted-foreground">Type below, or use the microphone on your device’s keyboard if available.</p>;

  function toggle() {
    if (recognition.current) {
      recognition.current.stop();
      return;
    }
    if (!Speech) return;
    try {
      const current = new Speech();
      current.lang = 'en-GB';
      current.continuous = true;
      current.interimResults = false;
      current.onresult = ({ resultIndex, results }) => {
        for (let i = resultIndex; i < results.length; i++) {
          if (results[i].isFinal) append(results[i][0].transcript.trim());
        }
      };
      current.onerror = ({ error }) => setNotice(error === 'not-allowed' || error === 'service-not-allowed'
        ? 'Microphone access was declined. You can still type below.'
        : 'Dictation paused. Try again or type below.');
      current.onend = () => {
        recognition.current = null;
        setActive(false);
      };
      recognition.current = current;
      setNotice('');
      current.start();
      setActive(true);
    } catch {
      recognition.current = null;
      setActive(false);
      setNotice('Dictation could not start. You can still type below.');
    }
  }

  return <div className="space-y-1">
    <button type="button" onClick={toggle} aria-pressed={active} aria-controls="li-problem"
      className="inline-flex min-h-11 items-center gap-2 rounded-md border border-input bg-background px-3 text-sm font-semibold text-foreground hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring">
      {active ? <Square size={15} aria-hidden="true" /> : <Mic size={16} aria-hidden="true" />}
      {active ? 'Stop dictation' : 'Dictate instead'}
    </button>
    <p className="text-xs leading-relaxed text-muted-foreground" role="status">{notice || (active ? 'Listening in English… Stop to review your text.' : 'English dictation uses your browser’s speech service. You can edit the text before sending.')}</p>
  </div>;
}
