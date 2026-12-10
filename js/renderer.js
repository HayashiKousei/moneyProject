//DOM
import { CATEGORIES, CATEGORY_COLORS, DEFAULT_BADGE_STYLE } from './config.js';

function formatYen(amount) {
  return `¥${Math.abs(amount).toLocaleString('ja-JP')}`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderCategoryOptions(selectEl, type) {
  if (!selectEl) return;
  const list = CATEGORIES[type] || [];
  selectEl.innerHTML = list
    .map((cat) => `<option value="${escapeHtml(cat)}">${escapeHtml(cat)}</option>`)
    .join('');
}

export function renderSummary(els, { income, expense, balance }) {
  if (els.totalBalance) {
    els.totalBalance.textContent = `${balance < 0 ? '-' : ''}${formatYen(balance)}`;
  }
  if (els.totalIncome) {
    els.totalIncome.textContent = `+${formatYen(income)}`;
  }
  if (els.totalExpense) {
    els.totalExpense.textContent = `-${formatYen(expense)}`;
  }
}

export function renderBreakdown(els, { totalExpense, items }) {
  if (els.breakdownTotal) {
    els.breakdownTotal.textContent = formatYen(totalExpense);
  }

  if (!els.categoryBreakdown) return;

  if (totalExpense === 0 || items.length === 0) {
    els.categoryBreakdown.innerHTML = '<p class="muted-text">支出データがありません</p>';
    return;
  }

  els.categoryBreakdown.innerHTML = items
    .map(({ category, amount, percentage }) => {
      const color = (CATEGORY_COLORS[category] || DEFAULT_BADGE_STYLE).bar;
      return `
        <div class="breakdown-item">
          <div class="breakdown-meta">
            <span class="breakdown-name">${escapeHtml(category)} (${percentage}%)</span>
            <span class="breakdown-amount">${formatYen(amount)}</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width: ${percentage}%; background-color: ${color};"></div>
          </div>
        </div>
      `;
    })
    .join('');
}

export function renderHistory(els, filteredEntries) {
  if (!els.historyTbody) return;

  if (filteredEntries.length === 0) {
    els.historyTbody.innerHTML = '';
    els.emptyState?.classList.remove('hidden');
    return;
  }

  els.emptyState?.classList.add('hidden');
  els.historyTbody.innerHTML = filteredEntries
    .map((item) => {
      const style = CATEGORY_COLORS[item.category] || DEFAULT_BADGE_STYLE;
      const isIncome = item.type === 'income';
      const sign = isIncome ? '+' : '-';
      const amountClass = isIncome ? 'income-text' : 'expense-text';

      return `
        <tr>
          <td class="date-cell">${escapeHtml(item.date)}</td>
          <td>
            <span class="badge" style="background:${style.bg}; color:${style.text};">
              ${escapeHtml(item.category)}
            </span>
          </td>
          <td>${escapeHtml(item.memo)}</td>
          <td class="align-right amount-cell ${amountClass}">${sign}${formatYen(item.amount)}</td>
          <td class="align-center">
            <button type="button" class="btn-delete" data-delete-id="${escapeHtml(item.id)}" aria-label="削除">削除</button>
          </td>
        </tr>
      `;
    })
    .join('');
}

