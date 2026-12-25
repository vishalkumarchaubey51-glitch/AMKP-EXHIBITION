import React, { useState } from 'react';
import { X, CheckCircle2, Calendar, Clock } from 'lucide-react';

interface DemoModalProps {
  open: boolean;
  onClose: () => void;
}

export const DemoModal: React.FC<DemoModalProps> = ({ open, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [stallSize, setStallSize] = useState('6×4 m · Corner');
  const [date, setDate] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleResetClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#070808]/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={handleResetClose}
    >
      <div
        className="relative w-full max-w-[480px] bg-white rounded-2xl border border-[#e3e6e4] shadow-[0_24px_80px_rgba(0,0,0,0.28)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between p-6 pb-4 border-b border-[#e3e6e4]">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] font-mono-label uppercase text-[#1f6a4a] bg-[#ebf7f1] px-2.5 py-1 rounded-full mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#16a765]" />
              Live Walkthrough
            </span>
            <h2 id="demo-modal-title" className="font-display text-[26px] leading-tight text-[#1c1f1e]">
              Book a free demo
            </h2>
            <p className="text-[14px] text-[#5f6563] mt-1">
              See AMKP Exhibition turn your real stall brief into 3D in 20 minutes.
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetClose}
            className="w-8 h-8 rounded-lg border border-[#e3e6e4] inline-flex items-center justify-center text-[#5f6563] hover:text-[#1c1f1e] hover:bg-[#f2f3f2] cursor-pointer"
            aria-label="Close modal"
          >
            <X size={16} />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center">
            <div className="w-12 h-12 rounded-full bg-[#ebf7f1] text-[#16a765] inline-flex items-center justify-center mb-4">
              <CheckCircle2 size={26} />
            </div>
            <h3 className="font-display text-[24px] text-[#1c1f1e]">Demo request confirmed</h3>
            <p className="text-[14.5px] text-[#5f6563] mt-2 leading-relaxed">
              Thanks, <strong className="text-[#1c1f1e]">{name || 'there'}</strong>. We have queued your
              personalized <strong className="text-[#1c1f1e]">{stallSize}</strong> walkthrough for{' '}
              <strong className="text-[#1c1f1e]">{email}</strong>. Our exhibition specialist will send your calendar invite shortly.
            </p>
            <button
              type="button"
              onClick={handleResetClose}
              className="btn-primary h-10 px-6 text-[14px] mt-6"
            >
              Back to AMKP Exhibition
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[12.5px] font-medium text-[#1c1f1e] mb-1.5">
                  Full name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Rajan Sharma"
                  className="w-full h-10 px-3 rounded-lg border border-[#e3e6e4] text-[14px] focus:outline-none focus:border-[#16a765]"
                />
              </div>
              <div>
                <label className="block text-[12.5px] font-medium text-[#1c1f1e] mb-1.5">
                  Work email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="rajan@company.com"
                  className="w-full h-10 px-3 rounded-lg border border-[#e3e6e4] text-[14px] focus:outline-none focus:border-[#16a765]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[12.5px] font-medium text-[#1c1f1e] mb-1.5">
                  Company / agency
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Kinetix Industrial"
                  className="w-full h-10 px-3 rounded-lg border border-[#e3e6e4] text-[14px] focus:outline-none focus:border-[#16a765]"
                />
              </div>
              <div>
                <label className="block text-[12.5px] font-medium text-[#1c1f1e] mb-1.5">
                  Typical stall size
                </label>
                <select
                  value={stallSize}
                  onChange={(e) => setStallSize(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-[#e3e6e4] text-[14px] bg-white focus:outline-none focus:border-[#16a765]"
                >
                  <option>3×3 m · Inline</option>
                  <option>6×3 m · Inline</option>
                  <option>6×4 m · Corner</option>
                  <option>8×6 m · Peninsula</option>
                  <option>10×8 m · Island</option>
                  <option>Full Hall / Multi-stall</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[12.5px] font-medium text-[#1c1f1e] mb-1.5">
                Preferred date
              </label>
              <div className="relative">
                <Calendar size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8a908d]" />
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full h-10 pl-9 pr-3 rounded-lg border border-[#e3e6e4] text-[14px] focus:outline-none focus:border-[#16a765]"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 text-[12.5px] text-[#5f6563] pt-1">
              <Clock size={14} className="text-[#16a765]" />
              20-minute interactive session · No commitment required
            </div>

            <button type="submit" className="btn-primary w-full h-11 text-[14.5px]">
              Schedule Free Demo
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
