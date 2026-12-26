'use strict';

const $ = selector => document.querySelector(selector);
const software = [
  {
    title: 'Signals & Systems', code: 'SIG 01', icon: '∿', topic: 'Adding waves',
    explanation: 'Add the two signals at each instant. If two identical waves line up, their amplitudes add and the frequency stays the same.',
    example: 'Two identical waves each reach 3 volts at the same instant. Their sum reaches 6 volts. If one is inverted, the two cancel instead.'
  },
  {
    title: 'Operating Systems', code: 'SYS 02', icon: '▦', topic: 'Round-robin scheduling',
    explanation: 'Each ready task gets a short turn on the CPU. A task that still has work left moves to the end of the queue.',
    example: 'A needs 5 ms and B needs 2 ms. With 2 ms turns and no overhead, A runs first, then B finishes at 4 ms. A runs for the remaining 3 ms.'
  },
  {
    title: 'Thermodynamics', code: 'THM 03', icon: 'Δ', topic: 'Energy balance',
    explanation: 'For a closed system with no change in kinetic or potential energy, the change in internal energy equals heat added minus work done by the system.',
    example: 'A gas receives 80 joules of heat and does 30 joules of work. Its internal energy increases by 50 joules.'
  }
];

const mecha = [
  {
    title: 'Machine Design', code: 'MEC 01', icon: '⚙', topic: 'Gear ratios',
    explanation: 'A small driving gear turns a larger gear more slowly. The speed ratio depends on how many teeth each gear has.',
    example: 'A 12-tooth gear at 600 rpm drives a 36-tooth gear. The larger gear turns at 600 × 12 / 36 = 200 rpm in the opposite direction.'
  },
  {
    title: 'Fluid Mechanics', code: 'FLD 02', icon: '≈', topic: 'Flow through a pipe',
    explanation: 'For steady flow of an incompressible fluid through a pipe with no leaks, cross-sectional area times average speed stays constant.',
    example: 'Water flows at 2 m/s through a 6 cm² section. At a 3 cm² section, its average speed is 2 × 6 / 3 = 4 m/s.'
  },
  {
    title: 'Electrical Power', code: 'PWR 03', icon: 'ϟ', topic: 'DC power',
    explanation: 'For a DC load at constant voltage and current, multiply volts by amperes to find power in watts.',
    example: 'A motor draws 2 A from a 12 V supply. Its electrical input is 24 W. At 75% efficiency, it delivers 18 W of mechanical power.'
  }
];

const rooms = [
  { name: 'Software', courses: software, times: ['Monday · 9 AM', 'Thursday · Noon', 'Sunday · 3 PM'], ids: ['DEMO-01', 'DEMO-02'] },
  { name: 'Mechatronics', courses: mecha, times: ['Tuesday · 9 AM', 'Wednesday · Noon', 'Saturday · 3 PM'], ids: ['DEMO-03', 'DEMO-04'] }
];
let room = rooms[0];
const studied = new Set();
function renderCourse(course) {
  const card = document.createElement('button');
  card.className = 'course';
  card.innerHTML = '<div class="row"><i class="symbol"></i><code></code></div><strong></strong><span></span><b>Open lesson →</b>';
  card.querySelector('i').textContent = course.icon;
  card.querySelector('code').textContent = course.code;
  card.querySelector('strong').textContent = course.title;
  card.querySelector('span').textContent = course.topic;
  if (studied.has(course)) card.querySelector('b').textContent = '✓ Studied';
  card.onclick = () => {
    $('#code').textContent = course.code;
    $('#subject').textContent = course.topic;
    $('#explanation').textContent = course.explanation;
    $('#example').textContent = course.example;
    $('details').open = false;
    $('#mark').textContent = studied.has(course) ? 'Unmark studied' : 'Mark studied';
    $('#mark').onclick = () => {
      if (studied.has(course)) studied.delete(course);
      else studied.add(course);
      card.querySelector('b').textContent = studied.has(course) ? '✓ Studied' : 'Open lesson →';
      renderCount();
      $('#lesson').close();
    };
    $('#lesson').showModal();
  };
  $('.grid').append(card);
}
function renderCount() {
  $('#count').textContent = room.courses.filter(c => studied.has(c)).length + ' / ' + room.courses.length + ' studied';
}
const tabs = document.querySelectorAll('.rooms [aria-pressed]');
function selectRoom(selected) {
  room = selected;
  tabs.forEach((tab, i) => tab.setAttribute('aria-pressed', String(rooms[i] === room)));
  $('.grid').replaceChildren();
  room.courses.forEach(renderCourse);
  renderCount();
}
tabs.forEach((tab, i) => tab.onclick = () => selectRoom(rooms[i]));
selectRoom(room);
for (const button of document.querySelectorAll('[data-close]')) {
  button.onclick = () => button.closest('dialog').close();
}

