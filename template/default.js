/* ═══════════════════════════════════════════════════════════════
   OOPoria – Default JavaScript
   Entwicklungs-JS (wird später in <script> der HTML-Seiten eingebettet)
   ═══════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── 1. Copy-Button ──────────────────────────────────────────── */
  function initCopyButtons() {
    document.querySelectorAll('.copy-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pre = btn.closest('.code-block-wrap').querySelector('pre.code-content');
        if (!pre) return;

        var text = pre.innerText || pre.textContent;

        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(text).then(function () {
            showCopied(btn);
          });
        } else {
          /* Fallback für ältere Browser / HTTP */
          var ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity  = '0';
          document.body.appendChild(ta);
          ta.focus();
          ta.select();
          try { document.execCommand('copy'); } catch (e) {}
          document.body.removeChild(ta);
          showCopied(btn);
        }
      });
    });
  }

  function showCopied(btn) {
    var orig = btn.textContent;
    btn.textContent = '✓ Kopiert';
    btn.classList.add('copied');
    setTimeout(function () {
      btn.textContent = orig;
      btn.classList.remove('copied');
    }, 2000);
  }

  /* ── 2. Accordion ────────────────────────────────────────────── */
  function initAccordions() {
    document.querySelectorAll('.accordion-trigger').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var acc = trigger.closest('.accordion');
        if (!acc) return;
        var isOpen = acc.classList.contains('open');

        /* Alle schließen – optional; entferne Zeilen für Multi-Open */
        document.querySelectorAll('.accordion.open').forEach(function (a) {
          a.classList.remove('open');
        });

        if (!isOpen) {
          acc.classList.add('open');
        }
      });
    });
  }

  /* ── 3. XP-Fortschrittsleiste animieren ─────────────────────── */
  function initXPBar() {
    var fill = document.querySelector('.xp-fill');
    if (!fill) return;

    var target = parseFloat(fill.getAttribute('data-xp-percent') || '0');

    /* Kurze Verzögerung damit die CSS-Transition sichtbar ist */
    setTimeout(function () {
      fill.style.width = Math.min(target, 100) + '%';
    }, 300);
  }

  /* ── 4. Java Syntax-Highlighting (Single-Pass-Tokenizer) ────── */
  /*
   * Wichtig: Kein Regex-über-Regex-Ansatz – jedes Zeichen wird genau einmal
   * verarbeitet. So können keine span-Attribute versehentlich erneut gematcht
   * werden (z.B. 'class' in class="kw" oder 'str' in class="str").
   */
  var JAVA_KEYWORDS = new Set([
    'public','private','protected','static','final','abstract',
    'class','interface','enum','extends','implements','new',
    'return','void','this','super','if','else','for','while',
    'do','switch','case','break','continue','try','catch',
    'finally','throw','throws','import','package','instanceof',
    'null','true','false','var','record','sealed','permits'
  ]);

  var JAVA_TYPES = new Set([
    'String','int','long','double','float','boolean','char',
    'byte','short','Integer','Long','Double','Float','Boolean','Char',
    'Object','List','ArrayList','Map','HashMap','Set','HashSet',
    'System','Math','Scanner','StringBuilder','Optional','Stream'
  ]);

  function esc(ch) {
    if (ch === '&') return '&amp;';
    if (ch === '<') return '&lt;';
    if (ch === '>') return '&gt;';
    if (ch === '"') return '&quot;';
    return ch;
  }

  function escStr(s) {
    return s.split('').map(esc).join('');
  }

  function span(cls, text) {
    return '<span class="' + cls + '">' + escStr(text) + '</span>';
  }

  function highlightJava(code) {
    var out = '';
    var i   = 0;
    var len = code.length;

    while (i < len) {
      var ch  = code[i];
      var ch2 = code[i + 1];

      /* Einzeiliger Kommentar // */
      if (ch === '/' && ch2 === '/') {
        var end = code.indexOf('\n', i);
        if (end === -1) end = len;
        out += span('cmt', code.slice(i, end));
        i = end;

      /* Block-Kommentar /* */ }
      } else if (ch === '/' && ch2 === '*') {
        var end = code.indexOf('*/', i + 2);
        end = end === -1 ? len : end + 2;
        out += span('cmt', code.slice(i, end));
        i = end;

      /* String-Literal " */
      } else if (ch === '"') {
        var j = i + 1;
        while (j < len) {
          if (code[j] === '\\') { j += 2; continue; }
          if (code[j] === '"')  { j++;    break;    }
          j++;
        }
        out += span('str', code.slice(i, j));
        i = j;

      /* Zeichen-Literal ' */
      } else if (ch === "'") {
        var j = i + 1;
        while (j < len) {
          if (code[j] === '\\') { j += 2; continue; }
          if (code[j] === "'")  { j++;    break;    }
          j++;
        }
        out += span('str', code.slice(i, j));
        i = j;

      /* Annotation @ */
      } else if (ch === '@') {
        var j = i + 1;
        while (j < len && /\w/.test(code[j])) j++;
        out += span('ann', code.slice(i, j));
        i = j;

      /* Wort (Keyword, Typ oder Bezeichner) */
      } else if (/[a-zA-Z_$]/.test(ch)) {
        var j = i;
        while (j < len && /[\w$]/.test(code[j])) j++;
        var word = code.slice(i, j);
        if (JAVA_KEYWORDS.has(word))      out += span('kw',  word);
        else if (JAVA_TYPES.has(word))    out += span('typ', word);
        else                              out += escStr(word);
        i = j;

      /* Zahl */
      } else if (/\d/.test(ch) || (ch === '.' && /\d/.test(ch2 || ''))) {
        var j = i;
        while (j < len && /[\d.xXbBoOlLfFdD_]/.test(code[j])) j++;
        out += span('num', code.slice(i, j));
        i = j;

      /* Alles andere – zeichenweise escapen */
      } else {
        out += esc(ch);
        i++;
      }
    }
    return out;
  }

  function initHighlighting() {
    document.querySelectorAll('pre.code-content[data-lang="java"]').forEach(function (pre) {
      /* textContent liefert den rohen Text ohne HTML-Entities */
      pre.innerHTML = highlightJava(pre.textContent);
    });
  }

  /* ── 5. Smooth-Scroll für Anker-Links ───────────────────────── */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var target = document.querySelector(a.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  /* ── 6. Aktiven Nav-Link hervorheben (IntersectionObserver) ──── */
  function initActiveNav() {
    if (!('IntersectionObserver' in window)) return;

    var navLinks = document.querySelectorAll('.quest-nav a[href^="#"]');
    if (!navLinks.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = '#' + entry.target.id;
          navLinks.forEach(function (link) {
            link.style.color    = link.getAttribute('href') === id ? 'var(--gold)' : '';
            link.style.background = link.getAttribute('href') === id ? 'var(--gold-glow)' : '';
          });
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });

    navLinks.forEach(function (link) {
      var target = document.querySelector(link.getAttribute('href'));
      if (target) observer.observe(target);
    });
  }

  /* ── Init ────────────────────────────────────────────────────── */
  function init() {
    initHighlighting();   /* vor Copy-Buttons, da innerHTML geändert wird */
    initCopyButtons();
    initAccordions();
    initXPBar();
    initSmoothScroll();
    initActiveNav();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
