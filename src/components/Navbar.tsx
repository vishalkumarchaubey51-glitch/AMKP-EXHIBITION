import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  X,
  Box,
  Image as ImageIcon,
  Sparkles,
  LayoutGrid,
} from 'lucide-react';
import { AmkpLogo } from './Logo';

interface NavbarProps {
  onOpenDemo: () => void;
}

const PRODUCT_ITEMS = [
  {
    label: 'Custom Stall',
    desc: 'Real-size 3D exhibition booth design',
    hash: '#custom-stall',
    icon: Box,
    accent: '#16a765',
  },
  {
    label: 'Prompt to 3D',
    desc: 'Generate stalls using text prompts',
    hash: '#prompt-to-3d',
    icon: Sparkles,
    accent: '#1fa9dc',
  },
  {
    label: 'Image to 3D',
    desc: 'Turn reference photos into 3D models',
    hash: '#image-to-3d',
    icon: ImageIcon,
    accent: '#c9a227',
  },
  {
    label: 'Events',
    desc: 'Multi-stall exhibition hall layouts',
    hash: '#events',
    icon: LayoutGrid,
    accent: '#6366f1',
  },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenDemo }) => {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location.pathname, location.hash]);

  const handleHashLink = (hash: string) => {
    setDropdownOpen(false);
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    } else {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className={`amkp-header ${scrolled ? 'amkp-header--scrolled' : ''}`}>
      <div className="home-container h-full flex items-center justify-between gap-4">
        {/* Left: Logo + Nav */}
        <div className="flex items-center gap-4 lg:gap-5 min-w-0">
          <Link to="/" className="flex items-center shrink-0" aria-label="AMKP Exhibition Home">
            <AmkpLogo variant="dark" size="md" />
          </Link>

          <nav className="hidden xl:flex items-center gap-0.5" aria-label="Primary navigation">
            {/* Products Dropdown */}
            <div className="relative" ref={dropRef}>
              <button
                type="button"
                onClick={() => setDropdownOpen((v) => !v)}
                className="h-8 px-2.5 rounded-[7px] inline-flex items-center gap-1 text-[13.5px] font-medium text-[#1c1f1e] hover:bg-[#f2f3f2] transition-colors cursor-pointer whitespace-nowrap"
                aria-expanded={dropdownOpen}
              >
                Products
                <ChevronDown
                  size={14}
                  className={`text-[#5f6563] transition-transform duration-200 ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {dropdownOpen && (
                <div
                  className="absolute left-0 top-[calc(100%+8px)] w-[300px] bg-white rounded-xl border border-[#e3e6e4] shadow-[0_14px_40px_rgba(28,31,30,0.12)] p-2 z-50"
                  role="menu"
                >
                  {PRODUCT_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => handleHashLink(item.hash)}
                        className="w-full text-left flex items-start gap-3 p-2.5 rounded-lg hover:bg-[#f2f3f2] transition-colors cursor-pointer"
                        role="menuitem"
                      >
                        <span
                          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                          style={{ background: `${item.accent}15`, color: item.accent }}
                        >
                          <Icon size={16} />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[13.5px] font-medium text-[#1c1f1e]">
                            {item.label}
                          </span>
                          <span className="block text-[12px] text-[#5f6563] leading-snug">
                            {item.desc}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                  <div className="mt-1 pt-2 border-t border-[#e3e6e4] px-2.5 pb-1">
                    <Link
                      to="/studio"
                      className="text-[12.5px] font-medium text-[#16a765] hover:text-[#12935a] inline-flex items-center gap-1"
                    >
                      Open Interactive 3D Studio →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleHashLink('#custom-stall')}
              className="h-8 px-2.5 rounded-[7px] text-[13.5px] font-medium text-[#1c1f1e] hover:bg-[#f2f3f2] transition-colors cursor-pointer whitespace-nowrap"
            >
              Custom Stall
            </button>
            <button
              type="button"
              onClick={() => handleHashLink('#prompt-to-3d')}
              className="h-8 px-2.5 rounded-[7px] text-[13.5px] font-medium text-[#1c1f1e] hover:bg-[#f2f3f2] transition-colors cursor-pointer whitespace-nowrap"
            >
              Prompt to 3D
            </button>
            <button
              type="button"
              onClick={() => handleHashLink('#image-to-3d')}
              className="h-8 px-2.5 rounded-[7px] text-[13.5px] font-medium text-[#1c1f1e] hover:bg-[#f2f3f2] transition-colors cursor-pointer whitespace-nowrap"
            >
              Image to 3D
            </button>
            <button
              type="button"
              onClick={() => handleHashLink('#events')}
              className="h-8 px-2.5 rounded-[7px] text-[13.5px] font-medium text-[#1c1f1e] hover:bg-[#f2f3f2] transition-colors cursor-pointer whitespace-nowrap"
            >
              Events
            </button>
            <Link
              to="/pricing"
              className="h-8 px-2.5 rounded-[7px] inline-flex items-center text-[13.5px] font-medium text-[#1c1f1e] hover:bg-[#f2f3f2] transition-colors whitespace-nowrap"
            >
              Pricing
            </Link>
            <Link
              to="/stall-designs"
              className="h-8 px-2.5 rounded-[7px] inline-flex items-center text-[13.5px] font-medium text-[#1c1f1e] hover:bg-[#f2f3f2] transition-colors whitespace-nowrap"
            >
              Stall Designs
            </Link>
            <Link
              to="/blog"
              className="h-8 px-2.5 rounded-[7px] inline-flex items-center text-[13.5px] font-medium text-[#1c1f1e] hover:bg-[#f2f3f2] transition-colors whitespace-nowrap"
            >
              Blog
            </Link>
          </nav>

          {/* Compact desktop nav for lg-xl breakpoint */}
          <nav className="hidden lg:flex xl:hidden items-center gap-0.5" aria-label="Compact navigation">
            <button
              type="button"
              onClick={() => handleHashLink('#custom-stall')}
              className="h-8 px-2 rounded-[7px] text-[13px] font-medium text-[#1c1f1e] hover:bg-[#f2f3f2] cursor-pointer whitespace-nowrap"
            >
              Custom Stall
            </button>
            <button
              type="button"
              onClick={() => handleHashLink('#prompt-to-3d')}
              className="h-8 px-2 rounded-[7px] text-[13px] font-medium text-[#1c1f1e] hover:bg-[#f2f3f2] cursor-pointer whitespace-nowrap"
            >
              Prompt to 3D
            </button>
            <button
              type="button"
              onClick={() => handleHashLink('#image-to-3d')}
              className="h-8 px-2 rounded-[7px] text-[13px] font-medium text-[#1c1f1e] hover:bg-[#f2f3f2] cursor-pointer whitespace-nowrap"
            >
              Image to 3D
            </button>
            <Link
              to="/pricing"
              className="h-8 px-2 rounded-[7px] inline-flex items-center text-[13px] font-medium text-[#1c1f1e] hover:bg-[#f2f3f2] whitespace-nowrap"
            >
              Pricing
            </Link>
            <Link
              to="/stall-designs"
              className="h-8 px-2 rounded-[7px] inline-flex items-center text-[13px] font-medium text-[#1c1f1e] hover:bg-[#f2f3f2] whitespace-nowrap"
            >
              Designs
            </Link>
            <Link
              to="/blog"
              className="h-8 px-2 rounded-[7px] inline-flex items-center text-[13px] font-medium text-[#1c1f1e] hover:bg-[#f2f3f2] whitespace-nowrap"
            >
              Blog
            </Link>
          </nav>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenDemo}
            className="hidden sm:inline-flex btn-outline h-9 px-3 text-[13px] whitespace-nowrap"
          >
            Book Demo
          </button>
          <Link
            to="/studio"
            className="btn-primary h-9 px-3.5 text-[13.5px] whitespace-nowrap"
          >
            Get Started
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="xl:hidden lg:hidden w-9 h-9 rounded-lg border border-[#e3e6e4] inline-flex items-center justify-center text-[#1c1f1e] hover:bg-[#f2f3f2] cursor-pointer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-[#e3e6e4] shadow-[0_14px_30px_rgba(28,31,30,0.08)]">
          <div className="home-container py-4 flex flex-col gap-1">
            <p className="font-mono-label text-[11px] uppercase text-[#8a908d] px-2 pt-1 pb-1">
              Products
            </p>
            {PRODUCT_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleHashLink(item.hash)}
                className="text-left px-2 py-2.5 rounded-lg text-[15px] font-medium text-[#1c1f1e] hover:bg-[#f2f3f2] cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <div className="my-2 border-t border-[#e3e6e4]" />
            <Link to="/pricing" className="px-2 py-2.5 rounded-lg text-[15px] font-medium text-[#1c1f1e] hover:bg-[#f2f3f2]">
              Pricing
            </Link>
            <Link to="/stall-designs" className="px-2 py-2.5 rounded-lg text-[15px] font-medium text-[#1c1f1e] hover:bg-[#f2f3f2]">
              Stall Designs
            </Link>
            <Link to="/blog" className="px-2 py-2.5 rounded-lg text-[15px] font-medium text-[#1c1f1e] hover:bg-[#f2f3f2]">
              Blog
            </Link>
            <Link to="/faq" className="px-2 py-2.5 rounded-lg text-[15px] font-medium text-[#1c1f1e] hover:bg-[#f2f3f2]">
              FAQ
            </Link>
            <Link to="/about" className="px-2 py-2.5 rounded-lg text-[15px] font-medium text-[#1c1f1e] hover:bg-[#f2f3f2]">
              About Us
            </Link>
            <div className="pt-3 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenDemo();
                }}
                className="btn-outline h-10 text-[14px] w-full"
              >
                Book a Free Demo
              </button>
              <Link to="/studio" className="btn-primary h-10 text-[14px] w-full">
                Get Started Free
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
