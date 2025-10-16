import { initializeApp } from "firebase/app";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { getDatabase, ref, set, get, push } from "firebase/database";
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";
import { getFunctions, httpsCallable } from "firebase/functions";

// Firebase configuration (provided by user)
const firebaseConfig = {
  apiKey: "AIzaSyB9QmI51d1k0YRXRb29yBZTFn23RFJaRdM",
  authDomain: "aptitude-test-13d87.firebaseapp.com",
  databaseURL: "https://aptitude-test-13d87-default-rtdb.firebaseio.com",
  projectId: "aptitude-test-13d87",
  storageBucket: "aptitude-test-13d87.firebasestorage.app",
  messagingSenderId: "377098806025",
  appId: "1:377098806025:web:b36810ba8485d3b6eae9d8",
  measurementId: "G-BLP7N3ZR60",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const rtDb = getDatabase(app);
const firestore = getFirestore(app);
const functions = getFunctions(app);
const googleProvider = new GoogleAuthProvider();

export async function signInEmail(email: string, password: string) {
  return await signInWithEmailAndPassword(auth, email, password);
}

// Create user in Auth and write user doc to Firestore (role stored in users collection)
export async function signUpEmail(email: string, password: string, name: string, role: string) {
  const userCred = await createUserWithEmailAndPassword(auth, email, password);
  const uid = userCred.user.uid;
  // Prevent clients from assigning admin role directly: mark as 'pending' if requested 'admin'
  const roleToSave = role === 'admin' ? 'pending' : role;
  // Write user document in Firestore under collection 'users'
  await setDoc(doc(firestore, `users/${uid}`), {
    name,
    email,
    role: roleToSave,
    created_at: serverTimestamp(),
  });
  // Also maintain RTDB for backward compatibility if needed
  await set(ref(rtDb, `users/${uid}`), { name, email, role: roleToSave, created_at: Date.now() });
  return userCred;
}

export async function signInWithGoogleClient() {
  const userCred = await signInWithPopup(auth, googleProvider);
  const u = userCred.user;
  const uid = u.uid;
  // Ensure user record exists with a default role of 'student' in Firestore
  const userRef = doc(firestore, `users/${uid}`);
  const snapshot = await getDoc(userRef);
  if (!snapshot.exists()) {
    await setDoc(userRef, {
      name: u.displayName || "",
      email: u.email || "",
      role: "student",
      created_at: serverTimestamp(),
    });
  }
  // Keep RTDB record too for compatibility
  await set(ref(rtDb, `users/${uid}`), { name: u.displayName || "", email: u.email || "", role: "student", created_at: Date.now() });
  return userCred;
}

export async function signInWithGoogleAdminCheck() {
  const userCred = await signInWithPopup(auth, googleProvider);
  const u = userCred.user;
  const uid = u.uid;
  // read role from Firestore
  const snapshot = await getDoc(doc(firestore, `users/${uid}`));
  const role = snapshot.exists() ? snapshot.data()?.role : null;
  return { userCred, role };
}

export async function getUserRole(uid: string) {
  const snapshot = await getDoc(doc(firestore, `users/${uid}`));
  return snapshot.exists() ? snapshot.data()?.role : null;
}

// Promote via callable cloud function (must be deployed separately)
export async function promoteToAdmin(uid: string) {
  const promote = httpsCallable(functions, "promoteToAdmin");
  return await promote({ uid });
}

// Keep existing RTDB helpers for questions for now (or migrate later)
export async function addQuestion(payload: any) {
  const newRef = push(ref(rtDb, "questions"));
  const data = { ...payload, created_at: Date.now() };
  await set(newRef, data);
  return { id: newRef.key, ...data };
}

export async function addQuestions(questions: any[]) {
  const results: any[] = [];
  for (const q of questions) {
    const res = await addQuestion(q);
    results.push(res);
  }
  return results;
}

export async function getQuestions() {
  try {
    const snapshot = await get(ref(rtDb, "questions"));
    const out: any[] = [];
    if (snapshot.exists()) {
      const val = snapshot.val();
      for (const key of Object.keys(val)) {
        out.push({ id: key, ...val[key] });
      }
      out.sort((a, b) => (b.created_at || 0) - (a.created_at || 0));
    }
    return out;
  } catch (err: any) {
    console.warn('getQuestions failed:', err?.message || err);
    return [];
  }
}

export async function createQuestionBank(bank: any) {
  const newRef = push(ref(rtDb, "question_banks"));
  const data = { ...bank, created_at: Date.now(), total_questions: 0, total_marks: 0 };
  await set(newRef, data);
  return { id: newRef.key, ...data };
}

export async function linkQuestionsToBank(bankId: string, questionIds: string[]) {
  const itemsRef = ref(rtDb, "question_bank_items");
  const results: any[] = [];
  for (const qid of questionIds) {
    const newRef = push(itemsRef);
    const data = { question_bank_id: bankId, question_id: qid };
    await set(newRef, data);
    results.push({ id: newRef.key, ...data });
  }
  const bankRef = ref(rtDb, `question_banks/${bankId}`);
  const bankSnapshot = await get(bankRef);
  if (bankSnapshot.exists()) {
    const bankVal = bankSnapshot.val();
    const total_questions = (bankVal.total_questions || 0) + questionIds.length;
    await set(ref(rtDb, `question_banks/${bankId}/total_questions`), total_questions);
  }
  return results;
}

export async function getQuestionBanks() {
  try {
    const snapshot = await get(ref(rtDb, "question_banks"));
    const out: any[] = [];
    if (snapshot.exists()) {
      const val = snapshot.val();
      for (const key of Object.keys(val)) {
        out.push({ id: key, ...val[key] });
      }
      out.sort((a, b) => (b.created_at || 0) - (a.created_at || 0));
    }
    return out;
  } catch (err: any) {
    console.warn('getQuestionBanks failed:', err?.message || err);
    return [];
  }
}

export async function getUsersRT() {
  try {
    const snapshot = await get(ref(rtDb, "users"));
    const out: any[] = [];
    if (snapshot.exists()) {
      const val = snapshot.val();
      for (const key of Object.keys(val)) {
        out.push({ id: key, ...val[key] });
      }
      out.sort((a, b) => (b.created_at || 0) - (a.created_at || 0));
    }
    return out;
  } catch (err: any) {
    // Permission denied or network error - return empty array for graceful degradation
    console.warn('getUsersRT failed:', err?.message || err);
    return [];
  }
}

// Firestore helpers for fetching users and banks (optional)
export async function getUsersFirestore() {
  try {
    const q = query(collection(firestore, "users"), orderBy("created_at", "desc"));
    const snap = await getDocs(q);
    const out: any[] = [];
    snap.forEach((docSnap) => {
      out.push({ id: docSnap.id, ...docSnap.data() });
    });
    return out;
  } catch (err: any) {
    console.warn('getUsersFirestore with orderBy failed, trying without order:', err?.message);
    try {
      const snap = await getDocs(collection(firestore, "users"));
      const out: any[] = [];
      snap.forEach((docSnap) => {
        out.push({ id: docSnap.id, ...docSnap.data() });
      });
      return out;
    } catch (err2) {
      console.error('getUsersFirestore fallback also failed:', err2);
      return [];
    }
  }
}

// Backwards-compatible getUsers export used by other modules
// PRIORITY: Use Firestore (source of truth)
export async function getUsers() {
  console.log('[getUsers] Fetching from Firestore...');
  try {
    const users = await getUsersFirestore();
    if (Array.isArray(users)) {
      console.log('[getUsers] Success, got', users.length, 'users');
      return users;
    }
    return [];
  } catch (e) {
    console.error('[getUsers] Firestore failed:', e);
    return [];
  }
}

export async function getUserProfile(uid: string) {
  try {
    const snap = await getDoc(doc(firestore, `users/${uid}`));
    if (snap.exists()) return { id: snap.id, ...snap.data() };
    return null;
  } catch (err) {
    console.warn('getUserProfile error', err);
    return null;
  }
}

export async function setupAdminPermissions(uid: string) {
  try {
    await Promise.all([
      setDoc(doc(firestore, `admins/${uid}`), {
        role: "admin",
        created_at: serverTimestamp(),
      }),
      set(ref(rtDb, `admins/${uid}`), true)
    ]);
  } catch (err) {
    console.warn('setupAdminPermissions error:', err);
  }
}

export async function isAdmin(uid: string) {
  try {
    const snap = await getDoc(doc(firestore, `admins/${uid}`));
    return snap.exists();
  } catch (err) {
    return false;
  }
}

export { auth, rtDb, firestore };
