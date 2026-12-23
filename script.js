
const FIELDS = {
  education:  ['school', 'degree', 'year'],
  skills:     ['skill'],
  projects:   ['name', 'description'],
  experience: ['role', 'company', 'description']
};


const PERSONAL = ['name', 'title', 'email', 'phone', 'summary'];

// ---------- Add a row of inputs to a section ----------
function addRow(section, values = {}) {
  const row = document.createElement('div');
  row.className = 'row';

  FIELDS[section].forEach(function (field) {
    const input = document.createElement('input');
    input.placeholder = field;
    input.dataset.field = field;
    input.value = values[field] || '';
    row.appendChild(input);});

  const removeBtn = document.createElement('button');
  removeBtn.textContent = '✕';
  removeBtn.onclick = function () {
    row.remove();
    update();};
  
    row.appendChild(removeBtn);

  document.getElementById(section).appendChild(row);
}


function getData() {
  const data = {};

  PERSONAL.forEach(function (id) {
    data[id] = document.getElementById(id).value;
  });

  Object.keys(FIELDS).forEach(function (section) {
    const rows = document.querySelectorAll('#' + section + ' .row');
    data[section] = [];
    rows.forEach(function (row) {
      const item = {};
      row.querySelectorAll('input').forEach(function (input) {
        item[input.dataset.field] = input.value;
      });
      data[section].push(item);
    });
  });

  return data;
}


function block(title, items) {
  if (items.length === 0) return '';
  return '<h2>' + title + '</h2>' + items.join('');
}

function showPreview(d) {
  const resume = document.getElementById('resume');


  resume.className = 'resume ' + document.getElementById('template').value;
  resume.style.setProperty('--accent', document.getElementById('accent').value);
  resume.style.fontFamily = document.getElementById('font').value;

  let html = '<div class="head">';
  html += '<h1>' + (d.name || 'Your Name') + '</h1>';
  html += '<p>' + d.title + '</p>';
  html += '<p>' + d.email + ' ' + d.phone + '</p>';
  html += '</div>';

  if (d.summary) html += block('Summary', ['<p>' + d.summary + '</p>']);

  html += block('Education', d.education
    .filter(function (e) { return e.school; })
    .map(function (e) { return '<p><b>' + e.school + '</b> ' + e.degree + ' ' + e.year + '</p>'; }));

  const skills = d.skills.map(function (s) { return s.skill; }).filter(Boolean);
  if (skills.length) html += block('Skills', ['<p>' + skills.join(', ') + '</p>']);

  html += block('Projects', d.projects
    .filter(function (p) { return p.name; })
    .map(function (p) { return '<p><b>' + p.name + '</b> - ' + p.description + '</p>'; }));

  html += block('Experience', d.experience
    .filter(function (e) { return e.role; })
    .map(function (e) { return '<p><b>' + e.role + '</b>, ' + e.company + '<br>' + e.description + '</p>'; }));

  resume.innerHTML = html;
}


function update() {
  const data = getData();
  showPreview(data);

  localStorage.setItem('resume', JSON.stringify({
    data: data,
    template: document.getElementById('template').value,
    accent: document.getElementById('accent').value,
    font: document.getElementById('font').value
  }));
}


function load() {
  const saved = JSON.parse(localStorage.getItem('resume'));

  if (saved) {
    PERSONAL.forEach(function (id) {
      document.getElementById(id).value = saved.data[id];
    });
    document.getElementById('template').value = saved.template;
    document.getElementById('accent').value = saved.accent;
    document.getElementById('font').value = saved.font;

    Object.keys(FIELDS).forEach(function (section) {
      saved.data[section].forEach(function (item) { addRow(section, item); });
    });
  } else {

    Object.keys(FIELDS).forEach(function (section) { addRow(section); });
  }

  update();
}


document.addEventListener('input', update);

load();
