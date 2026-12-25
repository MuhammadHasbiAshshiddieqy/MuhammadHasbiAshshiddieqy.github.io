// i18n.js — bilingual support (ID / EN)
// Usage: data-i18n="key" on any element → innerHTML replaced on lang change
// For dynamic JS strings: t('key')

var I18N = {
  id: {
    // ── Header ──
    'header.sub':           'Open Knowledge — AI, Engineering &amp; Cybersecurity',
    'header.phase':         'Fase',

    // ── Sidebar ──
    'sidebar.back':         'Semua Topik',
    'sidebar.meet-team':    'Tim &amp; Reviewer',
    'sidebar.practitioners':'Author &amp; Reviewers',

    // ── Landing hero ──
    'landing.tag':          'Open Knowledge · AI · Engineering · Cybersecurity',
    'landing.h1':           'Belajar <em>AI, Engineering &amp; Cybersecurity</em><br>dari Fondasi ke Production',
    'landing.desc':         'Catatan belajar yang dibuka ke publik — ditulis oleh praktisi yang membangun sistem AI, engineering, dan keamanan siber nyata. Bukan sekadar tutorial, tapi benar-benar paham dari dalam.',

    // ── Topic cards ──
    'lm.label':             'Kurikulum 01',
    'lm.desc':              'Dari NLP klasik hingga modern LLM. Pelajari bagaimana language model bekerja dari dalam: tokenisasi, embedding, neural network, Transformer, pre-training, RLHF, dan scaling laws.',
    'lm.pill.phase':        '5 fase',
    'lm.pill.topic':        '27 topik',
    'lm.pill.week':         '~10 minggu',
    'lm.pill.code':         '25+ kode',
    'lm.cta':               'Buka →',

    'aa.label':             'Kurikulum 02',
    'aa.desc':              'Dari LLM fundamentals hingga production-grade agent. Pelajari cara membangun agent yang sesungguhnya bekerja — harness, memory, multi-agent, observability, dan deployment.',
    'aa.pill.phase':        '5 fase',
    'aa.pill.topic':        '44 topik',
    'aa.pill.week':         '~16 minggu',
    'aa.pill.code':         '30+ kode',
    'aa.cta':               'Buka →',

    'mlops.label':          'Kurikulum 03',
    'mlops.desc':           'Pipeline training, experiment tracking, model registry, serving infrastructure, monitoring drift, dan CI/CD untuk ML systems.',
    'mlops.pill.phase':     '5 fase',
    'mlops.pill.topic':     '25 topik',
    'mlops.pill.week':      '~10 minggu',
    'mlops.cta':            'Buka →',

    // ── Built by section ──
    'builtby.label':        'Author &amp; Kolaborator',

    // ── Landing footer ──
    'footer.copy':          '© 2026 Principal Tech Sage',
    'footer.team':          'Tim',
    'footer.about':         'Tentang',

    // ── Curriculum navigation (JS-injected) ──
    'nav.prev':             '← Sebelumnya',
    'nav.next':             'Selanjutnya →',
    'nav.home':             '← Beranda',
    'nav.start':            'Mulai',
    'nav.phase-start':      'Mulai Fase',
    'nav.topic':            'Topik',
    'nav.done':             'Selesai!',
    'nav.back-all':         'Kembali ke Semua Topik',

    // ── Sidebar fase labels (Agentic AI) ──
    'aa.phase0':            'Fase 0 — Fondasi',
    'aa.phase1':            'Fase 1 — Harness',
    'aa.phase2':            'Fase 2 — Memory & Tools',
    'aa.phase3':            'Fase 3 — Multi-Agent',
    'aa.phase4':            'Fase 4 — Production',

    // ── Sidebar fase labels (Language Model) ──
    'lm.phase1':            'Fase 1 — Linguistik & Representasi',
    'lm.phase2':            'Fase 2 — Neural Networks',
    'lm.phase3':            'Fase 3 — Transformer',
    'lm.phase4':            'Fase 4 — Pre-training & Fine-tuning',
    'lm.phase5':            'Fase 5 — LLM Modern',

    // ── About page ──
    'about.back':           '← Principal Tech Sage',
    'about.tag':            'Author &amp; Maintainer',
    'about.role':           'Software Engineer at VyPr AI · Agentic Security &amp; Backend Systems',
    'about.section.about':  'Tentang',
    'about.section.focus':  'Area Fokus',
    'about.section.site':   'Tentang Situs Ini',
    'about.bio':            'Hasbi adalah <strong>Software Engineer di VyPr AI</strong> yang membangun sistem <strong>agentic keamanan siber otonom</strong> untuk continuous penetration testing, pemetaan jalur serangan, dan validasi kerentanan secara otomatis. Ia juga berpengalaman merancang sistem backend scalable, arsitektur microservices, <strong>Retrieval-Augmented Generation (RAG)</strong>, dan orkestrasi multi-agent di production. Sebagai penulis dan pengelola utama Principal Tech Sage, ia membagikan catatan teknis mendalam agar praktisi AI, software engineering, dan keamanan siber benar-benar memahami cara kerja sistem dari dalam.',
    'about.focus.security': 'Agentic Cybersecurity',
    'about.focus.security.d':'Autonomous security agents, continuous pentesting, vulnerability validation',
    'about.focus.systems':  'Scalable Backend',
    'about.focus.systems.d':'Microservices, distributed architecture, high-throughput backend',
    'about.focus.agents':   'AI Agents &amp; Orchestration',
    'about.focus.agents.d': 'Multi-agent loops, tool calling, sandboxing, workflow automation',
    'about.focus.rag':      'RAG &amp; Applied AI',
    'about.focus.rag.d':    'Retrieval-augmented generation, semantic search, production LLM pipelines',
    'about.site.body':      '<a href="/" style="color:var(--accent);text-decoration:none;">Principal Tech Sage</a> ditulis dan dikelola oleh Muhammad Hasbi Ashshiddieqy bersama para reviewer lintas domain — memuat 9 kurikulum (<strong style="color:var(--text);">AI Fundamentals</strong>, <strong style="color:var(--text);">Language Model</strong>, <strong style="color:var(--text);">Computer Vision</strong>, <strong style="color:var(--text);">Agentic AI</strong>, <strong style="color:var(--text);">MLOps</strong>, dan 4 jalur Cybersecurity: <strong style="color:var(--text);">Foundations</strong>, <strong style="color:var(--text);">Red Team</strong>, <strong style="color:var(--text);">Blue Team &amp; Cyber Deception</strong>, serta <strong style="color:var(--text);">Cloud/DevSecOps &amp; Purple Team</strong>), proyek open-source (<strong style="color:var(--text);">OpenClawn</strong> &amp; <strong style="color:var(--text);">AgentVizLab</strong>), dan buku gratis <strong style="color:var(--text);">Panduan Praktis Cybersecurity A–Z</strong> (ID &amp; EN).',
    'about.copy':           '© 2026 Muhammad Hasbi Ashshiddieqy',

    // ── Team page ──
    'team.back':            '← Principal Tech Sage',
    'team.tag':             'Author, Reviewers &amp; Kolaborator',
    'team.h1':              'Ditulis oleh <em>praktisi</em>,<br>ditinjau lintas disiplin',
    'team.desc':            'Platform catatan terbuka ini ditulis dan dikelola oleh Hasbi dengan tinjauan teknis dari reviewer sesuai bidangnya — sementara untuk proyek dan pelatihan nyata, kami berkolaborasi bersama sebagai satu tim.',
    'team.sec.author':      'Author &amp; Maintainer',
    'team.sec.reviewers':   'Technical Reviewers &amp; Project Collaborators',
    'team.sec.reviewers.sub':'Reviewer memvalidasi ketepatan teknis materi sesuai domain masing-masing dan berkolaborasi langsung pada proyek rekayasa maupun pelatihan.',
    'team.hasbi.badge':     'Author &amp; Maintainer',
    'team.hasbi.domain':    'AI · Backend · Cybersecurity',
    'team.hasbi.role':      'Software Engineer at VyPr AI · Agentic Security &amp; Backend Systems',
    'team.hasbi.bio':       'Membangun sistem agentic keamanan siber otonom untuk continuous pentesting dan validasi kerentanan di VyPr AI, serta merancang sistem backend scalable dan aplikasi AI di production. Penulis dan pengelola utama seluruh kurikulum, visualisasi interaktif, serta e-book di platform ini.',
    'team.faiz.badge':      'AI &amp; ML Reviewer · Project Collaborator',
    'team.faiz.role':       'AI Researcher · PhD Candidate at KAIST',
    'team.faiz.bio':        'Mengembangkan AI melalui penelitian, eksperimen, dan kolaborasi akademik di salah satu institusi AI terkemuka di Asia. Meninjau akurasi teknis materi AI/ML dan berkolaborasi pada proyek serta pelatihan.',
    'team.usamah.badge':    'AI &amp; ML Reviewer · Project Collaborator',
    'team.usamah.role':     'AI Engineer · ML Systems Builder',
    'team.usamah.bio':      'Berpengalaman dalam AI/ML engineering, computer vision, LLM systems, dan deployment solusi AI dari riset ke production. Meninjau akurasi teknis materi AI/ML dan berkolaborasi pada proyek serta pelatihan.',
    'team.cyber.badge':     'Cybersecurity Track · Open for Peer Review',
    'team.cyber.name':      'Cybersecurity Peer Reviewers',
    'team.cyber.role':      'Red Team · Blue Team · AppSec · Cloud Security',
    'team.cyber.bio':       'Jalur Cybersecurity dan e-book A–Z disusun dari praktik rekayasa agentic security serta standar terbuka (NIST, OWASP, PTES, MITRE ATT&amp;CK). Terbuka bagi praktisi keamanan siber yang ingin bergabung sebagai peer reviewer.',
    'team.cyber.cta':       'Ajukan Peer Review',
    'team.copy':            '© 2026 Principal Tech Sage',
    'team.footer.back':     '← Principal Tech Sage',
  },

  en: {
    // ── Header ──
    'header.sub':           'Open Knowledge — AI, Engineering &amp; Cybersecurity',
    'header.phase':         'Phase',

    // ── Sidebar ──
    'sidebar.back':         'All Topics',
    'sidebar.meet-team':    'Team &amp; Reviewers',
    'sidebar.practitioners':'Author &amp; Reviewers',

    // ── Landing hero ──
    'landing.tag':          'Open Knowledge · AI · Engineering · Cybersecurity',
    'landing.h1':           'Learn <em>AI, Engineering &amp; Cybersecurity</em><br>from Foundations to Production',
    'landing.desc':         'Open learning notes — written by practitioners who build real-world AI, engineering, and cybersecurity systems. Not just tutorials, but deep understanding from the inside out.',

    // ── Topic cards ──
    'lm.label':             'Curriculum 01',
    'lm.desc':              'From classical NLP to modern LLMs. Learn how language models work from the inside: tokenization, embeddings, neural networks, Transformers, pre-training, RLHF, and scaling laws.',
    'lm.pill.phase':        '5 phases',
    'lm.pill.topic':        '27 topics',
    'lm.pill.week':         '~10 weeks',
    'lm.pill.code':         '25+ code',
    'lm.cta':               'Open →',

    'aa.label':             'Curriculum 02',
    'aa.desc':              'From LLM fundamentals to production-grade agents. Learn how to build agents that actually work — harness, memory, multi-agent, observability, and deployment.',
    'aa.pill.phase':        '5 phases',
    'aa.pill.topic':        '44 topics',
    'aa.pill.week':         '~16 weeks',
    'aa.pill.code':         '30+ code',
    'aa.cta':               'Open →',

    'mlops.label':          'Curriculum 03',
    'mlops.desc':           'Training pipelines, experiment tracking, model registry, serving infrastructure, drift monitoring, and CI/CD for ML systems.',
    'mlops.pill.phase':     '5 phases',
    'mlops.pill.topic':     '25 topics',
    'mlops.pill.week':      '~10 weeks',
    'mlops.cta':            'Open →',

    // ── Built by section ──
    'builtby.label':        'Author &amp; Collaborators',

    // ── Landing footer ──
    'footer.copy':          '© 2026 Principal Tech Sage',
    'footer.team':          'Team',
    'footer.about':         'About',

    // ── Curriculum navigation ──
    'nav.prev':             '← Previous',
    'nav.next':             'Next →',
    'nav.home':             '← Home',
    'nav.start':            'Start',
    'nav.phase-start':      'Start Phase',
    'nav.topic':            'Topic',
    'nav.done':             'Done!',
    'nav.back-all':         'Back to All Topics',

    // ── Sidebar fase labels (Agentic AI) ──
    'aa.phase0':            'Phase 0 — Foundations',
    'aa.phase1':            'Phase 1 — Harness',
    'aa.phase2':            'Phase 2 — Memory & Tools',
    'aa.phase3':            'Phase 3 — Multi-Agent',
    'aa.phase4':            'Phase 4 — Production',

    // ── Sidebar fase labels (Language Model) ──
    'lm.phase1':            'Phase 1 — Linguistics & Representation',
    'lm.phase2':            'Phase 2 — Neural Networks',
    'lm.phase3':            'Phase 3 — Transformer',
    'lm.phase4':            'Phase 4 — Pre-training & Fine-tuning',
    'lm.phase5':            'Phase 5 — Modern LLMs',

    // ── About page ──
    'about.back':           '← Principal Tech Sage',
    'about.tag':            'Author &amp; Maintainer',
    'about.role':           'Software Engineer at VyPr AI · Agentic Security &amp; Backend Systems',
    'about.section.about':  'About',
    'about.section.focus':  'Focus Areas',
    'about.section.site':   'About This Site',
    'about.bio':            'Hasbi is a <strong>Software Engineer at VyPr AI</strong> building <strong>autonomous agentic cybersecurity</strong> systems for continuous penetration testing, attack-path mapping, and automated vulnerability validation. He also specializes in scalable backend engineering, microservices architecture, <strong>Retrieval-Augmented Generation (RAG)</strong>, and production multi-agent orchestration. As the primary author and maintainer of Principal Tech Sage, he shares deep engineering notes so AI, software, and cybersecurity practitioners truly understand systems from the inside out.',
    'about.focus.security': 'Agentic Cybersecurity',
    'about.focus.security.d':'Autonomous security agents, continuous pentesting, vulnerability validation',
    'about.focus.systems':  'Scalable Backend',
    'about.focus.systems.d':'Microservices, distributed architecture, high-throughput backend',
    'about.focus.agents':   'AI Agents &amp; Orchestration',
    'about.focus.agents.d': 'Multi-agent loops, tool calling, sandboxing, workflow automation',
    'about.focus.rag':      'RAG &amp; Applied AI',
    'about.focus.rag.d':    'Retrieval-augmented generation, semantic search, production LLM pipelines',
    'about.site.body':      '<a href="/" style="color:var(--accent);text-decoration:none;">Principal Tech Sage</a> is authored and maintained by Muhammad Hasbi Ashshiddieqy with cross-domain technical reviewers — spanning 9 curricula (<strong style="color:var(--text);">AI Fundamentals</strong>, <strong style="color:var(--text);">Language Model</strong>, <strong style="color:var(--text);">Computer Vision</strong>, <strong style="color:var(--text);">Agentic AI</strong>, <strong style="color:var(--text);">MLOps</strong>, and 4 Cybersecurity tracks: <strong style="color:var(--text);">Foundations</strong>, <strong style="color:var(--text);">Red Team</strong>, <strong style="color:var(--text);">Blue Team &amp; Cyber Deception</strong>, and <strong style="color:var(--text);">Cloud/DevSecOps &amp; Purple Team</strong>), open-source projects (<strong style="color:var(--text);">OpenClawn</strong> &amp; <strong style="color:var(--text);">AgentVizLab</strong>), and the free <strong style="color:var(--text);">Practical Cybersecurity Guide A–Z</strong> (ID &amp; EN).',
    'about.copy':           '© 2026 Muhammad Hasbi Ashshiddieqy',

    // ── Team page ──
    'team.back':            '← Principal Tech Sage',
    'team.tag':             'Author, Reviewers &amp; Collaborators',
    'team.h1':              'Written by <em>practitioners</em>,<br>reviewed across disciplines',
    'team.desc':            'This open knowledge hub is authored and maintained by Hasbi with domain-specific technical review — while on real-world engineering and training projects, we collaborate together as one team.',
    'team.sec.author':      'Author &amp; Maintainer',
    'team.sec.reviewers':   'Technical Reviewers &amp; Project Collaborators',
    'team.sec.reviewers.sub':'Reviewers validate technical accuracy within their respective domains and collaborate directly on engineering projects and corporate workshops.',
    'team.hasbi.badge':     'Author &amp; Maintainer',
    'team.hasbi.domain':    'AI · Backend · Cybersecurity',
    'team.hasbi.role':      'Software Engineer at VyPr AI · Agentic Security &amp; Backend Systems',
    'team.hasbi.bio':       'Building autonomous agentic cybersecurity systems for continuous pentesting and vulnerability validation at VyPr AI, alongside scalable backend and production AI systems. Primary author and maintainer of all curricula, interactive visualizations, and e-books on this platform.',
    'team.faiz.badge':      'AI &amp; ML Reviewer · Project Collaborator',
    'team.faiz.role':       'AI Researcher · PhD Candidate at KAIST',
    'team.faiz.bio':        'Advancing AI through research, experimentation, and academic collaboration at one of Asia\'s leading AI institutions. Reviews technical accuracy across AI/ML tracks and collaborates on projects and workshops.',
    'team.usamah.badge':    'AI &amp; ML Reviewer · Project Collaborator',
    'team.usamah.role':     'AI Engineer · ML Systems Builder',
    'team.usamah.bio':      'Experienced in AI/ML engineering, computer vision, LLM systems, and deploying AI solutions from research to production. Reviews technical accuracy across AI/ML tracks and collaborates on projects and workshops.',
    'team.cyber.badge':     'Cybersecurity Track · Open for Peer Review',
    'team.cyber.name':      'Cybersecurity Peer Reviewers',
    'team.cyber.role':      'Red Team · Blue Team · AppSec · Cloud Security',
    'team.cyber.bio':       'The Cybersecurity tracks and A–Z field guide draw from hands-on agentic security engineering and open standards (NIST, OWASP, PTES, MITRE ATT&amp;CK). Open to security practitioners who would like to join as peer reviewers.',
    'team.cyber.cta':       'Join as Reviewer',
    'team.copy':            '© 2026 Principal Tech Sage',
    'team.footer.back':     '← Principal Tech Sage',
  }
};

