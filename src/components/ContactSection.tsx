import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import {
  Button,
  Card,
  Divider,
  Select,
  SelectOption,
  TextField,
} from 'material/react';
import { PROFILE, SERVICES } from '../data/portfolio';
import { STUDIO_ICONS } from '../utils/icons';

interface ContactSectionProps {
  onNotify: (message: string) => void;
}

interface FormState {
  name: string;
  email: string;
  service: string;
  details: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  service?: string;
  details?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection({ onNotify }: ContactSectionProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    service: SERVICES[0].title,
    details: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedOnce, setSubmittedOnce] = useState(false);

  const handleCopy = async (key: string, value: string, label: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value);
      }
      setCopiedKey(key);
      onNotify(`${label} copied to clipboard`);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      onNotify(`${label}: ${value}`);
    }
  };

  const validate = (state: FormState): FormErrors => {
    const next: FormErrors = {};
    if (state.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(state.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!state.service.trim()) {
      next.service = 'Please select the service you need.';
    }
    if (state.details.trim().length < 12) {
      next.details = 'Tell me a little more about your project (at least 12 characters).';
    }
    return next;
  };

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    const next = { ...form, [key]: value };
    setForm(next);
    if (submittedOnce) {
      setErrors(validate(next));
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmittedOnce(true);
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      onNotify('Please review the highlighted fields before sending.');
      return;
    }

    onNotify(`Thanks ${form.name.trim()}! Your ${form.service} inquiry has been sent to Rudradeb.`);
    setForm({
      name: '',
      email: '',
      service: SERVICES[0].title,
      details: '',
    });
    setErrors({});
    setSubmittedOnce(false);
  };

  const directChannels = [
    {
      key: 'email',
      label: 'Email',
      value: PROFILE.email,
      toastLabel: 'Email',
      icon: Mail,
    },
    {
      key: 'phone',
      label: 'Phone',
      value: PROFILE.phone,
      toastLabel: 'Phone number',
      icon: Phone,
    },
    {
      key: 'location',
      label: 'Location',
      value: PROFILE.location,
      toastLabel: 'Location',
      icon: MapPin,
    },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 pt-16 sm:pt-20"
    >
      <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="studio-mono text-xs tracking-wider text-[var(--mtrl-sys-color-primary)]">
            LET&apos;S COLLABORATE
          </p>
          <h2
            id="contact-heading"
            className="studio-display mt-1 text-2xl font-semibold tracking-tight text-[var(--mtrl-sys-color-on-surface)] sm:text-4xl"
          >
            Start a Project
          </h2>
        </div>
        <p className="max-w-md text-sm text-[var(--mtrl-sys-color-on-surface-variant)]">
          Available for freelance branding, poster design, social campaigns, and short-form video
          editing.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
        {/* Left Column: Direct Click-to-Copy Contact Card */}
        <div className="lg:col-span-5 flex">
          <Card variant="filled" fullWidth noRipple className="studio-tonal-card w-full">
            <div className="flex h-full flex-col justify-between gap-6 p-6 sm:p-7">
              <div className="space-y-3">
                <h3 className="studio-display text-xl font-semibold text-[var(--mtrl-sys-color-on-surface)]">
                  Direct Contact
                </h3>
                <p className="text-sm leading-relaxed text-[var(--mtrl-sys-color-on-surface-variant)]">
                  Click any channel below to copy it straight to your clipboard, or reach out using
                  the project inquiry form.
                </p>
              </div>

              <div className="space-y-3">
                {directChannels.map((channel) => {
                  const IconComponent = channel.icon;
                  const isCopied = copiedKey === channel.key;
                  return (
                    <button
                      key={channel.key}
                      type="button"
                      onClick={() => handleCopy(channel.key, channel.value, channel.toastLabel)}
                      aria-label={`Copy ${channel.label}: ${channel.value}`}
                      className="group flex w-full items-center justify-between gap-3 rounded-2xl bg-[var(--mtrl-sys-color-surface-container-high)] p-4 text-left transition-colors duration-200 hover:bg-[var(--mtrl-sys-color-surface-container-highest)]"
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--mtrl-sys-color-primary-container)] text-[var(--mtrl-sys-color-on-primary-container)]">
                          <IconComponent className="h-4.5 w-4.5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-[var(--mtrl-sys-color-on-surface-variant)]">
                            {channel.label}
                          </p>
                          <p className="studio-mono truncate text-sm font-medium text-[var(--mtrl-sys-color-on-surface)]">
                            {channel.value}
                          </p>
                        </div>
                      </div>

                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--mtrl-sys-color-surface-container)] text-[var(--mtrl-sys-color-on-surface-variant)] transition-colors group-hover:text-[var(--mtrl-sys-color-primary)]">
                        {isCopied ? (
                          <Check
                            className="h-4 w-4 text-[var(--mtrl-sys-color-success)]"
                            aria-hidden="true"
                          />
                        ) : (
                          <Copy className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-3 pt-1">
                <Divider variant="full-width" />
                <div className="flex items-center justify-between text-xs text-[var(--mtrl-sys-color-on-surface-variant)]">
                  <span>Typical response time</span>
                  <span className="studio-mono text-[var(--mtrl-sys-color-tertiary)]">
                    Within 24 hours
                  </span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column: M3 Inquiry Form Card */}
        <div className="lg:col-span-7 flex">
          <Card variant="filled" fullWidth noRipple className="studio-tonal-card-high w-full">
            <form onSubmit={handleSubmit} noValidate className="space-y-5 p-6 sm:p-7">
              <div>
                <h3 className="studio-display text-xl font-semibold text-[var(--mtrl-sys-color-on-surface)]">
                  Project Inquiry
                </h3>
                <p className="mt-1 text-sm text-[var(--mtrl-sys-color-on-surface-variant)]">
                  Share your brief, timeline, and goals — I&apos;ll get back with a tailored plan.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <TextField
                    variant="outlined"
                    label="Your Name"
                    placeholder="e.g., Aarav Sen"
                    required
                    value={form.name}
                    error={Boolean(errors.name)}
                    supportingText={errors.name ?? ''}
                    ariaLabel="Your Name"
                    onInput={(event) => updateField('name', event.detail?.value ?? '')}
                    onChange={(event) => updateField('name', event.detail?.value ?? '')}
                  />
                </div>

                <div>
                  <TextField
                    variant="outlined"
                    type="email"
                    label="Email Address"
                    placeholder="you@brand.com"
                    required
                    value={form.email}
                    error={Boolean(errors.email)}
                    supportingText={errors.email ?? ''}
                    ariaLabel="Email Address"
                    onInput={(event) => updateField('email', event.detail?.value ?? '')}
                    onChange={(event) => updateField('email', event.detail?.value ?? '')}
                  />
                </div>
              </div>

              <div>
                <Select
                  variant="outlined"
                  label="Service Needed"
                  required
                  value={form.service}
                  error={Boolean(errors.service)}
                  supportingText={errors.service ?? 'Choose the primary discipline for your brief'}
                  ariaLabel="Service Needed"
                  onChange={(event) => updateField('service', event.detail?.value ?? '')}
                >
                  {SERVICES.map((service) => (
                    <SelectOption
                      key={service.id}
                      value={service.title}
                      label={service.title}
                    />
                  ))}
                </Select>
              </div>

              <div>
                <TextField
                  variant="outlined"
                  type="multiline"
                  label="Project Details"
                  placeholder="Share deliverables, target platforms (Instagram Reels, YouTube, Packaging), and desired timeline..."
                  required
                  value={form.details}
                  error={Boolean(errors.details)}
                  supportingText={errors.details ?? 'Include links or references if helpful'}
                  ariaLabel="Project Details"
                  onInput={(event) => updateField('details', event.detail?.value ?? '')}
                  onChange={(event) => updateField('details', event.detail?.value ?? '')}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-xs text-[var(--mtrl-sys-color-on-surface-variant)]">
                  Or email directly at{' '}
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="studio-mono text-[var(--mtrl-sys-color-primary)] underline-offset-4 hover:underline"
                  >
                    {PROFILE.email}
                  </a>
                </p>

                <Button
                  type="submit"
                  variant="filled"
                  shape="round"
                  size="m"
                  icon={STUDIO_ICONS.send}
                  ariaLabel="Send Message"
                >
                  Send Message
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
}
