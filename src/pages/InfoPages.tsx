import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mail, MapPin, Phone, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteData';

export const FaqPage: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  useEffect(() => {
    document.title = 'FAQ — AMKP Exhibition';
  }, []);

  return (
    <main className="bg-white py-16 md:py-24">
      <div className="home-container max-w-[900px]">
        <div className="inline-flex items-center gap-2 font-mono-label text-[12px] uppercase text-[#6366f1] mb-3">
          <span className="eyebrow-tri text-[#6366f1]" /> FAQ
        </div>
        <h1 className="font-display text-[clamp(34px,4vw,52px)] text-[#1c1f1e] leading-tight mb-4">
          Frequently asked questions
        </h1>
        <p className="text-[16.5px] text-[#5f6563] mb-12">
          Answers on designing 3D exhibition stalls, exporting to 3ds Max, pricing, and mobile compatibility.
        </p>
        <div className="border-t border-[#e3e6e4]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="border-b border-[#e3e6e4]">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-[17.5px] font-medium text-[#1c1f1e]">{item.q}</span>
                  <Plus size={19} className={`shrink-0 transition-transform ${isOpen ? 'rotate-45 text-[#16a765]' : 'text-[#5f6563]'}`} />
                </button>
                <div className="faq-panel" data-open={isOpen}>
                  <div className="faq-panel-inner">
                    <p className="pb-5 text-[15px] text-[#5f6563] leading-[1.68]">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-12 p-8 rounded-2xl bg-[#f2f1ec] border border-[#e2dfd8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-[20px] font-medium text-[#1c1f1e]">Still have a question?</h2>
            <p className="text-[14.5px] text-[#5f6563] mt-1">Reach out to the AMKP Exhibition team anytime.</p>
          </div>
          <Link to="/contact" className="btn-primary h-10 px-5 text-[14px]">Contact Us</Link>
        </div>
      </div>
    </main>
  );
};

export const AboutPage: React.FC = () => {
  useEffect(() => {
    document.title = 'About Us — AMKP Exhibition';
  }, []);

  return (
    <main className="bg-white py-16 md:py-24">
      <div className="home-container max-w-[1000px]">
        <div className="inline-flex items-center gap-2 font-mono-label text-[12px] uppercase text-[#16a765] mb-4">
          <span className="w-2 h-2 bg-[#16a765]" /> About AMKP Exhibition
        </div>
        <h1 className="font-display text-[clamp(34px,4.2vw,56px)] leading-[1.04] text-[#1c1f1e]">
          Making world-class 3D stall design effortless for every exhibitor.
        </h1>
        <p className="mt-6 text-[18px] text-[#5f6563] leading-relaxed max-w-[740px]">
          AMKP Exhibition combines spatial AI with a real-size browser 3D studio so
          brand teams, agencies, freelancers, and fabricators can visualize, edit,
          and approve trade show booths in minutes instead of weeks.
        </p>

        <div className="mt-12 rounded-2xl overflow-hidden border border-[#e3e6e4] aspect-[16/9]">
          <img src="/images/hero-expo-hall.jpg" alt="AMKP Exhibition showcase hall" className="w-full h-full object-cover" />
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { stat: '28 s', label: 'Average time to generate 3 initial 3D stall concepts' },
            { stat: '160+', label: 'Ready-to-edit booth and exhibition hall layouts' },
            { stat: '4K', label: 'Presentation stills, walkthrough links & fabrication specs' },
          ].map((m) => (
            <div key={m.stat} className="pt-5 border-t border-[#1c1f1e]">
              <div className="font-display text-[44px] text-[#16a765] leading-none">{m.stat}</div>
              <p className="mt-3 text-[14.5px] text-[#5f6563] leading-relaxed">{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export const ContactPage: React.FC = () => {
  const [sent, setSent] = useState(false);
  useEffect(() => {
    document.title = 'Contact — AMKP Exhibition';
  }, []);

  return (
    <main className="bg-white py-16 md:py-24">
      <div className="home-container max-w-[1040px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono-label text-[12px] uppercase text-[#16a765] mb-3">
              <span className="w-2 h-2 bg-[#16a765]" /> Contact
            </div>
            <h1 className="font-display text-[clamp(32px,3.6vw,48px)] leading-tight text-[#1c1f1e]">
              Talk with AMKP Exhibition
            </h1>
            <p className="mt-4 text-[15.5px] text-[#5f6563] leading-relaxed">
              Questions about enterprise packs, custom event hall layouts, or fabrication workflows? We typically respond within one business day.
            </p>
            <div className="mt-8 space-y-4 text-[14.5px] text-[#1c1f1e]">
              <div className="flex items-start gap-3">
                <Mail size={17} className="text-[#16a765] mt-0.5 shrink-0" />
                <div className="flex flex-col gap-1">
                  <a href="mailto:marketing@mmexhibition.com" className="hover:text-[#16a765] transition-colors">
                    marketing@mmexhibition.com
                  </a>
                  <a href="mailto:exhibitionsvishal@gmail.com" className="hover:text-[#16a765] transition-colors">
                    exhibitionsvishal@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={17} className="text-[#16a765] mt-0.5 shrink-0" />
                <div className="flex flex-col gap-1">
                  <a href="tel:+918873444715" className="hover:text-[#16a765] transition-colors">
                    +91 88734 44715 <span className="text-[12px] text-[#8a908d]">(India)</span>
                  </a>
                  <a href="tel:+971553033710" className="hover:text-[#16a765] transition-colors">
                    +971 55 303 3710 <span className="text-[12px] text-[#8a908d]">(UAE)</span>
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={17} className="text-[#16a765] shrink-0" />
                Mumbai · Delhi · Bangalore · Dubai
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#f2f1ec] rounded-2xl p-6 sm:p-8 border border-[#e2dfd8]">
            {sent ? (
              <div className="py-12 text-center">
                <CheckCircle2 size={42} className="text-[#16a765] mx-auto mb-3" />
                <h2 className="font-display text-[26px] text-[#1c1f1e]">Message received</h2>
                <p className="text-[14.5px] text-[#5f6563] mt-2">
                  Thank you for reaching out to AMKP Exhibition. Our team will get back to you shortly.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input required type="text" placeholder="Full name" className="h-11 px-3.5 rounded-lg bg-white border border-[#e2dfd8] text-[14px] focus:outline-none focus:border-[#16a765]" />
                  <input required type="email" placeholder="Work email" className="h-11 px-3.5 rounded-lg bg-white border border-[#e2dfd8] text-[14px] focus:outline-none focus:border-[#16a765]" />
                </div>
                <input type="text" placeholder="Company or agency" className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#e2dfd8] text-[14px] focus:outline-none focus:border-[#16a765]" />
                <textarea required rows={4} placeholder="Tell us about your upcoming exhibition or stall size..." className="w-full p-3.5 rounded-lg bg-white border border-[#e2dfd8] text-[14px] focus:outline-none focus:border-[#16a765]" />
                <button type="submit" className="btn-primary h-11 px-6 text-[14.5px] w-full sm:w-auto">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export const PrivacyPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Privacy Policy — AMKP Exhibition';
  }, []);
  return (
    <main className="bg-white py-16 md:py-24">
      <div className="home-container max-w-[780px] space-y-5 text-[15.5px] leading-[1.7] text-[#5f6563]">
        <h1 className="font-display text-[40px] text-[#1c1f1e]">Privacy Policy</h1>
        <p className="font-mono-label text-[12px] text-[#8a908d]">Last updated: December 2026</p>
        <p>AMKP Exhibition respects your privacy and keeps your exhibition briefs, uploaded reference photos, and 3D booth designs secure inside your workspace.</p>
        <p>We collect only the information required to operate the AMKP Exhibition platform, process credit packs, deliver customer support, and improve 3D rendering quality. We never sell your personal data or private booth designs to third parties.</p>
        <p>For data access or deletion requests, contact <a href="mailto:marketing@mmexhibition.com" className="text-[#16a765] hover:underline">marketing@mmexhibition.com</a> or <a href="mailto:exhibitionsvishal@gmail.com" className="text-[#16a765] hover:underline">exhibitionsvishal@gmail.com</a>.</p>
      </div>
    </main>
  );
};

export const TermsPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Terms & Conditions — AMKP Exhibition';
  }, []);
  return (
    <main className="bg-white py-16 md:py-24">
      <div className="home-container max-w-[780px] space-y-5 text-[15.5px] leading-[1.7] text-[#5f6563]">
        <h1 className="font-display text-[40px] text-[#1c1f1e]">Terms &amp; Conditions</h1>
        <p className="font-mono-label text-[12px] text-[#8a908d]">Last updated: December 2026</p>
        <p>By using AMKP Exhibition, you retain full commercial rights to use the 3D exhibition stall renders, concepts, and specification exports you create inside your account for client presentations, marketing, and booth fabrication.</p>
        <p>Credits purchased on AMKP Exhibition never expire. Always verify structural rigging, electrical load, and venue fire-safety compliance with your licensed fabrication engineer prior to on-site construction.</p>
      </div>
    </main>
  );
};
