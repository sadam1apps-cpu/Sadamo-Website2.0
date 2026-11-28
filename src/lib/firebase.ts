import {getApp, getApps, initializeApp} from 'firebase/app';
import {
  addDoc,
  collection,
  doc,
  getDoc,
  getFirestore,
  serverTimestamp,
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

export function isPermissionDeniedError(err: unknown): boolean {
  return (
    typeof err === 'object' &&
    err !== null &&
    'code' in err &&
    (err as {code?: unknown}).code === 'permission-denied'
  );
}