// Current language — read from localStorage, default 'id'
var currentLang = (typeof localStorage !== 'undefined' && localStorage.getItem('ptw-lang')) || 'id';

// Translate a key
function t(key) {
  var dict = I18N[currentLang] || I18N['id'];
  return dict[key] !== undefined ? dict[key] : (I18N['id'][key] || key);
}

// Apply all data-i18n attributes in DOM
function applyI18n() {
  document.querySelectorAll('[data-i18n]').forEach(function(el) {
    var key = el.getAttribute('data-i18n');
    var val = t(key);
    if (val !== undefined) el.innerHTML = val;
  });
  // Update html lang attribute
  document.documentElement.lang = currentLang;
  // Update toggle button appearance
  var btn = document.getElementById('lang-toggle');
  if (btn) {
    btn.querySelector('[data-lang-id]').style.opacity = currentLang === 'id' ? '1' : '0.4';
    btn.querySelector('[data-lang-en]').style.opacity = currentLang === 'en' ? '1' : '0.4';
  }
  // Re-render sidebar if a curriculum is active (picks up translated labels)
  if (typeof activeCurriculum !== 'undefined' && activeCurriculum && typeof renderSidebar === 'function') {
    renderSidebar(activeCurriculum);
  }
}

// Toggle language
function toggleLang() {
  currentLang = currentLang === 'id' ? 'en' : 'id';
  if (typeof localStorage !== 'undefined') localStorage.setItem('ptw-lang', currentLang);
  applyI18n();
}

// Run on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', applyI18n);
} else {
  applyI18n();
}
