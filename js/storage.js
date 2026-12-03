import { STORAGE_KEY } from './config.js';

export function getTodayString() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function loadEntries() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveEntries(entries) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

export function createSampleEntries() {
  const ym = getTodayString().slice(0, 7);
  const prefix = Date.now();
  return [
    { id: `${prefix}-1`, type: 'income', date: `${ym}-01`, category: '給与', memo: '月次給与', amount: 265000 },
    { id: `${prefix}-2`, type: 'expense', date: `${ym}-03`, category: '固定費・通信', memo: 'スマホ・光回線', amount: 8900 },
    { id: `${prefix}-3`, type: 'expense', date: `${ym}-05`, category: '食費', memo: '週末のスーパーまとめ買い', amount: 6420 },
    { id: `${prefix}-4`, type: 'expense', date: `${ym}-08`, category: '交通費', memo: 'ICカードチャージ', amount: 3000 },
    { id: `${prefix}-5`, type: 'expense', date: `${ym}-10`, category: '日用品', memo: 'ドラッグストア', amount: 2150 },
    { id: `${prefix}-6`, type: 'expense', date: `${ym}-12`, category: '交際・娯楽', memo: 'カフェ・ランチ', amount: 1850 }
  ];
}