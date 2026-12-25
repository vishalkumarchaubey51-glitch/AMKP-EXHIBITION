import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Plus } from 'lucide-react';
import { PRICING_PACKS } from '../data/siteData';

const BILLING_FAQ = [
  {
    q: 'Do AMKP Exhibition credits ever expire?',
    a: 'No. Every credit you purchase stays in your workspace until you use it—ideal for brands exhibiting once a quarter or agencies running seasonal expos.',
  },
  {
    q: 'Can I start for free before buying a pack?',
    a: 'Yes. Every new workspace includes free starter credits to design, edit, and preview your exhibition stall in 3D inside the browser.',
  },
  {
    q: 'What does 1 credit cover?',
    a: 'One credit generates a new AI stall concept from a photo or text prompt, or unlocks a high-resolution 4K render bundle and fabrication export.',
  },
];

export const PricingPage: React.FC = () => {
  const [selectedPack, setSelectedPack] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    document.title = 'Pricing — AMKP Exhibition';
  }, []);

  return (
    <main className="bg-white py-16 md:py-24">
      <div className="home-container">
        <div className="max-w-[720px] mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 font-mono-label text-[12.5px] uppercase text-[#1f6a4a] bg-[#ebf7f1] px-3 py-1 rounded-full mb-5">
            Credits never expire
          </div>
          <h1 className="font-serif-editorial text-[clamp(36px,4.5vw,58px)] leading-[1.06] text-[#1c1f1e]">
            Start free. No lock-in, pay per credit.
          </h1>
          <p className="mt-4 text-[17px] text-[#5f6563] leading-relaxed">
            Pick a credit pack that matches your exhibition calendar. Upgrade,
            pause, or top up anytime with AMKP Exhibition.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-[1160px] mx-auto">
          {PRICING_PACKS.map((pack) => {
            const isFeatured = Boolean(pack.badge);
            return (
              <div
                key={pack.id}
                className={`relative rounded-2xl p-6 border flex flex-col justify-between transition-all ${
                  pack.badge === 'Most popular'
                    ? 'border-[#16a765] shadow-[0_14px_40px_rgba(22,167,101,0.12)]'
                    : 'border-[#e3e6e4] hover:border-[#1c1f1e]'
                }`}
              >
                {isFeatured && (
                  <span className="absolute -top-3 right-5 px-3 py-1 rounded-full bg-[#16a765] text-white text-[11.5px] font-medium">
                    {pack.badge}
                  </span>
                )}
                <div>
                  <div className="flex items-center justify-between">
                    <h2 className="text-[20px] font-medium text-[#1c1f1e]">{pack.name}</h2>
                    <span className="font-mono-label text-[12px] text-[#1f6a4a] bg-[#ebf7f1] px-2.5 py-0.5 rounded-full">
                      {pack.credits} credits
                    </span>
                  </div>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="font-display text-[38px] text-[#1c1f1e]">{pack.price}</span>
                    <span className="text-[13px] text-[#8a908d]">{pack.perCredit}</span>
                  </div>
                  <p className="mt-3 text-[14px] text-[#5f6563] leading-relaxed">
                    {pack.description}
                  </p>
                  <ul className="mt-6 space-y-2.5 border-t border-[#e3e6e4] pt-5">
                    {pack.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5 text-[14px] text-[#1c1f1e]">
                        <Check size={15} className="text-[#16a765] shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedPack(pack.name)}
                  className={`mt-7 w-full h-11 text-[14.5px] ${
                    pack.badge === 'Most popular' ? 'btn-primary' : 'btn-outline'
                  }`}
                >
                  {selectedPack === pack.name ? `Selected ${pack.name} ✓` : `Choose ${pack.name}`}
                </button>
              </div>
            );
          })}
        </div>

        {/* Billing FAQ */}
        <div className="max-w-[760px] mx-auto mt-20">
          <h2 className="font-display text-[30px] text-[#1c1f1e] mb-6 text-center">
            Billing Questions
          </h2>
          <div className="border-t border-[#e3e6e4]">
            {BILLING_FAQ.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="border-b border-[#e3e6e4]">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between text-left cursor-pointer"
                  >
                    <span className="text-[16.5px] font-medium text-[#1c1f1e]">{item.q}</span>
                    <Plus
                      size={18}
                      className={`transition-transform ${isOpen ? 'rotate-45 text-[#16a765]' : 'text-[#5f6563]'}`}
                    />
                  </button>
                  <div className="faq-panel" data-open={isOpen}>
                    <div className="faq-panel-inner">
                      <p className="pb-5 text-[14.5px] text-[#5f6563] leading-relaxed">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-10 text-center">
            <Link to="/studio" className="btn-primary h-11 px-7 text-[15px]">
              Start Designing Free
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};
