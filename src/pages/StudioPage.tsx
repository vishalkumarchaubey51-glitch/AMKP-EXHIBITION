import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Camera,
  CheckCircle2,
  Download,
  FileJson,
  Grid3X3,
  Image as ImageIcon,
  LayoutGrid,
  RotateCw,
  Sparkles,
  Sun,
  Upload,
  Box,
} from 'lucide-react';
import {
  Booth3DViewer,
  type BoothConfig,
  type BoothFinish,
  type BoothKind,
  type LightingMood,
} from '../components/Booth3DViewer';

type StudioMode = 'custom' | 'prompt' | 'image' | 'events';

const BOOTH_KINDS: { id: BoothKind; label: string; w: number; d: number }[] = [
  { id: 'inline', label: 'Inline (1 open)', w: 6, d: 3 },
  { id: 'corner', label: 'Corner (2 open)', w: 6, d: 4 },
  { id: 'peninsula', label: 'Peninsula (3 open)', w: 8, d: 6 },
  { id: 'island', label: 'Island (4 open)', w: 10, d: 8 },
  { id: 'kiosk', label: 'Kiosk / Pop-up', w: 3, d: 3 },
];

const FINISHES: { id: BoothFinish; label: string; swatch: string }[] = [
  { id: 'oak', label: 'Warm Oak', swatch: '#c8a47b' },
  { id: 'walnut', label: 'Dark Walnut', swatch: '#6e4f38' },
  { id: 'graphite', label: 'Graphite', swatch: '#3b4046' },
  { id: 'emerald', label: 'AMKP Emerald', swatch: '#1a5f46' },
];

