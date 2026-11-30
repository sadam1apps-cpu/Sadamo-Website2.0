import {FormEvent, useCallback, useEffect, useRef, useState} from 'react';
import {
  ArrowRight,
  Bell,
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
  appendVisitorChatReply,
  CHAT_LIMITS,
  ChatReplyMessage,
  closeChatSession,
  isPermissionDeniedError,
  submitChatRequest,
  subscribeChatSession,
  subscribeWebsiteIntakeStatus,
  updateChatVisitorPresence,
} from '../lib/firebase';
import {navigateToRoute} from '../utils/seoRoutes';

interface InquiryChatWidgetProps {
  lang: Language;
  selectedScopeIds: string[];
}

const SESSION_STORAGE_KEY = 'stech-inquiry-chat-v2';
const MIN_DWELL_MS = 30000;
const MIN_CLICKS_REQUIRED = 3;

interface PersistedChatSession {
  chatDocId: string | null;
  referenceId: string | null;
  initialMessage: string;
  chatClosed: boolean;
  chatReplies: ChatReplyMessage[];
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
    resetAria: 'Start new chat',
    prevAria: 'Previous messages',
    nextAria: 'Newer messages',
    title: 'STech Global Inquiries',
    teamOnlineSubtitle: 'Team Online · Live Reply Ready',
    teamOfflineSubtitle: `Team Offline · ${COMPANY_INFO.hours.en}`,
    pausedSubtitle: 'Online Intake Paused',
    welcome:
      'Good day and welcome to STech Global, LDA. How may we assist you today?',
    staffLabel: 'STech Team',
    visitorLabel: 'You',
    inputPlaceholder: 'Write your reply...',
    liveReplyPlaceholder: 'Type a live reply...',
    sendAria: 'Send reply',
    sendToDeskBtn: 'Contact Details',
    endChatBtn: 'End Chat',
    newChatBtn: 'Start New Chat',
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
    noteLabel: 'Your Message *',
    notePlaceholder: 'How may we assist you today?',
    submitDeskBtn: 'Save & Start Chat',
    submittingDeskBtn: 'Saving...',
    errName: 'Please enter your name.',
    errEmail: 'Please enter a valid email.',
    errNote: 'Please enter a message (max 500 characters).',
    waitingOfflineBanner:
      'Your inquiry is saved. Our team is currently offline for live chat and will reply to',
    waitingOnlineBanner:
      'Your inquiry is live with our Pemba team. Replies appear here automatically.',
    closedBanner: 'This chat session has ended.',
    limitBanner:
      'Live chat limit (8/8 replies) reached. Please continue via WhatsApp, email, or start a new chat.',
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
    resetAria: 'Iniciar novo chat',
    prevAria: 'Mensagens anteriores',
    nextAria: 'Mensagens recentes',
    title: 'Atendimento STech Global',
    teamOnlineSubtitle: 'Equipa Online · Resposta em Directo',
    teamOfflineSubtitle: `Equipa Offline · ${COMPANY_INFO.hours.pt}`,
    pausedSubtitle: 'Pedidos Online Pausados',
    welcome:
      'Bom dia e bem-vindo à STech Global, LDA. Em que podemos ajudá-lo hoje?',
    staffLabel: 'Equipa STech',
    visitorLabel: 'Você',
    inputPlaceholder: 'Escreva a sua resposta...',
    liveReplyPlaceholder: 'Escreva a sua resposta em directo...',
    sendAria: 'Enviar resposta',
    sendToDeskBtn: 'Dados de Contacto',
    endChatBtn: 'Terminar Chat',
    newChatBtn: 'Novo Chat',
    whatsappBtn: 'WhatsApp',
    emailBtn: 'Email',
    fullFormBtn: 'Cotação',
    deskFormTitle: 'Concluir e Guardar Mensagem',
    deskFormCancel: 'Voltar',
    nameLabel: 'Nome *',
    namePlaceholder: 'Nome completo',
    emailLabel: 'Email *',
    emailPlaceholder: 'nome@empresa.co.mz',
    phoneLabel: 'Telefone',
    phonePlaceholder: '+258 84 ...',
    noteLabel: 'Sua Mensagem *',
    notePlaceholder: 'Em que podemos ajudá-lo hoje?',
    submitDeskBtn: 'Guardar e Iniciar Chat',
    submittingDeskBtn: 'A Guardar...',
    errName: 'Por favor, indique o seu nome.',
    errEmail: 'Por favor, insira um email válido.',
    errNote: 'Por favor, escreva a sua mensagem (máx. 500 caracteres).',
    waitingOfflineBanner:
      'A sua mensagem foi guardada. A equipa está offline para chat em directo e responderá para',
    waitingOnlineBanner:
      'A sua conversa está activa com a equipa de Pemba. As respostas aparecem aqui.',
    closedBanner: 'Esta sessão de chat foi encerrada.',
    limitBanner:
      'Limite do chat (8/8 respostas) atingido. Continue pelo WhatsApp, email ou inicie um novo chat.',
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

