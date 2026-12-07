/* Shared helpers for the writing pages. Exposes a single global: IP. */
var IP = (function () {
  'use strict';

  function wordCount(t) { var s = String(t).trim(); return s ? s.split(/\s+/).length : 0; }
  function paraCount(t) { return String(t).split(/\n\s*\n/).filter(function (p) { return p.trim(); }).length; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function fmt(s) { s = Math.max(0, Math.floor(s)); var m = Math.floor(s / 60), r = s % 60; return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r; }

  // localStorage that never throws (private windows, blocked storage)
  var store = {
    get: function (key, fallback) {
      try { var v = localStorage.getItem(key); return v === null ? fallback : JSON.parse(v); } catch (e) { return fallback; }
    },
    set: function (key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
    }
  };

  // Mistakes students commonly make. They warn; they never block anything.
  var SLIPS_COMMON = [
    { l: 'Spelling slip (milion, aswell, alot, definately, goverment ...)', re: /\b(milion|aswell|alot|teh|recieve|seperate|definately|occured|untill|wich|becouse|beacuse|goverment|enviroment|criminial|prision|comittee|commiting|begining|dont|doesnt|isnt|cant|wont|didnt|arent|wasnt)\b/i },
    { l: 'Contraction: write "do not", "it is" in full in academic writing.', re: /\b\w+n['’]t\b|\b(it|that|there|he|she|they|we|you|I)['’](s|re|ve|ll|d|m)\b/i },
    { l: '"peoples" is not a word here. Use "people".', re: /\bpeoples\b/i },
    { l: 'Informal: avoid "a lot of", "lots of", "kids", "stuff", "gonna", "wanna", "things like that".', re: /\b(a lot of|lots of|kids|stuff|gonna|wanna|things like that)\b/i },
    { l: 'Start each sentence with a capital letter.', re: /(^|[.!?]\s+)[a-z]/ },
    { l: 'Repeated word ("the the"). Check it is not a typo.', re: /\b(\w+)\s+\1\b/i },
    { l: 'Apostrophe missing? (Japan\'s, government\'s ...)', re: /\b(Japans|Germanys|Brazils|Indias|Nigerias|Uruguays|Britains|Chinas|societys|governments)\b(?=\s+(role|job|duty|responsibility|rights|lives|life|behaviour|future|problem|needs|figure|share|use|rise|population))/i }
  ];
  var SLIPS_TASK1 = [
    { l: 'Task 1 is a factual report: no opinions ("I think", "interesting", "obviously").', re: /\b(I think|I believe|in my opinion|interesting|interestingly|obviously|surprising|surprisingly)\b/i },
    { l: 'Task 1 has no conclusion. Put the main trend in the overview instead.', re: /\b(in conclusion|to sum up|to conclude)\b/i },
    { l: 'Do not write "we", "you" or "our" in a report.', re: /\b(we|you|our)\b/i },
    { l: 'Use "percentage points" for a difference between two percentages (not "by 29%" when it is 38% to 9%).', re: /\bby \d+%\s+(from|to)\b/i }
  ];
  var SLIPS_TASK2 = [
    { l: 'Avoid "I think" more than once or twice: vary it (I believe, In my view).', re: /(\bI think\b[\s\S]*){3}/i },
    { l: 'No questions to the reader and no "you" in an essay.', re: /\?|\byou\b/i }
  ];
  function slipsFor(type, text) {
    var list = SLIPS_COMMON.concat(type === 'task1' ? SLIPS_TASK1 : SLIPS_TASK2);
    return list.filter(function (s) { return s.re.test(text); });
  }

  function copyText(text, onOk, onFail) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(onOk, onFail);
        return;
      }
    } catch (e) { /* fall through */ }
    onFail();
  }

  return { wordCount: wordCount, paraCount: paraCount, esc: esc, fmt: fmt, store: store, slipsFor: slipsFor, copyText: copyText };
})();
