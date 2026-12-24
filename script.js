// =============================================
// 1. THEME TOGGLE (Light / Dark Mode)
// =============================================
const htmlEl = document.documentElement;
const themeToggle = document.getElementById('themeToggle');

function applyTheme(mode) {
  if (mode === 'dark') {
    htmlEl.classList.add('dark');
  } else {
    htmlEl.classList.remove('dark');
  }
  try { localStorage.setItem('portfolio_theme', mode); } catch (e) {}
}

let savedTheme = 'light';
try { savedTheme = localStorage.getItem('portfolio_theme') || 'light'; } catch (e) {}
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const next = htmlEl.classList.contains('dark') ? 'light' : 'dark';
  applyTheme(next);
});

// =============================================
// 2. TOAST HELPER + CLIPBOARD FALLBACK
// =============================================
let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toastText').textContent = msg;
  toast.classList.remove('opacity-0', 'translate-y-3');
  toast.classList.add('opacity-100', 'translate-y-0');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-3');
    toast.classList.remove('opacity-100', 'translate-y-0');
  }, 2400);
}

function copyText(text, label) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(label)).catch(() => fallbackCopy(text, label));
  } else {
    fallbackCopy(text, label);
  }
}

function fallbackCopy(text, label) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); } catch (e) {}
  document.body.removeChild(ta);
  showToast(label);
}

// =============================================
// 3. HERO TEXT SCRAMBLE ANIMATION
// =============================================
function runScramble(el) {
  const target = el.getAttribute('data-text') || el.textContent.trim();
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*';
  let iteration = 0;
  const totalLength = target.length;
  clearInterval(el._scrambleTimer);
  el._scrambleTimer = setInterval(() => {
    const out = target.split('').map((ch, idx) => {
      if (ch === ' ' || ch === ',') return ch;
      if (idx < iteration) return ch;
      return chars[Math.floor(Math.random() * chars.length)];
    }).join('');
    el.textContent = out;
    iteration += 2.6;
    if (iteration >= totalLength) {
      el.textContent = target;
      clearInterval(el._scrambleTimer);
    }
  }, 24);
}

window.addEventListener('DOMContentLoaded', () => {
  const sub = document.getElementById('scrambleSubtitle');
  if (sub) runScramble(sub);
});

// =============================================
// 4. TRUE FOCUS ANIMATED HEADINGS
// =============================================
function initTrueFocus() {
  const headings = document.querySelectorAll('[data-true-focus]');
  headings.forEach((heading) => {
    const words = Array.from(heading.querySelectorAll('.tf-word'));
    const box = heading.querySelector('.tf-bracket-box');
    if (!words.length || !box) return;

    let activeIdx = 0;

    function updateFocus(idx) {
      activeIdx = idx;
      words.forEach((w, i) => {
        w.classList.toggle('focused', i === idx);
        w.classList.toggle('blurred', i !== idx);
      });
      const target = words[idx];
      box.style.width = `${target.offsetWidth}px`;
      box.style.height = `${target.offsetHeight}px`;
      box.style.transform = `translate(${target.offsetLeft}px, ${target.offsetTop}px)`;
      box.style.opacity = '1';
    }

    words.forEach((w, i) => {
      w.addEventListener('mouseenter', () => updateFocus(i));
      w.addEventListener('click', () => updateFocus(i));
    });

    setTimeout(() => updateFocus(0), 120);
    window.addEventListener('resize', () => updateFocus(activeIdx));
    setInterval(() => {
      updateFocus((activeIdx + 1) % words.length);
    }, 2600);
  });
}

// =============================================
// 5. TECH STACK MARQUEE
// =============================================
const techItems = [
  { name: 'Node.js', abbr: 'NJ' },
  { name: 'MySQL', abbr: 'DB' },
  { name: 'shadcn/ui', abbr: 'UI' },
  { name: 'Tailwind CSS', abbr: 'TW' },
  { name: 'Bootstrap', abbr: 'BS' },
  { name: 'Git', abbr: 'GT' },
  { name: 'GitHub', abbr: 'GH' },
  { name: 'Postman', abbr: 'PM' },
  { name: 'HTML5', abbr: 'H5' },
  { name: 'CSS3', abbr: 'C3' },
  { name: 'JavaScript', abbr: 'JS' },
  { name: 'React', abbr: 'RE' },
  { name: 'Laravel', abbr: 'LV' },
];

