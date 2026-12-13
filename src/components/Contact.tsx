import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Globe,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { MRC_CONTACT, getMailtoUrl, getWhatsAppUrl } from '../lib/constants';
import { MrcLogo } from './MrcLogo';
import { Reveal } from './Reveal';
import { INQUIRY_SUBJECT_EVENT } from './Services';

interface FormFields {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

type FieldErrors = Partial<Record<keyof FormFields, string>>;

const INITIAL_FIELDS: FormFields = {
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: FormFields): FieldErrors {
  const errors: FieldErrors = {};
  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.phone.trim().length < 7) {
    errors.phone = 'Please enter a valid contact phone number.';
  }
  if (values.subject.trim().length < 3) {
    errors.subject = 'Please enter a brief inquiry subject.';
  }
  if (values.message.trim().length < 10) {
    errors.message =
      'Please include details about your research inquiry (at least 10 characters).';
  }
  return errors;
}

export function Contact() {
  const [fields, setFields] = useState<FormFields>(() => {
    try {
      const preset = sessionStorage.getItem('mrc_preset_subject');
      if (preset) {
        sessionStorage.removeItem('mrc_preset_subject');
        return { ...INITIAL_FIELDS, subject: preset };
      }
    } catch {
      // Ignore storage access errors
    }
    return INITIAL_FIELDS;
  });

  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>(
    'idle'
  );
  const [serverMessage, setServerMessage] = useState<string>('');
  const [lastValidatedSubmission, setLastValidatedSubmission] =
    useState<FormFields | null>(null);

  useEffect(() => {
    const handlePresetSubject = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (detail) {
        setFields((prev) => ({ ...prev, subject: detail }));
      }
    };
    window.addEventListener(INQUIRY_SUBJECT_EVENT, handlePresetSubject);
    return () =>
      window.removeEventListener(INQUIRY_SUBJECT_EVENT, handlePresetSubject);
  }, []);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormFields]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(fields);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('idle');
      return;
    }

    setErrors({});
    setStatus('submitting');
    setServerMessage('');

    const trimmed: FormFields = {
      fullName: fields.fullName.trim(),
      email: fields.email.trim(),
      phone: fields.phone.trim(),
      subject: fields.subject.trim(),
      message: fields.message.trim(),
    };
    setLastValidatedSubmission(trimmed);

    const configuredEndpoint = (
      import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined
    )?.trim();
    const endpoint = configuredEndpoint || '/api/contact';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(trimmed),
      });

      const contentType = response.headers.get('content-type') || '';
      const data = contentType.includes('application/json')
        ? ((await response.json()) as {
            ok?: boolean;
            message?: string;
            error?: string;
          })
        : null;

      if (response.ok) {
        setStatus('success');
        setServerMessage(
          data?.message ||
            'Your inquiry has been transmitted to Material Research Center. Our team will respond shortly.'
        );
        setFields(INITIAL_FIELDS);
        return;
      }

      setStatus('error');
      setServerMessage(
        data?.error ||
          'Automated form delivery is not active in this environment yet. You can send your prepared inquiry immediately using the direct Email or WhatsApp options below.'
      );
    } catch {
      setStatus('error');
      setServerMessage(
        'Unable to reach the email delivery endpoint. Please dispatch your prepared inquiry directly via Email or WhatsApp below.'
      );
    }
  };

  const directInquiryBody = lastValidatedSubmission
    ? [
        `Name: ${lastValidatedSubmission.fullName}`,
        `Email: ${lastValidatedSubmission.email}`,
        `Phone: ${lastValidatedSubmission.phone}`,
        `Subject: ${lastValidatedSubmission.subject}`,
        '',
        lastValidatedSubmission.message,
      ].join('\n')
    : '';

  return (
    <section
      id="contact"
      className="bg-[#031024] text-white py-16 lg:py-24 scroll-mt-[72px] relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_25%_20%,rgba(10,102,194,0.2),transparent_55%)] pointer-events-none"
      />
      <div className="relative max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          {/* Section Header with Official MRC Logo */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-10 border-b border-white/12">
            <div className="max-w-2xl">
              <p className="text-xs font-mono tracking-[0.18em] uppercase text-[#38BDF8] mb-2">
                Laboratory Inquiries &amp; Location
              </p>
              <h2 className="font-serif font-bold text-white text-2xl sm:text-3xl lg:text-[2.25rem] leading-tight">
                Connect With Material Research Center
              </h2>
              <p className="mt-3 text-base text-[#CBD5E1] leading-relaxed">
                Reach out for electrochemical impedance testing slots, analytical characterization reports, institutional MoUs, or academic research collaborations.
              </p>
            </div>

            <div className="flex items-center gap-4 mrc-glass-card px-5 py-4 self-start md:self-auto">
              <MrcLogo size="lg" onDark />
              <div>
                <p className="font-serif font-bold text-sm text-white">
                  {MRC_CONTACT.organizationName}
                </p>
                <p className="text-xs text-[#CBD5E1] mt-0.5">
                  Ramanathapuram, Coimbatore – 641045
                </p>
                <p className="text-[11px] font-mono text-[#38BDF8] mt-0.5">
                  {MRC_CONTACT.domain}
                </p>
              </div>
            </div>
          </div>

          {/* Direct Contact Cards (Email, Phone, WhatsApp) */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href={MRC_CONTACT.emailHref}
              className="group mrc-glass-card mrc-glass-card-hover p-6 flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 bg-[#0A66C2]/25 border border-[#38BDF8]/30 text-[#38BDF8] flex items-center justify-center mb-4">
                  <Mail className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
                </div>
                <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#94A3B8]">
                  Email
                </p>
                <p className="mt-1.5 text-sm sm:text-base font-semibold text-white break-all group-hover:text-[#38BDF8] transition-colors">
                  {MRC_CONTACT.email}
                </p>
              </div>
              <p className="mt-4 text-xs text-[#94A3B8]">
                Opens your default email application
              </p>
            </a>

            <a
              href={MRC_CONTACT.phoneHref}
              className="group mrc-glass-card mrc-glass-card-hover p-6 flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 bg-[#0A66C2]/25 border border-[#38BDF8]/30 text-[#38BDF8] flex items-center justify-center mb-4">
                  <Phone className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
                </div>
                <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#94A3B8]">
                  Telephone (Click to Call)
                </p>
                <p className="mt-1.5 text-base font-mono font-semibold tabular-nums text-white group-hover:text-[#38BDF8] transition-colors">
                  {MRC_CONTACT.phoneDisplay}
                </p>
              </div>
              <p className="mt-4 text-xs text-[#94A3B8]">
                Direct telephone inquiry line
              </p>
            </a>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group mrc-glass-card p-6 hover:border-[#4ADE80]/60 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 bg-[#1E8E43]/25 border border-[#4ADE80]/30 text-[#4ADE80] flex items-center justify-center mb-4">
                  <MessageCircle className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
                </div>
                <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#94A3B8]">
                  WhatsApp
                </p>
                <p className="mt-1.5 text-base font-mono font-semibold tabular-nums text-[#4ADE80] group-hover:text-white transition-colors">
                  {MRC_CONTACT.phoneDisplay}
                </p>
              </div>
              <p className="mt-4 text-xs text-[#94A3B8] inline-flex items-center gap-1">
                <span>Chat on WhatsApp</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </p>
            </a>
          </div>

          {/* Two-Column Split: Inquiry Form + Address & Embedded Google Maps */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Institutional Inquiry Form */}
            <div className="lg:col-span-7 mrc-glass-card p-7 sm:p-9">
              <h3 className="font-serif font-bold text-xl text-white mb-2">
                Send a Research Inquiry
              </h3>
              <p className="text-sm text-[#CBD5E1] mb-6">
                All fields are required. Submissions route through our secure mail endpoint without exposing API keys in the browser.
              </p>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-fullName"
                      className="block text-xs font-mono uppercase tracking-wider text-[#CBD5E1] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-fullName"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      value={fields.fullName}
                      onChange={handleChange}
                      placeholder="Dr. / Scholar Full Name"
                      aria-invalid={Boolean(errors.fullName)}
                      className={`w-full px-3.5 py-2.5 text-sm bg-[#031024]/90 border text-white placeholder:text-[#64748B] ${
                        errors.fullName
                          ? 'border-[#F87171]'
                          : 'border-white/20 focus:border-[#38BDF8]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-[#FCA5A5]">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono uppercase tracking-wider text-[#CBD5E1] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={fields.email}
                      onChange={handleChange}
                      placeholder="name@institution.edu"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full px-3.5 py-2.5 text-sm bg-[#031024]/90 border text-white placeholder:text-[#64748B] ${
                        errors.email
                          ? 'border-[#F87171]'
                          : 'border-white/20 focus:border-[#38BDF8]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-[#FCA5A5]">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-mono uppercase tracking-wider text-[#CBD5E1] mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={fields.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      aria-invalid={Boolean(errors.phone)}
                      className={`w-full px-3.5 py-2.5 text-sm bg-[#031024]/90 border text-white placeholder:text-[#64748B] ${
                        errors.phone
                          ? 'border-[#F87171]'
                          : 'border-white/20 focus:border-[#38BDF8]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-[#FCA5A5]">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-mono uppercase tracking-wider text-[#CBD5E1] mb-1.5"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      value={fields.subject}
                      onChange={handleChange}
                      placeholder="EIS Testing / Research Collaboration / MoU"
                      aria-invalid={Boolean(errors.subject)}
                      className={`w-full px-3.5 py-2.5 text-sm bg-[#031024]/90 border text-white placeholder:text-[#64748B] ${
                        errors.subject
                          ? 'border-[#F87171]'
                          : 'border-white/20 focus:border-[#38BDF8]'
                      }`}
                    />
                    {errors.subject && (
                      <p className="mt-1 text-xs text-[#FCA5A5]">{errors.subject}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono uppercase tracking-wider text-[#CBD5E1] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={fields.message}
                    onChange={handleChange}
                    placeholder="Describe your samples, characterization requirements, academic affiliation, or proposed collaboration..."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full px-3.5 py-2.5 text-sm bg-[#031024]/90 border text-white placeholder:text-[#64748B] resize-y ${
                      errors.message
                        ? 'border-[#F87171]'
                        : 'border-white/20 focus:border-[#38BDF8]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-[#FCA5A5]">{errors.message}</p>
                  )}
                </div>

                {status === 'success' && (
                  <div
                    role="status"
                    className="p-4 bg-[#052E16]/80 border border-[#4ADE80]/45 text-[#DCFCE7] flex items-start gap-3 text-sm"
                  >
                    <CheckCircle2
                      className="w-5 h-5 text-[#4ADE80] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold">Inquiry Sent Successfully</p>
                      <p className="mt-0.5">{serverMessage}</p>
                    </div>
                  </div>
                )}

                {status === 'error' && (
                  <div
                    role="alert"
                    className="p-4 bg-[#450A0A]/80 border border-[#F87171]/45 text-[#FEE2E2] text-sm space-y-3"
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircle
                        className="w-5 h-5 text-[#F87171] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-semibold">
                          Automated Mail Relay Unavailable
                        </p>
                        <p className="mt-0.5 text-[#FECACA]">{serverMessage}</p>
                      </div>
                    </div>

                    {lastValidatedSubmission && (
                      <div className="flex flex-wrap gap-2.5 pl-8">
                        <a
                          href={getMailtoUrl(
                            `[MRC Inquiry] ${lastValidatedSubmission.subject}`,
                            directInquiryBody
                          )}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#031024] bg-white hover:bg-[#EAF6FF] transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Send Pre-Filled Email</span>
                        </a>
                        <a
                          href={getWhatsAppUrl(directInquiryBody)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#1E8E43] hover:bg-[#176E33] transition-colors"
                        >
                          <MessageCircle
                            className="w-3.5 h-3.5"
                            aria-hidden="true"
                          />
                          <span>Send via WhatsApp</span>
                        </a>
                      </div>
                    )}
                  </div>
                )}

                <div className="pt-1 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium text-[#031024] bg-white hover:bg-[#EAF6FF] disabled:opacity-60 transition-colors cursor-pointer disabled:cursor-wait"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>Transmitting Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" aria-hidden="true" />
                        <span>Submit Inquiry</span>
                      </>
                    )}
                  </button>

                  <a
                    href={MRC_CONTACT.phoneHref}
                    className="sm:hidden inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-white border border-white/30"
                  >
                    <Phone className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                </div>
              </form>
            </div>

            {/* Address & Embedded Google Maps */}
            <div className="lg:col-span-5 flex flex-col mrc-glass-card overflow-hidden">
              <div className="p-7 border-b border-white/12">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-serif font-bold text-lg text-white">
                      Laboratory Address
                    </h3>
                    <address className="not-italic mt-2 text-sm text-[#CBD5E1] leading-relaxed">
                      <p className="font-semibold text-white">Material Research Center</p>
                      {MRC_CONTACT.addressLines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </address>
                    <div className="mt-3 space-y-1 text-xs font-mono tabular-nums text-[#94A3B8]">
                      <p>
                        Coordinates: {MRC_CONTACT.coordinates.lat}° N,{' '}
                        {MRC_CONTACT.coordinates.lng}° E
                      </p>
                      <p className="inline-flex items-center gap-1.5 text-[#38BDF8]">
                        <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>https://{MRC_CONTACT.domain}</span>
                      </p>
                    </div>
                    <a
                      href={MRC_CONTACT.mapsDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0A66C2]/30 border border-[#38BDF8]/40 hover:bg-[#0A66C2] transition-colors"
                    >
                      <span>Open Directions in Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex-1 min-h-[320px] bg-[#020B1A]">
                <iframe
                  title="Material Research Center, Ramanathapuram, Coimbatore — Google Map"
                  src={MRC_CONTACT.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[320px] border-0 block"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
