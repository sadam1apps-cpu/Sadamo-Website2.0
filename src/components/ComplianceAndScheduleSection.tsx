import {FormEvent, useCallback, useEffect, useRef, useState} from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import {
  COMPANY_INFO,
  getCatalogItems,
  getRegistrationData,
  getServices,
  Language,
  UI_COPY,
} from '../data/companyData';
import {
  isPermissionDeniedError,
  isWebsiteIntakeEnabled,
  submitQuoteRequest,
} from '../lib/firebase';

interface ComplianceAndScheduleSectionProps {
  lang: Language;
  selectedScopeIds: string[];
  onRemoveScopeId: (id: string) => void;
  onClearScope: () => void;
}

interface FormState {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  deliveryFormatIdx: number;
  preferredDate: string;
  notes: string;
}

interface SubmittedReceipt {
  referenceId: string;
  fullName: string;
  email: string;
  deliveryFormatIdx: number;
  preferredDate: string;
  scopeIds: string[];
}

export function ComplianceAndScheduleSection({
  lang,
  selectedScopeIds,
  onRemoveScopeId,
  onClearScope,
}: ComplianceAndScheduleSectionProps) {
  const [copiedCompliance, setCopiedCompliance] = useState(false);
  const [showCredentials, setShowCredentials] = useState(false);
  const [form, setForm] = useState<FormState>({
    fullName: '',
    organization: '',
    email: '',
    phone: '',
    deliveryFormatIdx: 0,
    preferredDate: '',
    notes: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {},
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [intakePaused, setIntakePaused] = useState(false);
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(null);

  const proposalRef = useRef<HTMLDivElement>(null);
  const hasCheckedIntakeRef = useRef(false);

  const t = UI_COPY[lang].contact;
  const registrationData = getRegistrationData(lang);
  const services = getServices(lang);
  const catalogItems = getCatalogItems(lang);

  const triggerIntakeCheck = useCallback(() => {
    if (hasCheckedIntakeRef.current) return;
    hasCheckedIntakeRef.current = true;
    isWebsiteIntakeEnabled().then((enabled) => {
      setIntakePaused(!enabled);
    });
  }, []);

  // Trigger the one-shot intake status read only when the proposal form enters view
  useEffect(() => {
    const el = proposalRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          triggerIntakeCheck();
          observer.disconnect();
        }
      },
      {rootMargin: '120px'},
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [triggerIntakeCheck]);

  useEffect(() => {
    setErrors({});
    setSubmitError(null);
  }, [lang]);

  const resolveScopeLabel = (id: string): string => {
    const svc = services.find((s) => s.id === id);
    if (svc) return svc.title;
    const cat = catalogItems.find((c) => c.id === id);
    if (cat) return `${cat.code} — ${cat.name}`;
    return id;
  };

  const handleCopyCompliance = async () => {
    const text = registrationData
      .map((r) => `${r.label}: ${r.value}`)
      .join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCompliance(true);
      window.setTimeout(() => setCopiedCompliance(false), 2500);
    } catch {
      setCopiedCompliance(false);
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = t.errName;
    }
    if (!form.organization.trim()) {
      nextErrors.organization = t.errOrg;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = t.errEmail;
    }
    if (!/^[+\d\s()-]{7,20}$/.test(form.phone.trim())) {
      nextErrors.phone = t.errPhone;
    }
    if (!form.preferredDate) {
      nextErrors.preferredDate = t.errDate;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    const refSuffix = Math.floor(1000 + Math.random() * 9000);
    const referenceId = `STG-${new Date().getFullYear()}-${refSuffix}`;
    const selectedItems = selectedScopeIds.map(resolveScopeLabel);
    const deliveryFormat =
      t.deliveryOptions[form.deliveryFormatIdx] || t.deliveryOptions[0];

    try {
      await submitQuoteRequest({
        referenceId,
        fullName: form.fullName,
        organization: form.organization,
        email: form.email,
        phone: form.phone,
        deliveryFormat,
        preferredDate: form.preferredDate,
        notes: form.notes,
        selectedItems,
        language: lang,
      });

      setReceipt({
        referenceId,
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        deliveryFormatIdx: form.deliveryFormatIdx,
        preferredDate: form.preferredDate,
        scopeIds: [...selectedScopeIds],
      });
    } catch (err) {
      console.error('Failed to save quote request to Firestore:', err);
      if (isPermissionDeniedError(err)) {
        setSubmitError(t.permissionDeniedError);
      } else {
        setSubmitError(t.submitError);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-14 lg:py-20 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Registration & Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-sky-700 tracking-wide mb-2">
              {t.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
              {t.headline}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              {t.description}
            </p>

            {/* Primary Contact Card First */}
            <div className="mt-6 p-5 border border-slate-200 rounded-xl bg-slate-50 space-y-3 text-xs text-slate-700">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sky-700 mt-0.5 shrink-0" />
                <span>
                  {COMPANY_INFO.address[lang]},{' '}
                  {lang === 'pt'
                    ? COMPANY_INFO.provincePt
                    : COMPANY_INFO.province}
                </span>
              </div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <Phone className="w-4 h-4 text-sky-700 shrink-0" />
                <span className="font-mono tabular-nums flex flex-wrap items-center gap-x-1.5">
                  <a
                    href={`tel:${COMPANY_INFO.phones[0].replace(/\s+/g, '')}`}
                    className="font-medium text-sky-800 hover:underline"
                  >
                    {COMPANY_INFO.phones[0]}
                  </a>
                  <span className="text-slate-400" aria-hidden="true">
                    /
                  </span>
                  <a
                    href={`tel:${COMPANY_INFO.phones[1].replace(/\s+/g, '')}`}
                    className="font-medium text-sky-800 hover:underline"
                  >
                    {COMPANY_INFO.phones[1]}
                  </a>
                  <span className="text-slate-500">
                    ({COMPANY_INFO.hours[lang]})
                  </span>
                </span>
              </div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <Mail className="w-4 h-4 text-sky-700 shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="font-medium text-sky-800 hover:underline"
                >
                  {COMPANY_INFO.email}
                </a>
                <span className="text-slate-400" aria-hidden="true">
                  ·
                </span>
                <a
                  href={`mailto:${COMPANY_INFO.salesEmail}`}
                  className="font-medium text-sky-800 hover:underline"
                >
                  {COMPANY_INFO.salesEmail}
                </a>
              </div>
            </div>

            {/* Collapsible Vendor & Licensing Credentials for Procurement Teams */}
            <div className="mt-4 border border-slate-200 rounded-xl overflow-hidden bg-white">
              <button
                type="button"
                onClick={() => setShowCredentials((prev) => !prev)}
                aria-expanded={showCredentials}
                className="w-full px-5 py-3.5 bg-slate-50 hover:bg-slate-100/80 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-sky-700 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-slate-900">
                      {t.registryTitle}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {t.registrySubtitle}
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                    showCredentials ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {showCredentials && (
                <div className="border-t border-slate-200">
                  <div className="px-5 py-2.5 bg-slate-50/70 border-b border-slate-200 flex items-center justify-end">
                    <button
                      type="button"
                      onClick={handleCopyCompliance}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-800 hover:text-sky-900 cursor-pointer"
                    >
                      {copiedCompliance ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-700" />
                          <span>{t.copiedBtn}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{t.copyBtn}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <dl className="divide-y divide-slate-200 bg-white">
                    {registrationData.map((row) => (
                      <div
                        key={row.label}
                        className="px-5 py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1"
                      >
                        <dt className="text-xs text-slate-500">{row.label}</dt>
                        <dd className="text-xs font-semibold text-slate-900 font-mono tabular-nums sm:text-right">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Request a Quote / Get a Proposal */}
          <div
            id="request-proposal"
            ref={proposalRef}
            onFocusCapture={triggerIntakeCheck}
            onPointerDown={triggerIntakeCheck}
            className="lg:col-span-7 scroll-mt-24"
          >
            <div className="p-6 sm:p-8 bg-slate-50 border border-slate-200 rounded-xl">
              <p className="text-xs font-semibold text-sky-700 tracking-wide mb-1.5">
                {t.formEyebrow}
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                {t.formHeadline}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {t.formDescription}
              </p>

              {/* Selected Items */}
              <div className="mt-5 p-4 bg-white border border-slate-200 rounded-lg">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs font-semibold text-slate-900">
                    {t.selectedLabel} ({selectedScopeIds.length})
                  </span>
                  {selectedScopeIds.length > 0 && (
                    <button
                      type="button"
                      onClick={onClearScope}
                      className="text-xs text-slate-500 hover:text-red-700 cursor-pointer"
                    >
                      {t.clearBtn}
                    </button>
                  )}
                </div>

                {selectedScopeIds.length === 0 ? (
                  <p className="text-xs text-slate-500">{t.emptyScope}</p>
                ) : (
                  <ul className="space-y-1">
                    {selectedScopeIds.map((id) => {
                      const label = resolveScopeLabel(id);
                      return (
                        <li
                          key={id}
                          className="flex items-center justify-between gap-2 text-xs text-slate-700 py-1 border-b border-slate-100 last:border-b-0"
                        >
                          <span className="truncate font-medium">{label}</span>
                          <button
                            type="button"
                            onClick={() => onRemoveScopeId(id)}
                            aria-label={`Remove ${label}`}
                            className="text-slate-400 hover:text-red-600 p-1 cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              {receipt ? (
                <div className="mt-6 p-6 bg-white border border-emerald-300 rounded-xl">
                  <p className="text-xs font-mono font-semibold text-emerald-700 tabular-nums">
                    {t.receiptTitle} · Ref {receipt.referenceId}
                  </p>
                  <h4 className="mt-2 text-lg font-bold text-slate-900">
                    {t.receiptThanks} {receipt.fullName}.
                  </h4>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {t.receiptBody1}{' '}
                    <span className="font-semibold text-slate-900">
                      {t.deliveryOptions[receipt.deliveryFormatIdx]}
                    </span>{' '}
                    {t.receiptBody2}{' '}
                    <span className="font-mono font-semibold text-slate-900 tabular-nums">
                      {receipt.preferredDate}
                    </span>{' '}
                    {t.receiptBody3}{' '}
                    <span className="font-medium text-slate-900">
                      {receipt.email}
                    </span>
                    .
                  </p>

                  {receipt.scopeIds.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-slate-100">
                      <p className="text-xs font-semibold text-slate-900 mb-1">
                        {t.receiptItems}
                      </p>
                      <ul className="text-xs text-slate-600 space-y-0.5">
                        {receipt.scopeIds.map((id) => (
                          <li key={id}>· {resolveScopeLabel(id)}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setReceipt(null);
                      setForm({
                        fullName: '',
                        organization: '',
                        email: '',
                        phone: '',
                        deliveryFormatIdx: 0,
                        preferredDate: '',
                        notes: '',
                      });
                    }}
                    className="mt-5 px-4 py-2 min-h-[40px] text-xs font-semibold text-white bg-slate-900 hover:bg-sky-700 rounded-lg transition-colors cursor-pointer"
                  >
                    {t.receiptReset}
                  </button>
                </div>
              ) : intakePaused ? (
                <div className="mt-6 p-6 bg-white border border-slate-200 rounded-xl space-y-4">
                  <div>
                    <h4 className="text-base font-bold text-slate-900">
                      {t.intakePausedTitle}
                    </h4>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {t.intakePausedBody}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
                    <a
                      href={`tel:${COMPANY_INFO.phones[0].replace(/\s+/g, '')}`}
                      className="font-mono font-semibold text-sky-800 hover:underline"
                    >
                      {COMPANY_INFO.phones[0]}
                    </a>
                    <a
                      href={`tel:${COMPANY_INFO.phones[1].replace(/\s+/g, '')}`}
                      className="font-mono font-semibold text-sky-800 hover:underline"
                    >
                      {COMPANY_INFO.phones[1]}
                    </a>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="font-medium text-sky-800 hover:underline"
                    >
                      {COMPANY_INFO.email}
                    </a>
                    <a
                      href={`mailto:${COMPANY_INFO.salesEmail}`}
                      className="font-medium text-sky-800 hover:underline"
                    >
                      {COMPANY_INFO.salesEmail}
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold text-slate-800 mb-1.5"
                      >
                        {t.nameLabel}
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        maxLength={160}
                        value={form.fullName}
                        onChange={(e) =>
                          setForm({...form, fullName: e.target.value})
                        }
                        placeholder={t.namePlaceholder}
                        className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-sky-700"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-red-700">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="organization"
                        className="block text-xs font-semibold text-slate-800 mb-1.5"
                      >
                        {t.orgLabel}
                      </label>
                      <input
                        id="organization"
                        type="text"
                        maxLength={200}
                        value={form.organization}
                        onChange={(e) =>
                          setForm({...form, organization: e.target.value})
                        }
                        placeholder={t.orgPlaceholder}
                        className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-sky-700"
                      />
                      {errors.organization && (
                        <p className="mt-1 text-xs text-red-700">
                          {errors.organization}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold text-slate-800 mb-1.5"
                      >
                        {t.emailLabel}
                      </label>
                      <input
                        id="email"
                        type="email"
                        maxLength={200}
                        value={form.email}
                        onChange={(e) =>
                          setForm({...form, email: e.target.value})
                        }
                        placeholder={t.emailPlaceholder}
                        className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-sky-700"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-700">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-semibold text-slate-800 mb-1.5"
                      >
                        {t.phoneLabel}
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        maxLength={60}
                        value={form.phone}
                        onChange={(e) =>
                          setForm({...form, phone: e.target.value})
                        }
                        placeholder="+258 84 000 0000"
                        className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white border border-slate-300 rounded-lg text-slate-900 font-mono tabular-nums focus:outline-none focus:border-sky-700"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-700">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="deliveryFormat"
                        className="block text-xs font-semibold text-slate-800 mb-1.5"
                      >
                        {t.deliveryLabel}
                      </label>
                      <select
                        id="deliveryFormat"
                        value={form.deliveryFormatIdx}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            deliveryFormatIdx: Number(e.target.value),
                          })
                        }
                        className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-sky-700"
                      >
                        {t.deliveryOptions.map((option, idx) => (
                          <option key={option} value={idx}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="preferredDate"
                        className="block text-xs font-semibold text-slate-800 mb-1.5"
                      >
                        {t.dateLabel}
                      </label>
                      <input
                        id="preferredDate"
                        type="date"
                        value={form.preferredDate}
                        onChange={(e) =>
                          setForm({...form, preferredDate: e.target.value})
                        }
                        className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white border border-slate-300 rounded-lg text-slate-900 font-mono tabular-nums focus:outline-none focus:border-sky-700"
                      />
                      {errors.preferredDate && (
                        <p className="mt-1 text-xs text-red-700">
                          {errors.preferredDate}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="notes"
                      className="block text-xs font-semibold text-slate-800 mb-1.5"
                    >
                      {t.notesLabel}
                    </label>
                    <textarea
                      id="notes"
                      rows={3}
                      maxLength={3000}
                      value={form.notes}
                      onChange={(e) =>
                        setForm({...form, notes: e.target.value})
                      }
                      placeholder={t.notesPlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-sky-700"
                    />
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-lg border border-red-200 bg-red-50 text-xs text-red-800 leading-relaxed"
                    >
                      {submitError}
                    </div>
                  )}

                  <div className="pt-1 flex justify-end">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-slate-900 hover:bg-sky-700 disabled:opacity-60 disabled:cursor-not-allowed rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
                    >
                      {isSubmitting && (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      )}
                      <span>
                        {isSubmitting ? t.submittingBtn : t.submitBtn}
                      </span>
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
