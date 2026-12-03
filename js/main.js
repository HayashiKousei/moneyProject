import { getTodayString, loadEntries, saveEntries, createSampleEntries } from './storage.js';
import { calculateSummary, calculateCategoryBreakdown, filterEntries } from './calculator.js';
import { renderCategoryOptions, renderSummary, renderBreakdown, renderHistory } from './renderer.js';
import { exportEntriesToCSV } from './exporter.js';

const state = {
  currentType: 'expense',
  entries: loadEntries()
};

const el = {
  form: document.getElementById('entry-form'),
  segmentBtns: document.querySelectorAll('.segment-btn'),
  dateInput: document.getElementById('entry-date'),
  categorySelect: document.getElementById('entry-category'),
  memoInput: document.getElementById('entry-memo'),
  amountInput: document.getElementById('entry-amount'),
  totalBalance: document.getElementById('total-balance'),
  totalIncome: document.getElementById('total-income'),
  totalExpense: document.getElementById('total-expense'),
  breakdownTotal: document.getElementById('breakdown-total'),
  categoryBreakdown: document.getElementById('category-breakdown'),
  historyTbody: document.getElementById('history-tbody'),
  emptyState: document.getElementById('empty-state'),
  filterType: document.getElementById('filter-type'),
  filterKeyword: document.getElementById('filter-keyword'),
  btnSample: document.getElementById('btn-sample'),
  btnExport: document.getElementById('btn-export'),
  btnClear: document.getElementById('btn-clear')
};

function updateAllViews() {
  renderSummary(el, calculateSummary(state.entries));
  renderBreakdown(el, calculateCategoryBreakdown(state.entries));
  updateHistoryView();
}

function updateHistoryView() {
  const filtered = filterEntries(state.entries, {
    type: el.filterType.value,
    keyword: el.filterKeyword.value
  });
  renderHistory(el, filtered);
}

function bindEvents() {
  // 収支種別切り替え
  el.segmentBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.currentType = btn.dataset.type;
      el.segmentBtns.forEach((b) => b.classList.toggle('active', b === btn));
      renderCategoryOptions(el.categorySelect, state.currentType);
    });
  });

  // 新規記帳
  el.form.addEventListener('submit', (e) => {
    e.preventDefault();
    const date = el.dateInput.value;
    const category = el.categorySelect.value;
    const memo = el.memoInput.value.trim();
    const amount = Number(el.amountInput.value);

    if (!date || !memo || amount <= 0) return;

    state.entries.unshift({
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      type: state.currentType,
      date,
      category,
      memo,
      amount
    });

    saveEntries(state.entries);
    el.memoInput.value = '';
    el.amountInput.value = '';
    updateAllViews();
  });

  // 1件削除
  el.historyTbody.addEventListener('click', (e) => {
    const deleteBtn = e.target.closest('[data-delete-id]');
    if (!deleteBtn) return;

    const targetId = deleteBtn.dataset.deleteId;
    state.entries = state.entries.filter((item) => item.id !== targetId);
    saveEntries(state.entries);
    updateAllViews();
  });

  // 絞り込み
  el.filterType.addEventListener('change', updateHistoryView);
  el.filterKeyword.addEventListener('input', updateHistoryView);

  // ヘッダーアクション
  el.btnSample.addEventListener('click', () => {
    state.entries = [...createSampleEntries(), ...state.entries];
    saveEntries(state.entries);
    updateAllViews();
  });

  el.btnExport.addEventListener('click', () => {
    exportEntriesToCSV(state.entries);
  });

  el.btnClear.addEventListener('click', () => {
    if (state.entries.length === 0) return;
    if (!confirm('すべての記録を削除しますか？この操作は取り消せません。')) return;

    state.entries = [];
    saveEntries(state.entries);
    updateAllViews();
  });
}

function init() {
  el.dateInput.value = getTodayString();
  renderCategoryOptions(el.categorySelect, state.currentType);
  bindEvents();
  updateAllViews();
}

init();