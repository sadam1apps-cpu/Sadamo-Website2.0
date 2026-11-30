import {getApp, getApps, initializeApp} from 'firebase/app';
import {
  addDoc,
  collection,
  doc,
  getDoc,
  getFirestore,
  onSnapshot,
  serverTimestamp,
  Unsubscribe,
  updateDoc,
} from 'firebase/firestore';

const firebaseConfig = {
  apiKey:
    import.meta.env.VITE_FIREBASE_API_KEY ||
    'AIzaSyCeetJKv4lUli1j7llv1uijJrvrPixqbqQ',
  authDomain:
    import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ||
    'gen-lang-client-0889196823.firebaseapp.com',
  projectId:
    import.meta.env.VITE_FIREBASE_PROJECT_ID || 'gen-lang-client-0889196823',
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ||
    'gen-lang-client-0889196823.firebasestorage.app',
  messagingSenderId:
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '188511733207',
  appId:
    import.meta.env.VITE_FIREBASE_APP_ID ||
    '1:188511733207:web:6879f05305083ff1af7792',
};

export const FIRESTORE_DATABASE_ID =
  import.meta.env.VITE_FIRESTORE_DATABASE_ID ||
  'ai-studio-businessmanageme-3137eddd-7c50-4bbd-af00-6af6f4f99d3c';

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const db = getFirestore(app, FIRESTORE_DATABASE_ID);

export const CHAT_LIMITS = {
  maxInitialNotes: 500,
  maxName: 80,
  maxEmail: 120,
  maxPhone: 30,
  maxItems: 10,
  maxReplyLength: 280,
  maxReplies: 8,
} as const;

export interface QuoteRequestInput {
  referenceId: string;
  fullName: string;
  organization?: string;
  email: string;
  phone?: string;
  deliveryFormat?: string;
  preferredDate?: string;
  notes?: string;
  selectedItems: string[];
  language?: string;
}

export interface ChatRequestInput {
  referenceId: string;
  fullName: string;
  email: string;
  phone?: string;
  deliveryFormat?: string;
  notes: string;
  selectedItems: string[];
  language?: string;
}

export interface ChatReplyMessage {
  sender: 'staff' | 'visitor';
  text: string;
  createdAt: string;
}

export interface WebsiteIntakeStatus {
  enabled: boolean;
  appOnline: boolean;
}

export interface ChatSessionSnapshot {
  visitorOnline: boolean;
  chatClosed: boolean;
  chatReplies: ChatReplyMessage[];
}

export async function submitQuoteRequest(
  form: QuoteRequestInput,
): Promise<string> {
  const sanitizedItems = Array.isArray(form.selectedItems)
    ? form.selectedItems
        .map((item) => String(item).trim())
        .filter(Boolean)
        .slice(0, 50)
    : [];

  const payload = {
    referenceId: form.referenceId.trim().slice(0, 80),
    fullName: form.fullName.trim().slice(0, 160),
    organization: (form.organization || '').trim().slice(0, 200),
    email: form.email.trim().slice(0, 200),
    phone: (form.phone || '').trim().slice(0, 60),
    deliveryFormat: (form.deliveryFormat || '').trim().slice(0, 100),
    preferredDate: (form.preferredDate || '').trim().slice(0, 40),
    notes: (form.notes || '').trim().slice(0, 3000),
    selectedItems: sanitizedItems,
    language: (form.language || 'en').trim().slice(0, 20),
    status: 'new',
    source: 'stech-global-website',
    createdAt: serverTimestamp(),
  };

  const docRef = await addDoc(collection(db, 'quoteRequests'), payload);
  return docRef.id;
}

