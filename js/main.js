// 管理とイベント制御
import { getTodayString, loadEntries, saveEntries } from './storage.js';
import { calculateSummary, calculateCategoryBreakdown, filterEntries } from './calculator.js';
import { renderCategoryOptions, renderSummary, renderBreakdown, renderHistory } from './renderer.js';

const state = {
  currentType: 'expense',
  entries: loadEntries()
};

const el = {
  form:              document.getElementById('entry-form'),
  btnTypeExpense:    document.getElementById('btn-type-expense'),
  btnTypeIncome:     document.getElementById('btn-type-income'),
  typeInput:         document.getElementById('input-type'),
  dateInput:         document.getElementById('entry-date'),
  categorySelect:    document.getElementById('entry-category'),
  memoInput:         document.getElementById('entry-memo'),
  amountInput:       document.getElementById('entry-amount'),
  totalBalance:      document.getElementById('total-balance'),
  totalIncome:       document.getElementById('total-income'),
  totalExpense:      document.getElementById('total-expense'),
  breakdownTotal:    document.getElementById('breakdown-total'),
  categoryBreakdown: document.getElementById('category-breakdown'),
  historyTbody:      document.getElementById('history-tbody'),
  emptyState:        document.getElementById('empty-state'),
  filterType:        document.getElementById('filter-type'),
  filterKeyword:     document.getElementById('filter-keyword'),
  btnClear:          document.getElementById('btn-clear')
};

function updateAllViews() {
  renderSummary(el, calculateSummary(state.entries));
  renderBreakdown(el, calculateCategoryBreakdown(state.entries));
  updateHistoryView();
}

function updateHistoryView() {
  const filtered = filterEntries(state.entries, {
    type: el.filterType?.value ?? 'all',
    keyword: el.filterKeyword?.value ?? ''
  });
  renderHistory(el, filtered);
}

function setEntryType(type) {
  state.currentType = type === 'income' ? 'income' : 'expense';

  if (el.typeInput) {
    el.typeInput.value = state.currentType;
  }

  const isIncome = state.currentType === 'income';
  el.btnTypeExpense?.classList.toggle('bg-white', !isIncome);
  el.btnTypeExpense?.classList.toggle('text-slate-900', !isIncome);
  el.btnTypeExpense?.classList.toggle('shadow-xs', !isIncome);

  el.btnTypeIncome?.classList.toggle('bg-white', isIncome);
  el.btnTypeIncome?.classList.toggle('text-slate-900', isIncome);
  el.btnTypeIncome?.classList.toggle('shadow-xs', isIncome);

  renderCategoryOptions(el.categorySelect, state.currentType);
}

function bindEvents() {
  el.btnTypeExpense?.addEventListener('click', () => setEntryType('expense'));
  el.btnTypeIncome?.addEventListener('click', () => setEntryType('income'));

  // 新規記帳
  el.form?.addEventListener('submit', (e) => {
    e.preventDefault();

    const date = el.dateInput?.value ?? '';
    const category = el.categorySelect?.value ?? '';
    const memo = (el.memoInput?.value ?? '').trim();
    const amount = Number(el.amountInput?.value);
    const type = el.typeInput?.value || state.currentType || 'expense';

    if (!date || Number.isNaN(amount) || amount <= 0) {
      return;
    }

    const newEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      date,
      category,
      memo: memo || category,
      amount,
      type
    };

    state.entries.unshift(newEntry);
    saveEntries(state.entries);

    if (el.memoInput) el.memoInput.value = '';
    if (el.amountInput) el.amountInput.value = '';
    if (el.amountInput) el.amountInput.focus();

    updateAllViews();
  });

  // 絞り込み
  el.filterType?.addEventListener('change', updateHistoryView);
  el.filterKeyword?.addEventListener('input', updateHistoryView);

  // 全消去
  el.btnClear?.addEventListener('click', () => {
    if (state.entries.length === 0) return;
    if (!confirm('すべての記録を削除しますか？この操作は取り消せません。')) return;

    state.entries = [];
    saveEntries(state.entries);
    updateAllViews();
  });

  // 1件削除
  el.historyTbody?.addEventListener('click', (e) => {
    const deleteBtn = e.target.closest('[data-delete-id]');
    if (!deleteBtn) return;

    const targetId = deleteBtn.dataset.deleteId;
    state.entries = state.entries.filter((item) => item.id !== targetId);
    saveEntries(state.entries);
    updateAllViews();
  });
}

function init() {
  if (el.dateInput) {
    el.dateInput.value = getTodayString();
  }
  setEntryType(state.currentType);
  bindEvents();
  updateAllViews();
}

init();