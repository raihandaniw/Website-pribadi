// ========================================================
// INTERAKTIVITAS & LOGIKA WEB PORTOFOLIO PERSONAL
// Tema: Dark Futuristic Universe with Golden Starlight
// ========================================================

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation & Accessibility Toggle
  initNavigation();

  // 2. Navbar Scrolling State & ScrollSpy
  initNavbarScrollSpy();

  // 3. Counter Animation (IntersectionObserver)
  initCounters();

  // 4. Panel Pengaturan Tampilan & Partikel
  initSettingsPanel();

  // 5. Terminal Interaktif (CLI Simulator)
  initInteractiveTerminal();

  // 6. Filter & Modal Detail Proyek
  initProjectsInteractive();

  // 7. Animasi Kunang-Kunang Emas (Canvas Particle Physics)
  initFireflyParticles();

  // 8. Signal Portal / Establish Connection (Kontak & Media Sosial)
  initContactPortal();
});

// ========================================================
// 1. NAVIGASI MOBILE & DESKTOP
// ========================================================
function initNavigation() {
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-menu a');

  if (!navToggle || !navMenu) return;

  const toggleMenu = (isOpen) => {
    const shouldOpen = typeof isOpen === 'boolean' ? isOpen : !navMenu.classList.contains('open');
    navMenu.classList.toggle('open', shouldOpen);
    navToggle.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');

    const icon = navToggle.querySelector('i');
    if (icon) {
      if (shouldOpen) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
      } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
      }
    }
  };

  navToggle.addEventListener('click', () => toggleMenu());

  // Menutup menu mobile saat link diklik
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      toggleMenu(false);
    });
  });

  // Tutup menu mobile jika pengguna menekan tombol Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('open')) {
      toggleMenu(false);
    }
  });
}

// ========================================================
// 2. NAVBAR SCROLL STATE & SCROLLSPY
// ========================================================
function initNavbarScrollSpy() {
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-menu .nav-link');

  const onScroll = () => {
    const scrollY = window.scrollY;

    // Tambah kelas scrolled pada navbar
    if (navbar) {
      if (scrollY > 30) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    // ScrollSpy: Sorot link navigasi yang aktif
    const triggerOffset = scrollY + 140;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop;
      const sectionId = current.getAttribute('id');

      if (triggerOffset >= sectionTop && triggerOffset < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// ========================================================
// 3. PENGHITUNG ANGKA (STATISTICS COUNTER)
// ========================================================
function initCounters() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (statNumbers.length === 0) return;

  let counted = false;

  const countUp = () => {
    statNumbers.forEach(stat => {
      const target = +stat.getAttribute('data-target') || 0;
      const duration = 1600; // 1.6 detik
      const startTime = performance.now();

      const updateCount = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Easing out curve
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentVal = Math.floor(easeOut * target);
        stat.textContent = currentVal.toLocaleString('id-ID');

        if (progress < 1) {
          requestAnimationFrame(updateCount);
        } else {
          stat.textContent = target.toLocaleString('id-ID');
        }
      };

      requestAnimationFrame(updateCount);
    });
  };

  if ('IntersectionObserver' in window) {
    const statsSection = document.getElementById('stats');
    if (statsSection) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !counted) {
            counted = true;
            countUp();
            observer.disconnect();
          }
        });
      }, { threshold: 0.25 });

      observer.observe(statsSection);
    } else {
      countUp();
    }
  } else {
    countUp();
  }
}

// ========================================================
// 4. PANEL PENGATURAN TAMPILAN & PARTIKEL
// ========================================================
// Global state untuk kontrol partikel agar modul partikel dapat membaca nilainya
window.appSettings = {
  particlesEnabled: true,
  particleDensity: 35 // Jumlah divisor kalkulasi partikel
};