const marqueeIcons = {
  'Node.js': '<path d="M12 2l8.5 5v10L12 22l-8.5-5V7L12 2z" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M9 9.5v5l3 1.8 3-1.8v-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  'MySQL': '<ellipse cx="12" cy="6" rx="8" ry="3" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" stroke="currentColor" stroke-width="1.8" fill="none"/>',
  'shadcn/ui': '<path d="M5 19L19 5M12 19l7-7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  'Tailwind CSS': '<path d="M7 10c1-2.5 2.8-3.5 5-3 2 .5 2.8 2 4 2.5 1.5.6 2.8-.2 3.5-1.5-1 2.5-2.8 3.5-5 3-2-.5-2.8-2-4-2.5-1.5-.6-2.8.2-3.5 1.5zm-3 6c1-2.5 2.8-3.5 5-3 2 .5 2.8 2 4 2.5 1.5.6 2.8-.2 3.5-1.5-1 2.5-2.8 3.5-5 3-2-.5-2.8-2-4-2.5-1.5-.6-2.8.2-3.5 1.5z" fill="currentColor"/>',
  'Bootstrap': '<rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M9 7h4a2 2 0 010 4H9zm0 4h4.5a2.2 2.2 0 010 4.4H9z" stroke="currentColor" stroke-width="1.7" fill="none"/>',
  'Git': '<path d="M12 3l9 9-9 9-9-9 9-9z" stroke="currentColor" stroke-width="1.8" fill="none"/><circle cx="12" cy="12" r="2" fill="currentColor"/><circle cx="12" cy="7.5" r="1.4" fill="currentColor"/><circle cx="16.2" cy="12" r="1.4" fill="currentColor"/>',
  'GitHub': '<path d="M15 22v-4a4.8 4.8 0 00-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 004 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" stroke="currentColor" stroke-width="1.8" fill="none"/>',
  'Postman': '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M8 15l7-6m0 0l-1 4m1-4l-4 1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  'HTML5': '<path d="M4 3l1.5 16L12 21l6.5-2L20 3H4z" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M8 8h8l-.4 4H9l.2 2.5 2.8.8 2.8-.8.2-1.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" fill="none"/>',
  'CSS3': '<path d="M4 3l1.5 16L12 21l6.5-2L20 3H4z" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M8 8h8l-.6 6-3.4 1-3.4-1-.2-2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" fill="none"/>',
  'JavaScript': '<rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M10 15.5c0 1.2-.8 2-2 2M15.8 13.5c-1.8-.4-2.5.4-2.5 1.2 0 1.5 2.7 1.2 2.7 2.8 0 1-.8 1.6-2 1.6-.9 0-1.6-.4-2-1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/>',
  'React': '<circle cx="12" cy="12" r="2" fill="currentColor"/><ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="currentColor" stroke-width="1.6" fill="none"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" stroke="currentColor" stroke-width="1.6" fill="none"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" stroke="currentColor" stroke-width="1.6" fill="none"/>',
  'Laravel': '<path d="M5 7l4-2 4 2v5l-4 2-4-2V7zm8 5l4-2 3 1.5v4l-3 1.5-4-2V12zM9 14l4 2v4l-4-2v-4z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" fill="none"/>',
};

const marqueeTrack = document.getElementById('marqueeTrack');
const fullMarqueeList = [...techItems, ...techItems];
marqueeTrack.innerHTML = fullMarqueeList.map(item => `
  <div class="flex flex-col items-center gap-2.5 text-neutral-800 dark:text-neutral-200 opacity-75 hover:opacity-100 hover:scale-110 transition-all duration-300 cursor-default select-none">
    <svg class="w-10 h-10 sm:w-11 sm:h-11" viewBox="0 0 24 24">${marqueeIcons[item.name] || ''}</svg>
    <span class="text-xs font-medium tracking-wide">${item.name}</span>
  </div>
`).join('');

// =============================================
// 6. PROJECTS DATA & RENDERING (6 Cards)
// =============================================
const tagColors = {
  Laravel: 'bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300',
  Tailwind: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-950/60 dark:text-cyan-300',
  React: 'bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300',
  Express: 'bg-neutral-200 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200',
  MySQL: 'bg-orange-100 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300',
  Shadcn: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
  ReactBits: 'bg-zinc-200 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200',
  Bootstrap: 'bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300',
};

