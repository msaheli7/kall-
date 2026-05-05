const resultEl = document.getElementById('result');
const expressionEl = document.getElementById('expression');

let current = '0';
let expression = '';
let justEvaluated = false;

function updateDisplay() {
  resultEl.textContent = current;
  expressionEl.textContent = expression;
}

function appendDigit(value) {
  if (justEvaluated) {
    current = value === '.' ? '0.' : value;
    expression = '';
    justEvaluated = false;
    updateDisplay();
    return;
  }
  if (value === '.') {
    if (current.includes('.')) return;
    current += '.';
  } else {
    current = current === '0' ? value : current + value;
  }
  updateDisplay();
}

function appendOperator(op) {
  justEvaluated = false;
  expression = (expression + ' ' + current + ' ' + op).trim();
  current = '0';
  updateDisplay();
}

function evaluate() {
  if (!expression) return;
  const full = expression + ' ' + current;
  try {
    // Replace display symbols with JS operators (already stored as / * - +)
    const result = Function('"use strict"; return (' + full + ')')();
    expression = full + ' =';
    current = parseFloat(result.toFixed(10)).toString();
  } catch {
    current = 'Erreur';
  }
  justEvaluated = true;
  updateDisplay();
}

function clear() {
  current = '0';
  expression = '';
  justEvaluated = false;
  updateDisplay();
}

function toggleSign() {
  if (current === '0' || current === 'Erreur') return;
  current = current.startsWith('-') ? current.slice(1) : '-' + current;
  updateDisplay();
}

document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const value = btn.dataset.value;
    const action = btn.dataset.action;
    if (action === 'clear') return clear();
    if (action === 'sign') return toggleSign();
    if (action === 'equals') return evaluate();
    if (['+', '-', '*', '/'].includes(value)) return appendOperator(value);
    appendDigit(value);
  });
});

document.addEventListener('keydown', e => {
  if (e.key >= '0' && e.key <= '9') appendDigit(e.key);
  else if (e.key === '.') appendDigit('.');
  else if (['+', '-', '*', '/'].includes(e.key)) appendOperator(e.key);
  else if (e.key === 'Enter' || e.key === '=') evaluate();
  else if (e.key === 'Escape') clear();
});

updateDisplay();
