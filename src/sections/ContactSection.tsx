import { useState, useCallback, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Mail, Linkedin, Phone, Send, CheckCircle, AlertCircle } from 'lucide-react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeader from '@/components/ui/SectionHeader';
import { sanitizeInput, validateEmail, RateLimiter } from '@/utils/security';
import CVDownloadButton from '@/components/ui/CVDownloadButton';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type FormStatus = 'idle' | 'sending' | 'success' | 'error' | 'rate_limited' | 'unavailable';

const rateLimiter = new RateLimiter(3, 60000);

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
// Web3Forms access key — supplied at build time via the VITE_WEB3FORMS_ACCESS_KEY
// environment variable (never committed; see .env.example). Web3Forms access keys
// are submission-scoped public identifiers, but keep them in env vars so they can
// be rotated or replaced without a code change.
const web3formsAccessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined;

export default function ContactSection() {
  const { t, i18n } = useTranslation();
  const formRef = useRef<HTMLFormElement>(null);

  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');

  const validateForm = useCallback((): boolean => {
    const newErrors: FormErrors = {};

    const name = sanitizeInput(formData.name);
    const email = formData.email.trim();
    const subject = sanitizeInput(formData.subject);
    const message = sanitizeInput(formData.message);

    if (!name) newErrors.name = t('contact.form.validation.name_required');
    if (!email) {
      newErrors.email = t('contact.form.validation.email_required');
    } else if (!validateEmail(email)) {
      newErrors.email = t('contact.form.validation.email_invalid');
    }
    if (!subject) newErrors.subject = t('contact.form.validation.subject_required');
    if (!message) {
      newErrors.message = t('contact.form.validation.message_required');
    } else if (message.length < 10) {
      newErrors.message = t('contact.form.validation.message_min');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData, t]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    if (!rateLimiter.canAttempt()) {
      setStatus('rate_limited');
      return;
    }

    rateLimiter.recordAttempt();
    setStatus('sending');

    const endpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT;

    // Web3Forms: primary free backend. The access key comes from the build-time
    // environment variable, so a new key never requires touching this component.
    if (web3formsAccessKey) {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 15000);

      try {
        const response = await fetch(WEB3FORMS_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: web3formsAccessKey,
            name: sanitizeInput(formData.name),
            email: formData.email.trim(),
            subject: sanitizeInput(formData.subject),
            message: sanitizeInput(formData.message),
            from_name: 'Portfolio — Mohammed El Fouissi',
          }),
          signal: controller.signal,
        });

        const payload: { success?: boolean; message?: string } = await response
          .json()
          .catch(() => ({}));
        if (!response.ok || payload.success === false) throw new Error(payload.message || 'Failed to send');

        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } catch {
        setStatus('error');
      } finally {
        window.clearTimeout(timeoutId);
      }
      return;
    }

    if (!endpoint) {
      if (import.meta.env.DEV) {
        // Local development only: exercise the success state without a backend.
        await new Promise((resolve) => setTimeout(resolve, 500));
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        // Never report a false success when production has no endpoint.
        setStatus('unavailable');
      }
      return;
    }

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: sanitizeInput(formData.name),
          email: formData.email.trim(),
          subject: sanitizeInput(formData.subject),
          message: sanitizeInput(formData.message),
        }),
        signal: controller.signal,
      });

      if (!response.ok) throw new Error('Failed to send');

      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
    } finally {
      window.clearTimeout(timeoutId);
    }
  }, [formData, validateForm]);

  const handleChange = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status !== 'idle' && status !== 'sending') {
      setStatus('idle');
    }
  };

  // Shared input style — preserves focus-visible ring via CSS, adds error border via inline style
  const inputStyle = (hasError: boolean): React.CSSProperties => ({
    backgroundColor: 'var(--color-background)',
    color: 'var(--color-text)',
    border: `1px solid ${hasError ? '#ef4444' : 'var(--color-border)'}`,
  });

  return (
    <SectionWrapper id="contact">
      <SectionHeader
        title={t('contact.title')}
        subtitle={t('contact.subtitle')}
      />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
        {/* Contact info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="space-y-4">
            {/* Email */}
            <a
              href={`mailto:${t('contact.email')}`}
              className="flex items-center gap-3 p-4 rounded-xl transition-colors duration-200 group"
              style={{ border: '1px solid var(--color-border)' }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{
                  backgroundColor: 'var(--color-primary-muted)',
                  color: 'var(--color-primary)',
                }}
              >
                <Mail size={18} />
              </div>
              <div>
                <p className="text-xs font-medium" style={{ color: 'var(--color-text-secondary)' }}>
                  Email
                </p>
                <p
                  className="text-sm font-medium group-hover:text-[var(--color-primary)] transition-colors"
                  style={{ color: 'var(--color-text)' }}
                >
                  {t('contact.email')}
                </p>
              </div>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/mohammed-el-fouissi"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 rounded-xl transition-colors duration-200 group"
              style={{ border: '1px solid var(--color-border)' }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{
                  backgroundColor: 'var(--color-primary-muted)',
                  color: 'var(--color-primary)',
                }}
              >
                <Linkedin size={18} />
              </div>
              <div>
                <p className="text-xs font-medium" style={{ color: 'var(--color-text-secondary)' }}>
                  LinkedIn
                  <span className="sr-only"> ({t('a11y.external_link')})</span>
                </p>
                <p
                  className="text-sm font-medium group-hover:text-[var(--color-primary)] transition-colors"
                  style={{ color: 'var(--color-text)' }}
                >
                  {t('contact.linkedin')}
                </p>
              </div>
            </a>

            {/* Phone */}
            <div
              className="flex items-center gap-3 p-4 rounded-xl"
              style={{ border: '1px solid var(--color-border)' }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{
                  backgroundColor: 'var(--color-primary-muted)',
                  color: 'var(--color-primary)',
                }}
              >
                <Phone size={18} />
              </div>
              <div>
                <p className="text-xs font-medium" style={{ color: 'var(--color-text-secondary)' }}>
                  {i18n.language === 'fr' ? 'Téléphone' : 'Phone'}
                </p>
                <p className="text-sm font-medium" style={{ color: 'var(--color-text)' }}>
                  {t('contact.phone')}
                </p>
              </div>
            </div>
          </div>

          {/* CV Download — integrated component with language picker */}
          <CVDownloadButton variant="vertical" size="md" />
        </div>

        {/* Contact form */}
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="lg:col-span-3 card p-6 md:p-8 space-y-5"
          noValidate
          aria-busy={status === 'sending'}
        >
          {/* Name */}
          <div>
            <label
              htmlFor="contact-name"
              className="block text-sm font-medium mb-1.5"
              style={{ color: 'var(--color-text)' }}
            >
              {t('contact.form.name')}
            </label>
            <input
              id="contact-name"
              type="text"
              value={formData.name}
              onChange={handleChange('name')}
              placeholder={t('contact.form.name_placeholder')}
              maxLength={100}
              className="w-full px-4 py-2.5 rounded-lg text-sm transition-colors duration-200"
              style={inputStyle(!!errors.name)}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? 'name-error' : undefined}
              autoComplete="name"
            />
            {errors.name && (
              <p id="name-error" role="alert" className="text-xs mt-1 text-red-500">
                {errors.name}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm font-medium mb-1.5"
              style={{ color: 'var(--color-text)' }}
            >
              {t('contact.form.email')}
            </label>
            <input
              id="contact-email"
              type="email"
              value={formData.email}
              onChange={handleChange('email')}
              placeholder={t('contact.form.email_placeholder')}
              maxLength={254}
              className="w-full px-4 py-2.5 rounded-lg text-sm transition-colors duration-200"
              style={inputStyle(!!errors.email)}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'email-error' : undefined}
              autoComplete="email"
            />
            {errors.email && (
              <p id="email-error" role="alert" className="text-xs mt-1 text-red-500">
                {errors.email}
              </p>
            )}
          </div>

          {/* Subject */}
          <div>
            <label
              htmlFor="contact-subject"
              className="block text-sm font-medium mb-1.5"
              style={{ color: 'var(--color-text)' }}
            >
              {t('contact.form.subject')}
            </label>
            <input
              id="contact-subject"
              type="text"
              value={formData.subject}
              onChange={handleChange('subject')}
              placeholder={t('contact.form.subject_placeholder')}
              maxLength={200}
              className="w-full px-4 py-2.5 rounded-lg text-sm transition-colors duration-200"
              style={inputStyle(!!errors.subject)}
              aria-invalid={!!errors.subject}
              aria-describedby={errors.subject ? 'subject-error' : undefined}
            />
            {errors.subject && (
              <p id="subject-error" role="alert" className="text-xs mt-1 text-red-500">
                {errors.subject}
              </p>
            )}
          </div>

          {/* Message */}
          <div>
            <label
              htmlFor="contact-message"
              className="block text-sm font-medium mb-1.5"
              style={{ color: 'var(--color-text)' }}
            >
              {t('contact.form.message')}
            </label>
            <textarea
              id="contact-message"
              value={formData.message}
              onChange={handleChange('message')}
              placeholder={t('contact.form.message_placeholder')}
              rows={5}
              maxLength={2000}
              className="w-full px-4 py-2.5 rounded-lg text-sm transition-colors duration-200 resize-y"
              style={inputStyle(!!errors.message)}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? 'message-error' : undefined}
            />
            {errors.message && (
              <p id="message-error" role="alert" className="text-xs mt-1 text-red-500">
                {errors.message}
              </p>
            )}
          </div>

          {/* Status messages */}
          {status === 'success' && (
            <div
              role="status"
              aria-live="polite"
              className="flex items-center gap-2 p-3 rounded-lg bg-green-500/10 text-green-500 text-sm"
            >
              <CheckCircle size={16} />
              {t('contact.form.success')}
            </div>
          )}
          {status === 'error' && (
            <div
              role="alert"
              className="flex items-center gap-2 p-3 rounded-lg bg-red-500/10 text-red-500 text-sm"
            >
              <AlertCircle size={16} />
              {t('contact.form.error')}
            </div>
          )}
          {status === 'rate_limited' && (
            <div
              role="alert"
              className="flex items-center gap-2 p-3 rounded-lg bg-yellow-500/10 text-yellow-500 text-sm"
            >
              <AlertCircle size={16} />
              {t('contact.form.rate_limit')}
            </div>
          )}
          {status === 'unavailable' && (
            <div
              role="alert"
              className="flex items-start gap-2 p-3 rounded-lg bg-yellow-500/10 text-yellow-500 text-sm"
            >
              <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
              <span>
                {t('contact.form.unavailable')}{' '}
                <a
                  href={`mailto:${t('contact.email')}`}
                  className="underline underline-offset-2"
                  style={{ color: 'var(--color-text)' }}
                >
                  {t('contact.email')}
                </a>
              </span>
            </div>
          )}

          {/* Submit button */}
          <button
            type="submit"
            disabled={status === 'sending'}
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === 'sending' ? (
              <>
                <div
                  className="w-4 h-4 rounded-full border-2 animate-spin"
                  style={{
                    borderColor: 'var(--color-background)',
                    borderTopColor: 'transparent',
                  }}
                  aria-hidden="true"
                />
                {t('contact.form.sending')}
              </>
            ) : (
              <>
                <Send size={16} />
                {t('contact.form.send')}
              </>
            )}
          </button>
        </form>
      </div>
    </SectionWrapper>
  );
}