const projects = [
  {
    title: 'Company Profile',
    desc: 'Website profil perusahaan modern untuk menampilkan layanan, portofolio proyek, dan informasi kontak secara profesional serta responsif.',
    tags: ['Laravel', 'Tailwind'],
    active: true,
    demoUrl: 'https://contoh-company-profile.example.com',
    previewHtml: `
      <div class="w-full h-full bg-gradient-to-br from-slate-900 via-slate-800 to-red-950 p-4 flex flex-col justify-between text-white">
        <div class="flex items-center justify-between">
          <span class="text-[10px] font-bold tracking-wider uppercase opacity-90">PT. Contoh Mandiri</span>
          <div class="flex gap-1"><span class="w-1.5 h-1.5 rounded-full bg-red-400"></span><span class="w-1.5 h-1.5 rounded-full bg-white/40"></span></div>
        </div>
        <div>
          <div class="text-xs font-semibold">Solusi Transportasi &amp; Konstruksi</div>
          <div class="mt-2 h-1.5 w-20 bg-red-500 rounded-full"></div>
          <div class="mt-2 flex gap-2">
            <div class="h-8 flex-1 rounded bg-white/10 border border-white/10"></div>
            <div class="h-8 flex-1 rounded bg-white/10 border border-white/10"></div>
            <div class="h-8 flex-1 rounded bg-white/10 border border-white/10"></div>
          </div>
        </div>
      </div>`
  },
  {
    title: 'E-voting System',
    desc: 'Sistem pemilihan berbasis web dengan autentikasi pemilih, perhitungan suara real-time, dan dashboard rekapitulasi panitia.',
    tags: ['React', 'Express', 'Tailwind', 'MySQL'],
    active: false,
    demoUrl: '',
    previewHtml: `
      <div class="w-full h-full bg-gradient-to-br from-sky-950 to-slate-900 p-4 flex flex-col justify-between text-white">
        <div class="flex items-center justify-between text-[10px] opacity-80"><span>Dashboard E-Voting</span><span class="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300">Live</span></div>
        <div class="grid grid-cols-3 gap-2 my-auto">
          <div class="rounded-lg bg-white/10 p-2 text-center"><div class="text-xs font-bold">42%</div><div class="h-1 bg-sky-400 rounded mt-1"></div></div>
          <div class="rounded-lg bg-white/10 p-2 text-center"><div class="text-xs font-bold">35%</div><div class="h-1 bg-emerald-400 rounded mt-1"></div></div>
          <div class="rounded-lg bg-white/10 p-2 text-center"><div class="text-xs font-bold">23%</div><div class="h-1 bg-amber-400 rounded mt-1"></div></div>
        </div>
        <div class="h-2 w-full bg-white/10 rounded-full overflow-hidden"><div class="h-full w-3/4 bg-sky-400"></div></div>
      </div>`
  },
  {
    title: 'Sistem Manajemen Invoice dan Piutang',
    desc: 'Aplikasi pencatatan tagihan pelanggan, pemantauan jatuh tempo piutang, dan pembuatan laporan keuangan yang terstruktur.',
    tags: ['React', 'Express', 'Tailwind', 'MySQL'],
    active: true,
    demoUrl: 'https://contoh-invoice-app.example.com',
    previewHtml: `
      <div class="w-full h-full bg-gradient-to-br from-neutral-50 to-neutral-200 dark:from-neutral-900 dark:to-neutral-800 p-4 flex flex-col justify-between">
        <div class="flex justify-between items-center"><span class="text-[10px] font-bold text-neutral-800 dark:text-neutral-200">INV-2026-014</span><span class="text-[9px] px-1.5 py-0.5 rounded bg-orange-500/20 text-orange-600 dark:text-orange-300 font-semibold">Pending</span></div>
        <div class="space-y-1.5">
          <div class="h-2 w-full bg-neutral-300 dark:bg-neutral-700 rounded"></div>
          <div class="h-2 w-4/5 bg-neutral-300 dark:bg-neutral-700 rounded"></div>
          <div class="h-2 w-2/3 bg-red-500/70 rounded"></div>
        </div>
        <div class="flex justify-between items-center text-[10px] font-mono text-neutral-600 dark:text-neutral-300"><span>Total Piutang</span><span class="font-bold">Rp 12.450.000</span></div>
      </div>`
  },
  {
    title: 'Landing Page Freelance',
    desc: 'Halaman penawaran jasa pembuatan website dengan desain konversi tinggi, animasi halus, dan navigasi ringkas untuk klien.',
    tags: ['React', 'Shadcn', 'Tailwind', 'ReactBits'],
    active: true,
    demoUrl: 'https://contoh-freelance.example.com',
    previewHtml: `
      <div class="w-full h-full bg-gradient-to-br from-emerald-950 via-neutral-900 to-black p-4 flex flex-col justify-between text-white">
        <div class="flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-emerald-400"></span><span class="text-[10px] font-mono text-emerald-300">Available for projects</span></div>
        <div>
          <div class="text-sm font-bold leading-tight">Build Faster.<br/>Ship Better.</div>
          <div class="mt-2 inline-block px-2 py-1 rounded bg-emerald-500 text-[9px] font-bold text-neutral-950">Start Project</div>
        </div>
      </div>`
  },
  {
    title: 'Web-Based Point of Sale (POS)',
    desc: 'Aplikasi kasir berbasis browser untuk pencatatan transaksi cepat, manajemen keranjang belanja, dan laporan penjualan harian.',
    tags: ['React', 'Express', 'Tailwind'],
    active: false,
    demoUrl: '',
    previewHtml: `
      <div class="w-full h-full bg-gradient-to-br from-zinc-900 to-neutral-800 p-3 flex gap-2 text-white">
        <div class="w-3/5 grid grid-cols-2 gap-1.5">
          <div class="rounded bg-white/10"></div>
          <div class="rounded bg-white/10"></div>
          <div class="rounded bg-white/10"></div>
          <div class="rounded bg-red-500/30 border border-red-400/50"></div>
        </div>
        <div class="w-2/5 rounded bg-black/40 p-2 flex flex-col justify-between">
          <div class="space-y-1"><div class="h-1.5 bg-white/30 rounded"></div><div class="h-1.5 bg-white/20 rounded w-3/4"></div></div>
          <div class="h-4 rounded bg-red-600 text-[8px] flex items-center justify-center font-bold">BAYAR</div>
        </div>
      </div>`
  },
  {
    title: 'Stock Management System',
    desc: 'Sistem inventaris barang masuk dan keluar dilengkapi peringatan stok minimum serta riwayat mutasi gudang.',
    tags: ['React', 'Express', 'Bootstrap', 'MySQL'],
    active: false,
    demoUrl: '',
    previewHtml: `
      <div class="w-full h-full bg-gradient-to-br from-purple-950 to-slate-900 p-4 flex flex-col justify-between text-white">
        <div class="text-[10px] font-semibold opacity-90">Inventory Overview</div>
        <div class="flex items-end gap-2 h-14">
          <div class="flex-1 bg-purple-400/60 rounded-t h-[55%]"></div>
          <div class="flex-1 bg-purple-400/80 rounded-t h-[85%]"></div>
          <div class="flex-1 bg-purple-300 rounded-t h-[45%]"></div>
          <div class="flex-1 bg-red-400 rounded-t h-[28%]"></div>
          <div class="flex-1 bg-purple-400/70 rounded-t h-[72%]"></div>
        </div>
        <div class="text-[9px] font-mono text-purple-200">128 SKU aktif • 2 stok rendah</div>
      </div>`
  }
];

