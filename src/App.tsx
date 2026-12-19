import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  BookOpen,
  Camera,
  Check,
  Clapperboard,
  Eye,
  FileText,
  Film,
  Layers,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Palette,
  PenTool,
  Phone,
  Play,
  Scissors,
  Smartphone,
  Sparkles,
  Video,
} from 'lucide-react';
import { AdminPanel } from './components/AdminPanel';
import { ContactBlock } from './components/ContactBlock';
import { Header } from './components/Header';
import {
  GalleryLightboxModal,
  ScriptReaderModal,
  VideoPlayerModal,
} from './components/MediaModals';
import { RevealBlock } from './components/RevealBlock';
import { EXPERIENCE_ITEMS, SKILL_GROUPS, WORK_STEPS } from './data/siteData';
import { testConnection } from './firebase';
import {
  DEFAULT_SITE_DATA,
  FullSiteData,
  GalleryData,
  ProcessCardData,
  ScriptData,
  ServiceData,
  VideoData,
  loadAllSiteData,
} from './services/cmsService';

export default function App() {
  const [siteData, setSiteData] = useState<FullSiteData>(DEFAULT_SITE_DATA);
  const [activeTab, setActiveTab] = useState('selected-work');
  const [cineFilter, setCineFilter] = useState<'all' | 'photo' | 'video'>('all');
  const [selectedScript, setSelectedScript] = useState<ScriptData | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<VideoData | null>(null);
  const [selectedGallery, setSelectedGallery] = useState<GalleryData | null>(null);
  const [contactService, setContactService] = useState('');
  const [adminOpen, setAdminOpen] = useState(false);

  useEffect(() => {
    testConnection();
    loadAllSiteData().then((loaded) => {
      setSiteData(loaded);
    });
  }, []);

  const { profile, metrics, processCards, organizations, scripts, videos, gallery, services } =
    siteData;

  const commercialVideos = videos.filter((v) => v.section === 'commercial');
  const explainerVideos = videos.filter((v) => v.section === 'explainer');
  const documentaryVideos = videos.filter((v) => v.section === 'documentary');

  const scrollToSection = (id: string) => {
    setActiveTab(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleQuoteClick = (serviceTitle: string) => {
    setContactService(serviceTitle);
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const filteredGallery = gallery.filter((item) => {
    if (cineFilter === 'all') return true;
    return item.type === cineFilter;
  });

  const photoCount = gallery.filter((i) => i.type === 'photo').length;
  const videoCount = gallery.filter((i) => i.type === 'video').length;

  const whatsappUrl = `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${profile.name}, I would like to discuss a project.`
  )}`;

  const renderProcessIcon = (icon: ProcessCardData['icon']) => {
    const cls = 'h-5 w-5 text-white';
    if (icon === 'pen') return <PenTool className={cls} />;
    if (icon === 'scissors') return <Scissors className={cls} />;
    if (icon === 'camera') return <Camera className={cls} />;
    return <Palette className={cls} />;
  };

  const renderServiceIcon = (icon: ServiceData['icon']) => {
    const cls = 'h-5 w-5 text-[#0D7A5F]';
    if (icon === 'clapper') return <Clapperboard className={cls} />;
    if (icon === 'sparkles') return <Sparkles className={cls} />;
    if (icon === 'film') return <Film className={cls} />;
    if (icon === 'smartphone') return <Smartphone className={cls} />;
    if (icon === 'scissors') return <Scissors className={cls} />;
    return <Video className={cls} />;
  };

  return (
    <div id="top" className="min-h-screen bg-white text-[#0B192C]">
      <Header
        profile={profile}
        activeTab={activeTab}
        onSelectTab={scrollToSection}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      <main>
        {/* 1. HERO SECTION */}
        <section
          id="selected-work"
          className="relative overflow-hidden bg-white pt-10 pb-16 sm:pt-14 sm:pb-20"
        >
          <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              {/* Left Typographic Column */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#6EE7B7] bg-[#ECFDF5] px-4 py-1.5 text-xs font-semibold text-[#065F46]">
                  <span className="h-2 w-2 rounded-full bg-[#10B981]" aria-hidden="true" />
                  {profile.statusBadge}
                </div>

                <h1 className="text-[clamp(2.6rem,5.2vw,4.25rem)] font-extrabold leading-[1.06] tracking-tight text-[#0B192C]">
                  {profile.heroLine1}
                  <br />
                  {profile.heroLine2}
                  <br />
                  <span className="text-[#0D7A5F]">{profile.heroHighlight}</span>
                </h1>

                <p className="text-base sm:text-lg font-bold text-[#1E293B]">
                  {profile.heroRoleLine}
                </p>

                <p className="max-w-md text-sm sm:text-[15px] text-[#4B5563] leading-relaxed">
                  {profile.heroDescription}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => scrollToSection('commercial')}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0D7A5F] px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#0B664F] hover:-translate-y-0.5 active:scale-[0.98] transition-all cursor-pointer"
                  >
                    View My Work
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('contact')}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#D1D5DB] bg-white px-6 py-3 text-sm font-bold text-[#0B192C] hover:border-[#0D7A5F] hover:text-[#0D7A5F] hover:-translate-y-0.5 transition-all cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Contact Me
                  </button>
                </div>
              </div>

              {/* Right Portrait + Mint Halo + 4 Gently Floating Stat Cards */}
              <div className="lg:col-span-6 flex justify-center">
                <div className="group relative flex w-full max-w-[460px] items-center justify-center py-6">
                  {/* Soft Mint Circle Halo & Drifting Outer Arc */}
                  <div
                    aria-hidden="true"
                    className="halo-breathe absolute h-[300px] w-[300px] sm:h-[360px] sm:w-[360px] rounded-full bg-[#E3F5EE]"
                  />
                  <div
                    aria-hidden="true"
                    className="arc-drift absolute h-[330px] w-[330px] sm:h-[396px] sm:w-[396px] rounded-full border-2 border-[#0D7A5F]/20 border-b-transparent border-l-transparent"
                  />

                  {/* Portrait Container with gentle hover bounce */}
                  <div className="relative z-10 h-[310px] w-[260px] sm:h-[370px] sm:w-[310px] overflow-hidden rounded-b-full rounded-t-[160px] bg-[#EEF8F4] shadow-sm">
                    <img
                      src={profile.avatarUrl}
                      alt={`${profile.name} portrait`}
                      referrerPolicy="no-referrer"
                      className="img-hover-bounce h-full w-full object-cover object-top"
                    />
                  </div>

                  {/* Floating Stat Card 1 (Top Left) */}
                  <div className="hero-float-1 absolute top-2 left-0 sm:left-[-12px] z-20 flex items-center gap-2.5 rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 shadow-[0_8px_24px_rgba(6,74,54,0.1)] cursor-default">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#ECFDF5]">
                      <Eye className="h-4 w-4 text-[#0D7A5F]" />
                    </div>
                    <div className="leading-tight">
                      <p className="text-sm font-extrabold text-[#0B192C] tabular-nums">
                        {metrics.viewsValue}
                      </p>
                      <p className="text-[11px] text-[#6B7280] whitespace-nowrap">
                        {metrics.viewsLabel}
                      </p>
                    </div>
                  </div>

                  {/* Floating Stat Card 2 (Top Right) */}
                  <div className="hero-float-2 absolute top-12 right-0 sm:right-[-16px] z-20 flex items-center gap-2.5 rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 shadow-[0_8px_24px_rgba(6,74,54,0.1)] cursor-default">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#ECFDF5]">
                      <Clapperboard className="h-4 w-4 text-[#0D7A5F]" />
                    </div>
                    <div className="leading-tight">
                      <p className="text-sm font-extrabold text-[#0B192C] tabular-nums">
                        {metrics.commercialsValue}
                      </p>
                      <p className="text-[11px] text-[#6B7280] whitespace-nowrap">
                        {metrics.commercialsLabel}
                      </p>
                    </div>
                  </div>

                  {/* Floating Stat Card 3 (Bottom Left) */}
                  <div className="hero-float-3 absolute bottom-8 left-0 sm:left-[-4px] z-20 flex items-center gap-2.5 rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 shadow-[0_8px_24px_rgba(6,74,54,0.1)] cursor-default">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#ECFDF5]">
                      <Layers className="h-4 w-4 text-[#0D7A5F]" />
                    </div>
                    <div className="leading-tight">
                      <p className="text-sm font-extrabold text-[#0B192C] tabular-nums">
                        {metrics.mediaValue}
                      </p>
                      <p className="text-[11px] text-[#6B7280] whitespace-nowrap">
                        {metrics.mediaLabel}
                      </p>
                    </div>
                  </div>

                  {/* Floating Stat Card 4 (Bottom Right) */}
                  <div className="hero-float-4 absolute bottom-2 right-0 sm:right-[-6px] z-20 flex items-center gap-2.5 rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 shadow-[0_8px_24px_rgba(6,74,54,0.1)] cursor-default">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#ECFDF5]">
                      <Film className="h-4 w-4 text-[#0D7A5F]" />
                    </div>
                    <div className="leading-tight">
                      <p className="text-sm font-extrabold text-[#0B192C] tabular-nums">
                        {metrics.docsValue}
                      </p>
                      <p className="text-[11px] text-[#6B7280] whitespace-nowrap">
                        {metrics.docsLabel}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. WHAT I DO: 4 CONNECTED PROCESS CARDS */}
        <section
          id="video-editing"
          className="bg-mint-dots border-y border-[#E5F0EC] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
            <RevealBlock className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#0D7A5F]">
                What I Do
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B192C]">
                From Script to Screen:
                <br />
                Everything Under One Roof
              </h2>
              <p className="mt-3 text-sm text-[#4B5563]">
                One creator. One vision. Your story, from the first idea to the final frame.
              </p>
              <div className="mt-6 flex items-center justify-center gap-3">
                <span className="h-px w-14 bg-[#B8E4D4]" />
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#B8E4D4] bg-white text-[#0D7A5F]">
                  <Film className="h-3.5 w-3.5" />
                </span>
                <span className="h-px w-14 bg-[#B8E4D4]" />
              </div>
            </RevealBlock>

            <div className="relative grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {processCards.map((card, idx) => (
                <RevealBlock key={card.id} delayMs={idx * 70} className="relative flex flex-col">
                  {idx < processCards.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden lg:block absolute -right-3 top-14 z-20 h-2 w-2 rounded-full border border-[#0D7A5F] bg-white"
                    />
                  )}

                  <div
                    className={`group card-hover-lift flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_6px_22px_rgba(6,74,54,0.06)] ${
                      card.featured
                        ? 'border-2 border-[#0D7A5F]'
                        : 'border border-[#E5E7EB]'
                    }`}
                  >
                    {/* Card top visual header with editable background photo */}
                    <div className="relative flex h-28 items-center justify-between overflow-hidden bg-[#D5EFE4] px-5">
                      {card.bgImage && (
                        <>
                          <img
                            src={card.bgImage}
                            alt=""
                            aria-hidden="true"
                            referrerPolicy="no-referrer"
                            className="img-hover-bounce absolute inset-0 h-full w-full object-cover opacity-40 grayscale"
                          />
                          <div className="absolute inset-0 bg-[#96CDBA]/55" />
                        </>
                      )}

                      <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl bg-[#0D7A5F] shadow-md transition-transform duration-300 group-hover:scale-110">
                        {renderProcessIcon(card.icon)}
                      </div>

                      <span className="relative z-10 text-5xl font-extrabold text-[#064A36]/20 tabular-nums select-none">
                        {card.number}
                      </span>
                    </div>

                    {/* Card body */}
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="text-lg font-extrabold text-[#0B192C]">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-xs italic leading-relaxed text-[#4B5563]">
                        {card.quote}
                      </p>

                      <ul className="mt-4 space-y-2 text-xs text-[#374151]">
                        {card.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2">
                            <Check className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[#0D7A5F]" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 pt-4 border-t border-[#F3F4F6] flex flex-col gap-3 mt-auto">
                        <span className="inline-flex w-fit rounded-full bg-[#ECFDF5] border border-[#B8E4D4] px-3 py-1 text-[11px] font-semibold text-[#065F46]">
                          {card.badge}
                        </span>

                        <button
                          type="button"
                          onClick={() => scrollToSection(card.targetId)}
                          className={`inline-flex w-fit items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                            card.featured
                              ? 'bg-[#0D7A5F] text-white hover:bg-[#0B664F]'
                              : 'border border-[#B8E4D4] bg-[#F2FBF7] text-[#065F46] hover:bg-[#0D7A5F] hover:text-white'
                          }`}
                        >
                          View Work
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </RevealBlock>
              ))}
            </div>
          </div>
        </section>

        {/* 3. ORGANIZATIONS I'VE WORKED WITH */}
        <section className="bg-[#F8FAF9] py-16 border-b border-[#E5E7EB]">
          <div className="mx-auto max-w-[1160px] px-5 sm:px-6 text-center">
            <RevealBlock>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B192C] mb-10">
                Organizations I&apos;ve Worked With
              </h2>
            </RevealBlock>
            <div className="grid gap-6 sm:grid-cols-3">
              {organizations.map((org, idx) => (
                <RevealBlock key={org.id} delayMs={idx * 70} className="flex flex-col items-center">
                  <div className="card-hover-lift flex h-24 w-full items-center justify-center rounded-xl border border-[#E5E7EB] bg-white px-6 shadow-[0_6px_18px_rgba(6,74,54,0.06)]">
                    <div className="flex items-center gap-3">
                      {org.logoUrl ? (
                        <img
                          src={org.logoUrl}
                          alt={org.name}
                          referrerPolicy="no-referrer"
                          className="h-11 w-11 rounded-lg object-contain"
                        />
                      ) : (
                        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#ECFDF5] text-sm font-extrabold text-[#0D7A5F]">
                          {org.monogram}
                        </span>
                      )}
                      <div className="text-left">
                        <p className="text-sm font-extrabold text-[#0B192C] leading-tight">
                          {org.name}
                        </p>
                        <p className="text-[11px] font-medium text-[#0D7A5F]">
                          {org.sublabel}
                        </p>
                      </div>
                    </div>
                  </div>
                  <p className="mt-2.5 text-xs font-medium text-[#4B5563]">{org.name}</p>
                </RevealBlock>
              ))}
            </div>
          </div>
        </section>

        {/* 4. SCRIPT WRITING */}
        <section id="script-writing" className="bg-white py-20">
          <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
            <RevealBlock>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B192C] mb-8">
                Script Writing
              </h2>
            </RevealBlock>

            <div className="grid gap-6 md:grid-cols-3">
              {scripts.map((item, idx) => (
                <RevealBlock key={item.id} delayMs={idx * 70}>
                  <div
                    className={`card-hover-lift flex h-full flex-col rounded-2xl bg-white p-6 shadow-[0_6px_20px_rgba(6,74,54,0.05)] ${
                      item.featured
                        ? 'border-2 border-[#0D7A5F]'
                        : 'border border-[#E5E7EB] hover:border-[#0D7A5F]/50'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#E6F4EF] text-[#0D7A5F]">
                        <FileText className="h-4 w-4" />
                      </span>
                      <span className="font-bangla text-xs font-bold text-[#0D7A5F]">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="font-bangla mt-4 text-lg font-bold text-[#0B192C]">
                      {item.title}
                    </h3>
                    <p className="font-bangla mt-2 text-xs leading-relaxed text-[#4B5563] line-clamp-2">
                      {item.excerpt}
                    </p>

                    <div className="mt-5 pt-4 border-t border-[#F3F4F6] mt-auto">
                      <button
                        type="button"
                        onClick={() => setSelectedScript(item)}
                        className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                          item.featured
                            ? 'bg-[#0D7A5F] text-white hover:bg-[#0B664F]'
                            : 'bg-[#EEF8F4] text-[#065F46] hover:bg-[#0D7A5F] hover:text-white'
                        }`}
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        Read Script
                      </button>
                    </div>
                  </div>
                </RevealBlock>
              ))}
            </div>
          </div>
        </section>

        {/* 5. COMMERCIAL (4-COLUMN VERTICAL 9:16 CARDS WITH BOUNCE ON HOVER) */}
        <section id="commercial" className="bg-[#FAFBFB] py-20 border-t border-[#E5E7EB]">
          <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
            <RevealBlock>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B192C] mb-8">
                Commercial
              </h2>
            </RevealBlock>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {commercialVideos.map((vid, idx) => (
                <RevealBlock key={vid.id} delayMs={idx * 65}>
                  <button
                    type="button"
                    onClick={() => setSelectedVideo(vid)}
                    className="group card-hover-lift flex w-full flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white text-left shadow-[0_6px_18px_rgba(6,74,54,0.05)] cursor-pointer"
                  >
                    <div className="relative aspect-[9/14] w-full overflow-hidden bg-black">
                      {vid.image && (
                        <img
                          src={vid.image}
                          alt={vid.imageAlt ?? vid.title}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          className="img-hover-bounce h-full w-full object-cover"
                        />
                      )}
                      <div className="absolute inset-0 bg-black/25 flex items-center justify-center group-hover:bg-black/35 transition-colors">
                        <span className="play-spring flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#34D399] bg-[#064A36]/75 text-white shadow-lg">
                          <Play className="h-5 w-5 translate-x-[1px] fill-current" />
                        </span>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="text-sm font-bold text-[#0B192C] group-hover:text-[#0D7A5F] transition-colors">
                        {vid.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#4B5563] line-clamp-1">
                        {vid.subtitle}
                      </p>
                    </div>
                  </button>
                </RevealBlock>
              ))}
            </div>
          </div>
        </section>

        {/* 6. EXPLAINER VIDEOS & SAAS ANIMATION */}
        <section id="explainer-videos" className="bg-white py-20 border-t border-[#E5E7EB]">
          <div id="saas-animation" className="mx-auto max-w-[1160px] px-5 sm:px-6">
            <RevealBlock>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B192C] mb-8">
                Explainer Videos &amp; SaaS Animation
              </h2>
            </RevealBlock>

            <div className="grid gap-6 md:grid-cols-3">
              {explainerVideos.map((vid, idx) => (
                <RevealBlock key={vid.id} delayMs={idx * 70}>
                  <button
                    type="button"
                    onClick={() => setSelectedVideo(vid)}
                    className="group card-hover-lift flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white text-left shadow-[0_6px_18px_rgba(6,74,54,0.05)] hover:border-[#0D7A5F]/50 cursor-pointer"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#062B20]">
                      {vid.image ? (
                        <img
                          src={vid.image}
                          alt={vid.imageAlt ?? vid.title}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          className="img-hover-bounce h-full w-full object-cover opacity-85"
                        />
                      ) : (
                        <div className="flex h-full w-full items-start justify-between p-4 text-[11px] font-bold tracking-wider text-[#34D399]">
                          <span>{vid.badgeText || vid.category}</span>
                          <span className="text-white/60">16:9</span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                        <span className="play-spring flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#34D399] bg-[#064A36]/80 text-white">
                          <Play className="h-4 w-4 translate-x-[1px] fill-current" />
                        </span>
                      </div>
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <h3 className="text-base font-bold text-[#0B192C]">{vid.title}</h3>
                      <p className="mt-1 text-xs text-[#4B5563]">{vid.subtitle}</p>
                      <p className="mt-auto pt-3 text-[11px] leading-relaxed text-[#4B5563]">
                        <span className="font-bold text-[#0D7A5F]">My role:</span> {vid.role}
                      </p>
                    </div>
                  </button>
                </RevealBlock>
              ))}
            </div>
          </div>
        </section>

        {/* 7. DOCUMENTARY */}
        <section id="documentary" className="bg-[#FAFBFB] py-20 border-t border-[#E5E7EB]">
          <div id="talking-head" className="mx-auto max-w-[1160px] px-5 sm:px-6">
            <div id="creator-content" />
            <div id="promotional-content" />
            <RevealBlock>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B192C] mb-8">
                Documentary
              </h2>
            </RevealBlock>

            <div className="grid gap-6 md:grid-cols-3">
              {documentaryVideos.map((vid, idx) => (
                <RevealBlock key={vid.id} delayMs={idx * 70}>
                  <button
                    type="button"
                    onClick={() => setSelectedVideo(vid)}
                    className={`group card-hover-lift flex h-full w-full flex-col overflow-hidden rounded-2xl bg-white text-left shadow-[0_6px_18px_rgba(6,74,54,0.06)] cursor-pointer ${
                      idx === 0
                        ? 'border-2 border-[#0D7A5F]'
                        : 'border border-[#E5E7EB] hover:border-[#0D7A5F]/50'
                    }`}
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#06261D]">
                      {vid.image ? (
                        <img
                          src={vid.image}
                          alt={vid.imageAlt ?? vid.title}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          className="img-hover-bounce h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col justify-between p-4 bg-gradient-to-br from-[#062B20] to-[#041812]">
                          <div className="flex items-center justify-between text-[11px] font-bold text-[#34D399]">
                            <span>{vid.badgeText || vid.category}</span>
                            <span className="text-white/60">16:9</span>
                          </div>
                          <p className="text-sm font-bold text-white">{vid.title}</p>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                        <span className="play-spring flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#34D399] bg-[#064A36]/75 text-white">
                          <Play className="h-5 w-5 translate-x-[1px] fill-current" />
                        </span>
                      </div>
                    </div>

                    <div className="p-5 flex flex-1 flex-col">
                      <h3 className="text-base font-bold text-[#0B192C]">{vid.title}</h3>
                      <p className="mt-1 text-xs text-[#4B5563]">{vid.subtitle}</p>
                      <p className="mt-auto pt-4 border-t border-[#F3F4F6] text-[11px] leading-relaxed text-[#4B5563]">
                        <span className="font-bold text-[#0D7A5F]">My role:</span> {vid.role}
                      </p>
                    </div>
                  </button>
                </RevealBlock>
              ))}
            </div>
          </div>
        </section>

        {/* 8. CINEMATOGRAPHY GALLERY WITH FILTER TABS & BOUNCE */}
        <section id="cinematography" className="bg-white py-20 border-t border-[#E5E7EB]">
          <div id="graphic-design" className="mx-auto max-w-[1160px] px-5 sm:px-6">
            <RevealBlock className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B192C]">
                Cinematography
              </h2>

              <div
                role="tablist"
                aria-label="Filter cinematography items"
                className="flex flex-wrap items-center gap-2"
              >
                {[
                  { id: 'all' as const, label: `All (${gallery.length})` },
                  { id: 'photo' as const, label: `Photos (${photoCount})` },
                  { id: 'video' as const, label: `Videos (${videoCount})` },
                ].map((pill) => {
                  const active = cineFilter === pill.id;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setCineFilter(pill.id)}
                      className={`rounded-lg px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0D7A5F] text-white'
                          : 'border border-[#D1D5DB] bg-white text-[#374151] hover:border-[#0D7A5F] hover:text-[#0D7A5F]'
                      }`}
                    >
                      {pill.label}
                    </button>
                  );
                })}
              </div>
            </RevealBlock>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredGallery.map((item, idx) => (
                <RevealBlock key={item.id} delayMs={idx * 60}>
                  <button
                    type="button"
                    onClick={() => setSelectedGallery(item)}
                    className="group card-hover-lift relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F3F4F6] text-left shadow-sm cursor-pointer"
                  >
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="img-hover-bounce h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex flex-col justify-end p-4 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                      <p className="text-[11px] font-bold text-[#6EE7B7]">
                        {item.type === 'video' ? 'BTS Video' : 'Still Frame'} ·{' '}
                        {item.location}
                      </p>
                      <p className="text-sm font-bold text-white">{item.title}</p>
                    </div>
                  </button>
                </RevealBlock>
              ))}
            </div>
          </div>
        </section>

        {/* 9. SERVICES (3x2 GRID) */}
        <section id="services" className="bg-[#FAFBFB] py-20 border-t border-[#E5E7EB]">
          <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
            <RevealBlock>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B192C] mb-8">
                Services
              </h2>
            </RevealBlock>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {services.map((svc, idx) => (
                <RevealBlock key={svc.id} delayMs={idx * 55}>
                  <div
                    className={`card-hover-lift flex h-full flex-col rounded-2xl bg-white p-6 shadow-[0_6px_18px_rgba(6,74,54,0.05)] ${
                      svc.featured
                        ? 'border-2 border-[#0D7A5F]'
                        : 'border border-[#E5E7EB] hover:border-[#0D7A5F]/50'
                    }`}
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E6F4EF]">
                      {renderServiceIcon(svc.icon)}
                    </div>
                    <h3 className="mt-5 text-base font-bold text-[#0B192C]">{svc.title}</h3>
                    <p className="mt-1.5 text-sm text-[#4B5563]">{svc.desc}</p>
                    <button
                      type="button"
                      onClick={() => handleQuoteClick(svc.title)}
                      className="mt-6 pt-4 border-t border-[#F3F4F6] mt-auto inline-flex items-center gap-1.5 text-xs font-bold text-[#0D7A5F] hover:text-[#064A36] text-left cursor-pointer"
                    >
                      Get a Quote
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </RevealBlock>
              ))}
            </div>

            {/* How I Work strip */}
            <div className="mt-16 pt-12 border-t border-[#E5E7EB]">
              <h3 className="text-xl font-extrabold text-[#0B192C] mb-6">How I Work</h3>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {WORK_STEPS.map((w, idx) => (
                  <RevealBlock key={w.step} delayMs={idx * 60}>
                    <div className="card-hover-lift h-full rounded-xl border border-[#E5E7EB] bg-white p-5">
                      <span className="text-xs font-extrabold text-[#0D7A5F] tabular-nums">
                        {w.step}
                      </span>
                      <h4 className="mt-1.5 text-sm font-bold text-[#0B192C]">{w.title}</h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">{w.desc}</p>
                    </div>
                  </RevealBlock>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 10. EXPERIENCE & SKILLS */}
        <section id="experience" className="bg-white py-16 border-t border-[#E5E7EB]">
          <div className="mx-auto max-w-[1160px] px-5 sm:px-6 grid gap-12 lg:grid-cols-12">
            <RevealBlock className="lg:col-span-6">
              <h2 className="text-2xl font-extrabold text-[#0B192C] mb-6">Experience</h2>
              <div className="space-y-5">
                {EXPERIENCE_ITEMS.map((exp) => (
                  <div
                    key={exp.period}
                    className="card-hover-lift rounded-xl border border-[#E5E7EB] bg-[#FAFBFB] p-5"
                  >
                    <p className="text-xs font-bold text-[#0D7A5F]">{exp.period}</p>
                    <h3 className="mt-1 text-base font-bold text-[#0B192C]">{exp.role}</h3>
                    <p className="text-xs font-medium text-[#4B5563]">{exp.org}</p>
                    <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">
                      {exp.detail}
                    </p>
                  </div>
                ))}
              </div>
            </RevealBlock>

            <RevealBlock delayMs={100} className="lg:col-span-6">
              <div id="skills">
                <h2 className="text-2xl font-extrabold text-[#0B192C] mb-6">Skills</h2>
                <div className="space-y-5">
                  {SKILL_GROUPS.map((group) => (
                    <div
                      key={group.title}
                      className="card-hover-lift rounded-xl border border-[#E5E7EB] bg-[#FAFBFB] p-5"
                    >
                      <h3 className="text-sm font-bold text-[#0B192C] mb-3">
                        {group.title}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md border border-[#B8E4D4] bg-[#EEF8F4] px-3 py-1 text-xs font-semibold text-[#065F46]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </RevealBlock>
          </div>
        </section>

        {/* 11. CONTACT */}
        <ContactBlock
          profile={profile}
          services={services}
          selectedService={contactService}
          onServiceChange={setContactService}
        />

        {/* 12. BOTTOM EMERALD DOTTED CTA BANNER */}
        <section className="bg-white pb-16 px-5 sm:px-6">
          <RevealBlock>
            <div className="bg-emerald-dots mx-auto max-w-[1160px] rounded-2xl px-6 py-10 sm:py-12 text-center shadow-lg">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Ready to bring your story to screen?
              </h2>
              <p className="mt-2 text-sm text-[#D1FAE5]">
                Tell me about your next commercial, reel, or documentary.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-bold text-[#064A36] hover:bg-[#ECFDF5] hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  Request a Quote
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-6 py-3 text-sm font-bold text-white hover:bg-[#1EBE5D] hover:-translate-y-0.5 transition-all"
                >
                  <MessageCircle className="h-4 w-4 fill-white" />
                  WhatsApp Me
                </a>
              </div>
            </div>
          </RevealBlock>
        </section>
      </main>

      {/* 13. DEEP EMERALD FOOTER */}
      <footer className="bg-[#043D2C] text-white">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-6 py-14">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <img
                  src={profile.avatarUrl}
                  alt={profile.name}
                  referrerPolicy="no-referrer"
                  className="h-11 w-11 rounded-full object-cover object-top ring-2 ring-white/25 bg-[#EEF8F4]"
                />
                <div>
                  <p className="text-sm font-bold text-white">{profile.name}</p>
                  <p className="text-[11px] font-medium text-[#6EE7B7]">
                    {profile.subtitle}
                  </p>
                </div>
              </div>
              <p className="text-xs text-white/75">{profile.tagline}</p>
              <button
                type="button"
                onClick={() => setAdminOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-2.5 py-1 text-[11px] font-semibold text-[#A7F3D0] hover:bg-white/10 transition-colors cursor-pointer"
              >
                <Lock className="h-3 w-3" />
                Owner Edit Panel
              </button>
            </div>

            {/* Explore */}
            <div>
              <h3 className="text-[11px] font-bold tracking-wider uppercase text-[#6EE7B7] mb-3.5">
                Explore
              </h3>
              <ul className="space-y-2 text-xs text-white/85">
                {[
                  { id: 'selected-work', label: 'Selected Work' },
                  { id: 'services', label: 'Services' },
                  { id: 'experience', label: 'Experience' },
                  { id: 'skills', label: 'Skills' },
                  { id: 'contact', label: 'Contact' },
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(link.id)}
                      className="hover:text-[#6EE7B7] transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Work */}
            <div>
              <h3 className="text-[11px] font-bold tracking-wider uppercase text-[#6EE7B7] mb-3.5">
                Work
              </h3>
              <ul className="space-y-2 text-xs text-white/85">
                {[
                  { id: 'script-writing', label: 'Script Writing' },
                  { id: 'video-editing', label: 'Video Editing' },
                  { id: 'cinematography', label: 'Cinematography' },
                  { id: 'commercial', label: 'Commercial' },
                  { id: 'explainer-videos', label: 'Explainer Videos' },
                  { id: 'documentary', label: 'Documentary' },
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(link.id)}
                      className="hover:text-[#6EE7B7] transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-[11px] font-bold tracking-wider uppercase text-[#6EE7B7] mb-3.5">
                Contact
              </h3>
              <ul className="space-y-2.5 text-xs text-white/85">
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 hover:text-[#6EE7B7]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#6EE7B7]" />
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 hover:text-[#6EE7B7]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#6EE7B7]" />
                    {profile.email}
                  </a>
                </li>
                <li className="inline-flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-[#6EE7B7]" />
                  {profile.phoneDisplay}
                </li>
                <li className="inline-flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-[#6EE7B7]" />
                  {profile.location}
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-white/70">
              © 2026 {profile.name}. All rights reserved.
            </p>

            <div className="flex flex-wrap items-center gap-2">
              {[
                { name: 'YouTube', bg: 'bg-[#FF0000]', href: profile.socialYoutube },
                { name: 'LinkedIn', bg: 'bg-[#0A66C2]', href: profile.socialLinkedin },
                { name: 'Facebook', bg: 'bg-[#1877F2]', href: profile.socialFacebook },
                { name: 'Pinterest', bg: 'bg-[#E60023]', href: profile.socialPinterest },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href || '#'}
                  target="_blank"
                  rel="noreferrer"
                  className={`${social.bg} rounded-full px-3.5 py-1.5 text-[11px] font-bold text-white hover:opacity-90 hover:-translate-y-0.5 transition-all`}
                >
                  {social.name}
                </a>
              ))}

              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="ml-2 inline-flex items-center gap-1 text-xs font-semibold text-white/85 hover:text-white cursor-pointer"
              >
                Back to top
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Bottom-Right Chat/WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="hero-float-2 fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#0D7A5F] text-white shadow-[0_8px_24px_rgba(6,74,54,0.35)] hover:bg-[#0B664F] hover:scale-110 transition-all"
      >
        <MessageCircle className="h-5 w-5 fill-white" />
      </a>

      {/* Modals & Admin Edit Panel */}
      <ScriptReaderModal script={selectedScript} onClose={() => setSelectedScript(null)} />
      <VideoPlayerModal video={selectedVideo} onClose={() => setSelectedVideo(null)} />
      <GalleryLightboxModal item={selectedGallery} onClose={() => setSelectedGallery(null)} />
      <AdminPanel
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        data={siteData}
        onDataChange={setSiteData}
      />
    </div>
  );
}
