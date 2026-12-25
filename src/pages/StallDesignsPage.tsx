import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { DESIGN_SHOWCASE } from '../data/siteData';

const FILTERS = ['All', 'Inline', 'Corner', 'Peninsula', 'Island', 'Kiosk'] as const;

export const StallDesignsPage: React.FC = () => {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    document.title = 'Stall Designs Gallery — AMKP Exhibition';
  }, []);

  const filtered = DESIGN_SHOWCASE.filter((item) => {
    const matchesType = filter === 'All' || item.type === filter;
    const matchesQ =
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.industry.toLowerCase().includes(query.toLowerCase()) ||
      item.style.toLowerCase().includes(query.toLowerCase());
    return matchesType && matchesQ;
  });

  return (
    <main className="bg-white py-14 md:py-20">
      <div className="home-container">
        <div className="text-[13px] text-[#8a908d] mb-6">
          <Link to="/" className="hover:text-[#1c1f1e]">Home</Link> / <span className="text-[#1c1f1e]">Stall Designs</span>
        </div>

        <div className="max-w-[740px] mb-10">
          <h1 className="font-serif-editorial text-[clamp(34px,4vw,54px)] leading-[1.08] text-[#1c1f1e]">
            3D exhibition stall designs ready to customize
          </h1>
          <p className="mt-4 text-[16.5px] text-[#5f6563] leading-relaxed">
            Explore real-size Inline, Corner, Peninsula, Island, and Kiosk concepts created with AMKP Exhibition. Open any design directly in the 3D Studio.
          </p>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`h-9 px-4 rounded-full text-[13.5px] font-medium border transition-colors cursor-pointer ${
                  filter === f
                    ? 'bg-[#1c1f1e] text-white border-[#1c1f1e]'
                    : 'bg-white text-[#5f6563] border-[#e3e6e4] hover:border-[#1c1f1e]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-[260px]">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8a908d]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search industry or style..."
              className="w-full h-9 pl-9 pr-3 rounded-lg border border-[#e3e6e4] text-[13.5px] focus:outline-none focus:border-[#16a765]"
            />
          </div>
        </div>

        {/* 3-Column Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="group bg-white rounded-2xl border border-[#e3e6e4] overflow-hidden hover:border-[#1c1f1e] transition-all flex flex-col"
            >
              <div className="relative aspect-[4/3] bg-[#f2f1ec] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/92 backdrop-blur-sm border border-[#e3e6e4] text-[11px] font-mono-label text-[#1c1f1e]">
                  {item.type} · {item.size}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[12px] font-mono-label text-[#16a765] uppercase mb-1">
                    {item.industry}
                  </div>
                  <h2 className="text-[19px] font-medium text-[#1c1f1e]">{item.title}</h2>
                  <p className="mt-1.5 text-[13.5px] text-[#5f6563]">{item.style}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#e3e6e4] flex items-center justify-between text-[13px]">
                  <span className="text-[#5f6563]">
                    Est. build <strong className="text-[#1c1f1e]">{item.estBuildCost}</strong>
                  </span>
                  <Link
                    to={`/studio?type=${item.type.toLowerCase()}`}
                    className="inline-flex items-center gap-1 font-medium text-[#16a765] hover:text-[#12935a]"
                  >
                    Open 3D <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
};
