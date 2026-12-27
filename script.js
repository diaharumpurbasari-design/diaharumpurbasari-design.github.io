const PROJECT_DATA = {
  gcs: {
    badge: 'Web & Back-End · Featured',
    title: 'Golden Combat Sports Information System',
    desc: 'Sistem informasi pendaftaran member, penjadwalan free-trial, serta dashboard admin verifikasi pembayaran & struk digital.',
    points: [
      'Portal publik pendaftaran & jadwal latihan (Laravel Blade & Bootstrap 5).',
      'Dashboard admin SPA (React 19 + TypeScript) dengan verifikasi bukti bayar & cetak struk.',
      'REST API Laravel 12 lengkap dengan role middleware & database MySQL.'
    ],
    tags: ['Laravel PHP', 'React 19', 'TypeScript', 'MySQL'],
    link: 'https://github.com/diaharumpurbasari-design/golden-combat-sport',
    linkLabel: 'View on GitHub ↗'
  },
  gemastik: {
    badge: 'Computer Vision · GEMASTIK XIX KTI',
    title: 'Vision & Audio Navigation for the Visually Impaired',
    desc: 'Karya Tulis Ilmiah GEMASTIK XIX yang menggabungkan deteksi objek YOLOv8 dan estimasi kedalaman Lite-Mono untuk panduan navigasi berbasis audio.',
    points: [
      'Mengidentifikasi rintangan di sekitar pengguna secara real-time menggunakan YOLOv8.',
      'Menggabungkan informasi jarak dengan model monocular depth Lite-Mono.',
      'Menyampaikan peringatan jarak & arah dalam bentuk umpan balik suara yang ramah pengguna.'
    ],
    tags: ['Python', 'YOLOv8', 'Lite-Mono', 'Computer Vision'],
    link: 'https://drive.google.com/drive/folders/1hd_KgIpwecm5v3it19NtbK0Y5qQhO8rQ?usp=drive_link',
    linkLabel: 'View Certificates / Docs ↗'
  },
  wisata: {
    badge: 'Data & AI · 2nd PalComTech Student Conference',
    title: 'Sentiment Analysis & Co-occurrence Dashboard',
    desc: 'Dashboard Streamlit interaktif yang membandingkan sentimen ulasan wisatawan dan jaringan kata pada Desa Wae Rebo vs Taman Nasional Komodo.',
    points: [
      'Visualisasi peta lokasi interaktif dengan Folium & grafik komparasi Plotly.',
      'Analisis topik populer menggunakan WordCloud dan grafik co-occurrence NetworkX.',
      'Dipresentasikan pada 2nd PalComTech Student Conference.'
    ],
    tags: ['Python', 'Streamlit', 'Plotly', 'Folium', 'NetworkX'],
    link: 'https://github.com/diaharumpurbasari-design/dashboard-perbandingan-wisata',
    linkLabel: 'View on GitHub ↗'
  },
  pos: {
    badge: 'Web & Back-End',
    title: 'Smart Inventory & POS Web App',
    desc: 'Aplikasi inventori gudang & kasir (Point of Sale) berarsitektur terpisah antara Laravel 12 JWT REST API dan React 19 SPA.',
    points: [
      'Autentikasi JWT & pengaturan hak akses berbasis Spatie Permission.',
      'Manajemen barang, kategori, mutasi stok otomatis, dan transaksi kasir.',
      'Tampilan bersih minimalis lengkap dengan activity log.'
    ],
    tags: ['Laravel 12', 'JWT', 'React 19', 'Tailwind CSS', 'MySQL'],
    link: 'https://github.com/diaharumpurbasari-design/smart-inventory-pos',
    linkLabel: 'View on GitHub ↗'
  },
  bngrams: {
    badge: 'Data & AI · Applied NLP',
    title: 'Trending Topic Detector (BN-Grams & IndoBERT)',
    desc: 'Aplikasi web hybrid PHP + Python untuk mendeteksi topik hangat Bahasa Indonesia per rentang waktu dengan metode BN-Grams dan IndoBERT NER.',
    points: [
      'Pipeline preprocessing teks Bahasa Indonesia (slang, stopword, stemming Sastrawi).',
      'Perangkingan topik dengan DF-IDFt & klasterisasi Group Average Linkage.',
      'Entity boosting menggunakan model cahya/bert-base-indonesian-NER.'
    ],
    tags: ['Python', 'IndoBERT NER', 'PHP', 'MySQL', 'Sastrawi'],
    link: 'https://github.com/diaharumpurbasari-design/bngrams-trend-detector',
    linkLabel: 'View on GitHub ↗'
  },
  compressor: {
    badge: 'Desktop & NLP',
    title: 'Indonesian Sentence Compressor',
    desc: 'Aplikasi desktop Java Swing + Maven + MySQL yang dilengkapi notebook Python untuk crawling berita & meringkas kalimat Bahasa Indonesia.',
    points: [
      'Prapemrosesan teks berita (`TextPreprocessor.java`) dan kompresi kalimat (`SentenceCompressor.java`).',
      'Antarmuka desktop Swing untuk melihat perbandingan hasil ringkasan & simpan ke MySQL.'
    ],
    tags: ['Java Swing', 'Maven', 'MySQL', 'Python'],
    link: 'https://github.com/diaharumpurbasari-design/indonesian-sentence-compressor',
    linkLabel: 'View on GitHub ↗'
  },
  disaster: {
    badge: 'Data & AI · NLP Pipeline',
    title: 'Disaster Report Information Extractor',
    desc: 'Pipeline ekstraksi informasi berbasis aturan (Scanner → Regex Parser → JSON Translator) untuk merapikan laporan berita bencana alam.',
    points: [
      'Mengubah teks bebas menjadi format JSON & tabel CSV terstruktur.',
      'Menampilkan evaluasi ekstraksi dan grafik ringkasan di Jupyter Notebook.'
    ],
    tags: ['Python', 'Regex Parser', 'JSON', 'Jupyter'],
    link: 'https://github.com/diaharumpurbasari-design/disaster-info-extractor',
    linkLabel: 'View on GitHub ↗'
  },
  sehatin: {
    badge: 'Mobile & Hybrid App',
    title: 'SehatIn Digital Pharmacy App',
    desc: 'Katalog apotek digital lintas platform (Web & Android Capacitor) dengan animasi halus Motion & integrasi Gemini AI SDK.',
    points: [
      'Antarmuka katalog obat dan vitamin responsif dengan React 19 & Tailwind CSS.',
      'Siap dikemas ke Android via Capacitor & konfigurasi Gemini API.'
    ],
    tags: ['React 19', 'TypeScript', 'Capacitor', 'Gemini AI'],
    link: 'https://github.com/diaharumpurbasari-design/sehatin-pharmacy-app',
    linkLabel: 'View on GitHub ↗'
  },
  seduhteh: {
    badge: 'Native Android App',
    title: 'SeduhTeh Tea Catalog App',
    desc: 'Aplikasi katalog belanja minuman teh berbasis Android Native (Java & XML) dengan alur lengkap dari login sampai keranjang belanja.',
    points: [
      'Fitur Login, Register, filter kategori teh, favorit, keranjang (`CartManager`), & notifikasi.',
      'Menggunakan RecyclerView Adapter dan layout XML responsif.'
    ],
    tags: ['Java', 'Android SDK', 'RecyclerView', 'XML'],
    link: 'https://github.com/diaharumpurbasari-design/seduhteh-android',
    linkLabel: 'View on GitHub ↗'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sparkle cursor follower
  const sparkle = document.getElementById('cursor-sparkle');
  if (sparkle && window.matchMedia('(hover: hover)').matches) {
    window.addEventListener('mousemove', (e) => {
      sparkle.style.opacity = '1';
      sparkle.style.left = `${e.clientX + 14}px`;
      sparkle.style.top = `${e.clientY + 14}px`;
    }, { passive: true });
  }

  // 2. Mobile menu toggle
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.hidden = !mobileMenu.hidden;
    });
    mobileMenu.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => { mobileMenu.hidden = true; });
    });
  }

  // 3. Scroll reveal
  const reveals = document.querySelectorAll('.reveal-up, .reveal-pop');
  const revObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach((el) => revObs.observe(el));

  // 4. Stat counter animation
  const counters = document.querySelectorAll('.counter-num');
  const cntObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target || '0', 10);
      if (target > 100) {
        el.textContent = String(target);
      } else {
        let cur = 0;
        const step = Math.max(1, Math.ceil(target / 18));
        const t = setInterval(() => {
          cur += step;
          if (cur >= target) { cur = target; clearInterval(t); }
          el.textContent = String(cur);
        }, 38);
      }
      cntObs.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach((c) => cntObs.observe(c));

  // 5. Skill filter tabs
  const skillTabs = document.querySelectorAll('.tab-pill');
  const skillCards = document.querySelectorAll('.skill-card');
  skillTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const cat = tab.dataset.skillTab;
      skillTabs.forEach((t) => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
      });
      skillCards.forEach((card) => {
        card.hidden = !(cat === 'all' || card.dataset.skillCat === cat);
      });
    });
  });

  // 6. Project filter tabs
  const projTabs = document.querySelectorAll('.proj-tab');
  const projCards = document.querySelectorAll('.proj-card');
  projTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const cat = tab.dataset.projTab;
      projTabs.forEach((t) => t.classList.toggle('active', t === tab));
      projCards.forEach((card) => {
        card.hidden = !(cat === 'all' || card.dataset.projCat === cat);
      });
    });
  });

  // 7. Project detail modal
  const modal = document.getElementById('proj-modal');
  const pmBadge = document.getElementById('pm-badge');
  const pmTitle = document.getElementById('pm-title');
  const pmDesc = document.getElementById('pm-desc');
  const pmPoints = document.getElementById('pm-points');
  const pmTags = document.getElementById('pm-tags');
  const pmLink = document.getElementById('pm-link');
  const pmClose = document.getElementById('pm-close');

  function openProject(key) {
    const p = PROJECT_DATA[key];
    if (!p || !modal) return;
    pmBadge.textContent = p.badge;
    pmTitle.textContent = p.title;
    pmDesc.textContent = p.desc;
    pmPoints.innerHTML = '';
    p.points.forEach((pt) => {
      const li = document.createElement('li');
      li.textContent = pt;
      pmPoints.appendChild(li);
    });
    pmTags.innerHTML = '';
    p.tags.forEach((tg) => {
      const sp = document.createElement('span');
      sp.className = 'tag-pill tp-blue';
      sp.textContent = tg;
      pmTags.appendChild(sp);
    });
    pmLink.href = p.link;
    pmLink.textContent = p.linkLabel;
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeProject() {
    if (!modal) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('[data-project]').forEach((btn) => {
    btn.addEventListener('click', () => openProject(btn.dataset.project));
  });
  if (pmClose) pmClose.addEventListener('click', closeProject);
  if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeProject(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeProject(); });

  // 8. Copy Email button
  const copyBtn = document.getElementById('btn-copy-email');
  const toast = document.getElementById('toast');
  let toastTimer = null;
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || 'diaharum.purbasari@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const tmp = document.createElement('textarea');
        tmp.value = email;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        tmp.remove();
      }
      copyBtn.textContent = 'Copied ✓';
      if (toast) {
        toast.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
          toast.hidden = true;
          copyBtn.textContent = 'Copy';
        }, 2000);
      }
    });
  }

  // 9. Contact form -> opens formatted email
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('msg-name').value.trim();
      const body = document.getElementById('msg-body').value.trim();
      const subject = encodeURIComponent(`[Arum Portfolio] Hello from ${name}`);
      const mailBody = encodeURIComponent(`Hi Arum,\n\nI'm ${name}.\n\n${body}\n\nBest,\n${name}`);
      window.location.href = `mailto:diaharum.purbasari@gmail.com?subject=${subject}&body=${mailBody}`;
    });
  }

  // 10. Active nav highlight on scroll
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  window.addEventListener('scroll', () => {
    let cur = 'home';
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 160) cur = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${cur}`);
    });
  }, { passive: true });
});
