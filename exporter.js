import { getTodayString } from './storage.js';

export function exportEntriesToCSV(entries) {
  if (entries.length === 0) {
    alert('出力するデータがありません。');
    return;
  }

  const header = ['日付', '種別', 'カテゴリ', '内容', '金額'];
  const rows = entries.map((item) => [
    item.date,
    item.type === 'income' ? '収入' : '支出',
    item.category,
    `"${item.memo.replace(/"/g, '""')}"`,
    item.type === 'income' ? item.amount : -item.amount
  ]);

  const csv = '\uFEFF' + [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = `kakeibo_${getTodayString()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}