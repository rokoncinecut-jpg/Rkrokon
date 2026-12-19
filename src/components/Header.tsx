import { useRef, useState } from 'react';
import {
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Layers,
  Lock,
  Mail,
  Menu,
  MessageCircle,
  X,
} from 'lucide-react';
import { CATEGORY_TABS } from '../data/siteData';
import { SiteProfileData } from '../services/cmsService';

interface HeaderProps {
  profile: SiteProfileData;
  activeTab: string;
  onSelectTab: (id: string) => void;
  onOpenAdmin: () => void;
}

export function Header({
  profile,
  activeTab,
  onSelectTab,
  onOpenAdmin,
}: HeaderProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollCategories = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -240 : 240,
      behavior: 'smooth',
    });
  };

  const whatsappHref = `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${profile.name}, I'd like to discuss a video project.`
  )}`;

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onSelectTab(id);
  };

  return (
    <header className="sticky top-0 z-40 w-full shadow-md">
      {/* Row 1: Deep Emerald Brand + Nav + Edit + WhatsApp CTA */}
      <div className="bg-[#064A36] border-b border-white/10">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6">
          {/* Left: Avatar + Name + Brand Subtitle */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 shrink-0 group"
          >
            <img
              src={profile.avatarUrl}
              alt={profile.name}
              referrerPolicy="no-referrer"
              className="h-10 w-10 rounded-full object-cover object-top ring-2 ring-white/25 bg-[#EEF8F4] transition-transform duration-300 group-hover:scale-110"
            />
            <div className="leading-tight">
              <p className="text-[15px] font-bold text-white whitespace-nowrap group-hover:text-[#A7F3D0] transition-colors">
                {profile.name}
              </p>
              <p className="text-[11px] font-medium text-[#86EFAC] whitespace-nowrap">
                {profile.subtitle}
              </p>
            </div>
          </a>

          {/* Right: Nav links + Edit Panel button + WhatsApp button */}
          <div className="hidden lg:flex items-center gap-5">
            <nav
              aria-label="Primary navigation"
              className="flex items-center gap-5 text-[13px] font-medium text-white/90"
            >
              <button
                type="button"
                onClick={() => handleNavClick('services')}
                className="inline-flex items-center gap-1.5 hover:text-[#6EE7B7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Clapperboard className="h-3.5 w-3.5 text-[#6EE7B7]" />
                Services
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('experience')}
                className="inline-flex items-center gap-1.5 hover:text-[#6EE7B7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Briefcase className="h-3.5 w-3.5 text-[#6EE7B7]" />
                Experience
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('skills')}
                className="inline-flex items-center gap-1.5 hover:text-[#6EE7B7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Layers className="h-3.5 w-3.5 text-[#6EE7B7]" />
                Skills
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className="inline-flex items-center gap-1.5 hover:text-[#6EE7B7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Mail className="h-3.5 w-3.5 text-[#6EE7B7]" />
                Contact
              </button>
            </nav>

            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Lock className="h-3.5 w-3.5 text-[#6EE7B7]" />
              Edit Panel
            </button>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2 text-[13px] font-bold text-white shadow-sm hover:bg-[#1EBE5D] hover:-translate-y-0.5 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-4 w-4 fill-white" />
              WhatsApp Me
            </a>
          </div>

          {/* Mobile actions */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={onOpenAdmin}
              aria-label="Open Edit Panel"
              className="inline-flex h-9 items-center gap-1 rounded-lg border border-white/20 bg-white/10 px-2.5 text-xs font-semibold text-white"
            >
              <Lock className="h-3.5 w-3.5 text-[#6EE7B7]" />
              Edit
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 text-white"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#053B2B] px-4 py-3 flex flex-col gap-1">
            {[
              { id: 'services', label: 'Services' },
              { id: 'experience', label: 'Experience' },
              { id: 'skills', label: 'Skills' },
              { id: 'contact', label: 'Contact' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="flex min-h-[40px] items-center text-sm font-medium text-white hover:text-[#6EE7B7] text-left"
              >
                {item.label}
              </button>
            ))}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#25D366] text-sm font-bold text-white"
            >
              <MessageCircle className="h-4 w-4 fill-white" />
              WhatsApp Me
            </a>
          </div>
        )}
      </div>

      {/* Row 2: Horizontal Scrollable Category Bar */}
      <div className="bg-[#043829]">
        <div className="mx-auto flex h-11 max-w-[1280px] items-center gap-2 px-4 sm:px-6">
          <button
            type="button"
            onClick={() => handleNavClick('selected-work')}
            className={`relative h-full px-1 text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeTab === 'selected-work'
                ? 'text-[#34D399]'
                : 'text-white/90 hover:text-white'
            }`}
          >
            Selected Work
            {activeTab === 'selected-work' && (
              <span className="absolute inset-x-0 bottom-0 h-[3px] rounded-t bg-[#22C55E]" />
            )}
          </button>

          <span className="h-4 w-px bg-white/15 shrink-0 mx-1" aria-hidden="true" />

          <button
            type="button"
            onClick={() => scrollCategories('left')}
            aria-label="Scroll categories left"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[#064A36] shadow-sm hover:bg-[#ECFDF5] hover:scale-105 transition-all cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div
            ref={scrollRef}
            className="no-scrollbar flex flex-1 items-center gap-5 overflow-x-auto h-full px-1"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleNavClick(tab.id)}
                  className={`relative h-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#34D399]'
                      : 'text-white/85 hover:text-white'
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <span className="absolute inset-x-0 bottom-0 h-[3px] rounded-t bg-[#22C55E]" />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollCategories('right')}
            aria-label="Scroll categories right"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[#064A36] shadow-sm hover:bg-[#ECFDF5] hover:scale-105 transition-all cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
