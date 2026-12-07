/* Writing task engine: timer, word counter, slip warnings, self-check, model answer, self-marking. */
(function () {
  'use strict';

  var app = document.getElementById('app');
  var id = new URLSearchParams(location.search).get('id');
  var task = null;
  for (var i = 0; i < TASKS.length; i++) { if (TASKS[i].id === id) { task = TASKS[i]; break; } }
  if (!task) {
    app.innerHTML = '<h1>Task not found</h1><p><a href="./">Back to all writing tasks</a></p>';
    return;
  }
  document.title = task.title + ' | IELTS Practice';

  var T1 = task.type === 'task1';
  var CFG = T1
    ? { minutes: 20, planEnd: 2, writeEnd: 17, minWords: 150, goodMax: 190, label: 'Task 1', planName: 'Study the chart', hardOver: true }
    : { minutes: 40, planEnd: 5, writeEnd: 35, minWords: 250, goodMax: 340, label: 'Task 2', planName: 'Plan', hardOver: false };
  var TOTAL = CFG.minutes * 60, PLAN_END = CFG.planEnd * 60, WRITE_END = CFG.writeEnd * 60;

  var CHECKS = T1 ? [
    'The introduction paraphrases the task (what, where, when). It is not copied.',
    'The overview is a separate paragraph with the main features and no numbers.',
    'Every number was checked against the chart; units are correct (%, hours, million).',
    'At least one real comparison (higher than, overtook, twice as ...).',
    'Tense matches the dates; passive voice for processes and maps.',
    'No opinions, no reasons, no conclusion.',
    'Articles, plurals and spelling checked word by word.',
    'Word count 150 to 190 and finished within 20 minutes.'
  ] : [
    'The introduction paraphrases the question (not copied) and states my position.',
    'Every part of the question is answered.',
    'Each body paragraph has a clear topic sentence (Point).',
    'Every "for example" is concrete (a country, a programme, a person), not the idea again.',
    'The conclusion repeats my position in new words and adds no new idea.',
    'Articles checked: a / an / the before every singular noun.',
    'Apostrophes, plurals and spelling checked word by word.',
    'Tense and subject-verb agreement checked (it leads, they lead).'
  ];

  var CRITERIA = [
    { key: 'ta', name: T1 ? 'Task Achievement' : 'Task Response', d: {
      5: T1 ? 'Overview unclear or missing; some details irrelevant or inaccurate; key features not selected well.' : 'Position unclear or not kept; ideas limited and not developed; some parts of the question only partly covered.',
      6: T1 ? 'Overview present; key features covered but not always clear; some inaccurate or irrelevant detail.' : 'All parts addressed, some more fully than others; position clear; ideas relevant but not fully developed.',
      7: T1 ? 'Clear overview; key features clearly presented and compared; mostly accurate.' : 'All parts addressed; clear position throughout; main ideas extended and supported.' } },
    { key: 'cc', name: 'Coherence and Cohesion', d: {
      5: 'Some organisation but little progression; linking words mechanical or repeated; paragraphing may be faulty.',
      6: 'Coherent, with clear progression; linking words used but sometimes mechanical; paragraphs present.',
      7: 'Logical order; a range of linking devices used well; a clear central topic in each paragraph.' } },
    { key: 'lr', name: 'Lexical Resource', d: {
      5: 'Limited range; noticeable spelling and word-choice errors that sometimes make reading difficult.',
      6: 'Adequate range; some less common words attempted with some mistakes; errors rarely stop meaning.',
      7: 'Enough range for precision; natural collocations; only occasional errors in choice or spelling.' } },
    { key: 'gra', name: 'Grammatical Range and Accuracy', d: {
      5: 'Mostly simple sentences; complex ones are often wrong; frequent errors that sometimes cause difficulty.',
      6: 'Mix of simple and complex sentences; errors in grammar and punctuation but rarely stop meaning.',
      7: 'A variety of complex structures; many error-free sentences; only a few errors.' } }
  ];

  var KEY = 'ielts-practice-v1:' + task.id;
  var saved = IP.store.get(KEY, {}) || {};
  saved.checks = saved.checks || {};
  saved.marks = saved.marks || {};
  function persist() { IP.store.set(KEY, saved); }

  // ---------- markup ----------
  var promptHtml;
  if (T1) {
    promptHtml = '<p>You should spend about 20 minutes on this task.</p>' +
      '<p><b>' + IP.esc(task.intro) + '</b></p>' +
      '<p>Summarise the information by selecting and reporting the main features, and make comparisons where relevant.</p>' +
      '<p>Write at least 150 words.</p>' +
      '<img src="' + IP.esc(task.img) + '" alt="' + IP.esc(task.alt) + '">' +
      (task.extra ? '<div class="tablewrap">' + task.extra + '</div>' : '');
  } else {
    promptHtml = '<p>You should spend about 40 minutes on this task.</p>' +
      task.question.map(function (q) { return '<p><b>' + IP.esc(q) + '</b></p>'; }).join('') +
      '<p>Give reasons for your answer and include any relevant examples from your own knowledge or experience.</p>' +
      '<p>Write at least 250 words.</p>';
  }

  var hints = T1 ? task.tips : task.guide;
  var hintsTitle = T1 ? 'Stuck? Open the hints for this chart (using them counts as help)' : 'Stuck? Open the structure guide (using it counts as help)';

  app.innerHTML =
    '<p class="note" style="margin:14px 0 0"><a href="./">&larr; All writing tasks</a></p>' +
    '<h1>' + IP.esc(task.title) + '</h1>' +
    '<p class="sub">' + CFG.label + ' &middot; ' + IP.esc(task.kind) + ' &middot; ' + CFG.minutes + ' minutes, at least ' + CFG.minWords + ' words. ' +
    (T1 ? 'Study 2, write 15, check 3.' : 'Plan 5, write 30, check 5.') + ' No help, no pauses.</p>' +
    '<div class="timerbar" role="group" aria-label="Timer">' +
      '<span class="clock" id="clock">' + IP.fmt(TOTAL) + '</span><span class="phase" id="phase">Not started</span><span class="spacer"></span>' +
      '<button class="btn primary" id="startBtn" type="button">Start</button><button class="btn" id="resetBtn" type="button">Reset</button>' +
    '</div>' +
    '<section class="card prompt" aria-label="The task" style="margin-top:14px"><h2 style="margin-top:0">Writing ' + CFG.label + '</h2>' + promptHtml + '</section>' +
    '<details><summary>' + IP.esc(hintsTitle) + '</summary><ul>' + hints.map(function (h) { return '<li>' + IP.esc(h) + '</li>'; }).join('') + '</ul></details>' +
    '<section class="card"><h2 style="margin-top:0">1. ' + (T1 ? 'Study and plan (about 2 minutes)' : 'Plan (about 5 minutes)') + '</h2>' +
      '<p class="note">Not counted. ' + (T1 ? 'Decide the overview (two main features) and how you will group the details.' : 'Write your position, two ideas and one concrete example for each. Notes only.') + '</p>' +
      '<textarea id="plan" aria-label="Plan notes" spellcheck="false" placeholder="' + (T1 ? 'Overview: main feature 1 / main feature 2&#10;Detail paragraph 1:&#10;Detail paragraph 2:' : 'My position:&#10;Idea 1 + concrete example:&#10;Idea 2 + concrete example:&#10;Conclusion:') + '"></textarea></section>' +
    '<section class="card"><h2 style="margin-top:0">2. Write</h2>' +
      '<textarea id="essay" aria-label="Your answer" spellcheck="true" placeholder="Write your answer here. Leave a blank line between paragraphs."></textarea>' +
      '<div class="row"><span class="counter idle" id="counter">0 words</span><span class="counter idle" id="paras">0 paragraphs</span><span class="msg" id="msg"></span></div>' +
      '<div class="bar low" id="bar"><i></i></div><ul class="slips" id="slips" aria-live="polite"></ul></section>' +
    '<section class="card"><h2 style="margin-top:0">3. Check</h2><p class="note">Tick an item only after you have actually looked for it in your text.</p><ul class="checklist" id="checklist"></ul></section>' +
    '<section class="card"><h2 style="margin-top:0">4. Get it marked</h2>' +
      '<p class="note">Press Copy and paste the result to a teacher, a tutor, or an AI assistant to ask for feedback against the four band criteria. Or mark yourself below.</p>' +
      '<div class="row"><button class="btn primary" id="copyBtn" type="button">Copy my answer</button><span class="copied" id="copied" hidden>Copied.</span>' +
      '<span class="note" id="fbNote" hidden>Could not copy automatically. Select the text below and copy it yourself.</span></div>' +
      '<textarea id="fallback" aria-label="Text to copy" hidden readonly style="min-height:140px;margin-top:10px"></textarea></section>' +
    '<section class="card"><h2 style="margin-top:0">5. Compare with a model answer</h2>' +
      '<p class="note">Only after you have finished writing. Reading it first makes the exercise much less useful.</p>' +
      '<div class="row"><button class="btn" id="modelBtn" type="button" aria-expanded="false">I have finished: show the model</button></div>' +
      '<div id="modelBox" hidden></div></section>' +
    '<section class="card"><h2 style="margin-top:0">6. Mark yourself (unofficial)</h2>' +
      '<p class="note">Rate each criterion honestly using the short descriptors (paraphrased from the public IELTS band descriptors). Self-marking tends to run high, so lower a criterion if you are unsure.</p>' +
      '<div class="selfmark" id="selfmark"></div><p class="est" id="est" aria-live="polite"></p></section>' +
    '<footer class="site">Your plan, answer, ticks and ratings are saved in this browser only. Nothing is sent anywhere. The word counter counts every group of characters between spaces, as a marker would.</footer>';

  var planEl = document.getElementById('plan');
  var essayEl = document.getElementById('essay');
  var counterEl = document.getElementById('counter');
  var parasEl = document.getElementById('paras');
  var msgEl = document.getElementById('msg');
  var barEl = document.getElementById('bar');
  var slipsEl = document.getElementById('slips');
  planEl.value = saved.plan || '';
  essayEl.value = saved.essay || '';

  // ---------- word counter ----------
  function renderEssay() {
    var t = essayEl.value;
    var n = IP.wordCount(t), p = IP.paraCount(t);
    counterEl.textContent = n + ' words';
    parasEl.textContent = p + (p === 1 ? ' paragraph' : ' paragraphs');
    counterEl.className = 'counter';
    barEl.className = 'bar';
    essayEl.classList.remove('over');
    barEl.firstChild.style.width = Math.min(100, Math.round(n / CFG.minWords * 100)) + '%';
    if (n === 0) {
      counterEl.classList.add('idle'); barEl.classList.add('low');
      msgEl.textContent = 'Minimum ' + CFG.minWords + ' words' + (T1 ? ', aim for 160 to 190.' : ', aim for 270 to 320.');
    } else if (n < CFG.minWords) {
      counterEl.classList.add('low'); barEl.classList.add('low');
      msgEl.textContent = (CFG.minWords - n) + ' more words to reach the ' + CFG.minWords + ' minimum.';
    } else if (n <= CFG.goodMax) {
      counterEl.classList.add('good'); msgEl.textContent = 'Good length. Use any spare time to check.';
    } else if (CFG.hardOver) {
      counterEl.classList.add('over'); barEl.classList.add('over'); essayEl.classList.add('over');
      msgEl.textContent = (n - CFG.goodMax) + ' over 190. Cut ' + (n - CFG.goodMax) + ': extra words only add extra mistakes.';
    } else {
      counterEl.classList.add('long');
      msgEl.textContent = 'Over ' + CFG.goodMax + ' words. More words means more errors and less time to check.';
    }
    var found = n === 0 ? [] : IP.slipsFor(task.type, t);
    slipsEl.innerHTML = found.map(function (s) { return '<li><b>!</b><span>' + IP.esc(s.l) + '</span></li>'; }).join('');
    saved.essay = t; persist();
  }
  essayEl.addEventListener('input', renderEssay);
  planEl.addEventListener('input', function () { saved.plan = planEl.value; persist(); });
  renderEssay();

  // ---------- checklist ----------
  var listEl = document.getElementById('checklist');
  CHECKS.forEach(function (label, idx) {
    var li = document.createElement('li');
    var lab = document.createElement('label');
    var cb = document.createElement('input');
    cb.type = 'checkbox'; cb.checked = !!saved.checks[idx];
    cb.addEventListener('change', function () { saved.checks[idx] = cb.checked; persist(); });
    var sp = document.createElement('span'); sp.textContent = label;
    lab.appendChild(cb); lab.appendChild(sp); li.appendChild(lab); listEl.appendChild(li);
  });

  // ---------- timer (timestamp based, so it does not drift) ----------
  var clockEl = document.getElementById('clock');
  var phaseEl = document.getElementById('phase');
  var startBtn = document.getElementById('startBtn');
  var resetBtn = document.getElementById('resetBtn');
  var elapsedBefore = 0, startedAt = null, handle = null;
  function elapsed() { return elapsedBefore + (startedAt ? Math.floor((Date.now() - startedAt) / 1000) : 0); }
  function drawTimer() {
    var e = elapsed(), left = TOTAL - e;
    clockEl.textContent = left >= 0 ? IP.fmt(left) : '+' + IP.fmt(-left);
    clockEl.classList.toggle('late', left < 0);
    var label = 'Not started', cls = 'phase';
    if (e > 0 || startedAt) {
      if (e < PLAN_END) { label = 'Phase 1: ' + CFG.planName; cls += ' p1'; }
      else if (e < WRITE_END) { label = 'Phase 2: Write'; cls += ' p2'; }
      else if (e < TOTAL) { label = 'Phase 3: Check'; cls += ' p3'; }
      else { label = 'Time is up'; cls += ' p4'; }
    }
    phaseEl.textContent = label; phaseEl.className = cls;
  }
  startBtn.addEventListener('click', function () {
    if (startedAt) {
      elapsedBefore = elapsed(); startedAt = null; clearInterval(handle); handle = null; startBtn.textContent = 'Resume';
    } else {
      startedAt = Date.now(); handle = setInterval(drawTimer, 250); startBtn.textContent = 'Pause';
    }
    drawTimer();
  });
  resetBtn.addEventListener('click', function () {
    clearInterval(handle); handle = null; startedAt = null; elapsedBefore = 0; startBtn.textContent = 'Start'; drawTimer();
  });
  drawTimer();

  // ---------- copy ----------
  var copiedEl = document.getElementById('copied');
  var fbNote = document.getElementById('fbNote');
  var fb = document.getElementById('fallback');
  document.getElementById('copyBtn').addEventListener('click', function () {
    var e = elapsed();
    var promptText = T1 ? task.intro : task.question.join(' ');
    var ticked = Object.keys(saved.checks).filter(function (k) { return saved.checks[k]; }).length;
    var text = 'IELTS Academic Writing ' + CFG.label + ' practice: ' + task.title +
      '\nTime used: ' + IP.fmt(e) + (e > TOTAL ? ' (over the ' + CFG.minutes + ' minutes)' : '') +
      '\nWords: ' + IP.wordCount(essayEl.value) + '\nChecklist ticked: ' + ticked + ' of ' + CHECKS.length +
      '\n\nTask: ' + promptText + (T1 ? ' (chart or diagram on the practice page)' : '') +
      '\n\nPlan:\n' + (planEl.value.trim() || '(none)') + '\n\nAnswer:\n' + essayEl.value.trim() + '\n';
    IP.copyText(text, function () {
      copiedEl.hidden = false; fb.hidden = true; fbNote.hidden = true;
      setTimeout(function () { copiedEl.hidden = true; }, 2500);
    }, function () { fb.hidden = false; fbNote.hidden = false; fb.value = text; fb.focus(); fb.select(); });
  });

  // ---------- model answer ----------
  var modelBtn = document.getElementById('modelBtn');
  var modelBox = document.getElementById('modelBox');
  function buildModel() {
    var wc = IP.wordCount(task.model.join(' '));
    modelBox.innerHTML = '<p class="tag">Model answer, ' + wc + ' words. Yours will differ: what matters is the structure, the accurate details and the comparisons.</p>' +
      '<div class="model">' + task.model.map(function (p) { return '<p>' + IP.esc(p) + '</p>'; }).join('') + '</div>' +
      '<h3>What to notice</h3><ul>' + task.notice.map(function (n) { return '<li>' + IP.esc(n) + '</li>'; }).join('') + '</ul>';
  }
  modelBtn.addEventListener('click', function () {
    var open = modelBox.hidden;
    if (open && !modelBox.firstChild) buildModel();
    modelBox.hidden = !open;
    modelBtn.setAttribute('aria-expanded', String(open));
    modelBtn.textContent = open ? 'Hide the model' : 'I have finished: show the model';
  });

  // ---------- self marking ----------
  var BANDS = ['4.5', '5', '5.5', '6', '6.5', '7', '7.5', '8'];
  var selfEl = document.getElementById('selfmark');
  var estEl = document.getElementById('est');
  function drawEstimate() {
    var vals = [];
    CRITERIA.forEach(function (c) { var v = parseFloat(saved.marks[c.key]); if (!isNaN(v)) vals.push(v); });
    if (vals.length < CRITERIA.length) { estEl.textContent = 'Rate all four to see your estimate.'; return; }
    var avg = vals.reduce(function (a, b) { return a + b; }, 0) / vals.length;
    var rounded = Math.round(avg * 2) / 2;
    estEl.textContent = 'Self-estimate for this answer: band ' + rounded.toFixed(1) + ' (average ' + avg.toFixed(2) + '). Unofficial.';
  }
  CRITERIA.forEach(function (c) {
    var box = document.createElement('div');
    var opts = '<option value="">Choose a band</option>' + BANDS.map(function (b) { return '<option value="' + b + '"' + (saved.marks[c.key] === b ? ' selected' : '') + '>' + b + '</option>'; }).join('');
    box.innerHTML = '<label>' + IP.esc(c.name) + '<select data-k="' + c.key + '">' + opts + '</select></label>' +
      '<details><summary>What 5, 6 and 7 look like</summary><ul><li><b>5:</b> ' + IP.esc(c.d[5]) + '</li><li><b>6:</b> ' + IP.esc(c.d[6]) + '</li><li><b>7:</b> ' + IP.esc(c.d[7]) + '</li></ul></details>';
    selfEl.appendChild(box);
    box.querySelector('select').addEventListener('change', function (ev) { saved.marks[c.key] = ev.target.value; persist(); drawEstimate(); });
  });
  drawEstimate();
})();
