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

  /* ── 4. Java Syntax-Highlighting ────────────────────────────── */
  var JAVA_KEYWORDS = [
    'public', 'private', 'protected', 'static', 'final', 'abstract',
    'class', 'interface', 'enum', 'extends', 'implements', 'new',
    'return', 'void', 'this', 'super', 'if', 'else', 'for', 'while',
    'do', 'switch', 'case', 'break', 'continue', 'try', 'catch',
    'finally', 'throw', 'throws', 'import', 'package', 'instanceof',
    'null', 'true', 'false'
  ];

  var JAVA_TYPES = [
    'String', 'int', 'long', 'double', 'float', 'boolean', 'char',
    'byte', 'short', 'Integer', 'Long', 'Double', 'Boolean',
    'Object', 'List', 'ArrayList', 'Map', 'HashMap', 'Set',
    'HashSet', 'System', 'Math', 'Scanner', 'StringBuilder'
  ];

  function escapeHtml(text) {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function highlightJava(code) {
    /* Sicherheitshalber HTML escapen bevor wir Spans einfügen */
    var result = escapeHtml(code);

    /* Einzeilige Kommentare */
    result = result.replace(/(\/\/[^\n]*)/g, '<span class="cmt">$1</span>');

    /* Block-Kommentare */
    result = result.replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="cmt">$1</span>');

    /* Strings (nur außerhalb von bereits markierten Spans) */
    result = result.replace(/("(?:[^"\\]|\\.)*")/g, '<span class="str">$1</span>');

    /* Annotationen */
    result = result.replace(/(@\w+)/g, '<span class="ann">$1</span>');

    /* Keywords */
    JAVA_KEYWORDS.forEach(function (kw) {
      var re = new RegExp('(?<![\\w.])(' + kw + ')(?![\\w])', 'g');
      result = result.replace(re, '<span class="kw">$1</span>');
    });

    /* Typen */
    JAVA_TYPES.forEach(function (t) {
      var re = new RegExp('(?<![\\w.])(' + t + ')(?![\\w])', 'g');
      result = result.replace(re, '<span class="typ">$1</span>');
    });

    /* Zahlen */
    result = result.replace(/(?<!["\w])(\b\d+\.?\d*[LlFfDd]?\b)/g, '<span class="num">$1</span>');

    return result;
  }

  function initHighlighting() {
    document.querySelectorAll('pre.code-content[data-lang="java"]').forEach(function (pre) {
      var raw = pre.textContent || pre.innerText;
      pre.innerHTML = highlightJava(raw);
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
