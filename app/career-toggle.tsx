'use client';
import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

// On phones, past roles start collapsed to their heading; this button opens the details.
// The card only becomes collapsible once this has loaded, so the details stay readable without it.
export function CareerToggle({ bodyId, company }: { bodyId: string; company: string }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const card = button.current?.closest('.career-entry');
    card?.toggleAttribute('data-collapsible', true);
    return () => { card?.removeAttribute('data-collapsible'); };
  }, []);
  useEffect(() => {
    button.current?.closest('.career-entry')?.toggleAttribute('data-open', open);
  }, [open]);
  const action = open ? 'Hide details' : 'Show details';
  return <button ref={button} type="button" className="career-toggle" aria-expanded={open} aria-controls={bodyId}
    aria-label={`${action} for ${company}`} onClick={() => setOpen(value => !value)}>
    {action}<ChevronDown size={18} strokeWidth={1.75} aria-hidden="true" />
  </button>;
}
