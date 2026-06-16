import edebiyatSorulari from './edebiyat.js';
import finalSorulari from './inklap.js';

export const questionModules = [
  {
    id: "edebiyat",
    title: "Sadece Edebiyat",
    icon: "📚",
    questions: edebiyatSorulari
  },
  {
    id: "inklap",
    title: "Sadece İnkılap",
    icon: "🏛️",
    questions: finalSorulari
  }
];
