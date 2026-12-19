import { useState } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import { ServiceData, SiteProfileData } from '../services/cmsService';

interface ContactBlockProps {
  profile: SiteProfileData;
  services: ServiceData[];
  selectedService: string;
  onServiceChange: (value: string) => void;
}

export function ContactBlock({
  profile,
  services,
  selectedService,
  onServiceChange,
}: ContactBlockProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [timeline, setTimeline] = useState('');
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');
  const [sentInfo, setSentInfo] = useState<{
    name: string;
    service: string;
    message: string;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !selectedService || !timeline.trim() || !details.trim()) {
      setError('Please complete all required (*) fields before sending.');
      return;
    }
    setError('');
    const composed = `Hi ${profile.name},\n\nName: ${name.trim()}\nPhone/WhatsApp: ${phone.trim() || 'Not provided'}\nService: ${selectedService}\nTimeline: ${timeline.trim()}\n\nProject Details:\n${details.trim()}`;
    setSentInfo({
      name: name.trim(),
      service: selectedService,
      message: composed,
    });
    setName('');
    setPhone('');
    setTimeline('');
    setDetails('');
  };

  const whatsappDirect = `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(
    sentInfo?.message ?? `Hi ${profile.name}, I would like to start a project.`
  )}`;

  return (
    <section id="contact" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12 items-start">
          {/* Left Info */}
          <div className="lg:col-span-5 pt-2">
            <h2 className="text-3xl sm:text-[34px] font-extrabold tracking-tight text-[#0B192C]">
              Contact
            </h2>
            <p className="mt-4 inline-flex items-center gap-2 text-sm text-[#4B5563]">
              <MapPin className="h-4 w-4 text-[#0D7A5F] shrink-0" />
              {profile.location}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={whatsappDirect}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0D7A5F] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#0B664F] hover:-translate-y-0.5 transition-all"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-[#D1D5DB] bg-white px-5 py-2.5 text-sm font-semibold text-[#0B192C] hover:border-[#0D7A5F] hover:text-[#0D7A5F] transition-colors"
              >
                <Mail className="h-4 w-4" />
                {profile.email}
              </a>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7 rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8 shadow-[0_12px_36px_rgba(6,74,54,0.08)]">
            <h3 className="text-xl sm:text-2xl font-bold text-[#0B192C] mb-6">
              Start a Project or Collaboration
            </h3>

            {sentInfo ? (
              <div className="rounded-xl border border-[#B8E4D4] bg-[#EEF8F4] p-6 space-y-4 modal-pop">
                <div className="flex items-center gap-2.5 text-[#064A36]">
                  <CheckCircle2 className="h-5 w-5" />
                  <p className="font-bold text-base">
                    Ready to send, {sentInfo.name}!
                  </p>
                </div>
                <p className="text-sm text-[#374151] leading-relaxed">
                  Your brief for <span className="font-semibold">{sentInfo.service}</span> is
                  prepared. Click below to open it directly in WhatsApp or email.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={whatsappDirect}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0D7A5F] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0B664F]"
                  >
                    <Send className="h-4 w-4" />
                    Open in WhatsApp
                  </a>
                  <a
                    href={`mailto:${profile.email}?subject=${encodeURIComponent(
                      `Project Inquiry: ${sentInfo.service}`
                    )}&body=${encodeURIComponent(sentInfo.message)}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#0D7A5F] bg-white px-5 py-2.5 text-sm font-bold text-[#0D7A5F] hover:bg-[#EEF8F4]"
                  >
                    <Mail className="h-4 w-4" />
                    Send by Email
                  </a>
                  <button
                    type="button"
                    onClick={() => setSentInfo(null)}
                    className="px-3 py-2 text-sm font-semibold text-[#4B5563] hover:text-[#0B192C] cursor-pointer"
                  >
                    New inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="c-name"
                      className="block text-xs font-bold text-[#0B192C] mb-1.5"
                    >
                      Name <span className="text-[#0D7A5F]">*</span>
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-lg border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm text-[#0B192C] placeholder:text-[#9CA3AF] focus:border-[#0D7A5F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="c-phone"
                      className="block text-xs font-bold text-[#0B192C] mb-1.5"
                    >
                      Phone / WhatsApp{' '}
                      <span className="font-normal text-[#6B7280]">(optional)</span>
                    </label>
                    <input
                      id="c-phone"
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+880 1..."
                      className="w-full rounded-lg border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm text-[#0B192C] placeholder:text-[#9CA3AF] focus:border-[#0D7A5F] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="c-service"
                      className="block text-xs font-bold text-[#0B192C] mb-1.5"
                    >
                      Service <span className="text-[#0D7A5F]">*</span>
                    </label>
                    <select
                      id="c-service"
                      value={selectedService}
                      onChange={(e) => onServiceChange(e.target.value)}
                      className="w-full rounded-lg border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm text-[#0B192C] focus:border-[#0D7A5F] focus:outline-none"
                    >
                      <option value="">Select a service</option>
                      {services.map((svc) => (
                        <option key={svc.id} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                      <option value="Script Writing">Script Writing</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="c-timeline"
                      className="block text-xs font-bold text-[#0B192C] mb-1.5"
                    >
                      Timeline <span className="text-[#0D7A5F]">*</span>
                    </label>
                    <input
                      id="c-timeline"
                      type="text"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      placeholder="e.g., Within 2 weeks, Flexible"
                      className="w-full rounded-lg border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm text-[#0B192C] placeholder:text-[#9CA3AF] focus:border-[#0D7A5F] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="c-details"
                    className="block text-xs font-bold text-[#0B192C] mb-1.5"
                  >
                    Project Details <span className="text-[#0D7A5F]">*</span>
                  </label>
                  <textarea
                    id="c-details"
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Share your idea, deliverables, or links..."
                    className="w-full rounded-lg border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm text-[#0B192C] placeholder:text-[#9CA3AF] focus:border-[#0D7A5F] focus:outline-none resize-y"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-semibold text-red-700">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0D7A5F] px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#0B664F] hover:-translate-y-0.5 active:scale-[0.98] transition-all cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  Send via WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