const projectsGrid = document.getElementById('projectsGrid');
projectsGrid.innerHTML = projects.map((p, idx) => `
  <article class="card-surface border rounded-2xl overflow-hidden flex flex-col h-full hover:-translate-y-1.5 hover:shadow-xl reveal">
    <div class="h-44 w-full overflow-hidden border-b border-theme">
      ${p.previewHtml}
    </div>
    <div class="p-5 flex flex-col flex-1">
      <h3 class="font-bold text-lg tracking-tight mb-2">${p.title}</h3>
      <p class="text-secondary text-xs sm:text-sm leading-relaxed mb-4 flex-1">${p.desc}</p>
      <div class="flex flex-wrap gap-1.5 mb-5">
        ${p.tags.map(t => `<span class="text-[11px] font-medium px-2.5 py-0.5 rounded-full ${tagColors[t] || 'bg-neutral-200 text-neutral-700'}">${t}</span>`).join('')}
      </div>
      ${p.active
        ? `<button type="button" data-project-idx="${idx}" class="open-project-btn w-full py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:bg-red-600 dark:hover:bg-red-500 dark:hover:text-white transition-colors">Visit Site</button>`
        : `<button type="button" disabled class="w-full py-2.5 rounded-xl text-xs sm:text-sm font-medium bg-neutral-200 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400 cursor-not-allowed">In Development</button>`
      }
    </div>
  </article>
`).join('');

