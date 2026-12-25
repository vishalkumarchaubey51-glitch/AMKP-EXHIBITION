import React, { useEffect, useState } from 'react';
import { Search, X } from 'lucide-react';
import { BLOG_ARTICLES, type BlogArticle } from '../data/siteData';

const CATEGORIES = ['All', 'Design Guide', 'Strategy', 'Budgeting', 'Product', 'Events', 'Tips'];

export const BlogPage: React.FC = () => {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  useEffect(() => {
    document.title = 'Blog — AMKP Exhibition';
  }, []);

  const filtered = BLOG_ARTICLES.filter((a) => {
    const matchCat = category === 'All' || a.category === category;
    const matchQ =
      a.title.toLowerCase().includes(query.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <main className="bg-white py-14 md:py-20">
      <div className="home-container">
        <div className="max-w-[720px] mb-10">
          <div className="inline-flex items-center gap-2 font-mono-label text-[12px] uppercase text-[#1f6a4a] mb-3">
            <span className="w-2 h-2 bg-[#16a765] inline-block" />
            AMKP Exhibition Blog
          </div>
          <h1 className="font-display text-[clamp(34px,4vw,54px)] leading-[1.06] text-[#1c1f1e]">
            Notes from the show floor.
          </h1>
          <p className="mt-3 text-[16.5px] text-[#5f6563]">
            Guides, budgeting checklists, and AI workflow tips for exhibitors, designers, and fabrication teams.
          </p>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`h-8 px-3.5 rounded-full text-[13px] font-medium border cursor-pointer transition-colors ${
                  category === c
                    ? 'bg-[#1c1f1e] text-white border-[#1c1f1e]'
                    : 'border-[#e3e6e4] text-[#5f6563] hover:border-[#1c1f1e]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-[260px]">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8a908d]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full h-9 pl-9 pr-3 rounded-lg border border-[#e3e6e4] text-[13.5px] focus:outline-none focus:border-[#16a765]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((article) => (
            <button
              key={article.slug}
              type="button"
              onClick={() => setActiveArticle(article)}
              className="text-left group bg-white rounded-2xl border border-[#e3e6e4] overflow-hidden hover:border-[#1c1f1e] transition-all flex flex-col cursor-pointer"
            >
              <div className="p-3" style={{ background: article.tint }}>
                <div className="aspect-[16/10] rounded-xl overflow-hidden bg-white">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center justify-between text-[11.5px] font-mono-label text-[#8a908d] mb-2">
                  <span className="text-[#16a765]">{article.category}</span>
                  <span>{article.readTime}</span>
                </div>
                <h2 className="text-[18.5px] font-medium text-[#1c1f1e] leading-snug group-hover:text-[#12935a] transition-colors">
                  {article.title}
                </h2>
                <p className="mt-2.5 text-[14px] text-[#5f6563] leading-relaxed flex-1">
                  {article.excerpt}
                </p>
                <div className="mt-4 text-[12px] text-[#8a908d]">{article.date}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Article Reader Modal */}
        {activeArticle && (
          <div
            className="fixed inset-0 z-[100] bg-[#070808]/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setActiveArticle(null)}
          >
            <article
              className="bg-white rounded-2xl max-w-[680px] w-full max-h-[88vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[16/9] bg-[#f2f1ec]">
                <img src={activeArticle.image} alt={activeArticle.title} className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/95 border border-[#e3e6e4] inline-flex items-center justify-center text-[#1c1f1e] cursor-pointer"
                  aria-label="Close article"
                >
                  <X size={17} />
                </button>
              </div>
              <div className="p-6 sm:p-8">
                <div className="text-[12px] font-mono-label text-[#16a765] uppercase mb-2">
                  {activeArticle.category} · {activeArticle.readTime} · {activeArticle.date}
                </div>
                <h2 className="font-display text-[28px] sm:text-[34px] leading-tight text-[#1c1f1e]">
                  {activeArticle.title}
                </h2>
                <div className="mt-5 space-y-4 text-[15.5px] leading-[1.7] text-[#5f6563]">
                  {activeArticle.content.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>
            </article>
          </div>
        )}
      </div>
    </main>
  );
};
