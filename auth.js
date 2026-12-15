import { auth } from "./firebase.js";
import {
  GoogleAuthProvider, signInWithPopup, createUserWithEmailAndPassword,
  signInWithEmailAndPassword, sendPasswordResetEmail, signOut, onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

export const watchAuth = (callback) => onAuthStateChanged(auth, callback);
export const loginGoogle = () => signInWithPopup(auth, new GoogleAuthProvider());
export const registerEmail = (email, password) => createUserWithEmailAndPassword(auth, email, password);
export const loginEmail = (email, password) => signInWithEmailAndPassword(auth, email, password);
export const resetPassword = (email) => sendPasswordResetEmail(auth, email);
export const logout = () => signOut(auth);

const messages = {
  "auth/operation-not-allowed": "طريقة الدخول هذه غير مفعّلة.",
  "auth/too-many-requests": "محاولات كثيرة. انتظر بضع دقائق ثم حاول مرة أخرى.",
  "auth/invalid-email": "البريد الإلكتروني غير صالح.",
  "auth/missing-password": "اكتب كلمة المرور.",
  "auth/weak-password": "استخدم كلمة مرور من 6 أحرف على الأقل.",
  "auth/email-already-in-use": "هذا البريد لديه حساب بالفعل. جرّب تسجيل الدخول.",
  "auth/invalid-credential": "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
  "auth/user-not-found": "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
  "auth/wrong-password": "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
  "auth/popup-closed-by-user": "أُغلقت نافذة جوجل قبل إتمام الدخول.",
  "auth/popup-blocked": "المتصفح منع نافذة جوجل. اسمح بالنوافذ المنبثقة وحاول مرة أخرى.",
  "auth/unauthorized-domain": "هذا الموقع غير مصرّح له في إعدادات Firebase.",
  "auth/network-request-failed": "مشكلة في الاتصال. تحقق من الإنترنت وحاول مرة أخرى."
};

export const authMessage = (error) => messages[error.code] || "حدث خطأ. حاول مرة أخرى.";