function initSettingsPanel() {
  const settingsBtn = document.getElementById('settingsBtn');
  const settingsPanel = document.getElementById('settingsPanel');
  const settingsCloseBtn = document.getElementById('settingsCloseBtn');
  const settingsBackdrop = document.getElementById('settingsBackdrop');
  const particleToggle = document.getElementById('particleToggle');
  const particleIntensity = document.getElementById('particleIntensity');
  const intensityValue = document.getElementById('intensityValue');

  // Baca preferensi dari localStorage bila tersedia
  try {
    const savedToggle = localStorage.getItem('pref_particles_enabled');
    if (savedToggle !== null) {
      window.appSettings.particlesEnabled = savedToggle === 'true';
      if (particleToggle) particleToggle.checked = window.appSettings.particlesEnabled;
    }

    const savedDensity = localStorage.getItem('pref_particles_density');
    if (savedDensity !== null) {
      const val = parseInt(savedDensity, 10);
      if (!isNaN(val)) {
        window.appSettings.particleDensity = val;
        if (particleIntensity) particleIntensity.value = val;
      }
    }
  } catch (err) {
    console.warn('LocalStorage tidak dapat diakses untuk preferensi:', err);
  }

  const updateIntensityLabel = (val) => {
    if (!intensityValue) return;
    if (val <= 20) intensityValue.textContent = 'Renggang';
    else if (val <= 45) intensityValue.textContent = 'Sedang';
    else intensityValue.textContent = 'Rapat';
  };

  if (particleIntensity) {
    updateIntensityLabel(+particleIntensity.value);
  }

  const togglePanel = (open) => {
    if (!settingsPanel || !settingsBackdrop) return;
    const isOpen = typeof open === 'boolean' ? open : !settingsPanel.classList.contains('open');

    settingsPanel.classList.toggle('open', isOpen);
    settingsBackdrop.classList.toggle('open', isOpen);
    settingsPanel.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    if (settingsBtn) settingsBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  };

  if (settingsBtn) settingsBtn.addEventListener('click', () => togglePanel(true));
  if (settingsCloseBtn) settingsCloseBtn.addEventListener('click', () => togglePanel(false));
  if (settingsBackdrop) settingsBackdrop.addEventListener('click', () => togglePanel(false));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && settingsPanel && settingsPanel.classList.contains('open')) {
      togglePanel(false);
    }
  });

  // Handler toggle partikel
  if (particleToggle) {
    particleToggle.addEventListener('change', (e) => {
      window.appSettings.particlesEnabled = e.target.checked;
      try {
        localStorage.setItem('pref_particles_enabled', e.target.checked);
      } catch (_) {}
      
      const canvas = document.getElementById('particlesCanvas');
      if (canvas) {
        canvas.style.opacity = e.target.checked ? '1' : '0';
        canvas.style.transition = 'opacity 0.4s ease';
      }
    });
  }

  // Handler slider intensitas partikel
  if (particleIntensity) {
    particleIntensity.addEventListener('input', (e) => {
      const val = +e.target.value;
      window.appSettings.particleDensity = val;
      updateIntensityLabel(val);
      try {
        localStorage.setItem('pref_particles_density', val);
      } catch (_) {}

      // Memicu reset jumlah partikel jika fungsi reset tersedia
      if (typeof window.reinitFireflies === 'function') {
        window.reinitFireflies();
      }
    });
  }
}

