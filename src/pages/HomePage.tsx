import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUp,
  Briefcase,
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Grid3X3,
  Hammer,
  Layers,
  Monitor,
  Move,
  Paintbrush,
  PenTool,
  Plus,
  RotateCcw,
  Sparkles,
  Sun,
  Upload,
  Wand2,
} from 'lucide-react';
import {
  CLIENT_LOGOS,
  FAQ_ITEMS,
  STALL_TYPES,
  TESTIMONIALS,
} from '../data/siteData';
import { StallFloorIcon } from '../components/StallFloorIcon';
import { Booth3DViewer, type LightingMood } from '../components/Booth3DViewer';

interface HomePageProps {
  onOpenDemo: () => void;
}

const HERO_OPTIONS = [
  {
    id: 0,
    label: 'Option 1 · Expo stall',
    stall: '10 × 8 m · Island',
    openSides: '4',
    location: 'Hall 4 · B-21',
    style: 'Warm oak, emerald LED',
    image: '/images/hero-expo-hall.jpg',
    zones: [
      { label: 'Reception bar', area: '12 m²', pct: '15%', color: '#16a765' },
      { label: 'Product plinths', area: '26 m²', pct: '33%', color: '#1fa9dc' },
      { label: 'VIP lounge', area: '24 m²', pct: '30%', color: '#c9a227' },
      { label: 'LED & storage', area: '18 m²', pct: '22%', color: '#8a908d' },
    ],
  },
  {
    id: 1,
    label: 'Option 2 · Conference',
    stall: '100 × 70 ft · Hall',
    openSides: 'Full',
    location: 'Main Atrium · A-01',
    style: 'Modular stalls, keynote stage',
    image: '/images/event-hall-layout.jpg',
    zones: [
      { label: 'Exhibitor bays', area: '420 m²', pct: '58%', color: '#16a765' },
      { label: 'Keynote stage', area: '110 m²', pct: '15%', color: '#1fa9dc' },
      { label: 'Networking lounge', area: '130 m²', pct: '18%', color: '#c9a227' },
      { label: 'Registration', area: '65 m²', pct: '9%', color: '#8a908d' },
    ],
  },
  {
    id: 2,
    label: 'Option 3 · Product launch',
    stall: '8 × 6 m · Peninsula',
    openSides: '3',
    location: 'Hall 2 · C-09',
    style: 'Sculpted arch, warm oak',
    image: '/images/stall-peninsula.jpg',
    zones: [
      { label: 'Feature arch', area: '14 m²', pct: '29%', color: '#16a765' },
      { label: 'Demo podiums', area: '16 m²', pct: '33%', color: '#1fa9dc' },
      { label: 'Meeting nook', area: '12 m²', pct: '25%', color: '#c9a227' },
      { label: 'Storage core', area: '6 m²', pct: '13%', color: '#8a908d' },
    ],
  },
];

const PROMPT_SAMPLES = [
  {
    prompt: '8×8 island, hanging halo sign, storage room, lounge and two demo pods',
    image: '/images/stall-island.jpg',
    tag: 'Island · 64 m²',
  },
  {
    prompt: '6×4 corner booth with warm oak slats, widescreen LED wall and welcome bar',
    image: '/images/stall-corner.jpg',
    tag: 'Corner · 24 m²',
  },
  {
    prompt: '6×3 inline stall, backlit feature wall, built-in shelves and meeting table',
    image: '/images/stall-inline.jpg',
    tag: 'Inline · 18 m²',
  },
];

const EVENT_PRESETS = [
  { name: 'Conference with stage', dims: 'Hall 80 × 50 ft', booths: '16 stalls' },
  { name: 'Award night / gala', dims: 'Ballroom 92 × 60 ft', booths: '24 tables' },
  { name: 'Product launch expo', dims: 'Hall 100 × 70 ft', booths: '12+ bays' },
  { name: 'Trade fair pavilion', dims: 'Hall 110 × 70 ft', booths: '32 stalls' },
];

const STUDIO_PARTS = [
  { label: 'All', count: 18 },
  { label: 'Walls & frames', count: 5 },
  { label: 'Screens', count: 3 },
  { label: 'Furniture', count: 6 },
  { label: 'Decor', count: 4 },
];

