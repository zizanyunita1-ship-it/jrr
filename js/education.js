/* ==========================================================================
   SAHATE — health education, animated video, poster, notifications
   ========================================================================== */
window.SAHATE = window.SAHATE || {};
window.SAHATE.pages = window.SAHATE.pages || {};

(function (S) {
  'use strict';

  const U = S.ui;
  const H = S.ui.helpers;
  const TOPIC_GROUPS = {
    knowledge: ['definisi-hipertensi', 'faktor-risiko', 'komplikasi', 'target-tekanan-darah'],
    adherence: ['terapi-jangka-panjang', 'jadwal-obat', 'efek-samping', 'kontrol-rutin'],
    self: ['pemantauan-mandiri', 'pola-makan', 'aktivitas-berat-badan', 'faktor-pemicu', 'tanda-bahaya']
  };

  function sourceFor(topic) {
    return topic.source || (S.EDU_SOURCES && S.EDU_SOURCES[topic.slug]) || 'Kemenkes RI.';
  }

  function topicCard(t) {
    const thumb = t.image
      ? '<div class="topic-thumb"><img src="' + S.esc(t.image) + '" alt="' + S.esc(t.title) + '" loading="lazy"></div>'
      : '';
    return '<a class="topic-card" href="#/app/edukasi/artikel/' + t.slug + '">' +
      thumb +
      '<div class="topic-card-head">' + U.icBox(t.icon, '') + '<h3>' + S.esc(t.title) + '</h3></div>' +
      '<p>' + S.esc(t.summary) + '</p>' +
      '<span class="read">Baca · ' + t.minutes + ' menit ' + U.icon('arrow-right', 'icon-sm') + '</span>' +
      '<div class="small muted"><b>Sumber:</b> ' + S.esc(sourceFor(t)) + '</div></a>';
  }

  function posterHtml() {
    return '<div class="design-poster-card">' +
      '<div class="notice mb-3">' + U.icon('image') + '<span><b>Poster rancangan SAHATE.</b> Infografis berikut diambil dari poster yang terdapat di dokumen rancangan aplikasi.</span></div>' +
      '<div class="design-poster-grid">' +
        '<figure><img src="' + S.POSTER_1 + '" alt="Poster infografis SAHATE dari dokumen rancangan" loading="lazy"><a class="btn btn-primary btn-sm poster-download" href="' + S.POSTER_1 + '" download="poster-infografis-sahate-1.jpg">' + U.icon('download') + 'Unduh poster</a></figure>' +
        '<figure><img src="' + S.POSTER_2 + '" alt="Poster infografis SAHATE kedua dari dokumen rancangan" loading="lazy"><a class="btn btn-primary btn-sm poster-download" href="' + S.POSTER_2 + '" download="poster-infografis-sahate-2.jpg">' + U.icon('download') + 'Unduh poster</a></figure>' +
      '</div>' +
      '</div>';
  }

  function topicGroup(key) {
    const ids = TOPIC_GROUPS[key] || [];
    return '<div class="topic-grid">' + ids.map(function (slug) {
      const topic = S.EDU_TOPICS.find(function (t) { return t.slug === slug; });
      return topic ? topicCard(topic) : '';
    }).join('') + '</div>';
  }

  /* ========================================================================
   * EDUCATION LIBRARY
   * ====================================================================== */
  S.pages.education = function (params, user) {
    const validTabs = ['semua', 'pengetahuan', 'kepatuhan', 'selfmanagement', 'video', 'infografis'];
    const initial = params.tab === 'poster' ? 'infografis' : (params.tab && validTabs.indexOf(params.tab) >= 0 ? params.tab : 'semua');
    const isPatient = user && user.role === 'pasien';
    const screenAction = isPatient
      ? '<a class="btn btn-soft btn-sm" href="#/app/skrining">' + U.icon('clipboard-check') + 'Skrining</a>'
      : '';

    const tabs = '<div class="edu-tabs" role="tablist" aria-label="Kategori edukasi">' +
      '<button type="button" class="edu-tab' + (initial === 'semua' ? ' active' : '') + '" data-tab="semua" role="tab">' + U.icon('image') + 'Semua Topik (' + S.EDU_TOPICS.length + ')</button>' +
      '<button type="button" class="edu-tab' + (initial === 'pengetahuan' ? ' active' : '') + '" data-tab="pengetahuan" role="tab">' + U.icon('book-open') + '1. Edukasi Pengetahuan Hipertensi</button>' +
      '<button type="button" class="edu-tab' + (initial === 'kepatuhan' ? ' active' : '') + '" data-tab="kepatuhan" role="tab">' + U.icon('pill') + '2. Edukasi Kepatuhan Obat Hipertensi</button>' +
      '<button type="button" class="edu-tab' + (initial === 'selfmanagement' ? ' active' : '') + '" data-tab="selfmanagement" role="tab">' + U.icon('list-checks') + '3. Edukasi Self-Management</button>' +
      (isPatient ? '<button type="button" class="edu-tab' + (initial === 'video' ? ' active' : '') + '" data-tab="video" role="tab">' + U.icon('video') + 'Video Animasi</button>' : '') +
      '<button type="button" class="edu-tab' + (initial === 'infografis' ? ' active' : '') + '" data-tab="infografis" role="tab">' + U.icon('newspaper') + 'Infografis</button>' +
    '</div>';

    const allTopics = '<div data-panel="semua"' + (initial === 'semua' ? '' : ' style="display:none"') + '>' +
      '<div class="notice mb-3">' + U.icon('image') + '<span><b>Semua Topik Edukasi.</b> Setiap topik dilengkapi ilustrasi dan poin ringkas agar mudah dipahami oleh pasien hipertensi.</span></div>' +
      '<div class="topic-grid">' + S.EDU_TOPICS.map(topicCard).join('') + '</div>' +
      '<div class="card mt-3"><div class="card-head"><div><h2>Sumber Materi Edukasi</h2><p>Referensi untuk setiap materi edukasi.</p></div></div><div class="card-body"><ol class="source-list">' +
      S.EDU_TOPICS.map(function (t) { return '<li><b>' + S.esc(t.title) + '</b><br><span class="small muted">' + S.esc(sourceFor(t)) + '</span></li>'; }).join('') +
      '</ol></div></div>' +
    '</div>';

    const knowledge = '<div data-panel="pengetahuan"' + (initial === 'pengetahuan' ? '' : ' style="display:none"') + '>' +
      '<div class="notice mb-3">' + U.icon('book-open') + '<span>Pilih topik edukasi yang ingin Anda pelajari. Materi disusun singkat dan mudah dipahami untuk membantu pengelolaan hipertensi sehari-hari.</span></div>' +
      topicGroup('knowledge') +
      '<div class="card mt-3"><div class="card-head"><div><h2>Sumber Materi Edukasi</h2><p>Referensi untuk setiap materi edukasi.</p></div></div><div class="card-body"><ol class="source-list">' +
      S.EDU_TOPICS.map(function (t) { return '<li><b>' + S.esc(t.title) + '</b><br><span class="small muted">' + S.esc(sourceFor(t)) + '</span></li>'; }).join('') +
      '</ol></div></div>' +
    '</div>';

    const adherence = isPatient ?
      '<div data-panel="kepatuhan"' + (initial === 'kepatuhan' ? '' : ' style="display:none"') + '>' +
        '<div class="notice mb-3">' + U.icon('pill') + '<span>Materi tentang penggunaan obat hipertensi secara benar, teratur, dan aman.</span></div>' +
        topicGroup('adherence') +
      '</div>' :
      '<div data-panel="kepatuhan"' + (initial === 'kepatuhan' ? '' : ' style="display:none"') + '>' +
        '<div class="notice mb-3">' + U.icon('pill') + '<span>Materi tentang penggunaan obat hipertensi secara benar, teratur, dan aman.</span></div>' +
        topicGroup('adherence') +
        '<div class="small muted"><b>Video:</b> Fitur video edukasi hanya untuk pasien. Login sebagai pasien untuk menonton animasi.</div>' +
      '</div>';

    const patientVideo = isPatient ? '<div data-panel="video"' + (initial === 'video' ? '' : ' style="display:none"') + '>' +
      '<div class="notice mb-3">' + U.icon('video') + '<span><b>Video Edukasi: Bahaya Konsumsi Garam Berlebih.</b> Tonton video berikut untuk memahami pentingnya membatasi garam pada hipertensi.</span></div>' +
      '<div class="card video-upload-card"><div class="card-body">' +
      '<video class="patient-education-video" controls playsinline preload="metadata">' +
      '<source src="' + S.GARAM_VIDEO + '" type="video/mp4">' +
      'Peramban Anda tidak mendukung pemutaran video.' +
      '</video>' +
      '<div class="small muted mt-2"><b>Materi:</b> Edukasi pembatasan konsumsi garam untuk pasien hipertensi.</div>' +
      '</div></div>' +
      '<div class="notice mb-3 mt-3">' + U.icon('video') + '<span><b>Video Edukasi: Aktif Bergerak, Jantung Lebih Sehat.</b> Tonton video berikut untuk memahami pentingnya aktivitas fisik bagi kesehatan jantung.</span></div>' +
      '<div class="card video-upload-card"><div class="card-body">' +
      '<video class="patient-education-video" controls playsinline preload="metadata">' +
      '<source src="' + S.ACTIVE_VIDEO + '" type="video/mp4">' +
      'Peramban Anda tidak mendukung pemutaran video.' +
      '</video>' +
      '<div class="small muted mt-2"><b>Materi:</b> Aktivitas fisik ringan dan teratur untuk membantu menjaga kesehatan jantung.</div>' +
      '</div></div>' +
      '<div class="notice mb-3 mt-3">' + U.icon('video') + '<span><b>Video Edukasi: Fitur Obat &amp; Kepatuhan.</b> Pelajari cara mencatat obat sesuai resep dan memantau kepatuhan pasien.</span></div>' +
      '<div class="card video-upload-card"><div class="card-body">' +
      '<video class="patient-education-video" controls playsinline preload="metadata">' +
      '<source src="' + S.MEDS_VIDEO + '" type="video/mp4">' +
      'Peramban Anda tidak mendukung pemutaran video.' +
      '</video>' +
      '<div class="small muted mt-2"><b>Materi:</b> Pengelolaan obat dan pemantauan kepatuhan minum obat.</div>' +
      '</div></div></div>' : '';

    const selfmanagement = '<div data-panel="selfmanagement"' + (initial === 'selfmanagement' ? '' : ' style="display:none"') + '>' +
      '<div class="notice mb-3">' + U.icon('list-checks') + '<span>Materi self-management untuk membantu pasien mengelola tekanan darah, pola makan, aktivitas, kebiasaan, dan tanda bahaya.</span></div>' +
      topicGroup('self') +
      '<div class="small muted mt-2"><b>Sumber materi self-management:</b> WHO (2025); Kemenkes RI (2026).</div>' +
    '</div>';

    const poster = '<div data-panel="infografis"' + (initial === 'infografis' ? '' : ' style="display:none"') + '>' +
      '<div class="row-between wrap mb-3"><div class="notice" style="flex:1;margin:0">' + U.icon('newspaper') + '<span>Poster infografis dari rancangan aplikasi SAHATE.</span></div></div>' +
      posterHtml() +
    '</div>';

    const history = user && user.role === 'pasien' && user.patientId ? S.store.learningHistory(user.patientId) : [];
    const historyCard = (user && user.role === 'pasien') ? '<div class="card mt-3"><div class="card-head"><div><h2>Riwayat Belajar</h2><p>Artikel yang sudah Anda baca dan hasil skrining terakhir.</p></div>' +
      '<span class="badge badge-soft">' + U.icon('clock') + history.length + ' aktivitas</span></div>' +
      '<div class="card-body">' + (history.length ? '<div class="timeline">' + history.slice(0, 8).map(function (it) {
        return '<div class="timeline-item">' + U.icBox(it.kind === 'skrining' ? 'clipboard-check' : 'book-open', it.tone === 'green' ? 'green' : it.tone === 'amber' ? 'amber' : it.tone === 'red' ? 'red' : 'blue', 'sm') +
          '<div class="grow"><div class="row-between wrap"><a href="' + it.href + '" style="font-weight:700;color:var(--navy)">' + S.esc(it.title) + '</a>' +
            (it.percent != null ? '<span class="badge badge-' + (it.tone || 'blue') + '">' + it.percent + '%</span>' : '') + '</div>' +
          '<div class="small muted">' + S.fmtDate(it.date) + (it.detail ? ' · ' + S.esc(it.detail) : '') + '</div></div></div>';
      }).join('') + '</div>' : '<p class="small muted">Belum ada riwayat. Baca artikel edukasi atau kerjakan skrining untuk memulai.</p>') + '</div></div>' : '';

    function mount() {
      const tabsEl = document.querySelectorAll('.edu-tab');
      const panels = document.querySelectorAll('[data-panel]');
      tabsEl.forEach(function (tab) {
        tab.addEventListener('click', function () {
          const key = tab.getAttribute('data-tab');
          tabsEl.forEach(function (t) { t.classList.toggle('active', t === tab); t.setAttribute('aria-selected', t === tab ? 'true' : 'false'); });
          panels.forEach(function (p) { p.style.display = p.getAttribute('data-panel') === key ? '' : 'none'; });
          /* Simpan tab aktif di URL tanpa me-render ulang halaman. Dengan
             begitu polling database tidak mengembalikan pengguna ke tab awal. */
          try {
            const nextHash = '#/app/edukasi?tab=' + encodeURIComponent(key);
            if (location.hash !== nextHash) history.replaceState(null, '', nextHash);
          } catch (e) { /* ignore */ }
        });
      });
    }

    return {
      title: 'Edukasi Kesehatan',
       subtitle: 'Pengetahuan, kepatuhan obat, self-management, dan infografis',
      content: H.pageHead('book-open', 'Pusat Edukasi', 'Edukasi Kesehatan',
        'Tingkatkan pemahaman tentang hipertensi melalui artikel, video animasi, dan infografis self-management.',
        screenAction) +
          tabs + '<div class="mt-3">' + allTopics + knowledge + adherence + selfmanagement + patientVideo + poster + '</div>' + historyCard,
      mount: mount
    };
  };

  /* ========================================================================
   * EDUCATION ARTICLE
   * ====================================================================== */
  S.pages.article = function (params, user) {
    const topic = S.EDU_TOPICS.find(function (t) { return t.slug === params.slug; });
    if (!topic) {
      return {
        title: 'Artikel', subtitle: '',
        content: H.pageHead('book-open', 'Edukasi', 'Artikel tidak ditemukan', '') +
          U.empty('book-open', 'Materi tidak ditemukan', 'Silakan kembali ke pusat edukasi untuk memilih topik lain.', '<a class="btn btn-primary" href="#/app/edukasi">Kembali ke Edukasi</a>')
      };
    }
    const idx = S.EDU_TOPICS.indexOf(topic);
    const prev = S.EDU_TOPICS[idx - 1];
    const next = S.EDU_TOPICS[idx + 1];

    const nav = '<div class="card"><div class="card-head"><div><h2>Semua Topik</h2><p>Pilih topik bergambar</p></div></div><div class="card-body" style="padding:10px">' +
      '<nav class="article-nav">' + S.EDU_TOPICS.map(function (t) {
        const thumb = t.image ? '<img src="' + S.esc(t.image) + '" alt="' + S.esc(t.title) + '" loading="lazy">' : '';
        return '<a href="#/app/edukasi/artikel/' + t.slug + '"' + (t.slug === topic.slug ? ' class="active"' : '') + '>' + thumb + '<span>' + S.esc(t.title) + '</span></a>';
      }).join('') + '</nav></div></div>';

    const quick = '<div class="card"><div class="card-body">' +
      '<div class="row-top">' + U.icBox('activity', 'red', 'sm') + '<div><h3 style="font-size:.9rem;color:var(--navy)">Pantau tekanan darah</h3><p class="small muted" style="margin-top:2px">Catat hasil pengukuran dan lihat grafiknya.</p></div></div>' +
      '<a class="btn btn-soft btn-sm btn-block mt-2" href="#/app/monitoring">' + U.icon('plus') + 'Catat pengukuran</a></div></div>';

    const related = '<div class="mt-3"><div class="section-head"><div><h2>Lanjutkan Membaca</h2></div></div><div class="grid grid-2">' +
      (prev ? topicCard(prev) : '') + (next ? topicCard(next) : '') + '</div></div>';

    const heroFigure = topic.image
      ? '<figure class="article-hero-figure"><img src="' + S.esc(topic.image) + '" alt="Ilustrasi ' + S.esc(topic.title) + '">' +
        (topic.caption ? '<figcaption>' + S.esc(topic.caption) + '</figcaption>' : '') + '</figure>'
      : '';

    return {
      title: topic.title,
      subtitle: 'Edukasi kesehatan',
      content: '<div class="page-head"><div><a class="link-btn mb-2" href="#/app/edukasi">' + U.icon('arrow-left', 'icon-sm') + 'Kembali ke Edukasi</a>' +
        '<span class="eyebrow">' + U.icon(topic.icon) + 'Edukasi Kesehatan</span><h2>' + S.esc(topic.title) + '</h2>' +
        '<p>' + S.esc(topic.summary) + '</p></div></div>' +
        '<div class="article-layout"><article class="article">' +
          '<div class="row-between wrap"><span class="badge badge-navy">' + U.icon(topic.icon) + 'Materi Edukasi</span><span class="small muted">' + U.icon('clock', 'icon-sm') + ' ' + topic.minutes + ' menit baca</span></div>' +
          '<h1>' + S.esc(topic.title) + '</h1>' +
          '<p class="article-lead">' + S.esc(topic.summary) + '</p>' +
          '<div class="source-callout"><b>Sumber materi:</b><br>' + S.esc(sourceFor(topic)) + '</div>' +
          heroFigure +
          '<div class="article-body">' + topic.body + '</div>' +
          '<div class="divider-line"></div>' +
          '<div class="notice">' + U.icon('info') + '<span><b>Catatan:</b> materi ini bersifat edukatif dan tidak menggantikan konsultasi, diagnosis, atau resep dari tenaga kesehatan.</span></div>' +
          '<div class="row-between wrap mt-3"><a class="btn btn-outline btn-sm" href="#/app/edukasi">' + U.icon('arrow-left') + 'Semua topik</a>' +
          (next ? '<a class="btn btn-primary btn-sm" href="#/app/edukasi/artikel/' + next.slug + '">' + S.esc(next.title) + ' ' + U.icon('arrow-right') + '</a>' : '<a class="btn btn-primary btn-sm" href="#/app/skrining">Kerjakan post test ' + U.icon('arrow-right') + '</a>') + '</div>' +
        '</article><aside class="article-side">' + nav + quick +
          '<div class="card"><div class="card-body"><p class="article-disclaimer">SAHATE menyediakan materi edukasi untuk mendukung pengelolaan hipertensi. Selalu ikuti anjuran tenaga kesehatan yang merawat Anda.</p></div></div>' +
        '</aside></div>' + related,
      mount: function () {
        if (user && user.role === 'pasien' && user.patientId) S.store.markArticleRead(user.patientId, topic.slug);
      }
    };
  };

  /* ========================================================================
   * NOTIFICATIONS
   * ====================================================================== */
  function bpTone(n) {
    return n.severity === 'high' ? 'red' : n.severity === 'warn' ? 'amber' : 'teal';
  }

  function lowerFirst(text) {
    return text ? text.charAt(0).toLowerCase() + text.slice(1) : text;
  }

  function bpResultNumber(n) {
    return '<div class="bp-result-number"><span class="num">' + n.systolic + '<small>/' + n.diastolic + '</small></span><span class="bp-result-unit">mmHg</span></div>';
  }

  function bpAckTracks(n, isPatient) {
    const patientDone = !!n.patientAckAt;
    const staffDone = !!n.staffAckAt;
    const patientTrack = '<div class="bp-track ' + (patientDone ? 'is-done' : 'is-pending') + '">' +
      '<span class="bp-track-step">Langkah 1 · Pasien</span>' +
      '<strong>' + (patientDone ? 'Pasien sudah mengerti' : 'Menunggu konfirmasi pasien') + '</strong>' +
      '<p>' + (patientDone
        ? 'Ditandai ' + S.esc(lowerFirst(S.relativeTime(n.patientAckAt))) + '. Pasien telah mengonfirmasi memahami hasil pengukuran ini.'
        : 'Pasien melihat peringatan ini di beranda dan Pusat Notifikasi aplikasinya.') + '</p>' +
      (isPatient && !patientDone
        ? '<button type="button" class="btn btn-primary btn-sm" data-action="ack-bp" data-reading="' + S.esc(n.readingId) + '" data-ack="patient">' + U.icon('check-circle') + 'Saya sudah mengerti</button>'
        : '') +
    '</div>';
    const staffTrack = '<div class="bp-track ' + (staffDone ? 'is-done' : 'is-pending') + '">' +
      '<span class="bp-track-step">Langkah 2 · Petugas</span>' +
      '<strong>' + (staffDone ? 'Petugas sudah mengetahui' : 'Belum dikonfirmasi petugas') + '</strong>' +
      '<p>' + (staffDone
        ? 'Ditandai ' + S.esc(lowerFirst(S.relativeTime(n.staffAckAt))) + (n.staffAckLabel ? ' oleh ' + S.esc(n.staffAckLabel) : '') + '. Hasil sudah diketahui petugas.'
        : 'Hasil otomatis masuk ke Pusat Notifikasi petugas. Petugas akan menandai setelah memberitahukan hasilnya.') + '</p>' +
      (!isPatient && !staffDone
        ? '<button type="button" class="btn btn-primary btn-sm" data-action="ack-bp" data-reading="' + S.esc(n.readingId) + '" data-ack="staff">' + U.icon('send') + 'Tandai sudah diberitahukan</button>'
        : '') +
    '</div>';
    return '<div class="bp-track-grid">' + patientTrack + staffTrack + '</div>';
  }

  S.pages.notifications = function (params, user) {
    const isPatient = user.role === 'pasien';
    const list = S.store.notificationsFor(user);
    const bpList = list.filter(function (n) { return n.kind === 'bp'; });
    const otherList = list.filter(function (n) { return n.kind !== 'bp'; });
    const high = list.filter(function (n) { return n.severity === 'high'; }).length;
    const warn = list.filter(function (n) { return n.severity === 'warn'; }).length;
    const info = list.filter(function (n) { return n.severity === 'info'; }).length;
    const pendingAck = bpList.filter(function (n) { return n.needsAction; }).length;

    const stats = '<div class="stat-grid">' +
      '<div class="stat-card"><div class="stat-top"><span class="stat-label">Prioritas Tinggi</span>' + U.icBox('alert-triangle', 'red', 'sm') + '</div><div class="stat-value text-red">' + high + '</div><div class="stat-hint">TD ≥140/90 atau sangat tinggi</div></div>' +
      '<div class="stat-card"><div class="stat-top"><span class="stat-label">Perlu Dipantau</span>' + U.icBox('activity', 'amber', 'sm') + '</div><div class="stat-value text-amber">' + warn + '</div><div class="stat-hint">Peringatan dan tindak lanjut</div></div>' +
      '<div class="stat-card"><div class="stat-top"><span class="stat-label">Informasi</span>' + U.icBox('info', '', 'sm') + '</div><div class="stat-value text-blue">' + info + '</div><div class="stat-hint">Pengingat dan hasil normal</div></div>' +
      '<div class="stat-card"><div class="stat-top"><span class="stat-label">' + (isPatient ? 'Menunggu Konfirmasi Anda' : 'Belum Dikonfirmasi') + '</span>' + U.icBox('bell', 'green', 'sm') + '</div><div class="stat-value">' + pendingAck + '</div><div class="stat-hint">Dari ' + list.length + ' pemberitahuan aktif</div></div>' +
    '</div>';

    let bpSection = '';
    if (isPatient) {
      const p = S.store.patientForUser(user);
      const latest = p ? S.store.latestReading(p.id) : null;
      if (!latest) {
        bpSection = '<div class="card mt-3"><div class="card-body">' + U.empty('gauge', 'Belum ada hasil tekanan darah', 'Lakukan pengukuran tekanan darah pertama Anda. Hasilnya akan tampil di sini dan otomatis diketahui petugas.', '<a class="btn btn-primary" href="#/app/monitoring">' + U.icon('plus') + 'Ukur Sekarang</a>') + '</div></div>';
      } else {
        let n = bpList.filter(function (x) { return x.readingId === latest.id; })[0];
        if (!n) {
          const c = S.store.classify(latest.systolic, latest.diastolic);
          const a = S.store.bpAckFor(latest.id) || {};
          n = {
            readingId: latest.id, systolic: latest.systolic, diastolic: latest.diastolic,
            advice: c.advice, category: c.label, tone: c.tone, critical: c.key === 'crisis',
            severity: c.tone === 'red' ? 'high' : (c.tone === 'amber' || c.tone === 'blue') ? 'warn' : 'info',
            recordedBy: latest.recordedBy || '—',
            patientAckAt: a.patientAckAt || null, staffAckAt: a.staffAckAt || null, staffAckLabel: a.staffAckLabel || null
          };
        }
        const tone = bpTone(n);
        const isAbnormal = n.tone === 'red' || n.tone === 'amber' || n.tone === 'blue';
        const iconName = n.tone === 'red' ? (n.critical ? 'siren' : 'alert-triangle') : n.tone === 'green' ? 'circle-check' : 'activity';
        const boxTone = n.tone === 'red' ? 'red' : (n.tone === 'amber' || n.tone === 'blue') ? 'amber' : 'green';
        const title = n.tone === 'red'
          ? (n.critical ? 'Tekanan darah Anda sangat tinggi — segera tindak lanjuti' : 'Tekanan darah Anda tinggi — ' + S.esc(n.category))
          : n.tone === 'green'
            ? 'Tekanan darah Anda normal'
            : 'Tekanan darah Anda ' + S.esc(String(n.category).toLowerCase()) + ' — perlu dipantau';
        bpSection = '<section class="bp-result-panel tone-' + tone + ' mt-3">' +
          '<div class="bp-result-head">' +
            '<div class="bp-result-title">' + U.icBox(iconName, boxTone, 'sm') +
              '<div><span class="eyebrow">Hasil tekanan darah terakhir Anda</span>' +
              '<h2>' + title + '</h2>' +
              '<p class="bp-result-meta">' + S.esc(S.fmtDate(latest.date)) + ' pukul ' + S.esc(latest.time) + ' · Dicatat oleh ' + S.esc(latest.recordedBy || '—') + '</p></div>' +
            '</div>' + bpResultNumber(n) +
          '</div>' +
          '<div class="bp-result-body">' +
            '<div class="bp-advice-box"><strong>' + U.icon('heart-pulse', 'icon-sm') + 'Yang perlu Anda lakukan</strong>' +
              '<p>' + S.esc(n.advice) + (n.critical ? ' Jika disertai nyeri dada, sesak napas, atau keluhan berat, segera cari pertolongan medis darurat.' : '') + '</p>' +
            '</div>' +
            (isAbnormal
              ? bpAckTracks(n, true)
              : '<div class="notice">' + U.icon('circle-check') + '<span>Hasil ini normal. Tidak perlu konfirmasi khusus — tetap ukur tekanan darah secara rutin dan lanjutkan gaya hidup sehat.</span></div>') +
          '</div>' +
        '</section>';
      }
    } else {
      const cases = bpList.slice();
      const needPatient = cases.filter(function (n) { return !n.patientAckAt; }).length;
      const needStaff = cases.filter(function (n) { return !n.staffAckAt; }).length;
      if (!cases.length) {
        bpSection = '<div class="notice mt-3">' + U.icon('circle-check') + '<span>Belum ada hasil tekanan darah pasien yang perlu ditindaklanjuti. Hasil abnormal akan otomatis muncul di sini dan di aplikasi pasien.</span></div>';
      } else {
        const cards = cases.map(function (n) {
          const tone = bpTone(n);
          const iconName = n.tone === 'red' ? (n.critical ? 'siren' : 'alert-triangle') : n.tone === 'blue' ? 'trending-down' : 'activity';
          const boxTone = tone === 'red' ? 'red' : 'amber';
          return '<article class="bp-case-card tone-' + tone + '">' +
            '<div class="bp-case-card-head">' +
              '<div class="bp-case-who"><span class="bp-case-avatar">' + S.esc(S.initials(n.patientName)) + '</span>' +
                '<div><strong>' + S.esc(n.patientName) + '</strong>' +
                '<span class="bp-case-meta">' + S.esc(S.fmtDate(n.readingDate)) + ' pukul ' + S.esc(n.readingTime) + ' · Dicatat oleh ' + S.esc(n.recordedBy || '—') + '</span></div>' +
              '</div>' +
              '<div class="bp-case-values">' + U.icBox(iconName, boxTone, 'sm') +
                '<div class="bp-case-num"><strong>' + n.systolic + '/' + n.diastolic + '</strong><small>mmHg</small></div>' +
                '<span class="badge badge-' + (tone === 'red' ? 'red' : 'amber') + '">' + S.esc(n.category) + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="bp-advice-box compact"><strong>' + U.icon('heart-pulse', 'icon-sm') + 'Tindak lanjut untuk pasien</strong><p>' + S.esc(n.advice) +
              (n.critical ? ' Waspadai keluhan berat (nyeri dada, sesak napas, atau gangguan penglihatan) dan segera rujuk bila perlu.' : '') + '</p></div>' +
            bpAckTracks(n, false) +
            '<div class="bp-case-card-foot">' +
              '<a class="btn btn-outline btn-sm" href="#/app/pasien/' + S.esc(n.patientId) + '?tab=td">' + U.icon('eye') + 'Lihat Pasien</a>' +
              '<a class="btn btn-soft btn-sm" href="#/app/monitoring" data-set-active="' + S.esc(n.patientId) + '">' + U.icon('activity') + 'Monitoring</a>' +
            '</div>' +
          '</article>';
        }).join('');
        bpSection = '<section class="bp-cases-panel mt-3">' +
          '<div class="bp-cases-head">' +
            '<div><span class="eyebrow">' + U.icon('heart-pulse') + 'Hasil tekanan darah pasien</span>' +
              '<h2>Hasil yang perlu ditindaklanjuti</h2>' +
              '<p>Peringatan ini juga tampil di aplikasi pasien. Tandai <b>sudah diberitahukan</b> setelah Anda menjelaskan hasilnya kepada pasien; statusnya akan terlihat oleh pasien dan tim.</p></div>' +
            '<div class="bp-cases-counters">' +
              '<span class="chip">' + U.icon('users', 'icon-sm') + cases.length + ' hasil abnormal</span>' +
              '<span class="chip">' + U.icon('clock', 'icon-sm') + needPatient + ' menunggu konfirmasi pasien</span>' +
              '<span class="chip">' + U.icon('send', 'icon-sm') + needStaff + ' belum ditandai petugas</span>' +
            '</div>' +
          '</div>' +
          '<div class="bp-cases-body">' + cards + '</div>' +
        '</section>';
      }
    }

    const otherItems = otherList.length ? '<div class="notif-list">' + otherList.map(function (n) {
      const boxTone = n.severity === 'high' ? 'red' : n.severity === 'warn' ? 'amber' : '';
      return '<div class="notif-item' + (n.severity === 'high' ? ' severe' : '') + '">' + U.icBox(n.icon, boxTone) +
        '<div class="grow"><h4>' + S.esc(n.title) + '</h4><p>' + S.esc(n.text) + '</p>' +
        '<div class="time">' + (n.time ? U.icon('clock', 'icon-sm') + ' ' + S.relativeTime(n.time) : U.icon('info', 'icon-sm') + ' Notifikasi sistem') + '</div></div>' +
        (n.href ? '<a class="btn btn-soft btn-sm go" href="' + n.href + '">Buka ' + U.icon('arrow-right', 'icon-sm') + '</a>' : '') + '</div>';
    }).join('') + '</div>' : '<div class="notice">' + U.icon('circle-check') + '<span>Tidak ada pengingat lain saat ini.</span></div>';

    const otherCard = '<div class="card mt-3"><div class="card-head"><div><h2>Pengingat &amp; Tindak Lanjut</h2><p>' + otherList.length + ' pemberitahuan lain</p></div>' +
      (otherList.length ? '<span class="badge badge-navy">' + U.icon('bell', 'icon-sm') + 'Otomatis dari data terkini</span>' : '') + '</div>' +
      '<div class="card-body">' + otherItems + '</div></div>';

    const emptyState = '<div class="card mt-3"><div class="card-body">' +
      U.empty('bell', 'Tidak ada notifikasi', 'Semua pemantauan dan tindak lanjut Anda sudah terkendali. Pertahankan kebiasaan sehat Anda.', '<a class="btn btn-primary" href="#/app/dashboard">Kembali ke Dashboard</a>') + '</div></div>';

    const body = list.length ? (bpSection + otherCard) : emptyState;

    const note = '<div class="notice mt-3">' + U.icon('info') + '<span><b>Pemberitahuan bersama:</b> hasil tekanan darah abnormal otomatis dikirim ke pasien dan petugas. Pasien menandai <b>“Saya sudah mengerti”</b>, petugas menandai <b>“Sudah diberitahukan”</b> — kedua status tersimpan dan terlihat oleh keduanya. Pengingat lain akan hilang setelah data terkait diperbarui.</span></div>';

    return {
      title: 'Notifikasi',
      subtitle: 'Peringatan dan pengingat',
      content: H.pageHead('bell', 'Pusat Notifikasi', 'Notifikasi & Peringatan',
        isPatient ? 'Hasil tekanan darah, peringatan, dan pengingat untuk Anda.' : 'Hasil tekanan darah pasien, peringatan, dan tindak lanjut.', '<a class="btn btn-outline btn-sm" href="#/app/dashboard">' + U.icon('home') + 'Dashboard</a>') +
        stats + body + note
    };
  };

})(window.SAHATE);
