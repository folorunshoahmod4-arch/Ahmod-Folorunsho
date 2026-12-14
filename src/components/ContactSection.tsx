import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { CREATOR_PROFILE } from '../data/portfolio';
import {
  buildMailtoInquiryUrl,
  buildWhatsAppInquiryUrl,
  formatBriefMessage,
  validateBrief,
  type BriefFormValues,
} from '../utils/portfolioLogic';

interface ContactSectionProps {
  prefillVideoType?: string;
  prefillReference?: string;
}

const VIDEO_TYPE_OPTIONS = [
  'AI Drama Ads',
  'Brand Campaigns',
  'Motion & Direct Response',
  'AI Podcast',
  'Custom Campaign Package',
];

export function ContactSection({
  prefillVideoType,
  prefillReference,
}: ContactSectionProps) {
  const [copiedTarget, setCopiedTarget] = useState<string | null>(null);
  const [formValues, setFormValues] = useState<BriefFormValues>({
    name: '',
    brand: '',
    videoType: 'AI Drama Ads',
    details: '',
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof BriefFormValues, string>>
  >({});
  const [preparedBrief, setPreparedBrief] = useState<BriefFormValues | null>(
    null
  );

  useEffect(() => {
    if (!prefillVideoType) return;
    setFormValues((prev) => ({
      ...prev,
      videoType: prefillVideoType,
      details: prefillReference
        ? `Interested in a production inspired by "${prefillReference}". `
        : prev.details,
    }));
    setPreparedBrief(null);
  }, [prefillVideoType, prefillReference]);

  async function handleCopy(text: string, key: string) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback for restricted clipboard environments
    }
    setCopiedTarget(key);
    window.setTimeout(() => {
      setCopiedTarget((current) => (current === key ? null : current));
    }, 2200);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validateBrief(formValues);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setPreparedBrief(null);
      return;
    }
    setErrors({});
    setPreparedBrief({ ...formValues });
  }

  const directWhatsAppUrl = `https://wa.me/${CREATOR_PROFILE.contacts.whatsappDigits}?text=${encodeURIComponent(
    "Hi Ahmod, I saw your AI video portfolio and I'd love to discuss a project."
  )}`;

  return (
    <section id="contact" className="py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Direct Booking Channels */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#E5A93B]">
              Book a Production
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F3EF] sm:text-4xl">
              Let&apos;s direct your next high-converting AI video
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A6A39E]">
              Have a product launch, ad script, or brand campaign in mind? Reach out directly on WhatsApp Business or email for fast turnaround availability.
            </p>

            {/* Primary WhatsApp Business Link */}
            <div className="mt-8">
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-lg bg-[#E5A93B] px-6 text-sm font-semibold text-[#08080A] transition-colors hover:bg-[#F0BC58] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F3EF] sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Business: {CREATOR_PROFILE.contacts.whatsappDisplay}
              </a>
            </div>

            {/* Direct Booking Emails */}
            <div className="mt-10 space-y-4 border-t border-white/8 pt-8">
              <p className="text-xs font-medium text-[#787570]">
                Booking Emails
              </p>

              {[
                {
                  key: 'primary-email',
                  label: 'Primary booking email',
                  email: CREATOR_PROFILE.contacts.primaryEmail,
                },
                {
                  key: 'secondary-email',
                  label: 'Alternate booking email',
                  email: CREATOR_PROFILE.contacts.secondaryEmail,
                },
              ].map((item) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/8 bg-[#111114] px-4 py-3"
                >
                  <a
                    href={`mailto:${item.email}`}
                    className="min-w-0 truncate text-sm font-medium text-[#F5F3EF] transition-colors hover:text-[#E5A93B]"
                  >
                    {item.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(item.email, item.key)}
                    aria-label={`Copy ${item.email}`}
                    className="inline-flex h-9 items-center gap-1.5 rounded-md border border-white/10 px-3 text-xs font-medium text-[#A6A39E] whitespace-nowrap shrink-0 transition-colors hover:border-white/25 hover:text-[#F5F3EF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93B]"
                  >
                    {copiedTarget === item.key ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#E5A93B]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>

            {/* Social Profiles */}
            <div className="mt-8 border-t border-white/8 pt-6">
              <p className="text-xs font-medium text-[#787570]">
                Social Channels
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-6">
                <a
                  href={CREATOR_PROFILE.contacts.xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 text-sm font-medium text-[#F5F3EF] transition-colors hover:text-[#E5A93B]"
                >
                  X · {CREATOR_PROFILE.contacts.xHandle}
                  <ArrowUpRight className="h-4 w-4 text-[#E5A93B]" aria-hidden="true" />
                </a>
                <a
                  href={CREATOR_PROFILE.contacts.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 text-sm font-medium text-[#F5F3EF] transition-colors hover:text-[#E5A93B]"
                >
                  Facebook
                  <ArrowUpRight className="h-4 w-4 text-[#E5A93B]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Quick Project Brief Builder */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-[#111114] p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-[#F5F3EF]">
                Start a Project Brief
              </h3>
              <p className="mt-1.5 text-sm text-[#A6A39E]">
                Fill in your project details to generate a ready-to-send inquiry for WhatsApp Business or email.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="brief-name"
                      className="block text-sm font-medium text-[#D5D2CC]"
                    >
                      Your Name
                    </label>
                    <input
                      id="brief-name"
                      name="name"
                      type="text"
                      value={formValues.name}
                      onChange={(e) => {
                        setFormValues((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="e.g. Tunde Adeyemi"
                      className="mt-2 h-11 w-full rounded-lg border border-white/12 bg-[#08080A] px-3.5 text-sm text-[#F5F3EF] placeholder:text-[#787570] focus:border-[#E5A93B] focus:outline-none focus:ring-1 focus:ring-[#E5A93B]"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs text-rose-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="brief-brand"
                      className="block text-sm font-medium text-[#D5D2CC]"
                    >
                      Brand / Company
                    </label>
                    <input
                      id="brief-brand"
                      name="brand"
                      type="text"
                      value={formValues.brand}
                      onChange={(e) => {
                        setFormValues((prev) => ({ ...prev, brand: e.target.value }));
                        if (errors.brand) setErrors((prev) => ({ ...prev, brand: undefined }));
                      }}
                      placeholder="e.g. Rango Hub"
                      className="mt-2 h-11 w-full rounded-lg border border-white/12 bg-[#08080A] px-3.5 text-sm text-[#F5F3EF] placeholder:text-[#787570] focus:border-[#E5A93B] focus:outline-none focus:ring-1 focus:ring-[#E5A93B]"
                    />
                    {errors.brand && (
                      <p role="alert" className="mt-1.5 text-xs text-rose-400">
                        {errors.brand}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="brief-video-type"
                    className="block text-sm font-medium text-[#D5D2CC]"
                  >
                    Video Style Needed
                  </label>
                  <select
                    id="brief-video-type"
                    name="videoType"
                    value={formValues.videoType}
                    onChange={(e) =>
                      setFormValues((prev) => ({ ...prev, videoType: e.target.value }))
                    }
                    className="mt-2 h-11 w-full rounded-lg border border-white/12 bg-[#08080A] px-3.5 text-sm text-[#F5F3EF] focus:border-[#E5A93B] focus:outline-none focus:ring-1 focus:ring-[#E5A93B]"
                  >
                    {VIDEO_TYPE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="brief-details"
                    className="block text-sm font-medium text-[#D5D2CC]"
                  >
                    Script Idea, Goal &amp; Timeline
                  </label>
                  <textarea
                    id="brief-details"
                    name="details"
                    rows={4}
                    value={formValues.details}
                    onChange={(e) => {
                      setFormValues((prev) => ({ ...prev, details: e.target.value }));
                      if (errors.details) {
                        setErrors((prev) => ({ ...prev, details: undefined }));
                      }
                    }}
                    placeholder="Tell me about your product, target audience, number of videos, and preferred deadline..."
                    className="mt-2 w-full rounded-lg border border-white/12 bg-[#08080A] px-3.5 py-3 text-sm text-[#F5F3EF] placeholder:text-[#787570] focus:border-[#E5A93B] focus:outline-none focus:ring-1 focus:ring-[#E5A93B]"
                  />
                  {errors.details && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.details}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#E5A93B] px-6 text-sm font-semibold text-[#08080A] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F0BC58] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F3EF]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Prepare Inquiry
                  </button>
                </div>
              </form>

              {/* Prepared Ready-to-Send Actions */}
              {preparedBrief && (
                <div
                  data-testid="brief-ready-panel"
                  className="mt-6 border-t border-white/10 pt-6"
                >
                  <p className="text-sm font-semibold text-[#E5A93B]">
                    Brief ready — choose how to send it to Ahmod
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A6A39E]">
                    Your message is pre-filled for{' '}
                    <span className="text-[#F5F3EF]">{preparedBrief.brand}</span> ({preparedBrief.videoType}).
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppInquiryUrl(
                        CREATOR_PROFILE.contacts.whatsappDigits,
                        preparedBrief
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#E5A93B] px-4 text-xs font-semibold text-[#08080A] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F0BC58]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Send on WhatsApp
                    </a>

                    <a
                      href={buildMailtoInquiryUrl(
                        CREATOR_PROFILE.contacts.primaryEmail,
                        preparedBrief
                      )}
                      className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/15 px-4 text-xs font-medium text-[#F5F3EF] whitespace-nowrap shrink-0 transition-colors hover:border-white/30 hover:bg-white/5"
                    >
                      <Mail className="h-4 w-4 text-[#E5A93B]" aria-hidden="true" />
                      Send via Email
                    </a>

                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(formatBriefMessage(preparedBrief), 'brief-text')
                      }
                      className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/10 px-4 text-xs font-medium text-[#A6A39E] whitespace-nowrap shrink-0 transition-colors hover:border-white/25 hover:text-[#F5F3EF]"
                    >
                      {copiedTarget === 'brief-text' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#E5A93B]" aria-hidden="true" />
                          Brief Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy Brief Text
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
