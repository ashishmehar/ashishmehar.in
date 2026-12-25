import { useEffect, useState } from 'react';
import {
  Camera,
  CheckCircle2,
  ChevronRight,
  Clock,
  Globe,
  Leaf,
  Mic,
  RefreshCw,
  ScanFace,
  ShieldCheck,
  Sparkles,
  XCircle,
} from 'lucide-react';

export function FaceAiDemo() {
  const [state, setState] = useState<'idle' | 'scanning' | 'matched'>('idle');

  const triggerScan = () => {
    setState('scanning');
    window.setTimeout(() => setState('matched'), 950);
  };

  const reset = () => setState('idle');

  const matches = [
    { id: 'Stall 42 · Craft Pavilion', score: '98.4%', zone: 'North Wing' },
    { id: 'Central Stage Opening', score: '96.1%', zone: 'Main Ground' },
    { id: 'Cultural Courtyard', score: '94.8%', zone: 'Gate 2' },
    { id: 'Evening Lantern Walk', score: '93.2%', zone: 'Zone B' },
  ];

  return (
    <div className="h-full w-full bg-[#050c09]/95 text-white flex flex-col justify-between p-5 sm:p-6">
      <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10">
        <div className="flex items-center gap-2 text-[12px] font-medium text-stone-200">
          <ScanFace className="w-4 h-4 text-emerald-400" />
          <span>Selfie-to-Gallery Lookup</span>
        </div>
        <span className="font-mono text-[11px] text-amber-300">350+ stalls indexed</span>
      </div>

      {state === 'idle' && (
        <div className="my-auto py-8 flex flex-col items-center text-center gap-4">
          <div className="relative w-20 h-20 rounded-full border border-dashed border-emerald-400/40 bg-emerald-500/10 flex items-center justify-center">
            <Camera className="w-6 h-6 text-emerald-300" />
          </div>
          <div className="space-y-1.5 max-w-[280px]">
            <p className="text-[14.5px] font-semibold text-white">Test the attendee flow</p>
            <p className="text-[13px] text-stone-300 leading-relaxed">
              Simulate how visitors upload one mobile selfie to locate every matching crowd photo.
            </p>
          </div>
          <button
            type="button"
            onClick={triggerScan}
            className="mt-1 cta-gradient inline-flex items-center gap-2 h-9 px-4 rounded-lg text-white text-[13px] font-medium transition-all cursor-pointer"
          >
            <ScanFace className="w-4 h-4" />
            Run Demo Lookup
          </button>
        </div>
      )}

      {state === 'scanning' && (
        <div className="my-auto py-8 flex flex-col items-center text-center gap-4">
          <div className="w-20 h-20 rounded-full border-2 border-emerald-400/50 bg-emerald-500/10 flex items-center justify-center">
            <ScanFace className="w-7 h-7 text-emerald-300 animate-pulse" />
          </div>
          <div className="space-y-1">
            <p className="text-[14px] font-medium text-white">
              Extracting facial vector &amp; ranking matches…
            </p>
            <p className="font-mono text-[11.5px] text-emerald-300/80">
              Cosine similarity comparison
            </p>
          </div>
        </div>
      )}

      {state === 'matched' && (
        <div className="my-auto py-4 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-emerald-300">
              <CheckCircle2 className="w-4 h-4" />4 matches retrieved
            </span>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1 text-[12px] text-stone-300 hover:text-white transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              Reset
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {matches.map((m) => (
              <div
                key={m.id}
                className="rounded-lg border border-white/10 bg-white/[0.05] p-3.5 flex flex-col justify-between gap-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10.5px] uppercase tracking-wider text-stone-400">
                    {m.zone}
                  </span>
                  <span className="font-mono text-[11.5px] font-semibold text-emerald-300 tabular-nums">
                    {m.score}
                  </span>
                </div>
                <p className="text-[13px] font-medium text-white leading-snug">{m.id}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <p className="pt-4 border-t border-white/10 text-[11.5px] text-stone-400">
        Interactive flow simulation mirroring the production Swadeshi Mela Raipur browser search.
      </p>
    </div>
  );
}

interface CbtQuestion {
  num: number;
  topic: string;
  correctIndex: number;
  en: { stem: string; options: string[]; note: string };
  hi: { stem: string; options: string[]; note: string };
}

const CBT_QUESTIONS: CbtQuestion[] = [
  {
    num: 14,
    topic: 'Anatomy & Fitness',
    correctIndex: 1,
    en: {
      stem: 'Which component of physical fitness is directly measured by the Sit-and-Reach test?',
      options: [
        'Aerobic endurance',
        'Lower back & hamstring flexibility',
        'Muscular power',
        'Reaction speed',
      ],
      note: 'Standard AAHPERD field test targeting lumbar spine and hamstring flexibility.',
    },
    hi: {
      stem: 'सिट-एंड-रीच परीक्षण द्वारा शारीरिक फिटनेस के किस घटक को सीधे मापा जाता है?',
      options: [
        'एरोबिक सहनशक्ति',
        'कमर के निचले हिस्से व हैमस्ट्रिंग का लचीलापन',
        'मांसपेशीय शक्ति',
        'प्रतिक्रिया गति',
      ],
      note: 'यह मानक परीक्षण कमर के निचले हिस्से और हैमस्ट्रिंग के लचीलेपन को मापता है।',
    },
  },
  {
    num: 15,
    topic: 'Exercise Physiology',
    correctIndex: 2,
    en: {
      stem: 'Which energy system dominates during an all-out 100-meter sprint?',
      options: [
        'Oxidative phosphorylation',
        'Lactic acid glycolysis',
        'ATP–PCr (Phosphagen) system',
        'Fatty acid beta-oxidation',
      ],
      note: 'Lasts roughly 0–10 seconds with immediate high-power ATP regeneration.',
    },
    hi: {
      stem: '100 मीटर की तेज़ दौड़ के दौरान कौन-सी ऊर्जा प्रणाली मुख्य रूप से कार्य करती है?',
      options: [
        'ऑक्सीडेटिव प्रणाली',
        'लैक्टिक एसिड ग्लाइकोलाइसिस',
        'ATP–PCr (फॉस्फाजेन) प्रणाली',
        'वसा ऑक्सीकरण प्रणाली',
      ],
      note: 'यह लगभग 0–10 सेकंड तक तुरंत उच्च शक्ति के लिए ATP प्रदान करती है।',
    },
  },
  {
    num: 16,
    topic: 'Sports Training',
    correctIndex: 0,
    en: {
      stem: 'In periodization, which training phase focuses on building general endurance and strength base?',
      options: [
        'Preparatory phase',
        'Competition phase',
        'Transition phase',
        'Peaking phase',
      ],
      note: 'High training volume, moderate intensity—foundation before competition.',
    },
    hi: {
      stem: 'पीरियडाइज़ेशन में कौन-सा चरण सामान्य सहनशक्ति व आधारभूत शक्ति बनाने पर केंद्रित है?',
      options: [
        'प्रारंभिक (तैयारी) चरण',
        'प्रतियोगिता चरण',
        'संक्रमण चरण',
        'चरम प्रदर्शन चरण',
      ],
      note: 'प्रतियोगिता से पहले उच्च मात्रा और मध्यम तीव्रता वाला आधारभूत प्रशिक्षण।',
    },
  },
];

function formatTimer(totalSec: number) {
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function CbtExamDemo() {
  const [lang, setLang] = useState<'en' | 'hi'>('en');
  const [qIdx, setQIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, number>>({ 0: 1 });
  const [verified, setVerified] = useState<Record<number, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState<number>(5294); // 01:28:14

  useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 5294));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const currentQ = CBT_QUESTIONS[qIdx];
  const copy = currentQ[lang];
  const selected = answers[qIdx] ?? null;
  const isChecked = Boolean(verified[qIdx]);
  const isCorrect = selected === currentQ.correctIndex;

  const totalScore = CBT_QUESTIONS.reduce((sum, q, idx) => {
    if (!verified[idx] || answers[idx] === undefined) return sum;
    return sum + (answers[idx] === q.correctIndex ? 3 : -1);
  }, 0);

  const handleSelect = (optIdx: number) => {
    setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
    setVerified((prev) => ({ ...prev, [qIdx]: false }));
  };

  const handleVerify = () => {
    if (selected === null) return;
    setVerified((prev) => ({ ...prev, [qIdx]: true }));
  };

  const handleNext = () => {
    setQIdx((prev) => (prev + 1) % CBT_QUESTIONS.length);
  };

  return (
    <div className="relative h-full w-full bg-[#050c09]/95 text-white flex flex-col justify-between p-4 sm:p-6">
      {/* Subtle emerald top edge highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
      />

      {/* Top NTA exam bar — crisp single row on mobile and desktop */}
      <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-white/10">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/12 border border-emerald-400/25 px-2 py-1 font-mono text-[11px] sm:text-[12px] tabular-nums text-emerald-200 shrink-0">
            <Clock className="w-3.5 h-3.5 text-emerald-400" />
            {formatTimer(secondsLeft)}
          </span>
          <span className="font-mono text-[10.5px] sm:text-[11px] text-stone-300 truncate">
            +3 / −1
          </span>
        </div>

        <div className="inline-flex items-center rounded-lg border border-white/15 bg-black/40 p-0.5 text-[11px] sm:text-[11.5px] font-medium shrink-0">
          <button
            type="button"
            onClick={() => setLang('en')}
            className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
              lang === 'en'
                ? 'bg-emerald-500 text-[#040907] font-semibold'
                : 'text-stone-300 hover:text-white'
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => setLang('hi')}
            className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
              lang === 'hi'
                ? 'bg-emerald-500 text-[#040907] font-semibold'
                : 'text-stone-300 hover:text-white'
            }`}
          >
            हिन्दी
          </button>
        </div>
      </div>

      {/* Mini question palette + topic header */}
      <div className="pt-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-wider text-emerald-300">
            Q{currentQ.num} · {currentQ.topic}
          </p>

          <div className="flex items-center gap-1.5" role="group" aria-label="Question palette">
            {CBT_QUESTIONS.map((item, idx) => {
              const active = idx === qIdx;
              const isVer = Boolean(verified[idx]);
              const ans = answers[idx];
              const right = isVer && ans === item.correctIndex;
              const wrong = isVer && ans !== undefined && ans !== item.correctIndex;

              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => setQIdx(idx)}
                  className={`h-6 min-w-[28px] px-1.5 rounded-md font-mono text-[10.5px] tabular-nums transition-all cursor-pointer border ${
                    active
                      ? 'border-emerald-300 bg-emerald-500/25 text-white font-semibold'
                      : right
                        ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                        : wrong
                          ? 'border-red-400/45 bg-red-500/15 text-red-300'
                          : ans !== undefined
                            ? 'border-amber-400/35 bg-amber-500/12 text-amber-200'
                            : 'border-white/12 bg-white/[0.04] text-stone-400 hover:text-white'
                  }`}
                >
                  {item.num}
                </button>
              );
            })}
          </div>
        </div>

        {/* Question stem */}
        <p className="text-[14.5px] sm:text-[15.5px] font-semibold leading-[1.45] text-white min-h-[44px]">
          {copy.stem}
        </p>

        {/* Option cards with crisp circular badges */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {copy.options.map((opt, idx) => {
            const isSelected = selected === idx;
            const showCorrect = isChecked && idx === currentQ.correctIndex;
            const showWrong = isChecked && isSelected && idx !== currentQ.correctIndex;

            return (
              <button
                key={`${currentQ.num}-${idx}`}
                type="button"
                onClick={() => handleSelect(idx)}
                className={`group text-left rounded-xl border px-3 py-2.5 text-[12.5px] sm:text-[13px] transition-all cursor-pointer flex items-center gap-2.5 ${
                  showCorrect
                    ? 'border-emerald-400 bg-emerald-500/20 text-emerald-100 font-medium shadow-[0_0_20px_-6px_rgba(52,211,153,0.45)]'
                    : showWrong
                      ? 'border-red-400/70 bg-red-500/15 text-red-100'
                      : isSelected
                        ? 'border-emerald-400/70 bg-emerald-500/12 text-white font-medium'
                        : 'border-white/10 bg-white/[0.03] text-stone-300 hover:border-white/25 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center font-mono text-[11px] font-semibold shrink-0 transition-colors ${
                    showCorrect
                      ? 'bg-emerald-400 text-[#040907]'
                      : showWrong
                        ? 'bg-red-400 text-[#040907]'
                        : isSelected
                          ? 'bg-emerald-500/30 border border-emerald-400/70 text-emerald-200'
                          : 'bg-white/[0.06] border border-white/12 text-stone-400 group-hover:text-white'
                  }`}
                >
                  {showCorrect ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : showWrong ? (
                    <XCircle className="w-3.5 h-3.5" />
                  ) : (
                    String.fromCharCode(65 + idx)
                  )}
                </span>
                <span className="leading-snug">{opt}</span>
              </button>
            );
          })}
        </div>

        {/* Instant server explanation strip after checking */}
        {isChecked && (
          <div
            className={`rounded-lg border px-3 py-2 text-[12px] leading-relaxed flex items-start gap-2 ${
              isCorrect
                ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200'
                : 'border-red-400/35 bg-red-500/10 text-red-200'
            }`}
          >
            <span className="font-mono font-semibold shrink-0">
              {isCorrect ? '+3' : '−1'}
            </span>
            <span className="text-stone-100">{copy.note}</span>
          </div>
        )}
      </div>

      {/* Crisp action & pricing footer */}
      <div className="pt-4 mt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleVerify}
            disabled={selected === null}
            className="cta-gradient inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg text-white text-[12px] font-medium transition-all cursor-pointer disabled:opacity-50"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            {isChecked ? 'Checked' : 'Verify Score'}
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-1 h-9 px-3 rounded-lg border border-white/15 bg-white/[0.05] text-stone-200 hover:text-white hover:bg-white/[0.1] text-[12px] font-medium transition-colors cursor-pointer"
          >
            Next
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-2.5 font-mono text-[11px] sm:text-[11.5px] tabular-nums">
          {Object.values(verified).some(Boolean) ? (
            <span className={totalScore >= 0 ? 'text-emerald-300 font-semibold' : 'text-red-300 font-semibold'}>
              Score: {totalScore > 0 ? `+${totalScore}` : totalScore} pts
            </span>
          ) : (
            <span className="text-amber-300">₹21 single · ₹279 pass</span>
          )}
        </div>
      </div>
    </div>
  );
}

export function NewsFeedVisual() {
  const feeds = [
    {
      category: 'Civic Notice',
      source: 'District Administration · Bilaspur',
      time: '4m ago',
      status: '2 merged',
    },
    {
      category: 'Education',
      source: 'GGV Koni & Regional Press RSS',
      time: '11m ago',
      status: '4 merged',
    },
    {
      category: 'Public Alert',
      source: 'State Infrastructure Portal',
      time: '15m ago',
      status: 'Verified',
    },
  ];

  return (
    <div className="w-full bg-[#060d0b]/80 text-white border border-white/10 rounded-xl p-5 space-y-4">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
        <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-stone-200">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          15-Min Autonomous Cycle
        </span>
        <span className="font-mono text-[11px] text-amber-300">68+ sources</span>
      </div>

      <div className="divide-y divide-white/10">
        {feeds.map((f) => (
          <div
            key={f.source}
            className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
          >
            <div className="min-w-0">
              <p className="font-mono text-[10.5px] uppercase tracking-wider text-stone-400">
                {f.category}
              </p>
              <p className="text-[13.5px] font-medium text-white truncate">{f.source}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="font-mono text-[11px] font-medium text-emerald-300">{f.status}</p>
              <p className="font-mono text-[10.5px] text-stone-400">{f.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function JungleTakVisual() {
  return (
    <div className="w-full bg-[#060d0b]/80 text-white border border-white/10 rounded-xl p-5 flex flex-col justify-between gap-5">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
        <span className="font-mono text-[11px] uppercase tracking-wider text-stone-300">
          DST-iTBI · GGV Koni
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-300">
          <Globe className="w-3 h-3" />
          jungletak.in
        </span>
      </div>
      <div>
        <p className="font-display font-semibold text-[1.35rem] tracking-tight text-white">
          Jungle Tak Multiventure Pvt. Ltd.
        </p>
        <p className="mt-1.5 text-[13.5px] text-stone-300 leading-relaxed">
          Institutional startup web platform engineered under Developer Bilaspur with structured
          company credibility and fast mobile delivery.
        </p>
      </div>
    </div>
  );
}

export function KhetiAiVisual() {
  const [lang, setLang] = useState<'en' | 'hi'>('en');

  const copy =
    lang === 'en'
      ? {
          status: 'Leaf Diagnosis Ready',
          crop: 'Paddy (Leaf Blight Early Signal)',
          advice: 'Inspect lower leaves for amber streaks. Voice guidance tuned for regional growers.',
          mandi: [
            { item: 'Paddy (Bilaspur)', price: '₹2,300/q' },
            { item: 'Soybean (Raipur)', price: '₹4,420/q' },
          ],
        }
      : {
          status: 'पत्ती जाँच तैयार',
          crop: 'धान (पत्ती झुलसा प्रारंभिक संकेत)',
          advice: 'निचली पत्तियों पर पीले धब्बों की जाँच करें। किसानों के लिए सरल हिंदी वॉइस मार्गदर्शन।',
          mandi: [
            { item: 'धान (बिलासपुर)', price: '₹2,300/क्विं' },
            { item: 'सोयाबीन (रायपुर)', price: '₹4,420/क्विं' },
          ],
        };

  return (
    <div className="w-full bg-[#060d0b]/80 text-white border border-white/10 rounded-xl p-5 space-y-4">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
        <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-stone-200">
          <Leaf className="w-3.5 h-3.5 text-emerald-400" />
          Voice &amp; Vision Crop Doctor
        </span>
        <div className="inline-flex items-center rounded-md border border-white/15 bg-white/[0.04] p-0.5 text-[11px]">
          <button
            type="button"
            onClick={() => setLang('en')}
            className={`px-2 py-0.5 rounded cursor-pointer ${
              lang === 'en' ? 'bg-emerald-500 text-[#040907] font-semibold' : 'text-stone-300'
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => setLang('hi')}
            className={`px-2 py-0.5 rounded cursor-pointer ${
              lang === 'hi' ? 'bg-emerald-500 text-[#040907] font-semibold' : 'text-stone-300'
            }`}
          >
            हिन्दी
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10.5px] uppercase tracking-wider text-emerald-300">
            {copy.status}
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-amber-300">
            <Mic className="w-3 h-3" />
            Voice UX
          </span>
        </div>
        <p className="text-[14.5px] font-semibold text-white">{copy.crop}</p>
        <p className="text-[13px] text-stone-300 leading-relaxed">{copy.advice}</p>
      </div>

      <div className="pt-3 border-t border-white/10 grid grid-cols-2 gap-3">
        {copy.mandi.map((m) => (
          <div key={m.item} className="rounded-lg bg-white/[0.04] border border-white/10 px-3 py-2">
            <p className="text-[11px] text-stone-400 truncate">{m.item}</p>
            <p className="font-mono text-[12.5px] font-semibold text-emerald-300 mt-0.5 tabular-nums">
              {m.price}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
