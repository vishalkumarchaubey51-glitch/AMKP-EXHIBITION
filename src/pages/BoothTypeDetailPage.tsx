import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { STALL_TYPES } from '../data/siteData';
import { Booth3DViewer, type BoothKind } from '../components/Booth3DViewer';
import { StallFloorIcon } from '../components/StallFloorIcon';

export const BoothTypeDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const stall = STALL_TYPES.find((s) => s.slug === slug) || STALL_TYPES[0];
  const [viewMode, setViewMode] = useState<'render' | '3d'>('render');

  useEffect(() => {
    document.title = `${stall.name} Design — AMKP Exhibition`;
  }, [stall.name]);

  const kindMap: Record<string, BoothKind> = {
    'inline-booth': 'inline',
    'corner-booth': 'corner',
    'peninsula-booth': 'peninsula',
    'island-booth': 'island',
    'kiosks-and-pop-ups': 'kiosk',
  };

  return (
    <main className="bg-white py-14 md:py-20">
      <div className="home-container">
        <div className="text-[13px] text-[#8a908d] mb-8">
          <Link to="/" className="hover:text-[#1c1f1e]">Home</Link> /{' '}
          <Link to="/stall-designs" className="hover:text-[#1c1f1e]">Stall Types</Link> /{' '}
          <span className="text-[#1c1f1e]">{stall.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7">
            <div className="bg-[#f2f1ec] rounded-2xl p-4 sm:p-6 border border-[#e2dfd8]">
              <div className="flex justify-end mb-3">
                <div className="inline-flex bg-white border border-[#e3e6e4] rounded-lg p-0.5 text-[12px]">
                  <button
                    type="button"
                    onClick={() => setViewMode('render')}
                    className={`px-3 py-1 rounded cursor-pointer ${
                      viewMode === 'render' ? 'bg-[#1c1f1e] text-white font-medium' : 'text-[#5f6563]'
                    }`}
                  >
                    4K Render
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('3d')}
                    className={`px-3 py-1 rounded cursor-pointer ${
                      viewMode === '3d' ? 'bg-[#16a765] text-white font-medium' : 'text-[#5f6563]'
                    }`}
                  >
                    Interactive 3D
                  </button>
                </div>
              </div>

              <div className="rounded-xl overflow-hidden aspect-[4/3] bg-[#16181c]">
                {viewMode === 'render' ? (
                  <img src={stall.image} alt={stall.name} className="w-full h-full object-cover" />
                ) : (
                  <Booth3DViewer
                    config={{
                      kind: kindMap[stall.slug] || 'island',
                      width: stall.sidesCount === 4 ? 10 : stall.sidesCount === 3 ? 8 : 6,
                      depth: stall.sidesCount === 1 ? 3 : stall.sidesCount === 2 ? 4 : 6,
                      finish: 'oak',
                      lighting: 'hall',
                      autoRotate: true,
                    }}
                  />
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <StallFloorIcon type={stall.slug} />
            <h1 className="mt-4 font-display text-[clamp(32px,3.6vw,48px)] leading-[1.05] text-[#1c1f1e]">
              {stall.name}
            </h1>
            <div className="mt-3 flex flex-wrap gap-2 text-[12.5px] font-mono-label">
              <span className="px-2.5 py-1 rounded-full bg-[#ebf7f1] text-[#1f6a4a]">{stall.size}</span>
              <span className="px-2.5 py-1 rounded-full bg-[#f2f3f2] text-[#5f6563]">{stall.openSides}</span>
              <span className="px-2.5 py-1 rounded-full bg-[#f2f3f2] text-[#5f6563]">{stall.priceRange}</span>
            </div>
            <p className="mt-5 text-[16px] leading-[1.65] text-[#5f6563]">{stall.description}</p>

            <div className="mt-7 pt-6 border-t border-[#e3e6e4]">
              <h2 className="text-[13px] font-mono-label uppercase text-[#8a908d] mb-3">
                Key Features
              </h2>
              <ul className="space-y-2">
                {stall.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-[14.5px] text-[#1c1f1e]">
                    <Check size={16} className="text-[#16a765]" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 pt-6 border-t border-[#e3e6e4]">
              <h2 className="text-[13px] font-mono-label uppercase text-[#8a908d] mb-3">
                Ideal For
              </h2>
              <div className="flex flex-wrap gap-2">
                {stall.idealFor.map((i) => (
                  <span key={i} className="px-3 py-1 rounded-full border border-[#e3e6e4] text-[13px] text-[#5f6563]">
                    {i}
                  </span>
                ))}
              </div>
            </div>

            <Link
              to={`/studio?type=${kindMap[stall.slug] || 'island'}`}
              className="btn-primary h-12 px-6 text-[15px] mt-8 w-full sm:w-auto"
            >
              Customize This {stall.name} in 3D
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};