// ========================================================
// 5. TERMINAL INTERAKTIF (CLI SIMULATION)
// ========================================================
function initInteractiveTerminal() {
  const terminalInput = document.getElementById('terminalInput');
  const terminalSubmitBtn = document.getElementById('terminalSubmitBtn');
  const terminalOutput = document.getElementById('terminalOutput');
  const quickCmdBtns = document.querySelectorAll('.quick-cmd-btn');

  if (!terminalInput || !terminalOutput) return;

  // Riwayat perintah untuk navigasi panah atas/bawah
  const commandHistory = [];
  let historyIndex = -1;

  // Database perintah terminal (Aman, simulasi interaktif)
  const commands = {
    help: () => `Daftar perintah yang tersedia:
  • help       : Menampilkan panduan perintah terminal ini
  • about      : Mengenal profil dan identitas saya secara jujur
  • interests  : 5 bidang minat yang sedang saya tekuni
  • learning   : Topik dan hal yang saat ini sedang saya pelajari
  • projects   : Status proyek nyata dan catatan pengerjaan
  • contact    : Informasi seputar saluran komunikasi & sosial
  • theme      : Penjelasan estetika dan filosofi tema website ini
  • clear      : Membersihkan layar terminal ini
  • echo [teks]: Menampilkan kembali teks yang Anda masukkan`,

    about: () => `[IDENTITAS PRIBADI]
Nama       : Raihan
Status     : Mahasiswa & Pemula di Dunia Coding
Prinsip    : A Quiet Mind in a Digital World
Deskripsi  : Saya tertarik pada teknologi, game, dan cara memecahkan masalah.
             Menyukai suasana tenang, gelap, dan fokus. Saat ini sedang belajar
             coding dan mengeksplorasi pembuatan website dengan bantuan AI
             (vibe coding) sembari berusaha memahami setiap baris kodenya.`,

    interests: () => `[MINAT & EKSPLORASI]
1. Technology          : Tertarik pada komputasi, perangkat lunak, dan dunia digital.
2. Gaming              : Mengagumi logika mekanik, grafis, dan narasi game interaktif.
3. Problem Solving     : Menyukai tantangan memecahkan persoalan secara logis & terstruktur.
4. Digital Exploration : Menikmati ruang digital bertema gelap, tenang, dan misterius.
5. Vibe Coding         : Belajar membangun hal baru bersama AI dan memahami kodenya.
(Catatan: Seluruh poin di atas adalah minat personal, bukan klaim keahlian).`,

    learning: () => `[FOKUS BELAJAR SAAT INI]
• Dasar HTML & CSS  : Struktur dokumen semantik dan antarmuka gelap yang nyaman di mata.
• Dasar JavaScript  : Logika pemrograman awal, event handling, dan manipulasi DOM.
• Vibe Coding       : Membaca, menganalisis, dan memahami kode yang dibuat dengan AI.
• Dasar Git         : Memahami kontrol versi untuk mencatat progres belajar mandiri.
(Masih dalam proses belajar bertahap, tanpa klaim keahlian profesional).`,

    skills: () => `[FOKUS BELAJAR SAAT INI]
(Catatan: Bagian ini telah diselaraskan dengan fokus belajar autentik).
Ketik 'learning' untuk melihat materi yang saat ini sedang saya pelajari secara bertahap.`,

    projects: () => `[KARYA & PROYEK EKSPLORASI]
1. Personal Website (In Progress)
   Website pribadi ini sendiri—dibuat untuk memperkenalkan diri, mendokumentasikan
   perjalanan belajar, dan mengeksplorasi desain gelap dengan bantuan AI.

Status Portofolio: "Nothing published yet" untuk proyek profesional.
Proyek-proyek nyata lainnya akan dipublikasikan seiring proses belajar dan eksperimen.`,

    contact: () => `[INFORMASI KONTAK]
Saluran kontak publik belum dibuka saat ini.
Tautan email dan profil sosial resmi akan diperbarui saat ruang kolaborasi
atau portofolio karya telah siap dipublikasikan.`,

    theme: () => `[THEME SPECS: DARK FUTURISTIC UNIVERSE]
• Filosofi        : "A Quiet Mind in a Digital World" — Tenang, gelap, suram, misterius
• Background Base : Deep Cosmos (#07090e) & Navy Space (#0d121e)
• Accent Primary  : Golden Starlight (#D6A94D & #F5D98B)
• Partikel Canvas : Simulasi kunang-kunang kosmik yang bereaksi lembut terhadap kursor`,

    clear: () => {
      terminalOutput.innerHTML = '';
      return null;
    }
  };

  const scrollToBottom = () => {
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  };

  const executeCommand = (rawCmd) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    // Simpan ke riwayat
    commandHistory.push(trimmed);
    historyIndex = commandHistory.length;

    // 1. Tampilkan baris perintah user
    const userLine = document.createElement('div');
    userLine.className = 'terminal-line terminal-user-entry';
    userLine.innerHTML = `<span class="terminal-prompt">raihan@universe:~$</span> <span>${escapeHTML(trimmed)}</span>`;
    terminalOutput.appendChild(userLine);

    // 2. Evaluasi perintah
    const parts = trimmed.split(' ');
    const mainCmd = parts[0].toLowerCase();
    const args = parts.slice(1).join(' ');

    let responseText = '';
    let isError = false;

    if (mainCmd === 'clear') {
      commands.clear();
      terminalInput.value = '';
      return;
    } else if (mainCmd === 'echo') {
      responseText = args ? escapeHTML(args) : 'Gunakan: echo [teks yang ingin ditampilkan]';
    } else if (commands[mainCmd]) {
      responseText = commands[mainCmd]();
    } else {
      isError = true;
      responseText = `Perintah tidak dikenal: '${escapeHTML(mainCmd)}'.\nKetik 'help' untuk melihat daftar perintah yang didukung.`;
    }

    if (responseText !== null) {
      const responseLine = document.createElement('div');
      responseLine.className = `terminal-line terminal-system-response ${isError ? 'terminal-error' : ''}`;
      responseLine.textContent = responseText;
      terminalOutput.appendChild(responseLine);
    }

    terminalInput.value = '';
    scrollToBottom();
  };

  // Submit via Enter
  terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      executeCommand(terminalInput.value);
    } else if (e.key === 'ArrowUp') {
      // Navigasi ke riwayat sebelumnya
      if (commandHistory.length > 0) {
        if (historyIndex > 0) historyIndex--;
        terminalInput.value = commandHistory[historyIndex] || '';
        e.preventDefault();
      }
    } else if (e.key === 'ArrowDown') {
      // Navigasi ke riwayat berikutnya
      if (commandHistory.length > 0) {
        if (historyIndex < commandHistory.length - 1) {
          historyIndex++;
          terminalInput.value = commandHistory[historyIndex] || '';
        } else {
          historyIndex = commandHistory.length;
          terminalInput.value = '';
        }
        e.preventDefault();
      }
    }
  });

  if (terminalSubmitBtn) {
    terminalSubmitBtn.addEventListener('click', () => {
      executeCommand(terminalInput.value);
      terminalInput.focus();
    });
  }

  // Tombol pintas perintah
  quickCmdBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cmd = btn.getAttribute('data-cmd');
      if (cmd) {
        terminalInput.value = cmd;
        executeCommand(cmd);
        terminalInput.focus();
      }
    });
  });
}