// Use a deadline so a background tab can catch up after its callbacks are throttled.
const minutes = $('#minutes');
let remaining = 0;
let deadline = 0;
let interval;
function drawTime() {
  const seconds = Math.ceil(remaining / 1000);
  $('#time').textContent = [Math.floor(seconds / 60), seconds % 60]
    .map(n => String(n).padStart(2, '0')).join(':');
}
function stop() {
  clearInterval(interval);
  deadline = 0;
  minutes.disabled = false;
  $('#toggle').textContent = remaining ? 'Resume' : 'Start focus';
}
function tick() {
  remaining = Math.max(0, deadline - Date.now());
  drawTime();
  if (!remaining) {
    stop();
    $('#status').textContent = 'Focus session complete. Take a break!';
  }
}
function reset() {
  stop();
  remaining = minutes.validity.valid ? minutes.valueAsNumber * 60000 : 0;
  $('#toggle').textContent = 'Start focus';
  $('#status').textContent = '';
  drawTime();
}
minutes.oninput = reset;
$('#reset').onclick = reset;
$('#toggle').onclick = () => {
  if (deadline) {
    tick();
    stop();
    return;
  }
  if (!minutes.reportValidity()) return;
  if (!remaining) reset();
  deadline = Date.now() + remaining;
  minutes.disabled = true;
  $('#toggle').textContent = 'Pause';
  interval = setInterval(tick, 250);
};
reset();

// Fictional data only. No student records, persistence or network access.
const exams = new Map([
  ['DEMO-01', [[0, 'A'], [1, 'B']]],
  ['DEMO-02', [[2, 'C']]],
  ['DEMO-03', [[0, 'D'], [2, 'E']]],
  ['DEMO-04', [[1, 'F']]]
]);
$('#finals').onclick = () => {
  $('#schedule-title').textContent = room.name + ' finals';
  $('#dates').replaceChildren();
  room.courses.forEach((course, i) => {
    const item = document.createElement('article');
    item.textContent = course.title + ' · ' + room.times[i];
    $('#dates').append(item);
  });
  $('#schedule').showModal();
};
function search() {
  const id = $('#student').value.trim().toUpperCase();
  const match = rooms.find(r => r.ids.includes(id));
  const rows = exams.get(id);
  const result = $('#result');
  result.replaceChildren();
  if (!rows) result.textContent = 'No match. Try DEMO-01 through DEMO-04.';
  for (const [course, hall] of rows || []) {
    const item = document.createElement('article');
    const heading = document.createElement('strong');
    heading.textContent = match.name + ' · ' + match.courses[course].title;
    item.append(heading, document.createElement('br'), match.times[course] + ' · Demo Hall ' + hall);
    result.append(item);
  }
}
$('#lookup').onclick = () => {
  $('#student').value = room.ids[0];
  $('#hint').textContent = 'Try ' + room.ids.join(' or ');
  search();
  $('#exam').showModal();
};
$('form').onsubmit = event => {
  event.preventDefault();
  search();
};

// A miniature skyline drawn on a low-resolution grid for this demo.
function campus(canvas) {
  const ctx = canvas.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const sky = ctx.createLinearGradient(0, 0, 0, 120);
  ['#090e12', '#29233f', '#a84f5d', '#ff9957'].forEach((color, i) => sky.addColorStop(i / 3, color));
  function box(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  }
  function draw(t) {
    box(0, 0, 420, 126, sky);
    for (let i = 1; i <= 46; i++) {
      const x = (i * 173) % 420, y = (i * i * 23) % 47;
      box(x, y, 1, 1, Math.sin(t + i) > .6 ? '#fff3c0' : '#ae8892');
    }
    for (let y = -19; y <= 19; y++) {
      const r = Math.round(Math.sqrt(380 - y * y));
      if (y < 4 || y % 4) box(320 - r, 68 + y, r * 2, 1, '#ffce83');
    }
    for (let i = 0; i < 4; i++) {
      const x = (i * 131 + t * 1.6 + 34) % 500 - 62, y = 31 + i * 8;
      box(x, y, 56, 2, '#ffc59570');
      box(x + 9, y - 2, 22, 2, '#ffc59570');
    }
    for (let i = 0; i < 48; i++) {
      const h = 14 + (i * 17 % 22);
      box(i * 9, 120 - h, 10, h, '#37263e');
      box(i * 9, 124 - h / 2, 10, h, '#141525');
    }
    box(354, 67, 20, 48, '#121522');
    for (let i = 0; i < 9; i++) box(352 + i, 67 - i * 2, 24 - 2 * i, 2, '#121522');
    box(363, 41, 1, 12, '#121522');
    box(364, 41, 7, 4, '#ff803e');
    box(359, 71, 10, 10, '#ffe4ac');
    box(364, 72, 1, 5, '#542936');
    box(361, 76, 4, 1, '#542936');
    for (let i = 0; i < 14; i++) {
      const x = 175 + i * 18, y = 94 + (i * 7 % 15);
      box(x, y, 18, 30, '#10121c');
      for (let w = 0; w < 3; w++) box(x + 3 + w * 5, y + 4, 2, 3, '#ffae61');
    }
    box(0, 115, 420, 11, '#090e12');
  }
  let timer;
  function animate() {
    clearTimeout(timer);
    if (document.hidden) return;
    draw(still.matches ? 0 : performance.now() / 1000);
    if (!still.matches) timer = setTimeout(animate, 180);
  }
  document.addEventListener('visibilitychange', animate);
  still.addEventListener('change', animate);
  animate();
}
campus($('canvas'));
