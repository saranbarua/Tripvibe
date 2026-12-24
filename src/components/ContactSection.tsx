import { useEffect, useState, type FormEvent } from "react";
import {
  Check,
  Copy,
  ExternalLink,
  Facebook,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import {
  BRAND,
  SERVICE_DROPDOWN_OPTIONS,
  buildWhatsAppUrl,
} from "../data/tripvibeData";
import { Reveal } from "./MotionPrimitives";

interface ContactSectionProps {
  preselectedService?: string;
  preselectedDestination?: string;
}

interface InquiryFormState {
  fullName: string;
  whatsapp: string;
  email: string;
  service: string;
  destination: string;
  travelDate: string;
  message: string;
}

const INITIAL_FORM: InquiryFormState = {
  fullName: "",
  whatsapp: "",
  email: "",
  service: SERVICE_DROPDOWN_OPTIONS[0],
  destination: "",
  travelDate: "",
  message: "",
};

export function ContactSection({
  preselectedService,
  preselectedDestination,
}: ContactSectionProps) {
  const [form, setForm] = useState<InquiryFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<
    Partial<Record<keyof InquiryFormState, string>>
  >({});
  const [readyMessage, setReadyMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService || preselectedDestination) {
      setForm((prev) => ({
        ...prev,
        service: preselectedService || prev.service,
        destination: preselectedDestination ?? prev.destination,
      }));
      setReadyMessage(null);
    }
  }, [preselectedService, preselectedDestination]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof InquiryFormState, string>> = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (!form.whatsapp.trim() || form.whatsapp.replace(/\D/g, "").length < 8) {
      nextErrors.whatsapp = "Please enter a valid WhatsApp or phone number.";
    }
    if (
      form.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.destination.trim()) {
      nextErrors.destination = "Please enter your destination country.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const lines = [
      "Hello TripVibe! I would like to submit a travel inquiry:",
      "",
      `Full Name: ${form.fullName.trim()}`,
      `WhatsApp Number: ${form.whatsapp.trim()}`,
      form.email.trim() ? `Email Address: ${form.email.trim()}` : null,
      `Interested Service: ${form.service}`,
      `Destination Country: ${form.destination.trim()}`,
      form.travelDate ? `Preferred Travel Date: ${form.travelDate}` : null,
      form.message.trim() ? `Message: ${form.message.trim()}` : null,
    ].filter(Boolean);

    setReadyMessage(lines.join("\n"));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!readyMessage) return;
    try {
      await navigator.clipboard.writeText(readyMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const updateField = (field: keyof InquiryFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const readyWhatsAppUrl = readyMessage
    ? buildWhatsAppUrl(readyMessage, BRAND.phone1Raw)
    : "#";

  return (
    <section
      id="contact"
      className="relative bg-gradient-to-br from-[#0F1B42] via-[#14285E] to-[#183B78] text-white py-24 lg:py-28 overflow-hidden"
    >
      {/* Warm Orange Sunset Radial Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(255,138,36,0.28)_0%,rgba(240,78,55,0.12)_42%,transparent_72%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(240,78,55,0.16)_0%,transparent_70%)] blur-2xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Direct Contact Details */}
          <Reveal className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-[13px] font-semibold tracking-[0.14em] uppercase text-[#FF8A24] mb-3">
                Get In Touch
              </p>
              <h2 className="font-display font-extrabold text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] tracking-[-0.02em] text-white">
                Let&apos;s Plan Your Next Journey.
              </h2>
              <p className="font-bn text-[17px] sm:text-[18px] leading-relaxed text-[#EAF4FF]/88 mt-4">
                আপনার ভ্রমণের পরিকল্পনা নিয়ে কথা বলতে চান? আমাদের সঙ্গে যোগাযোগ
                করুন।
              </p>
            </div>

            <div className="space-y-4">
              {/* Number 1 */}
              <div className="rounded-[22px] bg-white/8 border border-white/14 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[12px] font-medium text-[#FFB36B] mb-1">
                    WhatsApp / Phone 1 (Primary)
                  </p>
                  <p className="font-display font-bold text-[19px] text-white tabular-nums">
                    {BRAND.phone1Display}
                  </p>
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  <a
                    href={`tel:${BRAND.phone1Display.replace(/[\s-]/g, "")}`}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/12 hover:bg-white/22 text-white transition-colors"
                    aria-label={`Call ${BRAND.phone1Display}`}
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      "Hello TripVibe! I would like to ask about your travel services.",
                      BRAND.phone1Raw,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-semibold bg-[#FF8A24] hover:bg-[#F04E37] text-white transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Number 2 */}
              <div className="rounded-[22px] bg-white/8 border border-white/14 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[12px] font-medium text-[#EAF4FF]/70 mb-1">
                    WhatsApp / Phone 2
                  </p>
                  <p className="font-display font-bold text-[19px] text-white tabular-nums">
                    {BRAND.phone2Display}
                  </p>
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  <a
                    href={`tel:${BRAND.phone2Display.replace(/[\s-]/g, "")}`}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/12 hover:bg-white/22 text-white transition-colors"
                    aria-label={`Call ${BRAND.phone2Display}`}
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      "Hello TripVibe! I would like to ask about your travel services.",
                      BRAND.phone2Raw,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-semibold bg-white/14 hover:bg-white/24 text-white transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
              {/* Location */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=Moitree+Abason+Bayazid+Bostami+Chattogram"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-blue-200 bg-gradient-to-r from-[#101D46] to-[#183B78] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-orange-400 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                  <MapPin size={23} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold ">Moitree Abason-6th Floor</h3>
                  <p className="text-sm text-gray-500">
                    Bayazid Bostami Thana Road, Chattogram, Bangladesh
                  </p>
                  <span className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-orange-500">
                    View Location <ExternalLink size={14} />
                  </span>
                </div>
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Level-06%2C+Zeenat+Center-1%2C+East+Nasirabad%2C+Chittagong+4203%2C+Bangladesh"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-[22px] bg-white/8 hover:bg-white/12 border border-white/14 p-5 flex items-center justify-between gap-4 transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <span className="w-11 h-11 rounded-xl bg-[#FF8A24] text-white flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </span>

                  <div>
                    <p className="text-[12px] font-medium text-[#EAF4FF]/70">
                      Visit Our Office
                    </p>
                    <p className="font-display font-bold text-[16px] text-white">
                      Level-06, Zeenat Center-1
                    </p>
                    <p className="text-sm text-[#EAF4FF]/70 mt-1 leading-relaxed">
                      East Nasirabad, Chittagong-4203, Bangladesh
                    </p>
                  </div>
                </div>

                <ExternalLink
                  className="w-4 h-4 text-white/60 group-hover:text-[#FF8A24] transition-colors shrink-0"
                  aria-hidden="true"
                />
              </a>
              {/* Facebook */}
              <a
                href={BRAND.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-[22px] bg-white/8 hover:bg-white/12 border border-white/14 p-5 flex items-center justify-between gap-4 transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <span className="w-11 h-11 rounded-xl bg-[#1877F2] text-white flex items-center justify-center shrink-0">
                    <Facebook className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[12px] font-medium text-[#EAF4FF]/70">
                      Follow TripVibe
                    </p>
                    <p className="font-display font-bold text-[16px] text-white">
                      {BRAND.facebookHandle}
                    </p>
                  </div>
                </div>
                <ExternalLink
                  className="w-4 h-4 text-white/60 group-hover:text-[#FF8A24] transition-colors shrink-0"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>

          {/* Right Column: Validated WhatsApp Inquiry Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="bg-white text-[#101D46] rounded-[30px] p-7 sm:p-10 shadow-[0_28px_70px_rgba(4,9,26,0.42)]">
              {!readyMessage ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="mb-2">
                    <h3 className="font-display font-bold text-[24px] text-[#101D46]">
                      Send an Inquiry
                    </h3>
                    <p className="text-[14px] text-[#667085] mt-1">
                      Fill out your trip details below. We&apos;ll format
                      everything into a ready-to-send WhatsApp message for you
                      to review and send.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="tv-fullname"
                        className="block text-[13px] font-semibold text-[#101D46] mb-1.5"
                      >
                        Full Name <span className="text-[#F04E37]">*</span>
                      </label>
                      <input
                        id="tv-fullname"
                        type="text"
                        value={form.fullName}
                        onChange={(e) =>
                          updateField("fullName", e.target.value)
                        }
                        placeholder="e.g., Tanvir Ahmed"
                        className={`w-full rounded-xl px-4 py-3 text-[14.5px] bg-[#F8FAFC] border transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF8A24]/40 focus:border-[#FF8A24] ${
                          errors.fullName
                            ? "border-[#F04E37]"
                            : "border-[#101D46]/12"
                        }`}
                      />
                      {errors.fullName && (
                        <p className="text-[12px] text-[#C23622] mt-1">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="tv-whatsapp"
                        className="block text-[13px] font-semibold text-[#101D46] mb-1.5"
                      >
                        WhatsApp Number{" "}
                        <span className="text-[#F04E37]">*</span>
                      </label>
                      <input
                        id="tv-whatsapp"
                        type="tel"
                        value={form.whatsapp}
                        onChange={(e) =>
                          updateField("whatsapp", e.target.value)
                        }
                        placeholder="+880 1XXX-XXXXXX"
                        className={`w-full rounded-xl px-4 py-3 text-[14.5px] bg-[#F8FAFC] border transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF8A24]/40 focus:border-[#FF8A24] ${
                          errors.whatsapp
                            ? "border-[#F04E37]"
                            : "border-[#101D46]/12"
                        }`}
                      />
                      {errors.whatsapp && (
                        <p className="text-[12px] text-[#C23622] mt-1">
                          {errors.whatsapp}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="tv-email"
                        className="block text-[13px] font-semibold text-[#101D46] mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="tv-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => updateField("email", e.target.value)}
                        placeholder="you@example.com"
                        className={`w-full rounded-xl px-4 py-3 text-[14.5px] bg-[#F8FAFC] border transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF8A24]/40 focus:border-[#FF8A24] ${
                          errors.email
                            ? "border-[#F04E37]"
                            : "border-[#101D46]/12"
                        }`}
                      />
                      {errors.email && (
                        <p className="text-[12px] text-[#C23622] mt-1">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="tv-service"
                        className="block text-[13px] font-semibold text-[#101D46] mb-1.5"
                      >
                        Interested Service
                      </label>
                      <select
                        id="tv-service"
                        value={form.service}
                        onChange={(e) => updateField("service", e.target.value)}
                        className="w-full rounded-xl px-4 py-3 text-[14.5px] bg-[#F8FAFC] border border-[#101D46]/12 transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF8A24]/40 focus:border-[#FF8A24]"
                      >
                        {SERVICE_DROPDOWN_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="tv-destination"
                        className="block text-[13px] font-semibold text-[#101D46] mb-1.5"
                      >
                        Destination Country{" "}
                        <span className="text-[#F04E37]">*</span>
                      </label>
                      <input
                        id="tv-destination"
                        type="text"
                        value={form.destination}
                        onChange={(e) =>
                          updateField("destination", e.target.value)
                        }
                        placeholder="e.g., Poland, Portugal, Thailand"
                        className={`w-full rounded-xl px-4 py-3 text-[14.5px] bg-[#F8FAFC] border transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF8A24]/40 focus:border-[#FF8A24] ${
                          errors.destination
                            ? "border-[#F04E37]"
                            : "border-[#101D46]/12"
                        }`}
                      />
                      {errors.destination && (
                        <p className="text-[12px] text-[#C23622] mt-1">
                          {errors.destination}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="tv-date"
                        className="block text-[13px] font-semibold text-[#101D46] mb-1.5"
                      >
                        Preferred Travel Date
                      </label>
                      <input
                        id="tv-date"
                        type="date"
                        value={form.travelDate}
                        onChange={(e) =>
                          updateField("travelDate", e.target.value)
                        }
                        className="w-full rounded-xl px-4 py-3 text-[14.5px] bg-[#F8FAFC] border border-[#101D46]/12 transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF8A24]/40 focus:border-[#FF8A24]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="tv-message"
                      className="block text-[13px] font-semibold text-[#101D46] mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="tv-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => updateField("message", e.target.value)}
                      placeholder="Tell us about your travel plans, number of travelers, or documentation questions..."
                      className="w-full rounded-xl px-4 py-3 text-[14.5px] bg-[#F8FAFC] border border-[#101D46]/12 transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF8A24]/40 focus:border-[#FF8A24] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full text-[15px] font-semibold text-white bg-gradient-to-r from-[#FF8A24] to-[#F04E37] shadow-[0_12px_28px_rgba(240,78,55,0.28)] hover:shadow-[0_16px_34px_rgba(240,78,55,0.38)] hover:scale-[1.01] active:scale-[0.99] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FF8A24]"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send Inquiry via WhatsApp</span>
                  </button>

                  <p className="text-[12px] text-center text-[#667085]">
                    Clicking submit prepares your formatted WhatsApp message for{" "}
                    <span className="tabular-nums font-medium">
                      {BRAND.phone1Display}
                    </span>
                    . You will confirm sending directly inside WhatsApp.
                  </p>
                </form>
              ) : (
                <div className="space-y-6">
                  <div>
                    <p className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#C8530E] mb-1">
                      Ready to Send in WhatsApp
                    </p>
                    <h3 className="font-display font-bold text-[24px] text-[#101D46]">
                      Confirm Your Message
                    </h3>
                    <p className="text-[14.5px] text-[#667085] mt-1.5">
                      Your message has <strong>not</strong> been sent
                      automatically. Please open WhatsApp below and press Send
                      to deliver your inquiry to TripVibe.
                    </p>
                  </div>

                  <pre className="whitespace-pre-wrap font-body text-[13.5px] leading-relaxed bg-[#F8FAFC] border border-[#101D46]/10 rounded-2xl p-5 text-[#101D46]">
                    {readyMessage}
                  </pre>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={readyWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full text-[14.5px] font-semibold text-white bg-gradient-to-r from-[#FF8A24] to-[#F04E37] shadow-md hover:shadow-lg transition-all"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Open in WhatsApp</span>
                      <ExternalLink
                        className="w-4 h-4 opacity-85"
                        aria-hidden="true"
                      />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full text-[14px] font-semibold text-[#101D46] bg-[#EAF4FF] hover:bg-[#dcebff] transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check
                            className="w-4 h-4 text-[#183B78]"
                            aria-hidden="true"
                          />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          <span>Copy Text</span>
                        </>
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setReadyMessage(null)}
                    className="text-[13.5px] font-medium text-[#667085] hover:text-[#101D46] underline underline-offset-4 transition-colors"
                  >
                    Edit inquiry details
                  </button>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
