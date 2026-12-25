import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AmkpLogo } from './Logo';

export const Footer: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleHash = (hash: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#000c07] text-white pt-16 md:pt-20 overflow-hidden">
      <div className="home-container">
        <div className="flex flex-col lg:flex-row justify-between gap-12 pb-16 border-b border-white/15">
          {/* Brand Block */}
          <div className="max-w-[320px]">
            <Link to="/" aria-label="AMKP Exhibition Home">
              <AmkpLogo variant="light" size="md" />
            </Link>
            <p className="mt-4 text-[14.5px] leading-relaxed text-white/75">
              AI-powered 3D exhibition stall design and visualization. Turn a booth
              photo or a few words into editable 3D stalls, renders, and
              fabrication-ready files.
            </p>
            <div className="mt-5 space-y-1.5 text-[13px] text-white/80">
              <div className="flex flex-col gap-1">
                <a href="mailto:marketing@mmexhibition.com" className="hover:text-[#3ed68e] transition-colors">
                  marketing@mmexhibition.com
                </a>
                <a href="mailto:exhibitionsvishal@gmail.com" className="hover:text-[#3ed68e] transition-colors">
                  exhibitionsvishal@gmail.com
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-white/75">
                <a href="tel:+918873444715" className="hover:text-[#3ed68e] transition-colors">
                  +91 88734 44715
                </a>
                <span className="text-white/30">·</span>
                <a href="tel:+971553033710" className="hover:text-[#3ed68e] transition-colors">
                  +971 55 303 3710
                </a>
              </div>
            </div>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="AMKP Exhibition on LinkedIn"
                className="w-9 h-9 rounded-lg border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:border-[#16a765] hover:bg-[#16a765]/15 transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="AMKP Exhibition on Instagram"
                className="w-9 h-9 rounded-lg border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:border-[#16a765] hover:bg-[#16a765]/15 transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 lg:gap-12 flex-1 max-w-[780px]">
            <div>
              <h3 className="text-[12.5px] font-medium uppercase tracking-[0.06em] text-white/50 mb-4">
                Products
              </h3>
              <ul className="space-y-2.5 text-[14px]">
                <li>
                  <button type="button" onClick={() => handleHash('#custom-stall')} className="text-white/85 hover:text-[#3ed68e] transition-colors cursor-pointer">
                    Custom Stall
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleHash('#prompt-to-3d')} className="text-white/85 hover:text-[#3ed68e] transition-colors cursor-pointer">
                    Prompt to 3D
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleHash('#image-to-3d')} className="text-white/85 hover:text-[#3ed68e] transition-colors cursor-pointer">
                    Image to 3D
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleHash('#events')} className="text-white/85 hover:text-[#3ed68e] transition-colors cursor-pointer">
                    Events
                  </button>
                </li>
                <li>
                  <Link to="/studio" className="text-white/85 hover:text-[#3ed68e] transition-colors">
                    3D Studio
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[12.5px] font-medium uppercase tracking-[0.06em] text-white/50 mb-4">
                Company
              </h3>
              <ul className="space-y-2.5 text-[14px]">
                <li>
                  <Link to="/about" className="text-white/85 hover:text-[#3ed68e] transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-white/85 hover:text-[#3ed68e] transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link to="/stall-designs" className="text-white/85 hover:text-[#3ed68e] transition-colors">
                    Stall Designs
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[12.5px] font-medium uppercase tracking-[0.06em] text-white/50 mb-4">
                Resources
              </h3>
              <ul className="space-y-2.5 text-[14px]">
                <li>
                  <Link to="/pricing" className="text-white/85 hover:text-[#3ed68e] transition-colors">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="text-white/85 hover:text-[#3ed68e] transition-colors">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="text-white/85 hover:text-[#3ed68e] transition-colors">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[12.5px] font-medium uppercase tracking-[0.06em] text-white/50 mb-4">
                Legal
              </h3>
              <ul className="space-y-2.5 text-[14px]">
                <li>
                  <Link to="/privacy" className="text-white/85 hover:text-[#3ed68e] transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="text-white/85 hover:text-[#3ed68e] transition-colors">
                    Terms &amp; Conditions
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[13px] text-white/60">
          <p>© {new Date().getFullYear()} AMKP Exhibition. All rights reserved.</p>
          <p className="font-mono-label text-[12px] text-white/50">
            AI 3D Exhibition Stall Design Platform
          </p>
        </div>

        {/* Clipped Giant Outlined Wordmark */}
        <div className="footer-wordmark-clip" aria-hidden="true">
          <span className="footer-wordmark">AMKP Exhibition</span>
        </div>
      </div>
    </footer>
  );
};
