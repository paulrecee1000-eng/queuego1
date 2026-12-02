import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
const firebaseConfig = {
  apiKey: "AIzaSyDW0VcbF3rr3KCAESll7LHkJkPUOyzgohg",
  authDomain: "queuego-3aa47.firebaseapp.com",
  projectId: "queuego-3aa47",
  storageBucket: "queuego-3aa47.firebasestorage.app",
  messagingSenderId: "495464435748",
  appId: "1:495464435748:web:0539a73a5a698feadc48b1"
};
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
// Venue id: /q/mercy for customers, staff.html?v=mercy for staff
export const venue = (location.pathname.match(/\/q\/([\w-]+)/) || [])[1] || new URLSearchParams(location.search).get("v") || "mercy";
export const $ = s => document.querySelector(s);
// Safe DOM builder: text is always added as text, never as HTML
export function el(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === "class") e.className = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (v !== null && v !== undefined) e.setAttribute(k, v);
  }
  e.append(...kids);
  return e;
}
export function speak(x, on) {
  if (!on || !window.speechSynthesis) return;
  try { speechSynthesis.cancel(); speechSynthesis.speak(new SpeechSynthesisUtterance(x)); } catch (_) {}
}