// Utilitas escape HTML sederhana untuk keamanan terminal output
function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}

// ========================================================
// 6. KARTU PROYEK INTERAKTIF (FILTER & MODAL)
// ========================================================
function initProjectsInteractive() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const openButtons = document.querySelectorAll('.open-project-btn');

  const modal = document.getElementById('projectModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalPreview = document.getElementById('modalPreview');
  const modalDescription = document.getElementById('modalDescription');
  const modalTech = document.getElementById('modalTech');

  // Database Proyek (Autentik & Jujur Sesuai Tahapan Belajar)
  const projectsData = {
    1: {
      category: 'Web & Vibe Coding',
      title: 'Personal Website — In Progress',
      previewHTML: `<i class="fa-solid fa-code" style="font-size: 2.4rem; color: #F5D98B; margin-bottom: 8px;"></i><p>Personal Learning Space</p>`,
      description: 'Website pribadi yang sedang aktif dikembangkan untuk memperkenalkan diri, mendokumentasikan perjalanan belajar, dan mengeksplorasi antarmuka bernuansa gelap. Kode dikembangkan menggunakan pendekatan vibe coding bersama AI sembari berusaha memahami struktur dan interaksinya langkah demi langkah.',
      tech: ['HTML5', 'Vanilla CSS', 'Vanilla JavaScript', 'Vibe Coding (AI Assisted)', 'In Progress']
    },
    2: {
      category: 'Eksplorasi Visual',
      title: 'Eksplorasi Estetika Gelap & Cahaya Emas',
      previewHTML: `<i class="fa-solid fa-sparkles" style="font-size: 2.4rem; color: #F5D98B; margin-bottom: 8px;"></i><p>Simulasi Partikel Kunang-Kunang</p>`,
      description: 'Eksperimen menyusun atmosfer visual yang tenang, suram, dan misterius dengan sentuhan partikel kunang-kunang emas di atas canvas 2D. Dirancang untuk mencerminkan kepribadian yang tenang dan menyukai ruang hening di dunia digital.',
      tech: ['HTML5 Canvas 2D', 'JavaScript Logic', 'Golden Aura', 'Dark Mode']
    },
    3: {
      category: 'Still Exploring',
      title: 'Proyek Berikutnya — Belum Dipublikasikan',
      previewHTML: `<i class="fa-solid fa-hourglass-half" style="font-size: 2.4rem; color: #F5D98B; margin-bottom: 8px;"></i><p>Nothing Published Yet</p>`,
      description: 'Saya masih dalam tahap belajar dan bereksperimen. Saya memilih untuk jujur dan tidak menampilkan proyek fiktif atau portofolio buatan. Proyek-proyek baru akan dipublikasikan di sini secara bertahap saat sudah benar-benar berhasil saya bangun.',
      tech: ['Learning Phase', 'Next Step', 'Authentic Journey']
    }
  };

  // 1. Logika Filter Kategori
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filterVal = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        if (filterVal === 'all' || cardCat === filterVal) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });

  // 2. Logika Modal Proyek
  const openModal = (projectId) => {
    const data = projectsData[projectId];
    if (!data || !modal || !modalBackdrop) return;

    if (modalCategory) modalCategory.textContent = data.category;
    if (modalTitle) modalTitle.textContent = data.title;
    if (modalPreview) modalPreview.innerHTML = data.previewHTML;
    if (modalDescription) modalDescription.textContent = data.description;

    if (modalTech) {
      modalTech.innerHTML = '';
      data.tech.forEach(t => {
        const badge = document.createElement('span');
        badge.textContent = t;
        modalTech.appendChild(badge);
      });
    }

    modal.classList.add('open');
    modalBackdrop.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    if (!modal || !modalBackdrop) return;
    modal.classList.remove('open');
    modalBackdrop.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  openButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const pId = btn.getAttribute('data-project-id');
      openModal(pId);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
      closeModal();
    }
  });
}

