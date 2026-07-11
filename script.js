const TOTAL_PORTAS = 16;
const PORTAS_REDUZIDAS = 8;

let tabs = [];
let activeId = null;
let counter = 1;

function createEmptyRows() {
  return Array.from({ length: TOTAL_PORTAS }, () => ({ porta: '', ppoe: '', sinal: '' }));
}

function getActiveTab() {
  return tabs.find((tab) => tab.id === activeId) || null;
}

function addTab(initialName) {
  const tab = {
    id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
    name: initialName || `Caixa ${counter++}`,
    rows: createEmptyRows(),
  };

  tabs.push(tab);
  activeId = tab.id;
  renderTabs();
  renderContent();
}

function closeTab(id, event) {
  event?.stopPropagation();
  const index = tabs.findIndex((tab) => tab.id === id);
  if (index === -1) return;

  tabs.splice(index, 1);
  if (activeId === id) activeId = tabs[Math.max(0, index - 1)]?.id || null;

  renderTabs();
  renderContent();
}

function activateTab(id) {
  activeId = id;
  renderTabs();
  renderContent();
}

function renderTabs() {
  const container = document.getElementById('tabs');
  container.replaceChildren();

  tabs.forEach((tab) => {
    const button = document.createElement('button');
    button.className = `tab${tab.id === activeId ? ' active' : ''}`;
    button.type = 'button';
    button.addEventListener('click', () => activateTab(tab.id));

    const name = document.createElement('span');
    name.className = 'name';
    name.textContent = tab.name || 'Sem nome';

    const close = document.createElement('span');
    close.className = 'close';
    close.textContent = '×';
    close.title = 'Fechar caixa';
    close.setAttribute('role', 'button');
    close.addEventListener('click', (event) => closeTab(tab.id, event));

    button.append(name, close);
    container.appendChild(button);
  });
}

function createInput(value, placeholder, onInput, className = '') {
  const input = document.createElement('input');
  input.type = 'text';
  input.className = className;
  input.value = value;
  input.placeholder = placeholder;
  input.addEventListener('input', (event) => onInput(event.target.value));
  return input;
}

function renderContent() {
  const container = document.getElementById('content');
  const tab = getActiveTab();
  container.replaceChildren();

  if (!tab) {
    container.textContent = 'Nenhuma caixa aberta. Clique em “Adicionar caixa”.';
    return;
  }

  const nameRow = document.createElement('div');
  nameRow.className = 'name-row';
  const nameLabel = document.createElement('label');
  nameLabel.textContent = 'Nome da caixa:';
  nameRow.append(nameLabel, createInput(tab.name, 'Digite o nome da caixa', (value) => {
    tab.name = value;
    renderTabs();
  }, 'caixa'));
  container.appendChild(nameRow);

  tab.rows.forEach((row, index) => {
    const line = document.createElement('div');
    line.className = 'field-row';

    const title = document.createElement('strong');
    title.className = 'port-title';
    title.textContent = `Porta ${index + 1}`;

    line.append(
      title,
      createField('', row.porta, 'Nome do cliente', (value) => { row.porta = value; }),
      createField('PPPoE', row.ppoe, 'Valor do PPPOE', (value) => { row.ppoe = value; }, 'ppoe'),
      createField('Sinal', row.sinal, 'Sinal', (value) => { row.sinal = value; }, 'sinal'),
    );
    container.appendChild(line);
  });
}

function createLabel(text) {
  const label = document.createElement('label');
  label.textContent = text;
  return label;
}

function createField(labelText, value, placeholder, onInput, className = '') {
  const field = document.createElement('div');
  field.className = 'field';
  field.append(createLabel(labelText), createInput(value, placeholder, onInput, className));
  return field;
}

function buildCopyText(limit = TOTAL_PORTAS) {
  const tab = getActiveTab();
  if (!tab) return '';

  const name = tab.name.trim() || 'Sem nome';
  const lines = [`Caixa: ${name}`, ''];

  tab.rows.slice(0, limit).forEach((row, index) => {
    const porta = row.porta.trim() || 'Livre';
    const ppoe = row.ppoe.trim();
    const sinal = row.sinal.trim();
    const details = [`Porta ${index + 1}: ${porta}`];
    if (ppoe) details.push(`PPOE ${index + 1}: ${ppoe}`);
    if (sinal) details.push(`Sinal ${index + 1}: ${sinal}`);
    lines.push(details.join(' | '));
  });

  return lines.join('\n');
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {
      // Usa o fallback abaixo em contextos que bloqueiam a API moderna.
    }
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.cssText = 'position:fixed;top:-1000px;left:-1000px';
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand('copy');
  textarea.remove();
  return copied;
}

async function copyCurrentTab(limit) {
  const text = buildCopyText(limit);
  if (!text) return;

  const copied = await copyText(text);
  alert(copied ? 'Dados copiados!' : 'Não foi possível copiar automaticamente.');
}

document.getElementById('btnNova').addEventListener('click', () => addTab());
document.getElementById('btnCopiar').addEventListener('click', () => copyCurrentTab(TOTAL_PORTAS));
document.getElementById('btnCopiar8Portas').addEventListener('click', () => copyCurrentTab(PORTAS_REDUZIDAS));

addTab('Caixa 1');