export async function submitChatRequest(
  form: ChatRequestInput,
): Promise<string> {
  const sanitizedItems = Array.isArray(form.selectedItems)
    ? form.selectedItems
        .map((item) => String(item).trim())
        .filter(Boolean)
        .slice(0, CHAT_LIMITS.maxItems)
    : [];

  const payload = {
    referenceId: form.referenceId.trim().slice(0, 80),
    fullName: form.fullName.trim().slice(0, CHAT_LIMITS.maxName),
    organization: '',
    email: form.email.trim().slice(0, CHAT_LIMITS.maxEmail),
    phone: (form.phone || '').trim().slice(0, CHAT_LIMITS.maxPhone),
    deliveryFormat: (form.deliveryFormat || 'Website Inquiry Chat')
      .trim()
      .slice(0, 100),
    preferredDate: '',
    notes: form.notes.trim().slice(0, CHAT_LIMITS.maxInitialNotes),
    selectedItems: sanitizedItems,
    language: (form.language || 'en').trim().slice(0, 20),
    status: 'new',
    source: 'stech-global-website',
    visitorOnline: true,
    chatClosed: false,
    chatReplies: [] as ChatReplyMessage[],
    createdAt: serverTimestamp(),
  };

  const docRef = await addDoc(collection(db, 'quoteRequests'), payload);
  return docRef.id;
}

export async function isWebsiteIntakeEnabled(): Promise<boolean> {
  try {
    const snap = await getDoc(doc(db, 'quoteSettings', 'websiteIntake'));
    if (snap.exists() && snap.data()?.enabled === false) {
      return false;
    }
    return true;
  } catch {
    return true;
  }
}

export function subscribeWebsiteIntakeStatus(
  onChange: (status: WebsiteIntakeStatus) => void,
): Unsubscribe {
  return onSnapshot(
    doc(db, 'quoteSettings', 'websiteIntake'),
    (snap) => {
      if (!snap.exists()) {
        onChange({enabled: true, appOnline: false});
        return;
      }
      const data = snap.data();
      onChange({
        enabled: data?.enabled !== false,
        appOnline: data?.appOnline === true,
      });
    },
    () => {
      onChange({enabled: true, appOnline: false});
    },
  );
}

export function subscribeChatSession(
  chatDocId: string,
  onChange: (session: ChatSessionSnapshot) => void,
  onError?: (err: unknown) => void,
): Unsubscribe {
  return onSnapshot(
    doc(db, 'quoteRequests', chatDocId),
    (snap) => {
      if (!snap.exists()) {
        onChange({visitorOnline: false, chatClosed: true, chatReplies: []});
        return;
      }
      const data = snap.data();
      const rawReplies = Array.isArray(data?.chatReplies)
        ? data.chatReplies
        : [];
      const chatReplies: ChatReplyMessage[] = rawReplies
        .filter(
          (item): item is ChatReplyMessage =>
            typeof item === 'object' &&
            item !== null &&
            (item.sender === 'staff' || item.sender === 'visitor') &&
            typeof item.text === 'string',
        )
        .map((item) => ({
          sender: item.sender,
          text: item.text,
          createdAt: typeof item.createdAt === 'string' ? item.createdAt : '',
        }));

      onChange({
        visitorOnline: data?.visitorOnline === true,
        chatClosed: data?.chatClosed === true,
        chatReplies,
      });
    },
    (err) => {
      if (onError) onError(err);
    },
  );
}

export async function updateChatVisitorPresence(
  chatDocId: string,
  visitorOnline: boolean,
): Promise<void> {
  await updateDoc(doc(db, 'quoteRequests', chatDocId), {
    visitorOnline,
  });
}

export async function closeChatSession(chatDocId: string): Promise<void> {
  await updateDoc(doc(db, 'quoteRequests', chatDocId), {
    visitorOnline: false,
    chatClosed: true,
  });
}

export async function appendVisitorChatReply(
  chatDocId: string,
  existingReplies: ChatReplyMessage[],
  text: string,
): Promise<ChatReplyMessage[]> {
  const trimmed = text.trim().slice(0, CHAT_LIMITS.maxReplyLength);
  const nextReplies: ChatReplyMessage[] = [
    ...existingReplies,
    {
      sender: 'visitor',
      text: trimmed,
      createdAt: new Date().toISOString(),
    },
  ];
  await updateDoc(doc(db, 'quoteRequests', chatDocId), {
    chatReplies: nextReplies,
  });
  return nextReplies;
}

export function isPermissionDeniedError(err: unknown): boolean {
  return (
    typeof err === 'object' &&
    err !== null &&
    'code' in err &&
    (err as {code?: unknown}).code === 'permission-denied'
  );
}
