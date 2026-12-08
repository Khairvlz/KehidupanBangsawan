/* ==========================================================
   main.js
   Bergantung pada data.js (harus dimuat lebih dulu).
   Struktur:
   1. Helper
   2. Render konten dari data
   3. Efek visual (partikel, kursor, tilt, typing, counter)
   4. Navigasi & scroll
   5. Tema
   6. Filter program
   7. Naskah (salin & mode latihan)
   8. Accordion tanya jawab
   9. Checklist
   10. Inisialisasi
   ========================================================== */


/* ---------- 1. Helper ---------- */
const $  = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
}

function formatTime(totalSeconds) {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  return `${minutes}:${seconds}`;
}


/* ---------- 2. Render konten dari data ---------- */
function renderFlow() {
  $('#flowList').innerHTML = FLOW_STEPS.map((step, i) => `
    <div class="flow-step">
      <div class="flow-dot">${i + 1}</div>
      <div>
        <h4>${step.title}</h4>
        <p>${step.text}</p>
      </div>
    </div>
  `).join('');
}

function renderPrograms() {
  $('#programGrid').innerHTML = PROGRAMS.map((program, i) => `
    <div class="program" data-status="${program.done ? 'done' : 'failed'}">
      <div class="card tilt">
        <span class="program-number">${String(i + 1).padStart(2, '0')}</span>
        <span class="program-freq">${program.freq}</span>
        <h3>${program.title}</h3>
        <p>${program.desc}</p>
        <span class="tag ${program.done ? 'done' : 'failed'}">
          ${program.done ? '✓ Terlaksana' : '✕ Tidak terlaksana'}
        </span>
      </div>
    </div>
  `).join('');
}

function renderEvaluation() {
  $('#evaluationGrid').innerHTML = EVALUATION.map(group => `
    <div class="card eval ${group.type} reveal">
      <h3>${group.title}</h3>
      <ul>${group.items.map(item => `<li>${item}</li>`).join('')}</ul>
    </div>
  `).join('');
}

function renderQA() {
  $('#qaList').innerHTML = QA_LIST.map((qa, i) => `
    <div class="qa-item">
      <button class="qa-question">
        <span class="qa-number">${i + 1}</span>
        <span class="qa-title">${qa.question}</span>
        <span class="qa-icon">+</span>
      </button>
      <div class="qa-answer">
        <div><em>Jawab:</em> ${qa.answer}</div>
      </div>
    </div>
  `).join('');
}

function renderChecklist() {
  $('#checklist').innerHTML = CHECKLIST.map((item, i) => `
    <div class="check-item" data-index="${i}">
      <div class="check-box">✓</div>
      <div class="check-text">
        <strong>${item.title}</strong>
        <span>${item.text}</span>
      </div>
    </div>
  `).join('');
}


/* ---------- 3. Efek visual ---------- */