// ========================================================
// 7. ANIMASI KUNANG-KUNANG EMAS (FIREFLY PARTICLES)
// ========================================================
function initFireflyParticles() {
  const canvas = document.getElementById('particlesCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let dpr = 1;
  let fireflies = [];
  let shockwaves = [];
  let sparks = [];
  let animationFrameId = null;
  let isTabActive = true;

  // Cek apakah pengguna mengaktifkan prefers-reduced-motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const mouse = {
    x: null,
    y: null,
    active: false,
    radius: 260
  };

  const ambientCluster = {
    x: 0,
    y: 0,
    active: false,
    timer: 0,
    nextGather: 320
  };

  let gatherTimer = 0;
  let burstCooldown = 0;
  const GATHER_RADIUS = 75;
  const CHARGE_DURATION = 30;

  function resize() {
    const parent = canvas.parentElement;
    if (!parent) return;

    dpr = window.devicePixelRatio || 1;
    width = parent.offsetWidth;
    height = parent.offsetHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';

    ctx.scale(dpr, dpr);

    if (!ambientCluster.x) {
      ambientCluster.x = width * 0.5;
      ambientCluster.y = height * 0.45;
    }
  }

  window.addEventListener('resize', () => {
    resize();
    buildFireflies();
  });
  resize();

  // Mouse Listener
  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;

    if (e.clientY >= rect.top - 50 && e.clientY <= rect.bottom + 100) {
      mouse.active = true;
    } else {
      mouse.active = false;
    }
  });

  window.addEventListener('mouseleave', () => {
    mouse.active = false;
  });

  // Touch Support
  window.addEventListener('touchmove', (e) => {
    if (e.touches.length > 0) {
      const touch = e.touches[0];
      const rect = canvas.getBoundingClientRect();
      if (touch.clientY >= rect.top - 30 && touch.clientY <= rect.bottom + 60) {
        mouse.x = touch.clientX - rect.left;
        mouse.y = touch.clientY - rect.top;
        mouse.active = true;
      }
    }
  }, { passive: true });

  window.addEventListener('touchend', () => {
    mouse.active = false;
  });

  // Efisiensi: Hentikan animasi saat tab diminimalkan atau disembunyikan
  document.addEventListener('visibilitychange', () => {
    isTabActive = !document.hidden;
    if (isTabActive && !animationFrameId) {
      animate();
    }
  });

  class Firefly {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = Math.random() * width;
      this.y = initial ? Math.random() * height : height + 10;

      // Ukuran partikel halus
      this.baseRadius = Math.random() * 1.3 + 1.1; // 1.1px - 2.4px
      this.radius = this.baseRadius;

      this.homeX = Math.random() * width;
      this.homeY = Math.random() * height;
      this.homeTimer = Math.floor(Math.random() * 200);

      this.vx = (Math.random() - 0.5) * 0.9;
      this.vy = (Math.random() - 0.5) * 0.9 - 0.12;

      this.pulseSpeed = Math.random() * 0.04 + 0.02;
      this.pulseAngle = Math.random() * Math.PI * 2;
      this.baseAlpha = Math.random() * 0.22 + 0.28;

      this.scatterTimer = 0;

      // Palet Warna Emas Murni (#D6A94D, #F5D98B, warm radiant amber)
      const colorType = Math.random();
      if (colorType < 0.65) {
        // Pure Golden Starlight (#F5D98B)
        this.colorR = 245;
        this.colorG = 217;
        this.colorB = 139;
      } else if (colorType < 0.9) {
        // Rich Golden Amber (#D6A94D)
        this.colorR = 214;
        this.colorG = 169;
        this.colorB = 77;
      } else {
        // Warm Celestial White-Gold
        this.colorR = 255;
        this.colorG = 245;
        this.colorB = 200;
      }
    }

    update(targetX, targetY, isTargetActive, isCharging) {
      this.pulseAngle += isCharging ? this.pulseSpeed * 2.2 : this.pulseSpeed;

      if (this.scatterTimer > 0) {
        this.scatterTimer--;
        const dxHome = this.homeX - this.x;
        const dyHome = this.homeY - this.y;
        const distHome = Math.hypot(dxHome, dyHome);
        if (distHome > 20) {
          this.vx += (dxHome / distHome) * 0.12;
          this.vy += (dyHome / distHome) * 0.12;
        }
        this.vx *= 0.96;
        this.vy *= 0.96;
      } else {
        let isAttracted = false;

        if (isTargetActive && targetX !== null && targetY !== null && !prefersReducedMotion) {
          const dx = targetX - this.x;
          const dy = targetY - this.y;
          const dist = Math.hypot(dx, dy);

          if (dist < mouse.radius && dist > 1) {
            isAttracted = true;
            const proximity = 1 - dist / mouse.radius;
            const force = Math.pow(proximity, 1.3) * (isCharging ? 0.42 : 0.28);

            const flutter = Math.sin(this.pulseAngle * 2) * 0.5;
            this.vx += (dx / dist) * force + (dy / dist) * flutter * 0.08;
            this.vy += (dy / dist) * force - (dx / dist) * flutter * 0.08;

            if (isCharging && dist < GATHER_RADIUS) {
              this.vx += (Math.random() - 0.5) * 0.6;
              this.vy += (Math.random() - 0.5) * 0.6;
            } else if (dist < 35) {
              const push = (1 - dist / 35) * 0.25;
              this.vx -= (dx / dist) * push;
              this.vy -= (dy / dist) * push;
            }
          }
        }

        if (!isAttracted) {
          const dxHome = this.homeX - this.x;
          const dyHome = this.homeY - this.y;
          const distHome = Math.hypot(dxHome, dyHome);

          if (distHome > 30) {
            this.vx += (dxHome / distHome) * 0.08;
            this.vy += (dyHome / distHome) * 0.08;
          }

          this.vx += (Math.random() - 0.5) * 0.18;
          this.vy += (Math.random() - 0.5) * 0.18;

          this.homeTimer++;
          if (this.homeTimer > 200) {
            this.homeTimer = 0;
            this.homeX = Math.random() * width;
            this.homeY = Math.random() * height;
          }

          this.vx *= 0.94;
          this.vy *= 0.94;
        } else {
          this.vx *= 0.93;
          this.vy *= 0.93;
        }
      }

      const speed = Math.hypot(this.vx, this.vy);
      const maxSpeed = this.scatterTimer > 0 ? 8.5 : (isCharging ? 5.5 : 3.8);
      if (speed > maxSpeed) {
        this.vx = (this.vx / speed) * maxSpeed;
        this.vy = (this.vy / speed) * maxSpeed;
      }

      this.x += this.vx;
      this.y += this.vy;

      if (this.x < -40) this.x = width + 40;
      if (this.x > width + 40) this.x = -40;
      if (this.y < -40) this.y = height + 40;
      if (this.y > height + 40) this.y = -40;
    }

    draw(isCharging) {
      const pulse = Math.sin(this.pulseAngle);
      const alpha = Math.max(0.14, Math.min(0.68, this.baseAlpha + pulse * 0.18));
      const glowRadius = this.radius * (2.6 + (pulse * 0.6) + (isCharging ? 0.9 : 0));

      ctx.save();

      // Pendaran Lembut Keemasan (Golden Starlight Halo)
      const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, glowRadius);
      gradient.addColorStop(0, `rgba(${this.colorR}, ${this.colorG}, ${this.colorB}, ${alpha * 0.55})`);
      gradient.addColorStop(0.45, `rgba(${this.colorR}, ${this.colorG}, ${this.colorB}, ${alpha * 0.18})`);
      gradient.addColorStop(1, `rgba(${this.colorR}, ${this.colorG}, ${this.colorB}, 0)`);

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(this.x, this.y, glowRadius, 0, Math.PI * 2);
      ctx.fill();

      // Inti Partikel
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 252, 235, ${alpha * 0.9})`;
      ctx.shadowBlur = 4;
      ctx.shadowColor = `rgba(${this.colorR}, ${this.colorG}, ${this.colorB}, ${alpha * 0.5})`;
      ctx.fill();

      ctx.restore();
    }
  }

  function triggerBurst(originX, originY) {
    if (prefersReducedMotion) return;

    // Gelombang Kejut Cincin Emas
    shockwaves.push({
      x: originX,
      y: originY,
      radius: 6,
      maxRadius: 135,
      opacity: 0.65,
      speed: 6.0,
      color: '245, 217, 139'
    });

    // Percikan Kilau Halus Emas
    const sparkCount = Math.floor(Math.random() * 4 + 10);
    for (let s = 0; s < sparkCount; s++) {
      const angle = (Math.PI * 2 * s) / sparkCount + (Math.random() - 0.5) * 0.5;
      const speed = Math.random() * 5.2 + 3.0;
      sparks.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1.0,
        decay: Math.random() * 0.04 + 0.035,
        size: Math.random() * 1.4 + 0.7,
        color: '245, 217, 139'
      });
    }

    fireflies.forEach(f => {
      const dx = f.x - originX;
      const dy = f.y - originY;
      const dist = Math.hypot(dx, dy) || 1;

      if (dist < 180) {
        const angle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.7;
        const blastForce = (1 - dist / 180) * 7.5 + 5.5;

        f.vx = Math.cos(angle) * blastForce;
        f.vy = Math.sin(angle) * blastForce;

        f.scatterTimer = Math.floor(Math.random() * 80 + 100);
        f.homeX = Math.random() * width;
        f.homeY = Math.random() * height;
      }
    });

    burstCooldown = 180;
    gatherTimer = 0;
  }

  function buildFireflies() {
    fireflies = [];
    // Hitung jumlah partikel berdasarkan pengaturan densitas
    const density = window.appSettings.particleDensity || 35;
    const count = Math.max(12, Math.floor(Math.min(width, 1400) / (70 - density)));

    for (let i = 0; i < count; i++) {
      fireflies.push(new Firefly());
    }
  }

  window.reinitFireflies = buildFireflies;
  buildFireflies();

  function animate() {
    if (!isTabActive) {
      animationFrameId = null;
      return;
    }

    ctx.clearRect(0, 0, width, height);

    // Jika partikel dinonaktifkan di pengaturan tampilan
    if (!window.appSettings.particlesEnabled) {
      animationFrameId = requestAnimationFrame(animate);
      return;
    }

    if (burstCooldown > 0) burstCooldown--;

    let activeTargetX = null;
    let activeTargetY = null;
    let isTargetActive = false;

    if (mouse.active && mouse.x !== null && mouse.y !== null) {
      activeTargetX = mouse.x;
      activeTargetY = mouse.y;
      isTargetActive = true;
    } else {
      ambientCluster.timer++;
      if (ambientCluster.timer > ambientCluster.nextGather) {
        if (!ambientCluster.active) {
          ambientCluster.active = true;
          ambientCluster.x = width * (0.25 + Math.random() * 0.5);
          ambientCluster.y = height * (0.25 + Math.random() * 0.5);
        }
      }

      if (ambientCluster.active) {
        activeTargetX = ambientCluster.x;
        activeTargetY = ambientCluster.y;
        isTargetActive = true;
      }
    }

    let gatheredCount = 0;
    let clusterCenterX = 0;
    let clusterCenterY = 0;
    const clusterThreshold = Math.min(13, Math.max(7, Math.floor(fireflies.length * 0.28)));

    if (isTargetActive && burstCooldown === 0) {
      fireflies.forEach(f => {
        if (f.scatterTimer === 0) {
          const dist = Math.hypot(f.x - activeTargetX, f.y - activeTargetY);
          if (dist < GATHER_RADIUS) {
            gatheredCount++;
            clusterCenterX += f.x;
            clusterCenterY += f.y;
          }
        }
      });
    }

    let isCharging = false;
    if (gatheredCount >= clusterThreshold && burstCooldown === 0) {
      gatherTimer++;
      isCharging = true;

      const avgX = clusterCenterX / gatheredCount;
      const avgY = clusterCenterY / gatheredCount;

      if (gatherTimer >= CHARGE_DURATION) {
        triggerBurst(avgX, avgY);
        if (ambientCluster.active) {
          ambientCluster.active = false;
          ambientCluster.timer = 0;
          ambientCluster.nextGather = Math.floor(Math.random() * 250 + 350);
        }
      }
    } else {
      gatherTimer = Math.max(0, gatherTimer - 1);
    }

    fireflies.forEach(firefly => {
      firefly.update(activeTargetX, activeTargetY, isTargetActive, isCharging);
      firefly.draw(isCharging);
    });

    // Render Shockwaves
    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const sw = shockwaves[i];
      sw.radius += sw.speed;
      sw.opacity -= 0.018;

      if (sw.opacity <= 0 || sw.radius >= sw.maxRadius) {
        shockwaves.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${sw.color}, ${sw.opacity * 0.45})`;
      ctx.lineWidth = Math.max(1, 2.2 * sw.opacity);
      ctx.shadowBlur = 4;
      ctx.shadowColor = `rgba(${sw.color}, ${sw.opacity * 0.3})`;
      ctx.stroke();
      ctx.restore();
    }

    // Render Sparks
    for (let i = sparks.length - 1; i >= 0; i--) {
      const sp = sparks[i];
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.vx *= 0.93;
      sp.vy *= 0.93;
      sp.life -= sp.decay;

      if (sp.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${sp.color}, ${sp.life * 0.55})`;
      ctx.fill();
      ctx.restore();
    }

    animationFrameId = requestAnimationFrame(animate);
  }

  animate();
}

// ========================================================
// 8. SIGNAL PORTAL / ESTABLISH CONNECTION
// Interaksi Kontak & Salin Email dengan Fallback & Live Feedback
// ========================================================
function initContactPortal() {
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const copyBtnText = document.getElementById('copyBtnText');
  const copyIcon = document.getElementById('copyIcon');
  const portalToast = document.getElementById('portalToast');
  const portalToastText = document.getElementById('portalToastText');
  const signalPortal = document.getElementById('signal-portal');
  const contactNavLink = document.querySelector('.nav-link[href="#contact"]');

  if (!copyEmailBtn) return;

  let resetTimeout = null;
  let toastTimeout = null;

  // Fungsi menampilkan notifikasi toast
  const showToast = (message) => {
    if (!portalToast) return;
    if (portalToastText) portalToastText.textContent = message;

    portalToast.classList.add('show');
    portalToast.setAttribute('aria-hidden', 'false');

    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      portalToast.classList.remove('show');
      portalToast.setAttribute('aria-hidden', 'true');
    }, 2800);
  };

  // Logika penyalinan teks tahan banting (Modern API + Fallback)
  const copyTextToClipboard = async (text) => {
    // 1. Coba Clipboard API modern jika didukung dan secure context
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (err) {
        console.warn('Clipboard API gagal, beralih ke metode fallback:', err);
      }
    }

    // 2. Fallback menggunakan elemen textarea sementara
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      textarea.style.top = '-9999px';
      textarea.setAttribute('readonly', '');
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const success = document.execCommand('copy');
      document.body.removeChild(textarea);
      return success;
    } catch (err) {
      console.error('Fallback copy gagal:', err);
      return false;
    }
  };

  // Event Listener Klik Tombol Salin Email
  copyEmailBtn.addEventListener('click', async () => {
    const emailToCopy = copyEmailBtn.getAttribute('data-copy') || 
      (document.getElementById('portalEmailText') ? document.getElementById('portalEmailText').textContent.trim() : 'raihan@example.com');

    const isSuccess = await copyTextToClipboard(emailToCopy);

    if (isSuccess) {
      // Ubah tampilan tombol menjadi feedback sukses
      copyEmailBtn.classList.add('copied');
      if (copyBtnText) copyBtnText.textContent = 'Tersalin!';
      if (copyIcon) {
        copyIcon.className = 'fa-solid fa-check';
      }

      showToast(`Alamat email (${emailToCopy}) berhasil disalin!`);

      // Kembalikan ke keadaan semula setelah 2.5 detik
      if (resetTimeout) clearTimeout(resetTimeout);
      resetTimeout = setTimeout(() => {
        copyEmailBtn.classList.remove('copied');
        if (copyBtnText) copyBtnText.textContent = 'Copy Address';
        if (copyIcon) {
          copyIcon.className = 'fa-regular fa-copy';
        }
      }, 2500);
    } else {
      showToast('Gagal menyalin otomatis. Silakan salin manual.');
    }
  });

  // Sinkronisasi Scroll: Sorot link CONTACT pada navbar saat Signal Portal terlihat di layar
  if (signalPortal && contactNavLink) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      const triggerOffset = scrollY + 160;
      const portalTop = signalPortal.offsetTop;
      const portalHeight = signalPortal.offsetHeight;

      if (triggerOffset >= portalTop && triggerOffset < portalTop + portalHeight) {
        document.querySelectorAll('.nav-menu .nav-link').forEach(link => link.classList.remove('active'));
        contactNavLink.classList.add('active');
      }
    }, { passive: true });
  }
}