// Project modal wiring
const projectModal = document.getElementById('projectModal');
let currentDemoUrl = '';

document.querySelectorAll('.open-project-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const p = projects[Number(btn.dataset.projectIdx)];
    document.getElementById('modalPreview').innerHTML = p.previewHtml;
    document.getElementById('modalTitle').textContent = p.title;
    document.getElementById('modalDesc').textContent = p.desc;
    document.getElementById('modalTags').innerHTML = p.tags.map(t =>
      `<span class="text-[11px] font-medium px-2.5 py-0.5 rounded-full ${tagColors[t] || 'bg-neutral-200 text-neutral-700'}">${t}</span>`
    ).join('');
    currentDemoUrl = p.demoUrl;
    projectModal.classList.remove('hidden');
    projectModal.classList.add('flex');
  });
});

function closeProjectModal() {
  projectModal.classList.add('hidden');
  projectModal.classList.remove('flex');
}
document.getElementById('closeProjectModal').addEventListener('click', closeProjectModal);
projectModal.addEventListener('click', (e) => { if (e.target === projectModal) closeProjectModal(); });
document.getElementById('copyProjectUrl').addEventListener('click', () => {
  copyText(currentDemoUrl, 'Tautan demo contoh disalin ke clipboard');
});

// =============================================
// 7. CERTIFICATES DATA & RENDERING (6 Cards)
// =============================================
const certs = [
  { title: 'Certificate of Completion', issuer: 'Program Magang Industri', date: 'Feb – Apr 2025', accent: '#dc2626', style: 'border-red-600' },
  { title: 'Mini Bootcamp Frontend', issuer: 'Batch 4 — Web Development', date: 'Januari 2025', accent: '#0284c7', style: 'border-sky-600' },
  { title: 'Free Class Pemrograman C++', issuer: 'Batch 5 — Fundamental Logic', date: 'September 2024', accent: '#ea580c', style: 'border-orange-500' },
  { title: 'Webinar Risiko AI dalam Coding', issuer: 'Himpunan Mahasiswa', date: 'April 2025', accent: '#7c3aed', style: 'border-violet-600' },
  { title: 'Kuliah Umum IPv6 & DNS', issuer: 'Jaringan & Infrastruktur', date: 'September 2024', accent: '#059669', style: 'border-emerald-600' },
  { title: 'Sertifikat Panitia Kegiatan', issuer: 'Organisasi Kampus', date: 'September 2024', accent: '#b91c1c', style: 'border-rose-700' },
];

function buildCertMarkup(c, large = false) {
  return `
    <div class="w-full ${large ? 'aspect-[16/10] p-8 sm:p-10' : 'aspect-[16/10] p-5'} bg-white text-neutral-900 flex flex-col justify-between relative overflow-hidden border-t-4 ${c.style}">
      <div class="absolute -right-6 -bottom-6 w-24 h-24 rounded-full opacity-10" style="background:${c.accent};"></div>
      <div class="flex items-start justify-between">
        <span class="${large ? 'text-xs' : 'text-[9px]'} font-mono uppercase tracking-[0.2em] text-neutral-500">Certificate</span>
        <span class="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold" style="background:${c.accent};">✓</span>
      </div>
      <div class="text-center my-auto space-y-1">
        <div class="${large ? 'text-2xl sm:text-3xl' : 'text-sm sm:text-base'} font-bold tracking-tight leading-tight">${c.title}</div>
        <div class="${large ? 'text-sm' : 'text-[10px]'} text-neutral-500">Diberikan kepada <strong class="text-neutral-800">Nama Anda</strong></div>
        <div class="${large ? 'text-xs' : 'text-[9px]'} font-medium" style="color:${c.accent};">${c.issuer}</div>
      </div>
      <div class="flex items-center justify-between ${large ? 'text-xs' : 'text-[9px]'} text-neutral-400 font-mono">
        <span>${c.date}</span>
        <span>No. CERT-00${certs.indexOf(c) + 1}/2025</span>
      </div>
    </div>
  `;
}

const certificatesGrid = document.getElementById('certificatesGrid');
certificatesGrid.innerHTML = certs.map((c, idx) => `
  <button type="button" data-cert-idx="${idx}" class="open-cert-btn group rounded-2xl overflow-hidden border border-theme shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all text-left reveal">
    ${buildCertMarkup(c, false)}
  </button>
`).join('');

