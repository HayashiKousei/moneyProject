//収支合計等の計算

import { CATEGORIES } from './config.js';

export function calculateSummary(entries) {
  let income = 0;
  let expense = 0;

  for (const item of entries) {
    const amount = Number(item.amount) || 0;
    if (item.type === 'income') {
      income += amount;
    } else {
      expense += amount;
    }
  }

  return {
    income,
    expense,
    balance: income - expense
  };
}

export function calculateCategoryBreakdown(entries) {
  const expenseEntries = entries.filter((item) => item.type === 'expense');
  const totalExpense = expenseEntries.reduce((sum, item) => sum + item.amount, 0);

  if (totalExpense === 0) {
    return { totalExpense: 0, items: [] };
  }

  const totalsByCat = {};
  CATEGORIES.expense.forEach((cat) => (totalsByCat[cat] = 0));
  expenseEntries.forEach((item) => {
    totalsByCat[item.category] = (totalsByCat[item.category] || 0) + item.amount;
  });

  const items = Object.entries(totalsByCat)
    .filter(([, amount]) => amount > 0)
    .sort((a, b) => b[1] - a[1])
    .map(([category, amount]) => ({
      category,
      amount,
      percentage: Math.round((amount / totalExpense) * 100)
    }));

  return { totalExpense, items };
}

export function filterEntries(entries, { type = 'all', keyword = '' }) {
  const normalizedKeyword = keyword.trim().toLowerCase();

  return entries
    .filter((item) => (type === 'all' ? true : item.type === type))
    .filter((item) => {
      if (!normalizedKeyword) return true;
      return (
        item.memo.toLowerCase().includes(normalizedKeyword) ||
        item.category.toLowerCase().includes(normalizedKeyword)
      );
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}