export const StudioPage: React.FC = () => {
  const [params] = useSearchParams();
  const initialMode = (params.get('mode') as StudioMode) || 'custom';
  const [mode, setMode] = useState<StudioMode>(
    ['custom', 'prompt', 'image', 'events'].includes(initialMode) ? initialMode : 'custom'
  );

  const [config, setConfig] = useState<BoothConfig>({
    kind: (params.get('type') as BoothKind) || 'island',
    width: 8,
    depth: 6,
    finish: 'oak',
    lighting: 'hall',
    showGrid: true,
    showShadows: true,
    showHalo: true,
    showScreen: true,
    showLounge: true,
    showCounter: true,
    showPlants: true,
    autoRotate: true,
  });

  const [promptInput, setPromptInput] = useState(
    '8×6 peninsula booth in warm oak with overhead halo sign, LED screen and lounge'
  );
  const [uploadedPreview, setUploadedPreview] = useState<string>('/images/booth-ref-photo.jpg');
  const [isScanning, setIsScanning] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const captureRef = useRef<(() => string | null) | null>(null);

  useEffect(() => {
    document.title = '3D Studio — AMKP Exhibition';
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const handlePromptGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const p = promptInput.toLowerCase();
    let kind: BoothKind = config.kind;
    if (p.includes('kiosk') || p.includes('pop')) kind = 'kiosk';
    else if (p.includes('inline')) kind = 'inline';
    else if (p.includes('corner')) kind = 'corner';
    else if (p.includes('peninsula')) kind = 'peninsula';
    else if (p.includes('island')) kind = 'island';

    let finish: BoothFinish = config.finish;
    if (p.includes('walnut') || p.includes('dark wood')) finish = 'walnut';
    else if (p.includes('graphite') || p.includes('black') || p.includes('charcoal')) finish = 'graphite';
    else if (p.includes('emerald') || p.includes('green')) finish = 'emerald';
    else if (p.includes('oak') || p.includes('warm')) finish = 'oak';

    let lighting: LightingMood = config.lighting;
    if (p.includes('night') || p.includes('moody')) lighting = 'night';
    else if (p.includes('day') || p.includes('bright')) lighting = 'day';

    const dimMatch = p.match(/(\d+)\s*[x×]\s*(\d+)/);
    const width = dimMatch ? Math.max(3, Math.min(12, Number(dimMatch[1]))) : BOOTH_KINDS.find((b) => b.id === kind)?.w ?? 8;
    const depth = dimMatch ? Math.max(3, Math.min(10, Number(dimMatch[2]))) : BOOTH_KINDS.find((b) => b.id === kind)?.d ?? 6;

    setConfig((prev) => ({
      ...prev,
      kind,
      width,
      depth,
      finish,
      lighting,
      showHalo: p.includes('halo') || p.includes('hanging') || kind === 'island',
      showLounge: !p.includes('no lounge'),
    }));
    showToast(`Generated ${width}×${depth} m ${kind} stall from prompt`);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedPreview(reader.result);
        setIsScanning(true);
        setTimeout(() => {
          setIsScanning(false);
          setConfig((prev) => ({
            ...prev,
            kind: 'corner',
            width: 6,
            depth: 4,
            finish: 'walnut',
          }));
          showToast('Reference photo converted to editable 3D booth');
        }, 1600);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleExportPng = () => {
    const dataUrl = captureRef.current?.();
    if (!dataUrl) {
      showToast('Viewport still initializing — try again');
      return;
    }
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `amkp-exhibition-${config.kind}-${config.width}x${config.depth}m.png`;
    a.click();
    showToast('Exported 3D render PNG');
  };

  const handleExportJson = () => {
    const payload = {
      generator: 'AMKP Exhibition 3D Studio',
      exportedAt: new Date().toISOString(),
      stallSpec: {
        type: config.kind,
        dimensionsMeters: { width: config.width, depth: config.depth, height: config.kind === 'kiosk' ? 2.6 : 3.2 },
        areaSqm: config.width * config.depth,
        finish: config.finish,
        lightingMood: config.lighting,
        modules: {
          overheadHalo: config.showHalo,
          ledScreen: config.showScreen,
          meetingLounge: config.showLounge,
          receptionCounter: config.showCounter,
          planters: config.showPlants,
        },
        compatibleImports: ['3ds Max', 'Blender', 'SketchUp', 'AutoCAD'],
      },
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `amkp-exhibition-${config.kind}-spec.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Downloaded fabrication-ready JSON spec');
  };

  return (
    <div className="min-h-[calc(100vh-58px)] bg-[#f2f1ec] flex flex-col">
      {/* Top Studio Mode Bar */}
      <div className="bg-white border-b border-[#e3e6e4] px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 bg-[#f2f3f2] p-1 rounded-lg overflow-x-auto no-scrollbar">
          {[
            { id: 'custom' as StudioMode, label: 'Custom Stall', icon: Box },
            { id: 'prompt' as StudioMode, label: 'Prompt to 3D', icon: Sparkles },
            { id: 'image' as StudioMode, label: 'Image to 3D', icon: ImageIcon },
            { id: 'events' as StudioMode, label: 'Events Layout', icon: LayoutGrid },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMode(tab.id)}
                className={`px-3 py-1.5 rounded-md text-[13px] font-medium inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                  mode === tab.id
                    ? 'bg-white text-[#1c1f1e] shadow-xs'
                    : 'text-[#5f6563] hover:text-[#1c1f1e]'
                }`}
              >
                <Icon size={14} className={mode === tab.id ? 'text-[#16a765]' : ''} />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button type="button" onClick={handleExportJson} className="btn-outline h-9 px-3 text-[13px]">
            <FileJson size={15} />
            Export Spec
          </button>
          <button type="button" onClick={handleExportPng} className="btn-primary h-9 px-3.5 text-[13px]">
            <Camera size={15} />
            Export Render
          </button>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[340px_1fr] min-h-[620px]">
        {/* Left Control Sidebar */}
        <aside className="bg-white border-b lg:border-b-0 lg:border-r border-[#e3e6e4] p-5 overflow-y-auto studio-scroll space-y-6">
          {mode === 'prompt' && (
            <form onSubmit={handlePromptGenerate} className="space-y-3 pb-5 border-b border-[#e3e6e4]">
              <label className="block font-mono-label text-[11px] uppercase text-[#1f6a4a]">
                Describe your booth
              </label>
              <textarea
                rows={3}
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                className="w-full p-3 rounded-lg border border-[#e3e6e4] text-[13.5px] focus:outline-none focus:border-[#16a765] resize-none"
                placeholder="e.g. 8x6 peninsula booth in walnut with LED wall and night lighting"
              />
              <button type="submit" className="btn-primary w-full h-9 text-[13px]">
                <Sparkles size={14} /> Generate in 3D
              </button>
            </form>
          )}

          {mode === 'image' && (
            <div className="space-y-3 pb-5 border-b border-[#e3e6e4]">
              <span className="block font-mono-label text-[11px] uppercase text-[#8a5a12]">
                Reference photo input
              </span>
              <div className="relative rounded-lg overflow-hidden border border-[#e3e6e4] aspect-[4/3] bg-[#141614]">
                <img src={uploadedPreview} alt="Reference booth" className="w-full h-full object-cover" />
                {isScanning && <div className="scan-beam" />}
              </div>
              <label className="btn-outline w-full h-9 text-[13px] cursor-pointer">
                <Upload size={14} /> Upload Booth Photo
                <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
              </label>
            </div>
          )}

          {/* Booth Type */}
          <div>
            <h2 className="font-mono-label text-[11px] uppercase text-[#8a908d] mb-2.5">
              Stall Type
            </h2>
            <div className="grid grid-cols-1 gap-1.5">
              {BOOTH_KINDS.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setConfig((prev) => ({ ...prev, kind: b.id, width: b.w, depth: b.d }))}
                  className={`px-3 py-2 rounded-lg border text-left text-[13px] flex items-center justify-between cursor-pointer transition-colors ${
                    config.kind === b.id
                      ? 'bg-[#ebf7f1] border-[#16a765] text-[#1f6a4a] font-medium'
                      : 'border-[#e3e6e4] text-[#5f6563] hover:bg-[#f2f3f2]'
                  }`}
                >
                  <span>{b.label}</span>
                  <span className="font-mono-label text-[11px] opacity-75">
                    {b.w}×{b.d} m
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Dimensions */}
          <div className="space-y-3">
            <h2 className="font-mono-label text-[11px] uppercase text-[#8a908d]">
              Real-Size Dimensions · {config.width * config.depth} m²
            </h2>
            <div>
              <div className="flex justify-between text-[12.5px] mb-1">
                <span>Width</span>
                <span className="font-mono-label">{config.width} m</span>
              </div>
              <input
                type="range"
                min={3}
                max={12}
                step={1}
                value={config.width}
                onChange={(e) => setConfig((p) => ({ ...p, width: Number(e.target.value) }))}
                className="w-full accent-[#16a765]"
              />
            </div>
            <div>
              <div className="flex justify-between text-[12.5px] mb-1">
                <span>Depth</span>
                <span className="font-mono-label">{config.depth} m</span>
              </div>
              <input
                type="range"
                min={3}
                max={10}
                step={1}
                value={config.depth}
                onChange={(e) => setConfig((p) => ({ ...p, depth: Number(e.target.value) }))}
                className="w-full accent-[#16a765]"
              />
            </div>
          </div>

          {/* Material Finish */}
          <div>
            <h2 className="font-mono-label text-[11px] uppercase text-[#8a908d] mb-2.5">
              Material Finish
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {FINISHES.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setConfig((p) => ({ ...p, finish: f.id }))}
                  className={`px-2.5 py-2 rounded-lg border text-[12.5px] flex items-center gap-2 cursor-pointer transition-colors ${
                    config.finish === f.id
                      ? 'border-[#16a765] bg-[#ebf7f1] text-[#1c1f1e] font-medium'
                      : 'border-[#e3e6e4] text-[#5f6563] hover:bg-[#f2f3f2]'
                  }`}
                >
                  <span className="w-3.5 h-3.5 rounded-full shrink-0 border border-black/15" style={{ background: f.swatch }} />
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Modules Toggle */}
          <div>
            <h2 className="font-mono-label text-[11px] uppercase text-[#8a908d] mb-2.5">
              Booth Elements
            </h2>
            <div className="space-y-2 text-[13px]">
              {[
                { key: 'showHalo' as const, label: 'Overhead hanging halo' },
                { key: 'showScreen' as const, label: 'Widescreen LED display' },
                { key: 'showCounter' as const, label: 'Reception counter' },
                { key: 'showLounge' as const, label: 'Meeting lounge' },
                { key: 'showPlants' as const, label: 'Greenery planters' },
              ].map((item) => (
                <label key={item.key} className="flex items-center justify-between cursor-pointer">
                  <span className="text-[#1c1f1e]">{item.label}</span>
                  <input
                    type="checkbox"
                    checked={Boolean(config[item.key])}
                    onChange={(e) => setConfig((p) => ({ ...p, [item.key]: e.target.checked }))}
                    className="w-4 h-4 accent-[#16a765]"
                  />
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Right Interactive 3D Canvas */}
        <section className="relative bg-[#16181c] min-h-[460px] lg:min-h-[620px] flex flex-col">
          {mode === 'events' ? (
            <div className="relative flex-1 bg-[#141614]">
              <img
                src="/images/event-hall-layout.jpg"
                alt="AMKP Exhibition Event Hall Planner"
                className="w-full h-full object-cover transition-all duration-500"
                style={{
                  filter:
                    config.lighting === 'night'
                      ? 'brightness(0.62) contrast(1.18)'
                      : config.lighting === 'day'
                      ? 'brightness(1.08)'
                      : 'none',
                }}
              />
              <div className="absolute top-4 left-4 bg-[#141614]/88 backdrop-blur-md border border-white/15 rounded-xl p-3.5 text-white max-w-[260px]">
                <div className="font-mono-label text-[11px] uppercase text-[#3ed68e] mb-1">
                  Events Masterplan
                </div>
                <div className="text-[14px] font-medium">Hall 100 × 70 ft · 12+ stalls</div>
                <p className="text-[12px] text-white/70 mt-1">
                  Coordinated exhibitor bays, central networking lounge, and keynote stage.
                </p>
              </div>
              <div className="absolute top-4 right-4 inline-flex rounded-lg bg-[#141614]/88 border border-white/15 p-1 text-[12px] text-white/80">
                {(['hall', 'day', 'night'] as LightingMood[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setConfig((p) => ({ ...p, lighting: m }))}
                    className={`px-3 py-1 rounded capitalize cursor-pointer ${
                      config.lighting === m ? 'bg-[#16a765] text-white' : 'hover:text-white'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {/* Top Viewport HUD */}
              <div className="absolute top-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                <div className="pointer-events-auto inline-flex items-center gap-1 bg-[#1b1d22]/90 border border-white/12 rounded-lg p-1 text-[12px] text-white/80 backdrop-blur-md">
                  <button
                    type="button"
                    onClick={() => setConfig((p) => ({ ...p, showGrid: !p.showGrid }))}
                    className={`px-2.5 py-1 rounded inline-flex items-center gap-1.5 cursor-pointer ${
                      config.showGrid ? 'bg-[#16a765] text-white' : 'hover:bg-white/10'
                    }`}
                  >
                    <Grid3X3 size={13} /> Grid
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfig((p) => ({ ...p, showShadows: !p.showShadows }))}
                    className={`px-2.5 py-1 rounded inline-flex items-center gap-1.5 cursor-pointer ${
                      config.showShadows ? 'bg-[#16a765] text-white' : 'hover:bg-white/10'
                    }`}
                  >
                    <Sun size={13} /> Shadows
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfig((p) => ({ ...p, autoRotate: !p.autoRotate }))}
                    className={`px-2.5 py-1 rounded inline-flex items-center gap-1.5 cursor-pointer ${
                      config.autoRotate ? 'bg-[#16a765] text-white' : 'hover:bg-white/10'
                    }`}
                  >
                    <RotateCw size={13} /> Orbit
                  </button>
                </div>

                <div className="pointer-events-auto inline-flex items-center bg-[#1b1d22]/90 border border-white/12 rounded-lg p-1 text-[12px] text-white/80 backdrop-blur-md">
                  {(['hall', 'day', 'night'] as LightingMood[]).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setConfig((p) => ({ ...p, lighting: m }))}
                      className={`px-2.5 py-1 rounded capitalize cursor-pointer ${
                        config.lighting === m ? 'bg-white text-[#1c1f1e] font-medium' : 'hover:text-white'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <div className="absolute inset-0">
                <Booth3DViewer
                  config={config}
                  onCaptureReady={(fn) => {
                    captureRef.current = fn;
                  }}
                />
              </div>

              {/* Bottom Status HUD */}
              <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between gap-2 pointer-events-none">
                <span className="px-3 py-1.5 rounded-full bg-[#141614]/85 border border-white/12 text-white/80 text-[12px] font-mono-label">
                  {config.width}×{config.depth} m · {config.kind.toUpperCase()} · Drag to rotate, scroll to zoom
                </span>
                <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#141614]/85 border border-white/12 text-[#3ed68e] text-[12px]">
                  <Download size={12} /> Ready for PNG / JSON export
                </span>
              </div>
            </>
          )}
        </section>
      </div>

      {/* Toast Feedback */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#141614] text-white border border-[#16a765] rounded-xl px-4 py-3 shadow-2xl inline-flex items-center gap-2.5 text-[13.5px]">
          <CheckCircle2 size={17} className="text-[#3ed68e]" />
          {toast}
        </div>
      )}
    </div>
  );
};
