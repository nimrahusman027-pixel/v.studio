import { type FormEvent, useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';

interface GetStartedSectionProps {
  selectedPlan: string;
  onPlanChange: (plan: string) => void;
}

interface SignupValues {
  name: string;
  email: string;
  projectUrl: string;
}

interface SignupErrors {
  name?: string;
  email?: string;
}

const PLAN_OPTIONS = ['Starter', 'Pro', 'Enterprise'];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: SignupValues): SignupErrors {
  const errors: SignupErrors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your work email.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Enter a valid email address (e.g., dev@company.com).';
  }
  return errors;
}

export function GetStartedSection({ selectedPlan, onPlanChange }: GetStartedSectionProps) {
  const [values, setValues] = useState<SignupValues>({ name: '', email: '', projectUrl: '' });
  const [touched, setTouched] = useState<{ name?: boolean; email?: boolean }>({});
  const [errors, setErrors] = useState<SignupErrors>({});
  const [submitted, setSubmitted] = useState<{ name: string; email: string; plan: string } | null>(
    null,
  );

  const handleFieldChange = (field: keyof SignupValues, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if ((field === 'name' || field === 'email') && touched[field]) {
      setErrors(validate(next));
    }
  };

  const handleBlur = (field: 'name' | 'email') => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate(values));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validate(values);
    setTouched({ name: true, email: true });
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      const firstKey = Object.keys(validation)[0];
      document.getElementById(`signup-${firstKey}`)?.focus();
      return;
    }

    setSubmitted({
      name: values.name.trim(),
      email: values.email.trim(),
      plan: selectedPlan,
    });
  };

  const handleReset = () => {
    setValues({ name: '', email: '', projectUrl: '' });
    setTouched({});
    setErrors({});
    setSubmitted(null);
  };

  return (
    <section id="get-started" className="w-full py-20 sm:py-28 bg-[#090D16]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F8FAFC] leading-[1.15] text-balance">
              Deploy your first app in under two minutes.
            </h2>
            <p className="mt-4 text-base text-[#A3B1C6] leading-[1.65]">
              Create a free NexusTech workspace to test global edge previews, instant rollbacks,
              and encrypted environment variables—no credit card required.
            </p>
            <p className="mt-6 text-xs text-[#7C8CA3]">
              Questions about migration or enterprise SLAs? Reach us at{' '}
              <a
                href="mailto:hello@nexustech.dev"
                className="text-[#22D3EE] hover:underline"
              >
                hello@nexustech.dev
              </a>
              .
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#1F2A3D] bg-[#0F1623] p-6 sm:p-9">
              {submitted ? (
                <div role="status" aria-live="polite" className="py-3">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-[#10B981]/15 border border-[#10B981]/30 text-[#34D399] mb-5">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#F8FAFC]">
                    Workspace ready, {submitted.name}.
                  </h3>
                  <p className="mt-2 text-[15px] text-[#A3B1C6] leading-[1.6]">
                    We reserved a <span className="text-[#F8FAFC] font-medium">{submitted.plan}</span>{' '}
                    trial workspace for{' '}
                    <span className="text-[#F8FAFC] font-medium">{submitted.email}</span>. Check
                    your inbox for your verification link to connect your repository.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-7 inline-flex items-center gap-2 h-10 px-4 rounded-md border border-[#2D3B55] text-sm font-medium text-[#E2E8F0] hover:bg-[#162033] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    Register another email
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <fieldset>
                    <legend className="text-sm font-medium text-[#E2E8F0] mb-2.5">
                      Selected plan
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {PLAN_OPTIONS.map((plan) => {
                        const active = selectedPlan === plan;
                        return (
                          <button
                            key={plan}
                            type="button"
                            onClick={() => onPlanChange(plan)}
                            aria-pressed={active}
                            className={`h-9 px-4 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#6366F1] text-white'
                                : 'bg-[#0B101C] text-[#A3B1C6] border border-[#1F2A3D] hover:border-[#2D3B55] hover:text-[#F8FAFC]'
                            }`}
                          >
                            {plan}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="signup-name"
                        className="block text-sm font-medium text-[#E2E8F0] mb-1.5"
                      >
                        Full name
                      </label>
                      <input
                        id="signup-name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        onBlur={() => handleBlur('name')}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'signup-name-error' : undefined}
                        placeholder="Jordan Kim"
                        className={`w-full h-11 px-3.5 rounded-md bg-[#0B101C] text-[15px] text-[#F8FAFC] placeholder:text-[#64748B] border transition-colors ${
                          errors.name
                            ? 'border-[#EF4444]'
                            : 'border-[#2D3B55] hover:border-[#475569] focus:border-[#06B6D4]'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="signup-name-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#F87171]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="signup-email"
                        className="block text-sm font-medium text-[#E2E8F0] mb-1.5"
                      >
                        Work email
                      </label>
                      <input
                        id="signup-email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        onBlur={() => handleBlur('email')}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'signup-email-error' : undefined}
                        placeholder="jordan@company.com"
                        className={`w-full h-11 px-3.5 rounded-md bg-[#0B101C] text-[15px] text-[#F8FAFC] placeholder:text-[#64748B] border transition-colors ${
                          errors.email
                            ? 'border-[#EF4444]'
                            : 'border-[#2D3B55] hover:border-[#475569] focus:border-[#06B6D4]'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="signup-email-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#F87171]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="signup-url"
                      className="block text-sm font-medium text-[#E2E8F0] mb-1.5"
                    >
                      Repository or app URL{' '}
                      <span className="text-[#7C8CA3] font-normal">(optional)</span>
                    </label>
                    <input
                      id="signup-url"
                      type="url"
                      value={values.projectUrl}
                      onChange={(e) => handleFieldChange('projectUrl', e.target.value)}
                      placeholder="https://github.com/your-org/web-app"
                      className="w-full h-11 px-3.5 rounded-md bg-[#0B101C] text-[15px] text-[#F8FAFC] placeholder:text-[#64748B] border border-[#2D3B55] hover:border-[#475569] focus:border-[#06B6D4] transition-colors"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-[#7C8CA3]">
                      14-day Pro trial included. Cancel anytime.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md bg-[#6366F1] text-white text-[15px] font-medium hover:bg-[#4F46E5] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Start Free Trial
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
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
