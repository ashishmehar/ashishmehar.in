import { FormEvent, useEffect, useState } from 'react';
import { Check, Copy, Mail, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';

interface ContactModalProps {
  open: boolean;
  presetTopic?: string;
  onClose: () => void;
}

const TOPICS = [
  'Custom EdTech CBT Platform',
  'Event Face AI & Portal',
  'AI Automation / Startup MVP',
  'Other Technical Build',
];

export default function ContactModal({ open, presetTopic, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (presetTopic) {
      setTopic(presetTopic);
    }
  }, [presetTopic]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const buildBrief = () => {
    return [
      `Hi Ashish,`,
      ``,
      `Name: ${name || '(not provided)'}`,
      `Reply Email: ${email || '(not provided)'}`,
      `Project Type: ${topic}`,
      ``,
      `Project Details:`,
      message || '(describe your timeline, goals, or system requirements)',
    ].join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Project Inquiry] ${topic} — ${name || 'New Lead'}`);
    const body = encodeURIComponent(buildBrief());
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildBrief());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked fallback ignored
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/82 sm:bg-black/75 sm:backdrop-blur-sm p-0 sm:p-6 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-lg max-h-[92dvh] sm:max-h-none overflow-y-auto rounded-t-2xl sm:rounded-2xl border border-emerald-400/20 bg-[#07100d] text-white shadow-2xl sm:my-auto"
          >
            <div className="sticky top-0 z-10 bg-[#07100d] sm:bg-[#07100d]/95 sm:backdrop-blur-md px-5 sm:px-6 py-4 sm:py-5 border-b border-white/10 flex items-start justify-between gap-4">
              <div>
                <h2
                  id="contact-modal-title"
                  className="font-display font-semibold text-[1.3rem] sm:text-[1.4rem] tracking-tight text-white"
                >
                  Start a project brief
                </h2>
                <p className="mt-1 text-[13px] sm:text-[13.5px] text-stone-400">
                  Opens a pre-filled email draft straight to{' '}
                  <span className="font-mono text-emerald-300">{PROFILE.email}</span>.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close inquiry modal"
                className="inline-flex items-center justify-center w-10 h-10 -mr-2 rounded-md text-stone-400 hover:bg-white/10 hover:text-white transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4 safe-pb sm:pb-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-[12.5px] font-medium text-stone-300">Your Name</span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rajesh Verma"
                    className="w-full h-11 sm:h-10 px-3 rounded-lg border border-white/15 bg-white/[0.05] text-[16px] sm:text-[14px] text-white placeholder:text-stone-500 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-[12.5px] font-medium text-stone-300">Email</span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full h-11 sm:h-10 px-3 rounded-lg border border-white/15 bg-white/[0.05] text-[16px] sm:text-[14px] text-white placeholder:text-stone-500 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-[12.5px] font-medium text-stone-300">
                  What are we building?
                </span>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full h-11 sm:h-10 px-3 rounded-lg border border-white/15 bg-[#0c1713] text-[16px] sm:text-[14px] text-white focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                >
                  {presetTopic && !TOPICS.includes(presetTopic) && (
                    <option value={presetTopic}>{presetTopic}</option>
                  )}
                  {TOPICS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1.5">
                <span className="text-[12.5px] font-medium text-stone-300">
                  Timeline &amp; Context
                </span>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your goals, approximate launch date, or links to what you have today."
                  className="w-full p-3 rounded-lg border border-white/15 bg-white/[0.05] text-[16px] sm:text-[14px] text-white placeholder:text-stone-500 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20 resize-none"
                />
              </label>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="cta-gradient flex-1 inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg text-white text-[14px] font-medium transition-all cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                  Open Email Draft
                </button>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-lg border border-white/15 bg-white/[0.05] text-white text-[13.5px] font-medium hover:bg-white/10 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy Brief
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