export const HomePage: React.FC<HomePageProps> = ({ onOpenDemo }) => {
  // Hero cycling option & live 3D mode
  const [heroOptionIdx, setHeroOptionIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [heroViewMode, setHeroViewMode] = useState<'render' | 'interactive'>('render');

  // Step 1 mini brief interactive state
  const [stepSize, setStepSize] = useState<'3×3' | '6×3' | 'Custom'>('6×3');
  const [stepSides, setStepSides] = useState<'1' | '2' | '3'>('2');
  const [stepConceptCount, setStepConceptCount] = useState(1);

  // Custom Stall interactive mockup state
  const [activePartTab, setActivePartTab] = useState('All');
  const [previewGrid, setPreviewGrid] = useState(true);
  const [previewShadows, setPreviewShadows] = useState(true);
  const [previewQuality, setPreviewQuality] = useState<'Std' | 'HD' | '4K'>('HD');
  const [activeDock, setActiveDock] = useState<'Scale' | 'Draw' | 'Select' | 'Paint'>('Select');

  // Image to 3D interactive preview toggle
  const [scanResultView, setScanResultView] = useState<'scan' | '3d'>('scan');

  // Prompt to 3D typewriter animation
  const [promptIdx, setPromptIdx] = useState(0);
  const [typedText, setTypedText] = useState('');

  // Events lighting mood toggle
  const [eventMood, setEventMood] = useState<LightingMood>('hall');
  const [eventPresetIdx, setEventPresetIdx] = useState(0);

  // Testimonials carousel ref
  const carouselRef = useRef<HTMLDivElement>(null);

  // FAQ accordion state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Auto-cycle hero concept options
  useEffect(() => {
    if (heroPaused || heroViewMode === 'interactive') return;
    const t = setInterval(() => {
      setHeroOptionIdx((i) => (i + 1) % HERO_OPTIONS.length);
    }, 4800);
    return () => clearInterval(t);
  }, [heroPaused, heroViewMode]);

  // Step 2 animated counter
  useEffect(() => {
    const t = setInterval(() => {
      setStepConceptCount((c) => (c >= 3 ? 1 : c + 1));
    }, 2200);
    return () => clearInterval(t);
  }, []);

  // Typewriter for Prompt to 3D
  useEffect(() => {
    const full = PROMPT_SAMPLES[promptIdx].prompt;
    let charIdx = 0;
    setTypedText('');
    const typeInterval = setInterval(() => {
      charIdx++;
      setTypedText(full.slice(0, charIdx));
      if (charIdx >= full.length) {
        clearInterval(typeInterval);
      }
    }, 34);
    const nextTimer = setTimeout(() => {
      setPromptIdx((i) => (i + 1) % PROMPT_SAMPLES.length);
    }, 5200);
    return () => {
      clearInterval(typeInterval);
      clearTimeout(nextTimer);
    };
  }, [promptIdx]);

  const activeHero = HERO_OPTIONS[heroOptionIdx];
  const activePrompt = PROMPT_SAMPLES[promptIdx];

  const scrollCarousel = (dir: -1 | 1) => {
    if (!carouselRef.current) return;
    const amount = Math.max(320, carouselRef.current.clientWidth * 0.7);
    carouselRef.current.scrollBy({ left: dir * amount, behavior: 'smooth' });
  };

  return (
    <main className="bg-white text-[#1c1f1e]">
      {/* ═══════════════════════════════════════════════════════════
          1. HERO SECTION
          ═══════════════════════════════════════════════════════════ */}
      <section className="relative pt-14 md:pt-20 pb-0 border-b border-[#e3e6e4] overflow-hidden">
        <div className="home-container">
          <div className="max-w-[980px] mx-auto text-center animate-fade-up">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2.5 text-[13px] md:text-[14px] uppercase tracking-[0.04em] text-[#5f6563] font-medium mb-6">
              <span className="w-[9px] h-[9px] bg-[#16a765] inline-block" aria-hidden="true" />
              AMKP Exhibition
            </div>

            {/* 2-Tone Display H1 */}
            <h1 className="font-display text-[clamp(36px,4.6vw,66px)] leading-[1.03] tracking-[-0.02em] text-[#1c1f1e]">
              Exhibition Stall Design in 3D,
              <span className="block text-[#16a765]">
                From a Photo or a Few Words
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-6 max-w-[680px] mx-auto text-[clamp(16px,1.25vw,18px)] leading-[1.52] tracking-[-0.015em] text-[#71717b]">
              Upload a stall photo or describe your booth. AMKP Exhibition transforms
              your ideas into editable 3D exhibition stalls with realistic renders,
              videos and fabrication-ready files.
            </p>

            {/* Primary & Secondary Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Link to="/studio" className="btn-primary h-[46px] px-6 text-[15.5px]">
                Design Your Stall Free
                <ArrowRight size={16} />
              </Link>
              <button
                type="button"
                onClick={onOpenDemo}
                className="btn-glass h-[46px] px-6 text-[15.5px]"
              >
                Book a Free Demo
              </button>
            </div>

            {/* Microcopy */}
            <p className="mt-4 text-[13px] text-[#8a908d]">
              Free credits to start. Works in your browser, on desktop and phone.
            </p>

            {/* 4 Pill Chips */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {['Photo to 3D', 'Prompt to 3D', 'Edit every part', '160+ ready event layouts'].map(
                (chip) => (
                  <span
                    key={chip}
                    className="h-[30px] px-3.5 rounded-full border border-[#e3e6e4] bg-white text-[13px] text-[#5f6563] inline-flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#16a765]" aria-hidden="true" />
                    {chip}
                  </span>
                )
              )}
            </div>
          </div>

          {/* ── Hero Interactive 3D Stage ── */}
          <div
            className="relative max-w-[1220px] mx-auto mt-12 md:mt-16"
            onMouseEnter={() => setHeroPaused(true)}
            onMouseLeave={() => setHeroPaused(false)}
          >
            <div className="hero-glow" aria-hidden="true" />

            <div className="hero-frame">
              <div className="hero-frame-inner relative aspect-[16/10] sm:aspect-[16/9] max-h-[640px] w-full">
                {/* Main Stage Content */}
                {heroViewMode === 'render' ? (
                  <img
                    key={activeHero.id}
                    src={activeHero.image}
                    alt={`AMKP Exhibition 3D visualization — ${activeHero.label}`}
                    className="w-full h-full object-cover transition-opacity duration-500"
                  />
                ) : (
                  <div className="w-full h-full bg-[#16181c]">
                    <Booth3DViewer
                      config={{
                        kind: 'island',
                        width: 10,
                        depth: 8,
                        finish: 'oak',
                        lighting: 'hall',
                        showGrid: true,
                        showShadows: true,
                        showHalo: true,
                        autoRotate: true,
                      }}
                    />
                  </div>
                )}

                {/* Subtle dark vignette for glass overlay contrast */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      heroViewMode === 'render'
                        ? 'linear-gradient(180deg, rgba(7,8,8,0.18) 0%, transparent 32%, transparent 65%, rgba(7,8,8,0.34) 100%)'
                        : 'none',
                  }}
                />

                {/* Top Center Mode Switcher Pill */}
                <div className="absolute top-3.5 left-1/2 -translate-x-1/2 z-20 inline-flex items-center p-1 rounded-full bg-[#141614]/85 backdrop-blur-md border border-white/15 shadow-lg">
                  <button
                    type="button"
                    onClick={() => setHeroViewMode('render')}
                    className={`px-3 py-1 rounded-full text-[12px] font-medium transition-colors cursor-pointer ${
                      heroViewMode === 'render'
                        ? 'bg-[#16a765] text-white'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    AI Render Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeroViewMode('interactive')}
                    className={`px-3 py-1 rounded-full text-[12px] font-medium transition-colors cursor-pointer ${
                      heroViewMode === 'interactive'
                        ? 'bg-[#16a765] text-white'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    Interactive 3D Orbit
                  </button>
                </div>

                {/* Floating Left Dark Glass Card: Brief (Parsed) + Zones */}
                <div className="hidden md:block absolute left-4 lg:left-6 top-6 w-[235px] lg:w-[258px] bg-[#141614]/88 backdrop-blur-md border border-white/14 rounded-xl p-3.5 text-white shadow-2xl z-10">
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="font-mono-label text-[11px] uppercase text-white/60">
                      Brief (Parsed)
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10.5px] font-medium text-[#3ed68e]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#3ed68e]" />
                      Live
                    </span>
                  </div>
                  <div className="space-y-1.5 text-[12px]">
                    <div className="flex justify-between gap-2">
                      <span className="text-white/55">Stall</span>
                      <span className="font-medium text-right">{activeHero.stall}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-white/55">Open sides</span>
                      <span className="font-medium">{activeHero.openSides}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-white/55">Location</span>
                      <span className="font-medium">{activeHero.location}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-white/55">Style</span>
                      <span className="font-medium text-[#3ed68e] text-right">
                        {activeHero.style}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-white/12">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono-label text-[10.5px] uppercase text-white/60">
                        Zones (Area)
                      </span>
                      <span className="text-[11px] text-white/55">100% mapped</span>
                    </div>
                    <div className="space-y-1.5">
                      {activeHero.zones.map((z) => (
                        <div key={z.label} className="text-[11.5px]">
                          <div className="flex justify-between text-white/85 mb-0.5">
                            <span>{z.label}</span>
                            <span className="font-mono-label text-white/60">{z.area}</span>
                          </div>
                          <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all duration-500"
                              style={{ width: z.pct, backgroundColor: z.color }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Floating Option Pins */}
                {heroViewMode === 'render' && (
                  <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 bottom-5 z-10 items-center gap-2.5">
                    {HERO_OPTIONS.map((opt, idx) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setHeroOptionIdx(idx)}
                        className={`px-3 py-1.5 rounded-full text-[12px] font-medium backdrop-blur-md border transition-all cursor-pointer ${
                          idx === heroOptionIdx
                            ? 'bg-[#16a765] text-white border-[#3ed68e]/60 shadow-lg scale-[1.03]'
                            : 'bg-[#141614]/80 text-white/80 border-white/15 hover:bg-[#141614]'
                        } ${idx === 0 ? 'float-pin' : idx === 1 ? 'float-pin-delay' : 'float-pin-delay-2'}`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}

                {/* Floating Right Dark Glass Card: Concepts */}
                <div className="hidden md:block absolute right-4 lg:right-6 top-6 w-[235px] lg:w-[258px] bg-[#141614]/88 backdrop-blur-md border border-white/14 rounded-xl p-3.5 text-white shadow-2xl z-10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono-label text-[11px] uppercase text-white/60">
                      Concepts
                    </span>
                    <span className="text-[11px] text-[#3ed68e]">3 generated · 28 s</span>
                  </div>
                  <div className="space-y-1.5 mb-3">
                    {HERO_OPTIONS.map((opt, idx) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setHeroViewMode('render');
                          setHeroOptionIdx(idx);
                        }}
                        className={`w-full text-left px-2.5 py-2 rounded-lg border text-[12px] flex items-center justify-between transition-colors cursor-pointer ${
                          idx === heroOptionIdx
                            ? 'bg-[#16a765]/22 border-[#16a765] text-white'
                            : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {idx === heroOptionIdx && <Check size={13} className="text-[#3ed68e]" />}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-1.5 pt-2.5 border-t border-white/12 text-[11.5px]">
                    {[
                      '4K still · Front aisle',
                      '4K still · Corner view',
                      '3D walkthrough link',
                    ].map((row) => (
                      <div key={row} className="flex items-center justify-between text-white/80">
                        <span>{row}</span>
                        <span className="text-[#3ed68e] font-mono-label text-[10.5px]">Ready</span>
                      </div>
                    ))}
                  </div>

                  <Link
                    to="/studio"
                    className="btn-primary w-full h-9 text-[12.5px] mt-3.5 rounded-lg"
                  >
                    Open &amp; Export
                  </Link>
                </div>

                {/* Mobile indicator caption */}
                <div className="md:hidden absolute bottom-3 left-3 right-3 flex items-center justify-between bg-[#141614]/85 backdrop-blur-md border border-white/15 rounded-lg px-3 py-2 text-white text-[12px]">
                  <span>{activeHero.stall}</span>
                  <span className="text-[#3ed68e] font-medium">3 concepts ready</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Client Marquee ── */}
      <section className="py-8 border-b border-[#e3e6e4] bg-white overflow-hidden">
        <div className="home-container">
          <div className="marquee-wrap overflow-hidden">
            <div className="marquee-track items-center gap-12">
              {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, idx) => (
                <span
                  key={`${logo}-${idx}`}
                  className="text-[13px] font-semibold tracking-[0.16em] text-[#8a908d] whitespace-nowrap select-none"
                >
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          2. HOW IT WORKS
          ═══════════════════════════════════════════════════════════ */}
      <section id="how-it-works" className="py-[var(--home-section-gap)] border-b border-[#e3e6e4]">
        <div className="home-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 font-mono-label text-[13px] uppercase text-[#1c1f1e] mb-4">
                <span className="w-[8px] h-[8px] bg-[#16a765] inline-block" aria-hidden="true" />
                How It Works
              </div>
              <h2 className="font-display text-[clamp(30px,3.66vw,52px)] leading-[1.06] text-[#1c1f1e]">
                Trade show booth design
                <span className="block text-[#71717b]">in three steps</span>
              </h2>
              <p className="mt-4 max-w-[540px] text-[clamp(15.5px,1.2vw,18px)] text-[#5f6563] leading-relaxed">
                Go from a rough idea or reference stall photo to an editable 3D
                exhibition booth ready for sign-off and fabrication.
              </p>
            </div>
            <Link to="/studio" className="btn-primary h-10 px-5 text-[14px] self-start md:self-auto shrink-0">
              Explore Studio
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-[27px]">
            {/* Step 1 */}
            <article className="bg-[#f2f1ec] rounded-[18px] p-6 border border-[#e2dfd8] flex flex-col justify-between min-h-[410px] hover:-translate-y-1 transition-transform duration-300">
              <div>
                <div className="inline-flex items-center gap-2 font-mono-label text-[12px] uppercase text-[#1c1f1e] mb-3">
                  <span className="eyebrow-tri text-[#c9a227]" aria-hidden="true" />
                  Step 1
                </div>
                <h3 className="font-display text-[23px] leading-snug text-[#1c1f1e]">
                  Show Us Your Idea
                </h3>
                <p className="mt-2 text-[14.5px] text-[#5f6563] leading-relaxed">
                  Upload a reference image or enter a text description with your
                  booth size and open sides.
                </p>
              </div>

              {/* Interactive Mini Brief Card */}
              <div className="mt-6 bg-white rounded-xl border border-[#e2dfd8] p-4 shadow-sm space-y-3">
                <div>
                  <span className="block font-mono-label text-[10.5px] uppercase text-[#8a908d] mb-1.5">
                    Stall size
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(['3×3', '6×3', 'Custom'] as const).map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setStepSize(sz)}
                        className={`h-8 rounded-md text-[12.5px] font-medium border transition-colors cursor-pointer ${
                          stepSize === sz
                            ? 'bg-[#ebf7f1] border-[#16a765] text-[#1f6a4a]'
                            : 'border-[#e3e6e4] text-[#5f6563] hover:bg-[#f2f3f2]'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block font-mono-label text-[10.5px] uppercase text-[#8a908d] mb-1.5">
                    Open sides
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(['1', '2', '3'] as const).map((sd) => (
                      <button
                        key={sd}
                        type="button"
                        onClick={() => setStepSides(sd)}
                        className={`h-8 rounded-md text-[12.5px] font-medium border transition-colors cursor-pointer ${
                          stepSides === sd
                            ? 'bg-[#ebf7f1] border-[#16a765] text-[#1f6a4a]'
                            : 'border-[#e3e6e4] text-[#5f6563] hover:bg-[#f2f3f2]'
                        }`}
                      >
                        {sd} open
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-lg bg-[#fbfcfb] border border-dashed border-[#cdebdb] px-3 py-2.5 flex items-center gap-2 text-[12px] text-[#5f6563]">
                  <Upload size={14} className="text-[#16a765] shrink-0" />
                  <span>Drop booth photo or type your brief…</span>
                </div>
              </div>
            </article>

            {/* Step 2 */}
            <article className="bg-[#f2f1ec] rounded-[18px] p-6 border border-[#e2dfd8] flex flex-col justify-between min-h-[410px] hover:-translate-y-1 transition-transform duration-300">
              <div>
                <div className="inline-flex items-center gap-2 font-mono-label text-[12px] uppercase text-[#1c1f1e] mb-3">
                  <span className="eyebrow-tri text-[#1fa9dc]" aria-hidden="true" />
                  Step 2
                </div>
                <h3 className="font-display text-[23px] leading-snug text-[#1c1f1e]">
                  Pick a Concept
                </h3>
                <p className="mt-2 text-[14.5px] text-[#5f6563] leading-relaxed">
                  Generate multiple AI exhibition stall concepts in seconds and
                  compare styles side by side.
                </p>
              </div>

              <div className="mt-6 bg-white rounded-xl border border-[#e2dfd8] overflow-hidden shadow-sm">
                <div className="px-3 py-2 border-b border-[#e3e6e4] flex items-center justify-between text-[11.5px] font-mono-label">
                  <span className="text-[#1c1f1e]">
                    {stepConceptCount} concepts generated
                  </span>
                  <span className="text-[#16a765]">11 s</span>
                </div>
                <div className="relative aspect-[4/3] bg-[#f2f1ec]">
                  <img
                    src={
                      stepConceptCount === 1
                        ? '/images/stall-island.jpg'
                        : stepConceptCount === 2
                        ? '/images/stall-peninsula.jpg'
                        : '/images/stall-inline.jpg'
                    }
                    alt="AI generated exhibition stall concept"
                    className="w-full h-full object-cover transition-opacity duration-300"
                  />
                  <span className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-full bg-[#141614]/88 text-white text-[11px] font-medium backdrop-blur-sm">
                    0{stepConceptCount} · Warm oak
                  </span>
                </div>
              </div>
            </article>

            {/* Step 3 */}
            <article className="bg-[#f2f1ec] rounded-[18px] p-6 border border-[#e2dfd8] flex flex-col justify-between min-h-[410px] hover:-translate-y-1 transition-transform duration-300">
              <div>
                <div className="inline-flex items-center gap-2 font-mono-label text-[12px] uppercase text-[#1c1f1e] mb-3">
                  <span className="eyebrow-tri text-[#16a765]" aria-hidden="true" />
                  Step 3
                </div>
                <h3 className="font-display text-[23px] leading-snug text-[#1c1f1e]">
                  Edit It and Take It to the Build
                </h3>
                <p className="mt-2 text-[14.5px] text-[#5f6563] leading-relaxed">
                  Customize your stall in real size and download 3D renders,
                  walkthrough links, and design files.
                </p>
              </div>

              <div className="mt-6 bg-white rounded-xl border border-[#e2dfd8] overflow-hidden shadow-sm">
                <div className="relative aspect-[4/3] bg-[#f2f1ec]">
                  <img
                    src="/images/stall-corner.jpg"
                    alt="Editable 3D booth ready for fabrication"
                    className="w-full h-full object-cover"
                  />
                  {/* Collaboration pill */}
                  <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 bg-white/95 backdrop-blur-sm border border-[#e3e6e4] rounded-full pl-1 pr-2.5 py-1 shadow-sm">
                    <span className="w-5 h-5 rounded-full bg-[#ebf7f1] text-[#1f6a4a] text-[10px] font-semibold inline-flex items-center justify-center">
                      PM
                    </span>
                    <span className="text-[11px] font-medium text-[#1c1f1e]">
                      Priya · Approved
                    </span>
                  </div>
                </div>
                <div className="px-3 py-2 border-t border-[#e3e6e4] flex items-center justify-between text-[11.5px]">
                  <span className="text-[#5f6563]">4K renders + CAD spec</span>
                  <Link to="/studio" className="text-[#16a765] font-medium hover:underline">
                    Export →
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          3. FEATURES (4 ALTERNATING ROWS)
          ═══════════════════════════════════════════════════════════ */}
      <section id="features" className="py-[var(--home-section-gap)] border-b border-[#e3e6e4]">
        <div className="home-container">
          {/* Split Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-16">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 font-mono-label text-[13px] uppercase text-[#1c1f1e] mb-4">
                <span className="eyebrow-tri text-[#16a765]" aria-hidden="true" />
                Features
              </div>
              <h2 className="font-display text-[clamp(30px,3.4vw,48px)] leading-[1.05] text-[#1c1f1e]">
                3D stall design you can actually edit
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-[16px] text-[#5f6563] leading-relaxed mb-3">
                Unlike static image generators, every AMKP Exhibition booth is
                structured in real 3D space—so dimensions, lighting, and parts
                are ready for real fabrication.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#16a765] hover:text-[#12935a]"
              >
                Learn more <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="space-y-20 md:space-y-28">
            {/* Feature 1: Custom Stall */}
            <div id="custom-stall" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-5 order-2 lg:order-1">
                <span className="inline-flex items-center gap-2 font-mono-label text-[12px] uppercase text-[#1f6a4a] bg-[#ebf7f1] px-2.5 py-1 rounded-full mb-4">
                  Custom Stall
                </span>
                <h3 className="font-display text-[clamp(28px,3vw,44px)] leading-[1.04] text-[#1c1f1e]">
                  Real size from the start
                </h3>
                <p className="mt-4 text-[clamp(16px,1.25vw,19px)] leading-[1.6] text-[#5f6563]">
                  Build real-size 3D exhibition booths with accurate widths,
                  heights, aisle clearances, LED screens, counters, and lounge
                  furniture. Drag to orbit, toggle shadows, and inspect every
                  angle directly in the browser.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {['Walls & frames', 'LED walls', 'Lighting & shadows', 'Export-ready'].map((t) => (
                    <span key={t} className="px-3 py-1 rounded-full bg-[#f2f3f2] text-[12.5px] text-[#5f6563]">
                      {t}
                    </span>
                  ))}
                </div>
                <Link to="/studio" className="btn-primary h-10 px-5 text-[14px] mt-7">
                  Launch Custom Stall Editor
                  <ArrowRight size={15} />
                </Link>
              </div>

              <div className="lg:col-span-7 order-1 lg:order-2">
                <div className="bg-[#f2f1ec] rounded-[20px] p-4 sm:p-6 border border-[#e2dfd8]">
                  <div className="rounded-xl overflow-hidden border border-[#2a2e36] shadow-2xl bg-[#16181c] flex flex-col sm:flex-row min-h-[380px] min-w-0">
                    {/* White Left Parts Sidebar */}
                    <div className="sm:w-[178px] bg-white p-3.5 border-b sm:border-b-0 sm:border-r border-[#e3e6e4] shrink-0">
                      <div className="text-[11px] font-mono-label uppercase text-[#8a908d] mb-2">
                        Parts Library
                      </div>
                      <div className="flex sm:flex-col gap-1 overflow-x-auto no-scrollbar">
                        {STUDIO_PARTS.map((p) => (
                          <button
                            key={p.label}
                            type="button"
                            onClick={() => setActivePartTab(p.label)}
                            className={`px-2.5 py-1.5 rounded-md text-left text-[12.5px] flex items-center justify-between gap-2 whitespace-nowrap cursor-pointer transition-colors ${
                              activePartTab === p.label
                                ? 'bg-[#ebf7f1] text-[#1f6a4a] font-medium'
                                : 'text-[#5f6563] hover:bg-[#f2f3f2]'
                            }`}
                          >
                            <span>{p.label}</span>
                            <span className="text-[11px] opacity-65">{p.count}</span>
                          </button>
                        ))}
                      </div>
                      <div className="hidden sm:block mt-4 pt-3 border-t border-[#e3e6e4] text-[11.5px] text-[#5f6563]">
                        <div className="font-medium text-[#1c1f1e] mb-1">Picked for this stall · 6</div>
                        <p className="leading-snug text-[#8a908d]">Oak fascia, curved counter, 4K LED wall, lounge, 2 planters.</p>
                      </div>
                    </div>

                    {/* Dark 3D Viewport */}
                    <div className="flex-1 min-w-0 relative overflow-hidden min-h-[300px] sm:min-h-[360px]">
                      {/* Viewport Toolbar */}
                      <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center gap-0.5 bg-[#1b1d22]/90 border border-white/10 rounded-lg p-1 text-[11px] text-white/80 shrink-0">
                          <button
                            type="button"
                            onClick={() => setPreviewGrid((g) => !g)}
                            className={`px-2 py-1 rounded inline-flex items-center gap-1 cursor-pointer ${
                              previewGrid ? 'bg-[#16a765] text-white' : 'hover:bg-white/10'
                            }`}
                          >
                            <Grid3X3 size={12} /> Grid
                          </button>
                          <button
                            type="button"
                            onClick={() => setPreviewShadows((s) => !s)}
                            className={`px-2 py-1 rounded inline-flex items-center gap-1 cursor-pointer ${
                              previewShadows ? 'bg-[#16a765] text-white' : 'hover:bg-white/10'
                            }`}
                          >
                            <Sun size={12} /> Shadows
                          </button>
                        </div>

                        <div className="inline-flex items-center bg-[#1b1d22]/90 border border-white/10 rounded-lg p-1 text-[11px] text-white/75 shrink-0">
                          {(['Std', 'HD', '4K'] as const).map((q) => (
                            <button
                              key={q}
                              type="button"
                              onClick={() => setPreviewQuality(q)}
                              className={`px-2 py-0.5 rounded cursor-pointer ${
                                previewQuality === q ? 'bg-white text-[#1c1f1e] font-medium' : 'hover:text-white'
                              }`}
                            >
                              {q}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="absolute inset-0">
                        <Booth3DViewer
                          config={{
                            kind: 'corner',
                            width: 6,
                            depth: 4,
                            finish: 'oak',
                            lighting: 'hall',
                            showGrid: previewGrid,
                            showShadows: previewShadows,
                            autoRotate: true,
                          }}
                        />
                      </div>

                      {/* Bottom Floating Tool Dock */}
                      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-0.5 bg-[#1b1d22]/92 border border-white/12 rounded-full p-1 shadow-xl">
                        {[
                          { id: 'Scale' as const, icon: Move },
                          { id: 'Draw' as const, icon: PenTool },
                          { id: 'Select' as const, icon: Layers },
                          { id: 'Paint' as const, icon: Paintbrush },
                        ].map((tool) => {
                          const Icon = tool.icon;
                          return (
                            <button
                              key={tool.id}
                              type="button"
                              onClick={() => setActiveDock(tool.id)}
                              className={`px-2.5 py-1 rounded-full text-[11px] inline-flex items-center gap-1 cursor-pointer transition-colors ${
                                activeDock === tool.id
                                  ? 'bg-[#16a765] text-white'
                                  : 'text-white/75 hover:text-white'
                              }`}
                            >
                              <Icon size={12} />
                              {tool.id}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Feature 2: Image to 3D */}
            <div id="image-to-3d" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <div className="bg-[#f2f1ec] rounded-[20px] p-5 sm:p-8 border border-[#e2dfd8]">
                  <div className="max-w-[560px] mx-auto bg-white rounded-xl border border-[#e2dfd8] overflow-hidden shadow-lg">
                    <div className="px-4 py-2.5 border-b border-[#e3e6e4] flex items-center justify-between text-[12px]">
                      <span className="font-mono-label text-[#5f6563]">
                        booth-ref.jpg · 2.4 MB
                      </span>
                      <div className="inline-flex rounded-md bg-[#f2f3f2] p-0.5 text-[11.5px]">
                        <button
                          type="button"
                          onClick={() => setScanResultView('scan')}
                          className={`px-2.5 py-1 rounded cursor-pointer ${
                            scanResultView === 'scan'
                              ? 'bg-white text-[#1c1f1e] font-medium shadow-xs'
                              : 'text-[#5f6563]'
                          }`}
                        >
                          Scanning Photo
                        </button>
                        <button
                          type="button"
                          onClick={() => setScanResultView('3d')}
                          className={`px-2.5 py-1 rounded cursor-pointer ${
                            scanResultView === '3d'
                              ? 'bg-[#16a765] text-white font-medium'
                              : 'text-[#5f6563]'
                          }`}
                        >
                          Editable 3D
                        </button>
                      </div>
                    </div>

                    <div className="relative aspect-[4/3] overflow-hidden bg-[#141614]">
                      {scanResultView === 'scan' ? (
                        <>
                          <img
                            src="/images/booth-ref-photo.jpg"
                            alt="Reference exhibition stall photo being scanned into 3D"
                            className="w-full h-full object-cover"
                          />
                          <div className="scan-beam" aria-hidden="true" />
                          <div className="absolute bottom-3 left-3 bg-[#141614]/88 text-white px-3 py-1.5 rounded-full text-[11.5px] font-mono-label inline-flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-[#3ed68e] animate-pulse" />
                            Detecting walls, slats, fascia &amp; counter…
                          </div>
                        </>
                      ) : (
                        <Booth3DViewer
                          config={{
                            kind: 'inline',
                            width: 6,
                            depth: 3,
                            finish: 'walnut',
                            lighting: 'hall',
                            autoRotate: true,
                          }}
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-2 font-mono-label text-[12px] uppercase text-[#8a5a12] bg-[#fff8ec] border border-[#f1d9ae] px-2.5 py-1 rounded-full mb-4">
                  Image to 3D
                </span>
                <h3 className="font-display text-[clamp(28px,3vw,44px)] leading-[1.04] text-[#1c1f1e]">
                  Your favourite stall, in 3D
                </h3>
                <p className="mt-4 text-[clamp(16px,1.25vw,19px)] leading-[1.6] text-[#5f6563]">
                  Have a reference booth photo from a past expo or pitch deck?
                  Upload it and AMKP Exhibition maps its structure, lighting,
                  counters, and displays into an editable 3D model scaled to
                  your exact floor space.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {['JPG / PNG upload', 'Auto-scale proportions', 'Swap brand colors'].map((t) => (
                    <span key={t} className="px-3 py-1 rounded-full bg-[#f2f3f2] text-[12.5px] text-[#5f6563]">
                      {t}
                    </span>
                  ))}
                </div>
                <Link to="/studio?mode=image" className="btn-primary h-10 px-5 text-[14px] mt-7">
                  Try Image to 3D
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            {/* Feature 3: Prompt to 3D */}
            <div id="prompt-to-3d" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-5 order-2 lg:order-1">
                <span className="inline-flex items-center gap-2 font-mono-label text-[12px] uppercase text-[#0e6b91] bg-[#edf8fc] border border-[#cbeaf7] px-2.5 py-1 rounded-full mb-4">
                  Prompt to 3D
                </span>
                <h3 className="font-display text-[clamp(28px,3vw,44px)] leading-[1.04] text-[#1c1f1e]">
                  Describe it in plain words
                </h3>
                <p className="mt-4 text-[clamp(16px,1.25vw,19px)] leading-[1.6] text-[#5f6563]">
                  Skip the blank canvas. Type your stall size, open sides, wood
                  finish, lounge, demo pods, and hanging sign—and AMKP Exhibition
                  generates buildable 3D stall concepts in seconds.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {PROMPT_SAMPLES.map((s, idx) => (
                    <button
                      key={s.tag}
                      type="button"
                      onClick={() => setPromptIdx(idx)}
                      className={`px-3 py-1.5 rounded-full text-[12.5px] border transition-colors cursor-pointer ${
                        promptIdx === idx
                          ? 'bg-[#ebf7f1] border-[#16a765] text-[#1f6a4a] font-medium'
                          : 'border-[#e3e6e4] text-[#5f6563] hover:bg-[#f2f3f2]'
                      }`}
                    >
                      {s.tag}
                    </button>
                  ))}
                </div>
                <Link to="/studio?mode=prompt" className="btn-primary h-10 px-5 text-[14px] mt-7">
                  Try Prompt to 3D
                  <ArrowRight size={15} />
                </Link>
              </div>

              <div className="lg:col-span-7 order-1 lg:order-2">
                <div className="bg-[#f2f1ec] rounded-[20px] p-5 sm:p-8 border border-[#e2dfd8] space-y-4">
                  {/* Live Typing Prompt Bar */}
                  <div className="bg-white rounded-xl border border-[#e2dfd8] p-3 shadow-sm flex items-center gap-3">
                    <Sparkles size={18} className="text-[#16a765] shrink-0" />
                    <div className="flex-1 text-[13.5px] sm:text-[14.5px] text-[#1c1f1e] min-h-[24px] leading-snug">
                      {typedText}
                      <span className="inline-block w-[2px] h-4 bg-[#16a765] ml-0.5 align-middle caret-blink" />
                    </div>
                    <button
                      type="button"
                      onClick={() => setPromptIdx((i) => (i + 1) % PROMPT_SAMPLES.length)}
                      className="w-8 h-8 rounded-lg bg-[#16a765] hover:bg-[#12935a] text-white inline-flex items-center justify-center shrink-0 cursor-pointer"
                      aria-label="Generate next concept"
                    >
                      <ArrowUp size={16} />
                    </button>
                  </div>

                  {/* Generated 3D Concept Card */}
                  <div className="relative rounded-xl overflow-hidden border border-[#e2dfd8] bg-white shadow-md aspect-[4/3]">
                    <img
                      key={activePrompt.image}
                      src={activePrompt.image}
                      alt={activePrompt.prompt}
                      className="w-full h-full object-cover transition-opacity duration-300"
                    />
                    <div className="absolute top-3 left-3 bg-[#141614]/88 text-white px-3 py-1 rounded-full text-[11.5px] font-mono-label">
                      {activePrompt.tag} · Generated
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Feature 4: Events */}
            <div id="events" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <div className="bg-[#f2f1ec] rounded-[20px] p-4 sm:p-6 border border-[#e2dfd8]">
                  <div className="bg-white rounded-xl border border-[#e2dfd8] overflow-hidden shadow-lg">
                    <div className="px-4 py-2.5 border-b border-[#e3e6e4] flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-[12.5px] font-medium text-[#1c1f1e]">
                        <span className="w-2 h-2 rounded-full bg-[#16a765]" />
                        {EVENT_PRESETS[eventPresetIdx].name}
                      </div>
                      <div className="inline-flex rounded-md bg-[#f2f3f2] p-0.5 text-[11.5px]">
                        {(['hall', 'day', 'night'] as LightingMood[]).map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => setEventMood(m)}
                            className={`px-2.5 py-0.5 rounded capitalize cursor-pointer ${
                              eventMood === m
                                ? 'bg-white text-[#1c1f1e] font-medium shadow-xs'
                                : 'text-[#5f6563]'
                            }`}
                          >
                            {m}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="relative aspect-[16/10] overflow-hidden bg-[#141614]">
                      <img
                        src="/images/event-hall-layout.jpg"
                        alt="Full exhibition hall layout created with AMKP Exhibition"
                        className="w-full h-full object-cover transition-all duration-500"
                        style={{
                          filter:
                            eventMood === 'night'
                              ? 'brightness(0.62) contrast(1.18) saturate(1.12)'
                              : eventMood === 'day'
                              ? 'brightness(1.08) contrast(0.96)'
                              : 'none',
                        }}
                      />
                    </div>

                    {/* Event Layout Presets Row */}
                    <div className="p-3 grid grid-cols-2 sm:grid-cols-4 gap-2 bg-[#fbfcfb] border-t border-[#e3e6e4]">
                      {EVENT_PRESETS.map((ev, idx) => (
                        <button
                          key={ev.name}
                          type="button"
                          onClick={() => setEventPresetIdx(idx)}
                          className={`p-2 rounded-lg border text-left transition-colors cursor-pointer ${
                            eventPresetIdx === idx
                              ? 'bg-[#ebf7f1] border-[#16a765]'
                              : 'bg-white border-[#e3e6e4] hover:border-[#d3d7d5]'
                          }`}
                        >
                          <div className="text-[11.5px] font-medium text-[#1c1f1e] truncate">
                            {ev.name}
                          </div>
                          <div className="text-[10.5px] text-[#8a908d] mt-0.5">
                            {ev.dims}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-2 font-mono-label text-[12px] uppercase text-[#4338ca] bg-[#eef2ff] border border-[#dce3fe] px-2.5 py-1 rounded-full mb-4">
                  Events
                </span>
                <h3 className="font-display text-[clamp(28px,3vw,44px)] leading-[1.04] text-[#1c1f1e]">
                  Whole events, not just stalls
                </h3>
                <p className="mt-4 text-[clamp(16px,1.25vw,19px)] leading-[1.6] text-[#5f6563]">
                  Create complete exhibition layouts with multiple stalls,
                  keynote stages, networking lounges, registration desks, and
                  wide aisles. Switch Hall, Day, and Night lighting before
                  venue setup begins.
                </p>
                <Link to="/studio?mode=events" className="btn-primary h-10 px-5 text-[14px] mt-7">
                  Plan an Event Layout
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          4. EXHIBITION STALL TYPES (5-COLUMN GRID)
          ═══════════════════════════════════════════════════════════ */}
      <section id="stall-types" className="py-[var(--home-section-gap)] border-b border-[#e3e6e4]">
        <div className="home-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 font-mono-label text-[13px] uppercase text-[#1c1f1e] mb-4">
                <span className="eyebrow-tri text-[#16a765]" aria-hidden="true" />
                Stall Types
              </div>
              <h2 className="font-display text-[clamp(30px,3.66vw,52px)] leading-[1.06] text-[#1c1f1e]">
                Booth design for every stall type
              </h2>
            </div>
            <Link
              to="/stall-designs"
              className="inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#16a765] hover:text-[#12935a]"
            >
              Browse gallery <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {STALL_TYPES.map((stall) => (
              <Link
                key={stall.slug}
                to={`/booth-types/${stall.slug}`}
                className="group bg-white border border-[#e3e6e4] rounded-[14px] overflow-hidden hover:border-[#1c1f1e] transition-all duration-200 flex flex-col"
              >
                {/* 3D Preview Thumbnail */}
                <div className="relative aspect-[4/3] bg-[#f2f1ec] overflow-hidden">
                  <img
                    src={stall.image}
                    alt={`${stall.name} 3D exhibition stall render`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-white/92 backdrop-blur-sm border border-[#e3e6e4] text-[10.5px] font-mono-label text-[#1c1f1e]">
                    {stall.openSides}
                  </span>
                </div>

                {/* Floor Plan Icon & Copy */}
                <div className="p-4 flex-1 flex flex-col">
                  <div className="mb-3">
                    <StallFloorIcon type={stall.slug} />
                  </div>
                  <h3 className="text-[17px] font-medium text-[#1c1f1e] group-hover:text-[#12935a] transition-colors">
                    {stall.name}
                  </h3>
                  <p className="mt-1 font-mono-label text-[11.5px] text-[#8a908d]">
                    {stall.size}
                  </p>
                  <p className="mt-2 text-[13px] text-[#5f6563] leading-relaxed flex-1">
                    {stall.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          5. WHO IS IT FOR? (4-COLUMN GRID)
          ═══════════════════════════════════════════════════════════ */}
      <section className="py-[var(--home-section-gap)] border-b border-[#e3e6e4]">
        <div className="home-container">
          <div className="inline-flex items-center gap-2 font-mono-label text-[13px] uppercase text-[#1c1f1e] mb-4">
            <span className="eyebrow-tri text-[#c9a227]" aria-hidden="true" />
            Who It Is For
          </div>
          <h2 className="font-display text-[clamp(30px,3.66vw,52px)] leading-[1.06] text-[#1c1f1e] mb-12">
            Made for the people who plan stalls
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Building2,
                title: 'Exhibitors and Brand Teams',
                desc: 'Visualize your booth before paying for expensive revisions. Share clear 3D previews with leadership and lock your expo layout fast.',
              },
              {
                icon: Briefcase,
                title: 'Exhibition Stall Designers and Agencies',
                desc: 'Pitch three distinct 3D concepts on the very first client call instead of spending days modeling initial options.',
              },
              {
                icon: Compass,
                title: 'Freelance Designers',
                desc: 'Run Image to 3D and Prompt to 3D right in your browser, fine-tune materials, and export high-resolution 4K stills anywhere.',
              },
              {
                icon: Hammer,
                title: 'Exhibition Stand Fabricators',
                desc: 'Get real-size footprints, zone breakdowns, and clean visual references so quoting, carpentry, and on-site builds run smoothly.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="pt-5 border-t border-[#1c1f1e]">
                  <Icon size={22} className="text-[#12935a] mb-4" strokeWidth={1.75} />
                  <h3 className="text-[19px] font-medium text-[#1c1f1e] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] text-[#5f6563] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          6. TESTIMONIALS SLIDER
          ═══════════════════════════════════════════════════════════ */}
      <section className="py-[var(--home-section-gap)] border-b border-[#e3e6e4] overflow-hidden">
        <div className="home-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 font-mono-label text-[13px] uppercase text-[#1c1f1e] mb-4">
                <span className="eyebrow-tri text-[#6366f1]" aria-hidden="true" />
                Testimonials
              </div>
              <h2 className="font-display text-[clamp(30px,3.2vw,46px)] leading-[1.06] text-[#1c1f1e] max-w-[700px]">
                Trusted and loved by exhibitors{' '}
                <span className="text-[#71717b]">and enterprises worldwide</span>
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => scrollCarousel(-1)}
                aria-label="Previous testimonials"
                className="w-9 h-9 rounded-lg border border-[#e3e6e4] hover:border-[#1c1f1e] inline-flex items-center justify-center text-[#1c1f1e] transition-colors cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel(1)}
                aria-label="Next testimonials"
                className="w-9 h-9 rounded-lg border border-[#e3e6e4] hover:border-[#1c1f1e] inline-flex items-center justify-center text-[#1c1f1e] transition-colors cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="flex gap-0 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2"
          >
            {TESTIMONIALS.map((t, idx) => (
              <blockquote
                key={t.name}
                className={`snap-start shrink-0 w-[86%] sm:w-[50%] lg:w-[33.333%] flex flex-col justify-between pr-8 ${
                  idx > 0 ? 'pl-8 border-l border-[#e3e6e4]' : ''
                }`}
              >
                <p className="text-[16px] leading-[1.6] text-[#1c1f1e]">
                  “{t.quoteBefore}
                  <mark className="quote-mark">{t.quoteHighlight}</mark>
                  {t.quoteAfter}”
                </p>

                <footer className="mt-8 flex items-center gap-3.5">
                  <div className="w-[46px] h-[46px] rounded-full bg-[#ebf7f1] text-[#1f6a4a] font-medium text-[14px] inline-flex items-center justify-center shrink-0">
                    {t.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[14.5px] font-medium text-[#1c1f1e]">{t.name}</div>
                    <div className="text-[12.5px] text-[#5f6563] truncate">
                      {t.role}, {t.company}
                    </div>
                    <div className="text-[11.5px] font-mono-label text-[#8a908d]">{t.city}</div>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          7. FAQ ACCORDION
          ═══════════════════════════════════════════════════════════ */}
      <section id="faq" className="py-[var(--home-section-gap)] border-b border-[#e3e6e4]">
        <div className="home-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <div className="inline-flex items-center gap-2 font-mono-label text-[13px] uppercase text-[#1c1f1e] mb-4">
                <span className="eyebrow-tri text-[#6366f1]" aria-hidden="true" />
                FAQ
              </div>
              <h2 className="font-display text-[clamp(30px,3.2vw,46px)] leading-[1.06] text-[#1c1f1e]">
                Questions
              </h2>
              <p className="mt-3 text-[15.5px] text-[#5f6563] leading-relaxed">
                Everything you need to know about designing 3D exhibition stalls
                online with AMKP Exhibition.
              </p>
              <Link
                to="/faq"
                className="inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#16a765] hover:text-[#12935a] mt-5"
              >
                See all questions <ArrowRight size={15} />
              </Link>
            </div>

            <div className="lg:col-span-8 border-t border-[#e3e6e4]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="border-b border-[#e3e6e4]">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span className="text-[16.5px] md:text-[18px] font-medium text-[#1c1f1e] group-hover:text-[#12935a] transition-colors">
                        {item.q}
                      </span>
                      <Plus
                        size={20}
                        className={`text-[#5f6563] shrink-0 transition-transform duration-250 ${
                          isOpen ? 'rotate-45 text-[#16a765]' : ''
                        }`}
                      />
                    </button>
                    <div className="faq-panel" data-open={isOpen}>
                      <div className="faq-panel-inner">
                        <p className="pb-5 pr-8 text-[15px] leading-[1.65] text-[#5f6563]">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          8. FINAL SPLIT CTA (MATCHING REFERENCE SCREENSHOT)
          ═══════════════════════════════════════════════════════════ */}
      <section className="py-20 md:py-28 bg-white">
        <div className="home-container">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px_1fr] items-center gap-6 lg:gap-4">
            <h2 className="font-display text-[clamp(34px,4vw,56px)] leading-[0.98] tracking-[-0.03em] text-[#1c1f1e] text-center lg:text-left">
              Your Next Exhibition Stall,
            </h2>

            {/* Center Transparent Live 3D Booth Canvas */}
            <div className="h-[240px] sm:h-[270px] w-full max-w-[360px] mx-auto relative">
              <Booth3DViewer
                config={{
                  kind: 'island',
                  width: 6,
                  depth: 5,
                  finish: 'oak',
                  lighting: 'day',
                  showGrid: false,
                  showShadows: true,
                  showHalo: true,
                  transparent: true,
                  autoRotate: true,
                }}
              />
              <span className="sr-only">Interactive rotating 3D exhibition booth preview</span>
            </div>

            <h2 className="font-display text-[clamp(34px,4vw,56px)] leading-[0.98] tracking-[-0.03em] text-[#1c1f1e] text-center lg:text-right">
              Designed Before You Build It
            </h2>
          </div>

          <div className="mt-10 text-center">
            <p className="text-[16px] text-[#71717b] max-w-[540px] mx-auto">
              Start with a photo or a few words. Turn your imagination into a
              realistic 3D exhibition booth.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link to="/studio" className="btn-primary h-[48px] px-8 text-[16px]">
                Start Designing Now
              </Link>
            </div>
            <p className="mt-4 text-[12.5px] text-[#8a908d] inline-flex items-center gap-4">
              <span className="inline-flex items-center gap-1"><Monitor size={13} /> Works on desktop &amp; mobile</span>
              <span className="inline-flex items-center gap-1"><Wand2 size={13} /> Free credits included</span>
              <span className="inline-flex items-center gap-1"><RotateCcw size={13} /> Drag 3D booth above</span>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};
