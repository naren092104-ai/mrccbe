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
      className="bg-white py-16 lg:py-24 scroll-mt-[74px]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-10 border-b border-[#DDE5EE]">
            <div className="max-w-2xl">
              <p className="text-xs font-mono tracking-[0.18em] uppercase text-[#1477B8] mb-2">
                Laboratory Office &amp; Inquiries
              </p>
              <h2 className="font-serif font-bold text-[#061D35] text-3xl sm:text-4xl leading-tight">
                Contact Materials Research Center
              </h2>
              <p className="mt-3 text-base text-[#4A5B6E] leading-relaxed">
                Reach out for electrochemical testing slots, analytical characterization, institutional MoUs, or academic research collaborations.
              </p>
            </div>

            <div className="flex items-center gap-4 bg-[#F4F7FA] border border-[#DDE5EE] px-5 py-4 self-start md:self-auto">
              <MrcLogo size="lg" />
              <div>
                <p className="font-serif font-bold text-sm text-[#061D35]">
                  {MRC_CONTACT.organizationName}
                </p>
                <p className="text-xs text-[#4A5B6E] mt-0.5">
                  Ramanathapuram, Coimbatore – 641045
                </p>
                <a
                  href={`https://${MRC_CONTACT.domain}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-mono text-[#1477B8] hover:underline mt-0.5 inline-block"
                >
                  https://{MRC_CONTACT.domain}
                </a>
              </div>
            </div>
          </div>

          {/* Direct Contact Channels */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#DDE5EE]">
            <a
              href={MRC_CONTACT.emailHref}
              className="group p-6 sm:p-7 border-r border-b border-[#DDE5EE] bg-white hover:bg-[#F4F7FA] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2.5 text-[#1477B8] mb-3">
                  <Mail className="w-4 h-4 stroke-[1.7]" aria-hidden="true" />
                  <span className="text-xs font-mono uppercase tracking-[0.14em] text-[#4A5B6E]">
                    Email
                  </span>
                </div>
                <p className="text-sm sm:text-base font-semibold text-[#061D35] break-all group-hover:text-[#1477B8] transition-colors">
                  {MRC_CONTACT.email}
                </p>
              </div>
              <p className="mt-4 text-xs text-[#4A5B6E]">
                Direct institutional email
              </p>
            </a>

            <a
              href={MRC_CONTACT.phoneHref}
              className="group p-6 sm:p-7 border-r border-b border-[#DDE5EE] bg-white hover:bg-[#F4F7FA] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2.5 text-[#1477B8] mb-3">
                  <Phone className="w-4 h-4 stroke-[1.7]" aria-hidden="true" />
                  <span className="text-xs font-mono uppercase tracking-[0.14em] text-[#4A5B6E]">
                    Phone (Click to Call)
                  </span>
                </div>
                <p className="text-base font-mono font-semibold tabular-nums text-[#061D35] group-hover:text-[#1477B8] transition-colors">
                  {MRC_CONTACT.phoneDisplay}
                </p>
              </div>
              <p className="mt-4 text-xs text-[#4A5B6E]">
                Tap on mobile to call laboratory
              </p>
            </a>

            <a
              href="https://wa.me/919786854955"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 sm:p-7 border-r border-b border-[#DDE5EE] bg-white hover:bg-[#F4F7FA] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2.5 text-[#1E8E43] mb-3">
                  <MessageCircle className="w-4 h-4 stroke-[1.7]" aria-hidden="true" />
                  <span className="text-xs font-mono uppercase tracking-[0.14em] text-[#4A5B6E]">
                    WhatsApp Direct
                  </span>
                </div>
                <p className="text-base font-mono font-semibold tabular-nums text-[#1E8E43] group-hover:text-[#156930] transition-colors">
                  {MRC_CONTACT.phoneDisplay}
                </p>
              </div>
              <p className="mt-4 text-xs text-[#4A5B6E] inline-flex items-center gap-1">
                <span>Chat on WhatsApp</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </p>
            </a>
          </div>

          {/* Two-Column Split: Inquiry Form + Address & Embedded Google Maps */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-[#F4F7FA] border border-[#DDE5EE] p-7 sm:p-9">
              <h3 className="font-serif font-bold text-2xl text-[#061D35] mb-2">
                Send a Research Inquiry
              </h3>
              <p className="text-sm text-[#4A5B6E] mb-6">
                All fields are required. Submissions route through our secure mail endpoint without exposing API keys in the browser.
              </p>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-fullName"
                      className="block text-xs font-mono uppercase tracking-wider text-[#061D35] mb-1.5"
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
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border text-[#0D1B2A] placeholder:text-[#64748B] ${
                        errors.fullName
                          ? 'border-[#DC2626]'
                          : 'border-[#DDE5EE] focus:border-[#1477B8]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-[#B91C1C]">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono uppercase tracking-wider text-[#061D35] mb-1.5"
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
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border text-[#0D1B2A] placeholder:text-[#64748B] ${
                        errors.email
                          ? 'border-[#DC2626]'
                          : 'border-[#DDE5EE] focus:border-[#1477B8]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-[#B91C1C]">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-mono uppercase tracking-wider text-[#061D35] mb-1.5"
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
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border text-[#0D1B2A] placeholder:text-[#64748B] ${
                        errors.phone
                          ? 'border-[#DC2626]'
                          : 'border-[#DDE5EE] focus:border-[#1477B8]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-[#B91C1C]">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-mono uppercase tracking-wider text-[#061D35] mb-1.5"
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
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border text-[#0D1B2A] placeholder:text-[#64748B] ${
                        errors.subject
                          ? 'border-[#DC2626]'
                          : 'border-[#DDE5EE] focus:border-[#1477B8]'
                      }`}
                    />
                    {errors.subject && (
                      <p className="mt-1 text-xs text-[#B91C1C]">{errors.subject}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono uppercase tracking-wider text-[#061D35] mb-1.5"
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
                    className={`w-full px-3.5 py-2.5 text-sm bg-white border text-[#0D1B2A] placeholder:text-[#64748B] resize-y ${
                      errors.message
                        ? 'border-[#DC2626]'
                        : 'border-[#DDE5EE] focus:border-[#1477B8]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-[#B91C1C]">{errors.message}</p>
                  )}
                </div>

                {status === 'success' && (
                  <div
                    role="status"
                    className="p-4 bg-[#ECFDF3] border border-[#1E8E43]/35 text-[#14532D] flex items-start gap-3 text-sm"
                  >
                    <CheckCircle2
                      className="w-5 h-5 text-[#1E8E43] shrink-0 mt-0.5"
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
                    className="p-4 bg-[#FEF2F2] border border-[#DC2626]/35 text-[#7F1D1D] text-sm space-y-3"
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircle
                        className="w-5 h-5 text-[#DC2626] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-semibold">
                          Automated Mail Relay Unavailable
                        </p>
                        <p className="mt-0.5 text-[#991B1B]">{serverMessage}</p>
                      </div>
                    </div>

                    {lastValidatedSubmission && (
                      <div className="flex flex-wrap gap-2.5 pl-8">
                        <a
                          href={getMailtoUrl(
                            `[MRC Inquiry] ${lastValidatedSubmission.subject}`,
                            directInquiryBody
                          )}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#092D50] hover:bg-[#1477B8] transition-colors"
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
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium text-white bg-[#092D50] hover:bg-[#1477B8] disabled:opacity-60 transition-colors cursor-pointer disabled:cursor-wait"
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
                    className="sm:hidden inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#092D50] border border-[#092D50]"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Call Laboratory</span>
                  </a>
                </div>
              </form>
            </div>

            <div className="lg:col-span-5 flex flex-col bg-white border border-[#DDE5EE]">
              <div className="p-7 border-b border-[#DDE5EE]">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-[#1477B8] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-serif font-bold text-lg text-[#061D35]">
                      Laboratory Address
                    </h3>
                    <address className="not-italic mt-2 text-sm text-[#0D1B2A] leading-relaxed">
                      <p className="font-semibold">MATERIALS RESEARCH CENTER</p>
                      {MRC_CONTACT.addressLines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </address>
                    <div className="mt-3 space-y-1 text-xs font-mono tabular-nums text-[#4A5B6E]">
                      <p>
                        Coordinates: {MRC_CONTACT.coordinates.lat}° N,{' '}
                        {MRC_CONTACT.coordinates.lng}° E
                      </p>
                      <p className="inline-flex items-center gap-1.5 text-[#092D50]">
                        <Globe className="w-3.5 h-3.5 text-[#1477B8]" aria-hidden="true" />
                        <a
                          href="https://www.mrccbe.in/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline"
                        >
                          https://www.mrccbe.in
                        </a>
                      </p>
                    </div>
                    <a
                      href={MRC_CONTACT.mapsDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#092D50] hover:bg-[#1477B8] transition-colors"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex-1 min-h-[320px] bg-[#F4F7FA]">
                <iframe
                  title="Materials Research Center, Ramanathapuram, Coimbatore — Google Map"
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