  // Active Firestore live session state
  const [chatDocId, setChatDocId] = useState<string | null>(() =>
    typeof initialSession.chatDocId === 'string'
      ? initialSession.chatDocId
      : null,
  );
  const [referenceId, setReferenceId] = useState<string | null>(() =>
    typeof initialSession.referenceId === 'string'
      ? initialSession.referenceId
      : null,
  );
  const [initialMessage, setInitialMessage] = useState<string>(() =>
    typeof initialSession.initialMessage === 'string'
      ? initialSession.initialMessage
      : '',
  );
  const [chatClosed, setChatClosed] = useState<boolean>(
    () => initialSession.chatClosed === true,
  );
  const [chatReplies, setChatReplies] = useState<ChatReplyMessage[]>(() =>
    Array.isArray(initialSession.chatReplies) ? initialSession.chatReplies : [],
  );
  const [visitorOnline, setVisitorOnline] = useState(false);

  // Live intake & team availability state (watched ONLY while widget is open)
  const [intakePaused, setIntakePaused] = useState(false);
  const [appOnline, setAppOnline] = useState(false);

  // Composer & contact step state
  const [draft, setDraft] = useState(() => initialSession.draft ?? '');
  const [showDeskForm, setShowDeskForm] = useState(false);
  const [fullName, setFullName] = useState(() => initialSession.fullName ?? '');
  const [email, setEmail] = useState(() => initialSession.email ?? '');
  const [phone, setPhone] = useState(() => initialSession.phone ?? '');
  const [note, setNote] = useState(() => initialSession.note ?? '');
  const [formError, setFormError] = useState<string | null>(null);
  const [liveError, setLiveError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Scroll-free paged window across [initialMessage, ...chatReplies]
  const [windowStart, setWindowStart] = useState(0);

  // Notification alert state (per-visit client-side trigger: >= 30s & >= 3 clicks)
  const [alertDismissed, setAlertDismissed] = useState(false);
  const [dwellElapsed, setDwellElapsed] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  const isWithinSchedule = isPembaBusinessHoursNow();

  // Keep latest active session refs for pagehide presence cleanup
  const activePresenceRef = useRef<{
    isOpen: boolean;
    chatDocId: string | null;
    isLocked: boolean;
  }>({
    isOpen: false,
    chatDocId: null,
    isLocked: false,
  });

  const isSessionLocked =
    chatClosed || chatReplies.length >= CHAT_LIMITS.maxReplies;

  useEffect(() => {
    activePresenceRef.current = {
      isOpen,
      chatDocId,
      isLocked: isSessionLocked,
    };
  }, [isOpen, chatDocId, isSessionLocked]);

  // Persist session locally in sessionStorage
  useEffect(() => {
    saveSession({
      chatDocId,
      referenceId,
      initialMessage,
      chatClosed,
      chatReplies,
      draft,
      fullName,
      email,
      phone,
      note,
    });
  }, [
    chatDocId,
    referenceId,
    initialMessage,
    chatClosed,
    chatReplies,
    draft,
    fullName,
    email,
    phone,
    note,
  ]);

  // Clear stale validation notices when switching language
  useEffect(() => {
    setFormError(null);
    setLiveError(null);
  }, [lang]);

  // Arm >= 30s dwell timer once on mount
  useEffect(() => {
    const timerId = window.setTimeout(() => {
      setDwellElapsed(true);
    }, MIN_DWELL_MS);
    return () => window.clearTimeout(timerId);
  }, []);

  // Capture clicks anywhere on the page until threshold is reached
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

  // Watch quoteSettings/websiteIntake ONLY while the chat widget is open
  useEffect(() => {
    if (!isOpen) return;
    const unsubscribe = subscribeWebsiteIntakeStatus(({enabled, appOnline: online}) => {
      setIntakePaused(!enabled);
      setAppOnline(online);
    });
    return () => unsubscribe();
  }, [isOpen]);

  // Watch active quoteRequests/{chatDocId} ONLY while open, active, and under 8 replies
  useEffect(() => {
    if (!isOpen || !chatDocId || isSessionLocked) return;
    const unsubscribe = subscribeChatSession(
      chatDocId,
      (snap) => {
        setChatReplies(snap.chatReplies);
        setVisitorOnline(snap.visitorOnline);
        if (snap.chatClosed) {
          setChatClosed(true);
        }
      },
      (err) => {
        if (isPermissionDeniedError(err)) {
          setLiveError(contactCopy.permissionDeniedError);
        }
      },
    );
    return () => unsubscribe();
  }, [isOpen, chatDocId, isSessionLocked, contactCopy.permissionDeniedError]);

  // Auto-advance the compact 2-message window when new messages arrive
  const totalMessagesCount =
    (initialMessage ? 1 : 0) + chatReplies.length;
  useEffect(() => {
    setWindowStart(Math.max(0, totalMessagesCount - 2));
  }, [totalMessagesCount]);

  // Mark visitorOnline: false on browser/tab close (pagehide)
  useEffect(() => {
    const onPageHide = () => {
      const {isOpen: open, chatDocId: docId, isLocked} =
        activePresenceRef.current;
      if (open && docId && !isLocked) {
        updateChatVisitorPresence(docId, false).catch(() => {});
      }
    };
    window.addEventListener('pagehide', onPageHide);
    return () => window.removeEventListener('pagehide', onPageHide);
  }, []);

  const handleOpenChat = useCallback(() => {
    setAlertDismissed(true);
    setLiveError(null);
    setIsOpen(true);

    if (chatDocId && !chatClosed && chatReplies.length < CHAT_LIMITS.maxReplies) {
      setVisitorOnline(true);
      updateChatVisitorPresence(chatDocId, true).catch(() => {});
    }
  }, [chatDocId, chatClosed, chatReplies.length]);

  const handleCloseChat = useCallback(() => {
    setIsOpen(false);
    if (chatDocId && !chatClosed && chatReplies.length < CHAT_LIMITS.maxReplies) {
      setVisitorOnline(false);
      updateChatVisitorPresence(chatDocId, false).catch(() => {});
    }
  }, [chatDocId, chatClosed, chatReplies.length]);

  const handleToggleOpen = useCallback(() => {
    if (isOpen) {
      handleCloseChat();
    } else {
      handleOpenChat();
    }
  }, [isOpen, handleCloseChat, handleOpenChat]);

  // Allow closing cleanly with Escape key
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleCloseChat();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, handleCloseChat]);

  const showNotification =
    !isOpen &&
    !alertDismissed &&
    dwellElapsed &&
    clickCount >= MIN_CLICKS_REQUIRED;

  const createInitialChatDoc = async (
    messageText: string,
    senderName: string,
    senderEmail: string,
    senderPhone: string,
  ): Promise<boolean> => {
    setFormError(null);
    setLiveError(null);
    setIsSubmitting(true);

    const refSuffix = Math.floor(1000 + Math.random() * 9000);
    const nextReferenceId = `STG-CHAT-${new Date().getFullYear()}-${refSuffix}`;
    const services = getServices(lang);
    const catalogItems = getCatalogItems(lang);
    const selectedItems = selectedScopeIds
      .slice(0, CHAT_LIMITS.maxItems)
      .map((id) => {
        const svc = services.find((s) => s.id === id);
        if (svc) return svc.title;
        const cat = catalogItems.find((c) => c.id === id);
        if (cat) return `${cat.code} — ${cat.name}`;
        return id;
      });

    const trimmedMessage = messageText
      .trim()
      .slice(0, CHAT_LIMITS.maxInitialNotes);

    try {
      const createdId = await submitChatRequest({
        referenceId: nextReferenceId,
        fullName: senderName.trim().slice(0, CHAT_LIMITS.maxName),
        email: senderEmail.trim().slice(0, CHAT_LIMITS.maxEmail),
        phone: senderPhone.trim().slice(0, CHAT_LIMITS.maxPhone),
        deliveryFormat:
          appOnline || isWithinSchedule
            ? 'Website Inquiry Chat'
            : 'Website Inquiry Chat (Offline Queue)',
        notes: trimmedMessage,
        selectedItems,
        language: lang,
      });

      setChatDocId(createdId);
      setReferenceId(nextReferenceId);
      setInitialMessage(trimmedMessage);
      setChatClosed(false);
      setChatReplies([]);
      setVisitorOnline(true);
      setShowDeskForm(false);
      setNote('');
      return true;
    } catch (err) {
      console.error('Failed to create chat session in Firestore:', err);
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

  const handleSendComposer = async (e: FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned || isSubmitting) return;

    // Active live chat reply path
    if (chatDocId) {
      if (
        !appOnline ||
        !visitorOnline ||
        chatClosed ||
        chatReplies.length >= CHAT_LIMITS.maxReplies ||
        intakePaused
      ) {
        return;
      }

      const trimmedReply = cleaned.slice(0, CHAT_LIMITS.maxReplyLength);
      setLiveError(null);
      setIsSubmitting(true);

      try {
        const updated = await appendVisitorChatReply(
          chatDocId,
          chatReplies,
          trimmedReply,
        );
        setChatReplies(updated);
        setDraft('');
      } catch (err) {
        console.error('Failed to send live chat reply:', err);
        if (isPermissionDeniedError(err)) {
          setLiveError(contactCopy.permissionDeniedError);
        } else {
          setLiveError(contactCopy.submitError);
        }
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    // Initial message path before chatDocId exists
    const trimmedInitial = cleaned.slice(0, CHAT_LIMITS.maxInitialNotes);
    const hasValidName = fullName.trim().length >= 2;
    const hasValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

    setDraft('');

    if (hasValidName && hasValidEmail && !intakePaused) {
      await createInitialChatDoc(trimmedInitial, fullName, email, phone);
      return;
    }

    setNote(trimmedInitial);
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

    await createInitialChatDoc(note, fullName, email, phone);
  };

  const handleEndChat = async () => {
    if (!chatDocId || chatClosed) return;
    setChatClosed(true);
    setVisitorOnline(false);
    try {
      await closeChatSession(chatDocId);
    } catch {
      // Listener is already detached locally once chatClosed becomes true
    }
  };

  const handleStartNewChat = () => {
    if (chatDocId && !chatClosed && chatReplies.length < CHAT_LIMITS.maxReplies) {
      updateChatVisitorPresence(chatDocId, false).catch(() => {});
    }
    setChatDocId(null);
    setReferenceId(null);
    setInitialMessage('');
    setChatClosed(false);
    setChatReplies([]);
    setVisitorOnline(false);
    setDraft('');
    setNote('');
    setShowDeskForm(false);
    setFormError(null);
    setLiveError(null);
  };

  const threadMessages: ChatReplyMessage[] = initialMessage
    ? [
        {sender: 'visitor', text: initialMessage, createdAt: ''},
        ...chatReplies,
      ]
    : chatReplies;

  const visibleStart = Math.min(
    windowStart,
    Math.max(0, threadMessages.length - 2),
  );
  const visibleMessages = threadMessages.slice(visibleStart, visibleStart + 2);

  const canSendLiveReply =
    Boolean(chatDocId) &&
    appOnline &&
    visitorOnline &&
    !chatClosed &&
    chatReplies.length < CHAT_LIMITS.maxReplies &&
    !intakePaused;

  const activeMaxLength = chatDocId
    ? CHAT_LIMITS.maxReplyLength
    : CHAT_LIMITS.maxInitialNotes;

  const latestVisitorText =
    [...threadMessages]
      .reverse()
      .find((m) => m.sender === 'visitor')?.text || '';

  const whatsappHref = `https://wa.me/258842879960?text=${encodeURIComponent(
    latestVisitorText
      ? `${t.whatsappGreeting} ${latestVisitorText}`
      : t.whatsappGreeting,
  )}`;

  const emailHref = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    t.emailSubject,
  )}&body=${encodeURIComponent(latestVisitorText)}`;

  const headerSubtitle = intakePaused
    ? t.pausedSubtitle
    : appOnline
      ? t.teamOnlineSubtitle
      : t.teamOfflineSubtitle;

  return (
    <div className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end">
      {isOpen && (
        <section
          aria-label={t.title}
          className="mb-2.5 w-[calc(100vw-1.5rem)] sm:w-[390px] flex flex-col bg-white border border-slate-200 rounded-xl shadow-2xl overflow-hidden"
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
                  {headerSubtitle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {chatDocId && (
                <button
                  type="button"
                  onClick={handleStartNewChat}
                  aria-label={t.resetAria}
                  title={t.resetAria}
                  className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={handleCloseChat}
                aria-label={t.closeAria}
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {showDeskForm && !chatDocId ? (
            <div className="p-3 sm:p-3.5 bg-slate-50 space-y-2">
              <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-slate-200">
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

              {intakePaused ? (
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
                        maxLength={CHAT_LIMITS.maxName}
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
                        maxLength={CHAT_LIMITS.maxPhone}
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
                      maxLength={CHAT_LIMITS.maxEmail}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.emailPlaceholder}
                      className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-sky-600"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-0.5">
                      <label
                        htmlFor="chat-note"
                        className="block text-[11px] font-medium text-slate-700"
                      >
                        {t.noteLabel}
                      </label>
                      <span className="text-[11px] text-slate-500 tabular-nums">
                        {note.length}/{CHAT_LIMITS.maxInitialNotes}
                      </span>
                    </div>
                    <textarea
                      id="chat-note"
                      rows={2}
                      maxLength={CHAT_LIMITS.maxInitialNotes}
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
              {/* Clean Single-Frame Message View (No Scrolls) */}
              <div className="p-3 sm:p-3.5 bg-slate-50 space-y-2.5">
                {chatDocId ? (
                  <>
                    {/* Active Session Reference & Reply Counter */}
                    <div className="flex items-center justify-between gap-2 text-[11px] text-slate-600">
                      <span className="font-mono text-sky-700 tabular-nums truncate">
                        {referenceId}
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="tabular-nums text-slate-500">
                          {chatReplies.length}/{CHAT_LIMITS.maxReplies}
                        </span>
                        {!isSessionLocked && (
                          <button
                            type="button"
                            onClick={handleEndChat}
                            className="font-medium text-slate-600 hover:text-red-700 hover:underline cursor-pointer whitespace-nowrap"
                          >
                            {t.endChatBtn}
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Visible 2-Message Window */}
                    <div className="space-y-2">
                      {visibleMessages.map((msg, idx) => {
                        const isVisitor = msg.sender === 'visitor';
                        return (
                          <div
                            key={`${visibleStart + idx}-${msg.sender}`}
                            className={`flex flex-col ${
                              isVisitor ? 'items-end' : 'items-start'
                            }`}
                          >
                            <span className="text-[10px] font-medium text-slate-500 mb-0.5 px-1">
                              {isVisitor ? t.visitorLabel : t.staffLabel}
                            </span>
                            <div
                              className={`max-w-[90%] rounded-lg px-3 py-2 text-xs leading-relaxed ${
                                isVisitor
                                  ? 'bg-sky-600 text-white'
                                  : 'bg-white text-slate-800 border border-slate-200'
                              }`}
                            >
                              {msg.text}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Paged Stepper when thread exceeds 2 messages */}
                    {threadMessages.length > 2 && (
                      <div className="flex items-center justify-end gap-1.5 text-[11px] text-slate-500 tabular-nums">
                        <button
                          type="button"
                          onClick={() =>
                            setWindowStart((prev) => Math.max(0, prev - 1))
                          }
                          disabled={visibleStart === 0}
                          aria-label={t.prevAria}
                          className="inline-flex items-center justify-center w-6 h-6 rounded border border-slate-200 bg-white text-slate-700 disabled:opacity-40 cursor-pointer disabled:cursor-default"
                        >
                          <ChevronLeft className="w-3.5 h-3.5" />
                        </button>
                        <span>
                          {visibleStart + 1}–
                          {Math.min(
                            visibleStart + 2,
                            threadMessages.length,
                          )}{' '}
                          / {threadMessages.length}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setWindowStart((prev) =>
                              Math.min(
                                Math.max(0, threadMessages.length - 2),
                                prev + 1,
                              ),
                            )
                          }
                          disabled={
                            visibleStart >=
                            Math.max(0, threadMessages.length - 2)
                          }
                          aria-label={t.nextAria}
                          className="inline-flex items-center justify-center w-6 h-6 rounded border border-slate-200 bg-white text-slate-700 disabled:opacity-40 cursor-pointer disabled:cursor-default"
                        >
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}

                    {/* Status Notice Banner */}
                    {chatClosed ? (
                      <div className="bg-white border border-slate-200 rounded-lg px-3 py-2 flex items-center justify-between gap-2">
                        <span className="text-[11px] text-slate-700">
                          {t.closedBanner}
                        </span>
                        <button
                          type="button"
                          onClick={handleStartNewChat}
                          className="text-xs font-semibold text-sky-700 hover:underline cursor-pointer whitespace-nowrap"
                        >
                          {t.newChatBtn}
                        </button>
                      </div>
                    ) : chatReplies.length >= CHAT_LIMITS.maxReplies ? (
                      <div className="bg-white border border-slate-200 rounded-lg px-3 py-2 space-y-1.5">
                        <p className="text-[11px] text-slate-700 leading-snug">
                          {t.limitBanner}
                        </p>
                        <button
                          type="button"
                          onClick={handleStartNewChat}
                          className="text-xs font-semibold text-sky-700 hover:underline cursor-pointer"
                        >
                          {t.newChatBtn}
                        </button>
                      </div>
                    ) : !appOnline ? (
                      <p className="bg-white border border-slate-200 rounded-lg px-3 py-2 text-[11px] text-slate-700 leading-snug">
                        {t.waitingOfflineBanner}{' '}
                        <span className="font-medium text-slate-900">
                          {email}
                        </span>
                        .
                      </p>
                    ) : (
                      <p className="text-[11px] text-slate-600 px-0.5">
                        {t.waitingOnlineBanner}
                      </p>
                    )}

                    {liveError && (
                      <p
                        role="alert"
                        className="text-[11px] text-red-700 bg-red-50 border border-red-200 rounded-lg px-2.5 py-1.5"
                      >
                        {liveError}
                      </p>
                    )}
                  </>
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
                  <div className="bg-white border border-slate-200 rounded-lg px-3.5 py-3 text-xs sm:text-[13px] text-slate-800 leading-relaxed">
                    {t.welcome}
                  </div>
                )}
              </div>

              {/* Direct Handoff Strip */}
              <div className="px-3 py-2 bg-white border-t border-slate-200 flex items-center justify-between gap-2 flex-wrap">
                {!chatDocId && !intakePaused ? (
                  <button
                    type="button"
                    onClick={() => {
                      setFormError(null);
                      setShowDeskForm(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-sky-700 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {t.sendToDeskBtn}
                    <ArrowRight className="w-3 h-3" />
                  </button>
                ) : (
                  <span className="text-[11px] font-medium text-slate-500 whitespace-nowrap">
                    {COMPANY_INFO.phones[0]}
                  </span>
                )}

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
                      handleCloseChat();
                      navigateToRoute('/contact', 'request-proposal');
                    }}
                    className="px-1.5 py-1 text-slate-600 hover:text-slate-900 hover:underline cursor-pointer whitespace-nowrap"
                  >
                    {t.fullFormBtn}
                  </button>
                </div>
              </div>

              {/* Reply Composer (Active before chat starts OR when dual-online live reply is unlocked) */}
              {(!chatDocId ? !intakePaused : canSendLiveReply) && (
                <form
                  onSubmit={handleSendComposer}
                  className="p-2.5 sm:p-3 bg-white border-t border-slate-200 flex items-center gap-2"
                >
                  <div className="relative flex-1 min-w-0">
                    <input
                      type="text"
                      maxLength={activeMaxLength}
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      placeholder={
                        chatDocId ? t.liveReplyPlaceholder : t.inputPlaceholder
                      }
                      aria-label={
                        chatDocId ? t.liveReplyPlaceholder : t.inputPlaceholder
                      }
                      className="w-full px-3 py-2 min-h-[40px] pr-12 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-600 focus:bg-white"
                    />
                    <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-slate-400 tabular-nums">
                      {draft.length}/{activeMaxLength}
                    </span>
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting || !draft.trim()}
                    aria-label={t.sendAria}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-white transition-colors cursor-pointer disabled:cursor-default shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
                  >
                    {isSubmitting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                  </button>
                </form>
              )}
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
              onClick={handleOpenChat}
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
