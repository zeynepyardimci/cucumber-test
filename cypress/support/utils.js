export function createStyledContainer(doc, titleText) {
  const container = doc.createElement('div');
  container.style.padding = '30px';
  container.style.background = 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)';
  container.style.color = '#fff';
  container.style.fontFamily = 'Consolas, monospace';
  container.style.borderRadius = '16px';
  container.style.margin = '20px';
  container.style.boxShadow = '0 0 20px rgba(0,0,0,0.5)';
  container.style.textAlign = 'left';

  const title = doc.createElement('h2');
  title.innerText = titleText;
  title.style.textAlign = 'center';
  title.style.marginBottom = '20px';
  title.style.color = '#00e0ff';
  container.appendChild(title);

  return container;
}

export function createTable(doc, headers) {
  const table = doc.createElement('table');
  table.style.width = '100%';
  table.style.borderCollapse = 'collapse';
  table.style.backgroundColor = 'rgba(255,255,255,0.05)';
  table.style.borderRadius = '10px';
  table.style.overflow = 'hidden';

  const headerRow = doc.createElement('tr');
  headers.forEach((col) => {
    const th = doc.createElement('th');
    th.innerText = col;
    th.style.borderBottom = '2px solid #00e0ff';
    th.style.padding = '10px';
    th.style.textAlign = 'left';
    th.style.color = '#00e0ff';
    headerRow.appendChild(th);
  });
  table.appendChild(headerRow);
  return table;
}

export function createRow(doc, cells) {
  const row = doc.createElement('tr');
  cells.forEach((text) => {
    const td = doc.createElement('td');
    td.innerText = text;
    td.style.padding = '8px';
    td.style.borderBottom = '1px solid rgba(255,255,255,0.2)';
    row.appendChild(td);
  });
  row.onmouseover = () => (row.style.background = 'rgba(0,224,255,0.2)');
  row.onmouseout = () => (row.style.background = 'transparent');
  return row;
}

export function appendEmptyRow(doc, table, colCount) {
  const emptyRow = doc.createElement('tr');
  const cell = doc.createElement('td');
  cell.colSpan = colCount;
  cell.innerText = 'No data found 😢';
  cell.style.textAlign = 'center';
  cell.style.padding = '20px';
  emptyRow.appendChild(cell);
  table.appendChild(emptyRow);
}

export function render(doc, container) {
  doc.body.innerHTML = '';
  doc.body.appendChild(container);
}
