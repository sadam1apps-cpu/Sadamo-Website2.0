import {FormEvent, useCallback, useEffect, useRef, useState} from 'react';
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {
  COMPANY_INFO,
  COMPANY_LOGO,
  getCatalogItems,
  getServices,
  Language,
  UI_COPY,
} from '../data/companyData';
import {
  isPermissionDeniedError,
  isWebsiteIntakeEnabled,
  submitQuoteRequest,
} from '../lib/firebase';
import {navigateToRoute} from '../utils/seoRoutes';

interface InquiryChatWidgetProps {
  lang: Language;
  selectedScopeIds: string[];
}

interface ChatExchange {
  id: string;
  question: string;
  answer: string;
}

const SESSION_STORAGE_KEY = 'stech-inquiry-chat-v1';
const MIN_DWELL_MS = 30000;
const MIN_CLICKS_REQUIRED = 3;

interface PersistedChatSession {
  exchanges: ChatExchange[];
  activeIndex: number;
  draft: string;
  fullName: string;
  email: string;
  phone: string;
  note: string;
}

function isPembaBusinessHoursNow(): boolean {
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Africa/Maputo',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(now);

    const weekday = parts.find((p) => p.type === 'weekday')?.value ?? '';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

    const isWeekday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(weekday);
    if (!isWeekday) return false;

    const totalMinutes = hour * 60 + minute;
    return totalMinutes >= 8 * 60 && totalMinutes <= 17 * 60 + 30;
  } catch {
    return true;
  }
}