const certModal = document.getElementById('certModal');
document.querySelectorAll('.open-cert-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const c = certs[Number(btn.dataset.certIdx)];
    document.getElementById('certModalContent').innerHTML = buildCertMarkup(c, true);
    document.getElementById('certModalTitle').textContent = c.title;
    document.getElementById('certModalMeta').textContent = `${c.issuer} • ${c.date}`;
    certModal.classList.remove('hidden');
    certModal.classList.add('flex');
  });
});

function closeCertModal() {
  certModal.classList.add('hidden');
  certModal.classList.remove('flex');
}
document.getElementById('closeCertModal').addEventListener('click', closeCertModal);
certModal.addEventListener('click', (e) => { if (e.target === certModal) closeCertModal(); });

// =============================================
// 8. STACKED CARD SWAP (Other Skills)
// =============================================
const productivityCards = [
  { name: 'Notion', desc: 'Docs & Task Hub', badge: 'N', color: '#171717' },
  { name: 'Figma', desc: 'UI/UX Prototyping', badge: 'F', color: '#ef4444' },
  { name: 'Canva', desc: 'Visual Design', badge: 'C', color: '#06b6d4' },
  { name: 'MS Office', desc: 'Word • Excel • PPT', badge: 'O', color: '#ea580c' },
  { name: 'CapCut', desc: 'Video Editing', badge: 'CC', color: '#52525b' },
];

const aiCards = [
  { name: 'ChatGPT', desc: 'Reasoning & Drafting', badge: 'AI', color: '#10b981' },
  { name: 'Gemini', desc: 'Multimodal Assistant', badge: '✦', color: '#3b82f6' },
  { name: 'Claude', desc: 'Code & Analysis', badge: 'CL', color: '#d97706' },
  { name: 'Copilot', desc: 'Coding Partner', badge: 'CP', color: '#6366f1' },
];

function mountCardStack(containerId, items, intervalMs) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = items.map(item => `
    <div class="stack-card">
      <div class="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-xl font-bold shadow-lg" style="background:${item.color};">
        ${item.badge}
      </div>
      <div class="text-lg font-bold tracking-tight">${item.name}</div>
      <div class="text-xs font-mono text-secondary">${item.desc}</div>
    </div>
  `).join('');

  const cards = Array.from(container.querySelectorAll('.stack-card'));
  let order = cards.map((_, i) => i);

  function layout() {
    order.forEach((cardIdx, pos) => {
      const el = cards[cardIdx];
      if (pos === 0) {
        el.style.zIndex = 30;
        el.style.opacity = '1';
        el.style.transform = 'translate(0px, 0px) rotate(0deg) scale(1)';
      } else if (pos === 1) {
        el.style.zIndex = 20;
        el.style.opacity = '0.9';
        el.style.transform = 'translate(14px, -10px) rotate(5deg) scale(0.94)';
      } else if (pos === 2) {
        el.style.zIndex = 10;
        el.style.opacity = '0.7';
        el.style.transform = 'translate(-12px, -18px) rotate(-5deg) scale(0.88)';
      } else {
        el.style.zIndex = 1;
        el.style.opacity = '0';
        el.style.transform = 'translate(0px, -24px) scale(0.82)';
      }
    });
  }

  function next() {
    order.push(order.shift());
    layout();
  }

  layout();
  container.addEventListener('click', next);
  setInterval(next, intervalMs);
}

// =============================================
// 9. FOOTER SOCIAL BUTTONS
// =============================================
document.querySelectorAll('.social-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const name = btn.dataset.social;
    const val = btn.dataset.value;
    copyText(val, `${name} (${val}) disalin ke clipboard`);
  });
});

// =============================================
// 10. SCROLL-SPY NAVBAR & REVEAL OBSERVER
// =============================================
function initObservers() {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = ['home', 'about', 'stack', 'projects', 'certificates', 'skills']
    .map(id => document.getElementById(id))
    .filter(Boolean);

  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.dataset.section === id);
        });
      }
    });
  }, { rootMargin: '-40% 0px -45% 0px' });

  sections.forEach(s => spyObserver.observe(s));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}

// Escape key closes modals
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeProjectModal();
    closeCertModal();
  }
});

// Boot everything
window.addEventListener('DOMContentLoaded', () => {
  initTrueFocus();
  mountCardStack('stackProductivity', productivityCards, 2800);
  mountCardStack('stackAI', aiCards, 3200);
  initObservers();
});