/* 3a. Partikel jaringan di latar */
function initParticles() {
  const canvas = $('#particles');
  const ctx = canvas.getContext('2d');
  const mouse = { x: -999, y: -999 };
  const LINK_DISTANCE = 130;
  const MOUSE_RADIUS = 120;
  let width, height, particles = [];

  function resize() {
    width = canvas.width = innerWidth;
    height = canvas.height = innerHeight;
    const total = Math.min(90, Math.floor((width * height) / 16000));

    particles = Array.from({ length: total }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 1.6 + 0.5,
    }));
  }

  function movePoint(p) {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0 || p.x > width)  p.vx *= -1;
    if (p.y < 0 || p.y > height) p.vy *= -1;

    // Menjauh dari kursor
    const dx = p.x - mouse.x;
    const dy = p.y - mouse.y;
    const distance = Math.hypot(dx, dy);
    if (distance < MOUSE_RADIUS) {
      p.x += (dx / distance) * 1.2;
      p.y += (dy / distance) * 1.2;
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    const color = document.body.classList.contains('light') ? '10,126,164' : '229,192,123';

    particles.forEach((p, i) => {
      movePoint(p);

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${color}, 0.7)`;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const other = particles[j];
        const distance = Math.hypot(p.x - other.x, p.y - other.y);
        if (distance < LINK_DISTANCE) {
          ctx.strokeStyle = `rgba(${color}, ${0.16 * (1 - distance / LINK_DISTANCE)})`;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(other.x, other.y);
          ctx.stroke();
        }
      }
    });

    requestAnimationFrame(draw);
  }

  addEventListener('resize', resize);
  addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  resize();
  draw();
}

/* 3b. Cahaya mengikuti kursor + sorot di kartu */
function initCursorEffects() {
  const glow = $('#cursorGlow');

  addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  });

  $$('.card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', e.clientX - rect.left + 'px');
      card.style.setProperty('--my', e.clientY - rect.top + 'px');
    });
  });
}

/* 3c. Kartu miring 3D */
function initTilt() {
  const MAX_ROTATE = 14;

  $$('.tilt').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform =
        `rotateY(${x * MAX_ROTATE}deg) rotateX(${-y * MAX_ROTATE}deg) translateZ(8px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* 3d. Efek mengetik di hero */
function initTyping() {
  const target = $('#typingText');
  const plain = html => html.replace(/<[^>]+>/g, '');

  // Potong string HTML berdasarkan jumlah huruf yang terlihat
  function sliceVisible(html, visibleCount) {
    let output = '', count = 0, insideTag = false;
    for (const char of html) {
      if (char === '<') insideTag = true;
      if (!insideTag) count++;
      output += char;
      if (char === '>') insideTag = false;
      if (count >= visibleCount && !insideTag) break;
    }
    return output;
  }

  let lineIndex = 0, charIndex = 0, deleting = false;

  function tick() {
    const line = TYPING_LINES[lineIndex];
    const length = plain(line).length;

    charIndex += deleting ? -1 : 1;
    target.innerHTML = sliceVisible(line, charIndex);

    let delay = deleting ? 25 : 45;

    if (!deleting && charIndex >= length) {
      deleting = true;
      delay = 1800;
    } else if (deleting && charIndex <= 0) {
      deleting = false;
      lineIndex = (lineIndex + 1) % TYPING_LINES.length;
      delay = 400;
    }

    setTimeout(tick, delay);
  }

  tick();
}

/* 3e. Angka statistik menghitung naik */
function initCounters() {
  $$('.stat-number').forEach(el => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const duration = 1500;
    let startTime = null;

    function step(timestamp) {
      startTime = startTime || timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }

    setTimeout(() => requestAnimationFrame(step), 500);
  });
}

/* 3f. Muncul halus saat di-scroll */
function initRevealOnScroll() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  $$('.reveal').forEach(el => observer.observe(el));
}


/* ---------- 4. Navigasi & scroll ---------- */
function initScrollBehavior() {
  const sections = $$('header[id], section[id]');
  const navLinks = $$('#navbar a');
  const progressBar = $('#scrollProgress');
  const topButton = $('#backToTop');

  addEventListener('scroll', () => {
    const maxScroll = document.documentElement.scrollHeight - innerHeight;
    progressBar.style.width = (scrollY / maxScroll) * 100 + '%';
    topButton.classList.toggle('show', scrollY > 600);

    let currentId = sections[0].id;
    sections.forEach(section => {
      if (scrollY >= section.offsetTop - 220) currentId = section.id;
    });

    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + currentId);
    });
  }, { passive: true });

  topButton.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
}


/* ---------- 5. Tema gelap / terang ---------- */
function initTheme() {
  const button = $('#themeToggle');

  function apply(isLight) {
    document.body.classList.toggle('light', isLight);
    button.textContent = isLight ? '☀' : '☾';
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  }

  apply(localStorage.getItem('theme') === 'light');
  button.addEventListener('click', () => apply(!document.body.classList.contains('light')));
}


/* ---------- 6. Filter program ---------- */
function initProgramFilter() {
  const buttons = $$('.filter-btn');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      button.classList.add('active');

      const filter = button.dataset.filter;
      $$('.program').forEach(card => {
        const hide = filter !== 'all' && card.dataset.status !== filter;
        card.classList.toggle('hidden', hide);
      });
    });
  });
}