function loadSession(): Partial<PersistedChatSession> {
  try {
    const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

function saveSession(data: PersistedChatSession) {
  try {
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota or privacy restrictions
  }
}

const CHAT_COPY = {
  en: {
    launcherLabel: 'Chat',
    launcherAria: 'Open STech Global inquiry chat',
    launcherNotifAria: 'Open STech Global inquiry chat (1 new message)',
    alertTitle: 'New message from STech Global',
    alertAction: 'Click to open',
    dismissAlertAria: 'Dismiss alert',
    closeAria: 'Close inquiry chat',
    resetAria: 'Reset chat',
    prevAria: 'Previous message',
    nextAria: 'Next message',
    title: 'STech Global Inquiries',
    onlineSubtitle: `Pemba Desk · ${COMPANY_INFO.hours.en}`,
    offlineSubtitle: 'Team Offline · Next-Business-Day Reply',
    welcome:
      'Good day and welcome to STech Global, LDA. How may we assist you today?',
    replyPrompt:
      'Thank you for your reply. Please provide your name and email below so our team can save your message and get back to you.',
    offlineNotice:
      'Our Pemba office (Mon–Fri, 08:00–17:30) is currently offline. Your reply will be saved for next-business-day follow-up.',
    inputPlaceholder: 'Write your reply...',
    sendAria: 'Send reply',
    sendToDeskBtn: 'Send Direct Inquiry',
    whatsappBtn: 'WhatsApp',
    emailBtn: 'Email',
    fullFormBtn: 'Quote Form',
    deskFormTitle: 'Complete & Save Your Reply',
    deskFormCancel: 'Back',
    nameLabel: 'Name *',
    namePlaceholder: 'Full name',
    emailLabel: 'Email *',
    emailPlaceholder: 'name@company.co.mz',
    phoneLabel: 'Phone',
    phonePlaceholder: '+258 84 ...',
    noteLabel: 'Your Reply *',
    notePlaceholder: 'How may we assist you today?',
    submitDeskBtn: 'Save & Send Reply',
    submittingDeskBtn: 'Saving...',
    errName: 'Please enter your name.',
    errEmail: 'Please enter a valid email.',
    errNote: 'Please enter your reply.',
    sentTitle: 'Reply Saved',
    sentBody: 'Your message has been logged for our team. We will reply to',
    newInquiryBtn: 'Back to Chat',
    intakePausedNotice:
      'Online intake is currently paused. Contact our Pemba team directly:',
    whatsappGreeting: 'Hello STech Global, I have an inquiry:',
    emailSubject: 'Website Inquiry — STech Global, LDA',
  },
  pt: {
    launcherLabel: 'Chat',
    launcherAria: 'Abrir chat de atendimento da STech Global',
    launcherNotifAria: 'Abrir chat de atendimento da STech Global (1 nova mensagem)',
    alertTitle: 'Nova mensagem da STech Global',
    alertAction: 'Clique para abrir',
    dismissAlertAria: 'Dispensar alerta',
    closeAria: 'Fechar chat de atendimento',
    resetAria: 'Reiniciar conversa',
    prevAria: 'Mensagem anterior',
    nextAria: 'Mensagem seguinte',
    title: 'Atendimento STech Global',
    onlineSubtitle: `Equipa Pemba · ${COMPANY_INFO.hours.pt}`,
    offlineSubtitle: 'Equipa Offline · Resposta no Dia Útil',
    welcome:
      'Bom dia e bem-vindo à STech Global, LDA. Em que podemos ajudá-lo hoje?',
    replyPrompt:
      'Obrigado pela sua resposta. Indique o seu nome e email abaixo para guardarmos a sua mensagem e respondermos em seguida.',
    offlineNotice:
      'O escritório de Pemba (Seg–Sex, 08:00–17:30) está fora de horário. A sua resposta será guardada para atendimento no próximo dia útil.',
    inputPlaceholder: 'Escreva a sua resposta...',
    sendAria: 'Enviar resposta',
    sendToDeskBtn: 'Enviar Mensagem',
    whatsappBtn: 'WhatsApp',
    emailBtn: 'Email',
    fullFormBtn: 'Cotação',
    deskFormTitle: 'Concluir e Guardar Resposta',
    deskFormCancel: 'Voltar',
    nameLabel: 'Nome *',
    namePlaceholder: 'Nome completo',
    emailLabel: 'Email *',
    emailPlaceholder: 'nome@empresa.co.mz',
    phoneLabel: 'Telefone',
    phonePlaceholder: '+258 84 ...',
    noteLabel: 'Sua Resposta *',
    notePlaceholder: 'Em que podemos ajudá-lo hoje?',
    submitDeskBtn: 'Guardar e Enviar Resposta',
    submittingDeskBtn: 'A Guardar...',
    errName: 'Por favor, indique o seu nome.',
    errEmail: 'Por favor, insira um email válido.',
    errNote: 'Por favor, escreva a sua resposta.',
    sentTitle: 'Resposta Guardada',
    sentBody: 'A sua mensagem foi registada. Responderemos para',
    newInquiryBtn: 'Voltar ao Chat',
    intakePausedNotice:
      'O registo online está pausado. Contacte directamente a nossa equipa:',
    whatsappGreeting: 'Olá STech Global, tenho uma questão:',
    emailSubject: 'Pedido via Website — STech Global, LDA',
  },
} as const;

export function InquiryChatWidget({
  lang,
  selectedScopeIds,
}: InquiryChatWidgetProps) {
  const t = CHAT_COPY[lang];
  const contactCopy = UI_COPY[lang].contact;

  const [initialSession] = useState<Partial<PersistedChatSession>>(() =>
    loadSession(),
  );

  const [isOpen, setIsOpen] = useState(false);
  const [exchanges, setExchanges] = useState<ChatExchange[]>(() =>
    Array.isArray(initialSession.exchanges) ? initialSession.exchanges : [],
  );
  const [activeIndex, setActiveIndex] = useState<number>(() =>
    typeof initialSession.activeIndex === 'number'
      ? initialSession.activeIndex
      : -1,
  );
  const [draft, setDraft] = useState(() => initialSession.draft ?? '');
  const [showDeskForm, setShowDeskForm] = useState(false);
  const [intakePaused, setIntakePaused] = useState(false);

  const [fullName, setFullName] = useState(() => initialSession.fullName ?? '');
  const [email, setEmail] = useState(() => initialSession.email ?? '');
  const [phone, setPhone] = useState(() => initialSession.phone ?? '');
  const [note, setNote] = useState(() => initialSession.note ?? '');
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sentReceipt, setSentReceipt] = useState<{
    referenceId: string;
    email: string;
  } | null>(null);

  const [alertDismissed, setAlertDismissed] = useState(false);
  const [dwellElapsed, setDwellElapsed] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  const hasCheckedIntakeRef = useRef(false);
  const isTeamOnline = isPembaBusinessHoursNow();

  // Persist visitor conversation & unsent draft within the browser session
  useEffect(() => {
    saveSession({
      exchanges,
      activeIndex,
      draft,
      fullName,
      email,
      phone,
      note,
    });
  }, [exchanges, activeIndex, draft, fullName, email, phone, note]);

  // Clear validation errors when switching language
  useEffect(() => {
    setFormError(null);
  }, [lang]);

  // Arm >= 30s dwell timer once on mount so route changes or state updates never reset it
  useEffect(() => {
    const timerId = window.setTimeout(() => {
      setDwellElapsed(true);
    }, MIN_DWELL_MS);
    return () => window.clearTimeout(timerId);
  }, []);

  // Capture clicks anywhere in the document (including child controls that call stopPropagation)
  useEffect(() => {
    if (alertDismissed || clickCount >= MIN_CLICKS_REQUIRED) return;

    const onDocumentClick = () => {
      setClickCount((prev) =>
        prev < MIN_CLICKS_REQUIRED ? prev + 1 : prev,
      );
    };

    document.addEventListener('click', onDocumentClick, {
      capture: true,
      passive: true,
    });

    return () => {
      document.removeEventListener('click', onDocumentClick, {capture: true});
    };
  }, [alertDismissed, clickCount]);

  // Allow closing with Escape key cleanly while preserving session state
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleToggleOpen = useCallback(() => {
    setAlertDismissed(true);
    setIsOpen((prev) => {
      const next = !prev;
      // Trigger-based one-shot Firestore check only when user explicitly opens the widget
      if (next && !hasCheckedIntakeRef.current) {
        hasCheckedIntakeRef.current = true;
        isWebsiteIntakeEnabled().then((enabled) => {
          setIntakePaused(!enabled);
        });
      }
      return next;
    });
  }, []);

  const showNotification =
    !isOpen &&
    !alertDismissed &&
    dwellElapsed &&
    clickCount >= MIN_CLICKS_REQUIRED;

  const appendExchange = (question: string, answer: string) => {
    setExchanges((prev) => {
      const next = [
        ...prev,
        {id: `${Date.now()}-${prev.length}`, question, answer},
      ];
      setActiveIndex(next.length - 1);
      return next;
    });
  };

  const saveReplyToDatabase = async (
    replyText: string,
    senderName: string,
    senderEmail: string,
    senderPhone: string,
  ): Promise<boolean> => {
    setFormError(null);
    setIsSubmitting(true);

    const refSuffix = Math.floor(1000 + Math.random() * 9000);
    const referenceId = `STG-CHAT-${new Date().getFullYear()}-${refSuffix}`;
    const services = getServices(lang);
    const catalogItems = getCatalogItems(lang);
    const selectedItems = selectedScopeIds.map((id) => {
      const svc = services.find((s) => s.id === id);
      if (svc) return svc.title;
      const cat = catalogItems.find((c) => c.id === id);
      if (cat) return `${cat.code} — ${cat.name}`;
      return id;
    });

    try {
      await submitQuoteRequest({
        referenceId,
        fullName: senderName.trim(),
        email: senderEmail.trim(),
        phone: senderPhone.trim(),
        deliveryFormat: isTeamOnline
          ? 'Website Inquiry Chat'
          : 'Website Inquiry Chat (Offline Queue)',
        notes: replyText.trim(),
        selectedItems,
        language: lang,
      });

      setSentReceipt({referenceId, email: senderEmail.trim()});
      appendExchange(
        replyText.trim(),
        `${t.sentTitle} (${referenceId}). ${t.sentBody} ${senderEmail.trim()}.`,
      );
      setNote('');
      return true;
    } catch (err) {
      console.error('Failed to save chat reply to Firestore:', err);
      if (isPermissionDeniedError(err)) {
        setFormError(contactCopy.permissionDeniedError);
      } else {
        setFormError(contactCopy.submitError);
      }
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSendMessage = async (e: FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned || isSubmitting) return;

    const hasValidName = fullName.trim().length >= 2;
    const hasValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

    setDraft('');

    if (hasValidName && hasValidEmail && !intakePaused) {
      await saveReplyToDatabase(cleaned, fullName, email, phone);
      return;
    }

    // Preserve visitor's exact reply and prompt for Name + Email so Firestore can save it
    setNote(cleaned);
    setSentReceipt(null);
    setFormError(null);
    appendExchange(cleaned, t.replyPrompt);
    setShowDeskForm(true);
  };

  const handleResetChat = () => {
    setExchanges([]);
    setActiveIndex(-1);
    setDraft('');
    setShowDeskForm(false);
    setSentReceipt(null);
    setFormError(null);
  };

  const openDeskForm = () => {
    const compiledQuestions = exchanges.map((item) => item.question).join('; ');
    if (compiledQuestions && !note.trim()) {
      setNote(compiledQuestions);
    }
    setSentReceipt(null);
    setFormError(null);
    setShowDeskForm(true);
  };

  const handleDeskSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!fullName.trim() || fullName.trim().length < 2) {
      setFormError(t.errName);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError(t.errEmail);
      return;
    }
    if (!note.trim()) {
      setFormError(t.errNote);
      return;
    }

    await saveReplyToDatabase(note, fullName, email, phone);
  };

  const safeIndex =
    exchanges.length === 0
      ? -1
      : Math.min(Math.max(activeIndex, 0), exchanges.length - 1);
  const currentExchange = safeIndex >= 0 ? exchanges[safeIndex] : null;
  const latestQuestion =
    exchanges.length > 0 ? exchanges[exchanges.length - 1].question : '';

  const whatsappHref = `https://wa.me/258842879960?text=${encodeURIComponent(
    latestQuestion
      ? `${t.whatsappGreeting} ${latestQuestion}`
      : t.whatsappGreeting,
  )}`;

  const emailHref = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    t.emailSubject,
  )}&body=${encodeURIComponent(latestQuestion)}`;

  return (
    <div className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end">
      {isOpen && (
        <section
          aria-label={t.title}
          className="mb-2.5 w-[calc(100vw-1.5rem)] sm:w-[380px] flex flex-col bg-white border border-slate-200 rounded-xl shadow-2xl overflow-hidden"
        >
          {/* Corporate Header */}
          <div className="bg-slate-950 text-white px-3.5 py-2.5 border-b border-slate-800 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="inline-flex items-center justify-center h-7 px-1.5 rounded-md bg-white shrink-0">
                <img
                  src={COMPANY_LOGO}
                  alt="STech Global"
                  className="h-4 w-auto object-contain"
                />
              </span>
              <div className="min-w-0">
                <h2 className="text-xs sm:text-sm font-semibold text-white truncate">
                  {t.title}
                </h2>
                <p className="text-[11px] text-slate-300 truncate">
                  {isTeamOnline ? t.onlineSubtitle : t.offlineSubtitle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {exchanges.length > 0 && (
                <button
                  type="button"
                  onClick={handleResetChat}
                  aria-label={t.resetAria}
                  title={t.resetAria}
                  className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={t.closeAria}
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {showDeskForm ? (
            <div className="p-3 sm:p-3.5 bg-slate-50 space-y-2.5">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200">
                <h3 className="text-xs sm:text-sm font-semibold text-slate-900">
                  {t.deskFormTitle}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowDeskForm(false)}
                  className="text-xs font-medium text-sky-700 hover:text-sky-600 cursor-pointer whitespace-nowrap"
                >
                  {t.deskFormCancel}
                </button>
              </div>

              {!isTeamOnline && !sentReceipt && !intakePaused && (
                <p className="text-[11px] text-slate-700 bg-white border border-slate-200 rounded-lg px-2.5 py-2 leading-snug">
                  {t.offlineNotice}
                </p>
              )}

              {sentReceipt ? (
                <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-2.5">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-slate-900">
                        {t.sentTitle}
                      </p>
                      <p className="text-xs font-mono text-sky-700 tabular-nums">
                        {sentReceipt.referenceId}
                      </p>
                      <p className="text-xs text-slate-600 leading-snug">
                        {t.sentBody}{' '}
                        <span className="font-medium text-slate-900">
                          {sentReceipt.email}
                        </span>
                        .
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSentReceipt(null);
                      setShowDeskForm(false);
                    }}
                    className="w-full py-2 px-3 min-h-[40px] text-xs font-semibold text-white bg-sky-600 hover:bg-sky-500 rounded-lg transition-colors cursor-pointer"
                  >
                    {t.newInquiryBtn}
                  </button>
                </div>
              ) : intakePaused ? (
                <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-2">
                  <p className="text-xs text-slate-700 leading-snug">
                    {t.intakePausedNotice}
                  </p>
                  <div className="flex flex-wrap gap-3 text-xs font-medium">
                    <a
                      href={`tel:${COMPANY_INFO.phones[0].replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-1.5 text-sky-700 hover:underline"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      {COMPANY_INFO.phones[0]}
                    </a>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="inline-flex items-center gap-1.5 text-sky-700 hover:underline"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleDeskSubmit} className="space-y-2" noValidate>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label
                        htmlFor="chat-name"
                        className="block text-[11px] font-medium text-slate-700 mb-0.5"
                      >
                        {t.nameLabel}
                      </label>
                      <input
                        id="chat-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={t.namePlaceholder}
                        className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-sky-600"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="chat-phone"
                        className="block text-[11px] font-medium text-slate-700 mb-0.5"
                      >
                        {t.phoneLabel}
                      </label>
                      <input
                        id="chat-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.phonePlaceholder}
                        className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-sky-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="chat-email"
                      className="block text-[11px] font-medium text-slate-700 mb-0.5"
                    >
                      {t.emailLabel}
                    </label>
                    <input
                      id="chat-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.emailPlaceholder}
                      className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-sky-600"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="chat-note"
                      className="block text-[11px] font-medium text-slate-700 mb-0.5"
                    >
                      {t.noteLabel}
                    </label>
                    <textarea
                      id="chat-note"
                      rows={2}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder={t.notePlaceholder}
                      className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-sky-600 resize-none"
                    />
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="text-[11px] text-red-700 bg-red-50 border border-red-200 rounded-lg px-2.5 py-1.5"
                    >
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 py-2 px-4 min-h-[40px] text-xs font-semibold text-white bg-sky-600 hover:bg-sky-500 disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
                  >
                    {isSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    {isSubmitting ? t.submittingDeskBtn : t.submitDeskBtn}
                  </button>
                </form>
              )}
            </div>
          ) : (
            <>
              {/* Clean Single-Frame Message View (No Scrolls, Polite Prompt Only) */}
              <div className="p-3.5 sm:p-4 bg-slate-50 space-y-2.5">
                {currentExchange ? (
                  <div className="space-y-2">
                    <div className="flex justify-end">
                      <div className="max-w-[88%] rounded-lg px-3 py-1.5 text-xs bg-sky-600 text-white leading-snug">
                        {currentExchange.question}
                      </div>
                    </div>
                    <div className="flex justify-start">
                      <div className="max-w-[94%] rounded-lg px-3 py-2 text-xs bg-white text-slate-800 border border-slate-200 leading-relaxed">
                        {currentExchange.answer}
                      </div>
                    </div>

                    {exchanges.length > 1 && (
                      <div className="flex items-center justify-end gap-1.5 text-[11px] text-slate-500 tabular-nums">
                        <button
                          type="button"
                          onClick={() =>
                            setActiveIndex((prev) => Math.max(0, prev - 1))
                          }
                          disabled={safeIndex === 0}
                          aria-label={t.prevAria}
                          className="inline-flex items-center justify-center w-6 h-6 rounded border border-slate-200 bg-white text-slate-700 disabled:opacity-40 cursor-pointer disabled:cursor-default"
                        >
                          <ChevronLeft className="w-3.5 h-3.5" />
                        </button>
                        <span>
                          {safeIndex + 1} / {exchanges.length}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveIndex((prev) =>
                              Math.min(exchanges.length - 1, prev + 1),
                            )
                          }
                          disabled={safeIndex === exchanges.length - 1}
                          aria-label={t.nextAria}
                          className="inline-flex items-center justify-center w-6 h-6 rounded border border-slate-200 bg-white text-slate-700 disabled:opacity-40 cursor-pointer disabled:cursor-default"
                        >
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="bg-white border border-slate-200 rounded-lg px-3.5 py-3 text-xs sm:text-[13px] text-slate-800 leading-relaxed">
                    {t.welcome}
                  </div>
                )}
              </div>

              {/* Direct Handoff Strip */}
              <div className="px-3 py-2 bg-white border-t border-slate-200 flex items-center justify-between gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={openDeskForm}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-sky-700 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {t.sendToDeskBtn}
                  <ArrowRight className="w-3 h-3" />
                </button>

                <div className="flex items-center gap-1.5 text-xs font-medium">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-1.5 py-1 text-sky-700 hover:text-sky-600 hover:underline whitespace-nowrap"
                  >
                    {t.whatsappBtn}
                  </a>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <a
                    href={emailHref}
                    className="px-1.5 py-1 text-slate-600 hover:text-slate-900 hover:underline whitespace-nowrap"
                  >
                    {t.emailBtn}
                  </a>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      navigateToRoute('/contact', 'request-proposal');
                    }}
                    className="px-1.5 py-1 text-slate-600 hover:text-slate-900 hover:underline cursor-pointer whitespace-nowrap"
                  >
                    {t.fullFormBtn}
                  </button>
                </div>
              </div>

              {/* Reply Input */}
              <form
                onSubmit={handleSendMessage}
                className="p-2.5 sm:p-3 bg-white border-t border-slate-200 flex items-center gap-2"
              >
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={t.inputPlaceholder}
                  aria-label={t.inputPlaceholder}
                  className="flex-1 min-w-0 px-3 py-2 min-h-[40px] text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-600 focus:bg-white"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  aria-label={t.sendAria}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-sky-600 hover:bg-sky-500 disabled:opacity-60 text-white transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                </button>
              </form>
            </>
          )}
        </section>
      )}

      {/* Compact Incoming Message Alert (Zero Info Dump, Triggered After >= 30s & >= 3 Clicks) */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{opacity: 0, y: 10, scale: 0.96}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 6, scale: 0.96}}
            transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
            role="status"
            aria-live="polite"
            className="mb-2.5 max-w-[calc(100vw-1.5rem)] flex items-center bg-slate-950 text-white border border-slate-700/90 rounded-xl shadow-2xl overflow-hidden"
          >
            <button
              type="button"
              onClick={handleToggleOpen}
              className="flex items-center gap-2.5 pl-3 pr-2.5 py-2.5 hover:bg-slate-900 transition-colors cursor-pointer text-left min-w-0"
            >
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-sky-600/20 border border-sky-500/40 text-sky-300 shrink-0">
                <Bell className="w-4 h-4" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-semibold text-white whitespace-nowrap truncate">
                  {t.alertTitle}
                </span>
                <span className="block text-[11px] text-sky-300 whitespace-nowrap">
                  {t.alertAction}
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => setAlertDismissed(true)}
              aria-label={t.dismissAlertAria}
              className="inline-flex items-center justify-center w-9 self-stretch border-l border-slate-800 text-slate-400 hover:text-white hover:bg-slate-900 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Launcher */}
      <button
        type="button"
        onClick={handleToggleOpen}
        aria-expanded={isOpen}
        aria-label={
          isOpen
            ? t.closeAria
            : showNotification
              ? t.launcherNotifAria
              : t.launcherAria
        }
        className={`inline-flex items-center gap-2 h-11 px-4 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-semibold shadow-lg border transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 ${
          showNotification
            ? 'border-sky-300/70 ring-2 ring-sky-400/40 shadow-xl'
            : 'border-sky-500/40'
        }`}
      >
        {isOpen ? (
          <X className="w-4 h-4 shrink-0" />
        ) : (
          <MessageSquare className="w-4 h-4 shrink-0" />
        )}
        <span>{t.launcherLabel}</span>
        {showNotification && (
          <span className="ml-0.5 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-md bg-white text-slate-950 text-[11px] font-bold leading-none tabular-nums shadow-sm">
            1
          </span>
        )}
      </button>
    </div>
  );
}
