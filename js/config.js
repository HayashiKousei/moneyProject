//カテゴリ系
export const STORAGE_KEY = 'lite_kakeibo_entries_v1';

export const CATEGORIES = {
  expense: ['食費', '日用品', '交通費', '交際・娯楽', '固定費・通信', 'その他支出'],
  income: ['給与', '賞与', '副収入', '臨時収入']
};

export const CATEGORY_COLORS = {
  '食費': { bg: '#fef3c7', text: '#b45309', bar: '#f59e0b' },
  '日用品': { bg: '#e0f2fe', text: '#0369a1', bar: '#0ea5e9' },
  '交通費': { bg: '#ede9fe', text: '#6d28d9', bar: '#8b5cf6' },
  '交際・娯楽': { bg: '#fce7f3', text: '#be185d', bar: '#ec4899' },
  '固定費・通信': { bg: '#e2e8f0', text: '#334155', bar: '#64748b' },
  'その他支出': { bg: '#f1f5f9', text: '#475569', bar: '#94a3b8' },
  '給与': { bg: '#d1fae5', text: '#047857', bar: '#10b981' },
  '賞与': { bg: '#ccfbf1', text: '#0f766e', bar: '#14b8a6' },
  '副収入': { bg: '#dbeafe', text: '#1d4ed8', bar: '#3b82f6' },
  '臨時収入': { bg: '#ecfccb', text: '#4d7c0f', bar: '#84cc16' }
};

export const DEFAULT_BADGE_STYLE = {
  bg: '#f1f5f9',
  text: '#334155',
  bar: '#2563eb'
};