/* ---------- 7. Naskah: salin & mode latihan ---------- */
function initScript() {
  const body = $('#scriptBody');
  const paragraphs = $$('p', body);
  const practiceBtn = $('#practiceBtn');
  const nextBtn = $('#nextBtn');
  const timerEl = $('#timer');

  let practicing = false;
  let currentIndex = 0;
  let seconds = 0;
  let timerId = null;

  // Info jumlah kata dan estimasi durasi (±130 kata per menit)
  const wordCount = body.innerText.trim().split(/\s+/).length;
  $('#wordCount').textContent = `${wordCount} kata · estimasi ±${Math.ceil(wordCount / 130)} menit`;

  function highlight(index) {
    paragraphs.forEach((p, i) => p.classList.toggle('current', i === index));
    body.scrollTo({ top: paragraphs[index].offsetTop - body.offsetTop - 120, behavior: 'smooth' });
  }

  function goTo(index) {
    currentIndex = Math.max(0, Math.min(index, paragraphs.length - 1));
    highlight(currentIndex);
  }

  function startPractice() {
    practicing = true;
    seconds = 0;
    timerEl.textContent = formatTime(0);
    timerId = setInterval(() => {
      seconds++;
      timerEl.textContent = formatTime(seconds);
    }, 1000);
    goTo(0);
  }

  function stopPractice() {
    practicing = false;
    clearInterval(timerId);
    paragraphs.forEach(p => p.classList.remove('current'));
    body.scrollTo({ top: 0 });
    showToast('Durasi latihan: ' + formatTime(seconds));
  }

  practiceBtn.addEventListener('click', () => {
    practicing ? stopPractice() : startPractice();
    body.classList.toggle('practice', practicing);
    practiceBtn.textContent = practicing ? '■ Stop' : '▶ Mode latihan';
    nextBtn.hidden = !practicing;
  });

  nextBtn.addEventListener('click', () => goTo(currentIndex + 1));

  // Kontrol keyboard saat mode latihan
  addEventListener('keydown', e => {
    if (!practicing) return;
    if (e.key === 'ArrowDown' || e.key === ' ') {
      e.preventDefault();
      goTo(currentIndex + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      goTo(currentIndex - 1);
    }
  });

  $('#copyBtn').addEventListener('click', () => {
    navigator.clipboard.writeText(body.innerText)
      .then(() => showToast('Naskah disalin ✓'))
      .catch(() => showToast('Gagal menyalin'));
  });
}


/* ---------- 8. Accordion tanya jawab ---------- */
function initAccordion() {
  const items = $$('.qa-item');

  items.forEach(item => {
    $('.qa-question', item).addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');

      // Tutup semua dulu
      items.forEach(other => {
        other.classList.remove('open');
        $('.qa-answer', other).style.maxHeight = null;
      });

      if (!wasOpen) {
        const answer = $('.qa-answer', item);
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}


/* ---------- 9. Checklist (tersimpan di localStorage) ---------- */
function initChecklist() {
  const STORAGE_KEY = 'lpj-checklist';
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  const items = $$('.check-item');

  function updateProgress() {
    const doneCount = items.filter(i => i.classList.contains('done')).length;
    $('#progressBar').style.width = (doneCount / items.length) * 100 + '%';
    $('#progressLabel').textContent =
      `${doneCount} dari ${items.length} siap` + (doneCount === items.length ? ' 🎉 Siap sidang!' : '');
  }

  items.forEach(item => {
    const index = item.dataset.index;
    if (saved[index]) item.classList.add('done');

    item.addEventListener('click', () => {
      item.classList.toggle('done');
      saved[index] = item.classList.contains('done');
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
      updateProgress();

      if (items.every(i => i.classList.contains('done'))) {
        showToast('Semua siap, semangat sidangnya! 🎉');
      }
    });
  });

  updateProgress();
}


/* ---------- 10. Inisialisasi ---------- */
document.addEventListener('DOMContentLoaded', () => {
  // Render dulu, baru pasang efek (karena efek butuh elemennya sudah ada)
  renderFlow();
  renderPrograms();
  renderEvaluation();
  renderQA();
  renderChecklist();

  initTheme();
  initParticles();
  initCursorEffects();
  initTilt();
  initTyping();
  initCounters();
  initRevealOnScroll();
  initScrollBehavior();
  initProgramFilter();
  initScript();
  initAccordion();
  initChecklist();
});
