import { type FormEvent, useState } from 'react';
import { AlertCircle, CheckCircle2, Mail, MapPin, RotateCcw, Send } from 'lucide-react';
import { SERVICE_OPTIONS } from '../data/siteContent';

interface ContactSectionProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
}

interface FormValues {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

interface SubmittedRecord extends FormValues {
  service: string;
  submittedAt: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your full name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your work email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Enter a valid email address (for example, alex@company.com).';
  }

  if (!values.message.trim()) {
    errors.message = 'Please share a brief overview of your project.';
  } else if (values.message.trim().length < 15) {
    errors.message = 'Please include at least 15 characters so we can prepare a useful reply.';
  }

  return errors;
}

export function ContactSection({ selectedService, onServiceChange }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({ name: '', email: '', message: '' });
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedRecord | null>(null);

  const handleChange = (field: keyof FormValues, value: string) => {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);

    if (touched[field]) {
      const nextErrors = validateForm(nextValues);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validateForm(values);
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);
    setTouched({ name: true, email: true, message: true });
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      const firstInvalidField = Object.keys(validationErrors)[0] as keyof FormValues;
      document.getElementById(`contact-${firstInvalidField}`)?.focus();
      return;
    }

    setSubmitted({
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
      service: selectedService,
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
    });
  };

  const handleReset = () => {
    setValues({ name: '', email: '', message: '' });
    setTouched({});
    setErrors({});
    setSubmitted(null);
  };

  return (
    <section id="contact" className="w-full py-20 sm:py-28 bg-[#F8F9FA]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Details */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#1E40AF] mb-3">Contact</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.15] text-[#0F1419] text-balance">
              Tell us what you are building next.
            </h2>
            <p className="mt-5 text-base text-[#4A5560] leading-[1.65]">
              Share your timeline, goals, or current site link. A founding partner replies within
              one business day with next steps and availability.
            </p>

            <div className="mt-10 space-y-6 pt-8 border-t border-[#E2E6EA]">
              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#1E40AF] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-medium text-[#0F1419]">Email</p>
                  <a
                    href="mailto:hello@alderandvale.example"
                    className="text-sm text-[#4A5560] hover:text-[#1E40AF] transition-colors"
                  >
                    hello@alderandvale.example
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#1E40AF] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-medium text-[#0F1419]">Studios</p>
                  <p className="text-sm text-[#4A5560]">
                    412 NW Couch St, Portland, OR
                    <br />
                    218 N Carpenter St, Chicago, IL
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Lead Capture Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-xl border border-[#E2E6EA] p-6 sm:p-10">
              {submitted ? (
                <div role="status" aria-live="polite" className="py-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-[#EFF3FF] text-[#1E40AF] mb-5">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0F1419]">
                    Inquiry received, {submitted.name}.
                  </h3>
                  <p className="mt-2 text-[15px] text-[#4A5560] leading-[1.6]">
                    Thank you for reaching out about{' '}
                    <span className="font-medium text-[#0F1419]">{submitted.service}</span>. We
                    have logged your message for review and will follow up at{' '}
                    <span className="font-medium text-[#0F1419]">{submitted.email}</span> within one
                    business day.
                  </p>

                  <dl className="mt-6 pt-5 border-t border-[#E2E6EA] space-y-2.5 text-sm">
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-[#64707D]">Submitted</dt>
                      <dd className="font-medium text-[#0F1419] tabular-nums">
                        {submitted.submittedAt}
                      </dd>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-[#64707D]">Project focus</dt>
                      <dd className="font-medium text-[#0F1419]">{submitted.service}</dd>
                    </div>
                    <div className="pt-2">
                      <dt className="text-[#64707D] mb-1">Message summary</dt>
                      <dd className="text-[#4A5560] leading-[1.6] bg-[#F8F9FA] rounded-lg border border-[#E2E6EA] p-4">
                        {submitted.message}
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-7 inline-flex items-center gap-2 h-11 px-5 rounded-md border border-[#E2E6EA] text-sm font-medium text-[#0F1419] hover:bg-[#F8F9FA] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Interactive Service Selector */}
                  <fieldset>
                    <legend className="text-sm font-medium text-[#0F1419] mb-2.5">
                      Primary focus
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {SERVICE_OPTIONS.map((option) => {
                        const isActive = selectedService === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => onServiceChange(option)}
                            aria-pressed={isActive}
                            className={`h-9 px-3.5 rounded-md text-xs sm:text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                              isActive
                                ? 'bg-[#0F1419] text-white'
                                : 'bg-[#F8F9FA] text-[#4A5560] border border-[#E2E6EA] hover:border-[#C5CDD5] hover:text-[#0F1419]'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name Field */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#0F1419] mb-1.5"
                      >
                        Full name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        onBlur={() => handleBlur('name')}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="Maya Patel"
                        className={`w-full h-11 px-3.5 rounded-md text-[15px] text-[#0F1419] placeholder:text-[#8A95A2] bg-white border transition-colors ${
                          errors.name
                            ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                            : 'border-[#CFD6DD] hover:border-[#9AA5B1] focus:border-[#1E40AF]'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email Field */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#0F1419] mb-1.5"
                      >
                        Work email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        onBlur={() => handleBlur('email')}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="maya@company.com"
                        className={`w-full h-11 px-3.5 rounded-md text-[15px] text-[#0F1419] placeholder:text-[#8A95A2] bg-white border transition-colors ${
                          errors.email
                            ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                            : 'border-[#CFD6DD] hover:border-[#9AA5B1] focus:border-[#1E40AF]'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Message Field */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#0F1419] mb-1.5"
                    >
                      Project details
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      onBlur={() => handleBlur('message')}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder="Briefly describe your goals, timeline, and current website or product."
                      className={`w-full p-3.5 rounded-md text-[15px] text-[#0F1419] placeholder:text-[#8A95A2] bg-white border transition-colors resize-y min-h-[120px] ${
                        errors.message
                          ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                          : 'border-[#CFD6DD] hover:border-[#9AA5B1] focus:border-[#1E40AF]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-[#64707D]">
                      Typical response within one business day. No sales newsletters.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md bg-[#1E40AF] text-white text-[15px] font-medium hover:bg-[#1E3A8A] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Send Inquiry
                      <Send className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
