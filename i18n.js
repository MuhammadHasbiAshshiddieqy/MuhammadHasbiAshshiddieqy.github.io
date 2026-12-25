// i18n.js — Bilingual (ID / EN) & Hybrid VS Code Theme (Dark / Light) engine
// Usage: data-i18n="key" on any element → innerHTML replaced on lang change
// For dynamic JS strings: t('key')

var I18N = {
  id: {
    // ── Header & Subnav ──
    'header.sub':            'Open Knowledge — AI, Engineering &amp; Cybersecurity',
    'header.phase':          'Fase',
    'subnav.curricula':      'Kurikulum',
    'subnav.team':           'Tim',
    'subnav.about':          'Tentang',

    // ── Sidebar ──
    'sidebar.back':          'Semua Topik',
    'sidebar.meet-team':     'Tim &amp; Reviewer',
    'sidebar.practitioners': 'Author &amp; Reviewers',
    'sidebar.glossary':      'Glosarium',

    // ── Landing hero ──
    'landing.tag':           'Open Knowledge · AI · Engineering · Cybersecurity',
    'landing.h1':            'Belajar <em>AI, Engineering &amp; Cybersecurity</em><br>dari Fondasi ke Production',
    'landing.desc':          'Catatan belajar yang dibuka ke publik — ditulis oleh praktisi yang membangun sistem AI, engineering, dan keamanan siber nyata. Bukan sekadar tutorial, tapi benar-benar paham dari dalam.',

    // ── Domain switcher & quick links ──
    'ds.eyebrow':            'Pilih Jalur Belajar',
    'ds.hint':               'Klik salah satu domain di bawah untuk berpindah peta kurikulum',
    'ds.ai.kicker':          'Domain 01 · 5 Kurikulum · 183 Topik',
    'ds.ai.title':           'AI &amp; Machine Learning',
    'ds.ai.sub':             'Fondasi, LLM, Computer Vision, Agentic AI &amp; MLOps',
    'ds.cyber.kicker':       'Domain 02 · 4 Kurikulum · 113 Topik',
    'ds.cyber.title':        'Cybersecurity &amp; Ethical Hacking',
    'ds.cyber.sub':          'Foundations, Red Team, Blue Team &amp; Cloud/Purple',
    'ds.active':             'Aktif',
    'ds.cta':                'Lihat Jalur →',
    'ql.os':                 '↓ Open Source &amp; E-Book PDF (ID / EN)',
    'ql.clients':            'Klien &amp; Mitra',

    // ── Section dividers ──
    'div.aif':               'Fondasi — mulai di sini',
    'div.ai.spec':           'Pilih jalur spesialisasi',
    'div.ai.lm':             'Jalur Bahasa &amp; Teks',
    'div.ai.cv':             'Jalur Gambar &amp; Visual',
    'div.ai.orch':           'Orkestrasi — lintas jalur',
    'div.ai.prod':           'Production &amp; Ops — lintas jalur',
    'div.cs.tree':           'Jalur Cybersecurity — Fondasi ke Spesialisasi',
    'div.cs.spec':           'Pilih jalur spesialisasi keamanan',
    'div.cs.rt':             'Jalur Red Team &amp; Offensive',
    'div.cs.bt':             'Jalur Blue Team &amp; Defensive',
    'div.cs.pc':             'Purple Team &amp; Cloud/DevSecOps — lintas jalur',
    'div.os':                'Open Source — kami membangun di publik',
    'div.clients':           'Klien &amp; Mitra — dipercaya untuk berbagi ilmu',
    'card.open':             'Buka →',

    // ── AI curriculum cards (counts synced with index.html) ──
    'aif.label':             'Kurikulum 00',
    'aif.title':             'AI Fundamentals dari Nol',
    'aif.desc':              'Mulai dari nol tanpa latar belakang teknis. Pelajari AI, Machine Learning, Deep Learning, CNN, RNN/LSTM, dan Transformer — dilengkapi visualisasi interaktif untuk setiap konsep agar benar-benar paham, bukan sekadar hafal.',
    'aif.pill.phase':        '6 fase',
    'aif.pill.topic':        '38 topik',
    'aif.pill.week':         '~6 minggu',
    'aif.pill.viz':          '26+ visualisasi',

    'lm.label':              'Kurikulum 01',
    'lm.label.mob':          'Kurikulum 01 · Jalur Bahasa &amp; Teks',
    'lm.desc':               'Dari NLP klasik hingga modern LLM. Pelajari bagaimana language model bekerja dari dalam: tokenization, embedding, neural network, Transformer, pre-training, RLHF, dan scaling laws.',
    'lm.pill.phase':         '6 fase',
    'lm.pill.topic':         '37 topik',
    'lm.pill.week':          '~10 minggu',
    'lm.pill.code':          '25+ kode',

    'cv.label':              'Kurikulum 01',
    'cv.label.mob':          'Kurikulum 01 · Jalur Gambar &amp; Visual',
    'cv.desc':               'Dari piksel hingga model vision di production. CNN, object detection, segmentation, ViT, CLIP, diffusion models — dengan dua jalur spesialis: Vision Systems dan Generative CV.',
    'cv.pill.phase':         '6 fase',
    'cv.pill.topic':         '32 topik',
    'cv.pill.week':          '~15 minggu',
    'cv.pill.viz':           '20+ visualisasi',

    'aa.label':              'Kurikulum 02',
    'aa.desc':               'Bangun agent yang mengorkestrasikan model bahasa, vision, dan multimodal. Dari harness &amp; tool calling hingga multi-agent systems, memory, observability, dan production deployment — lintas domain.',
    'aa.pill.phase':         '6 fase',
    'aa.pill.topic':         '47 topik',
    'aa.pill.week':          '~16 minggu',
    'aa.pill.code':          '30+ kode',

    'mlops.label':           'Kurikulum 03',
    'mlops.desc':            'Pipeline training, experiment tracking, model registry, serving infrastructure, monitoring drift, dan CI/CD untuk ML systems. Berlaku untuk model teks maupun vision.',
    'mlops.pill.phase':      '5 fase',
    'mlops.pill.topic':      '29 topik',
    'mlops.pill.week':       '~10 minggu',

    // ── Cybersecurity curriculum cards ──
    'csf.label':             'CS 00 · Fondasi',
    'csf.badge':             'Wajib Semua Jalur',
    'csf.desc':              'Fondasi menyeluruh sebelum memilih spesialisasi: etika/legalitas (UU PDP &amp; ITE), PTES, isolasi lab, katalog 55+ tools, Linux &amp; Windows internals, Active Directory Fundamentals, memori proses, jaringan/CIDR/Wireshark, HTTP/JWT/OAuth 2.0, hingga TLS 1.3, PKI, Argon2id &amp; Post-Quantum Crypto.',
    'csf.pill.phase':        '5 fase',
    'csf.pill.topic':        '24 topik',
    'csf.pill.week':         '~8 minggu',
    'csf.pill.viz':          '17+ visualisasi',

    'rt.label.mob':          'CS 01 · Jalur Red Team &amp; Offensive',
    'rt.desc':               'Dari OSINT, pemetaan Domain→IP &amp; Nmap 7.99 hingga eksploitasi Web/API/GraphQL/LLM, Internal Recon &amp; Scanning, Privilege Escalation Linux &amp; Windows, Active Directory, Kerberos, ADCS, multi-hop pivoting Ligolo-ng, C2 beaconing, OPSEC/Telemetry Awareness, CVSS v4.0 &amp; laporan pentest profesional.',
    'rt.pill.phase':         '6 fase',
    'rt.pill.topic':         '35 topik',
    'rt.pill.week':          '~15 minggu',
    'rt.pill.viz':           '23+ visualisasi',

    'bt.label.mob':          'CS 01 · Jalur Blue Team &amp; Defensive',
    'bt.desc':               'Zero Trust, WAF/EDR, arsitektur SIEM (SPL/KQL/EQL), Detection-as-Code (Sigma, Suricata 8, Zeek 9, YARA), Threat Hunting, fase khusus Honeypot &amp; Deception (VLAN 99, Canarytokens), serta Incident Response/DFIR Volatility 3 &amp; UU PDP.',
    'bt.pill.phase':         '6 fase',
    'bt.pill.topic':         '30 topik',
    'bt.pill.week':          '~14 minggu',
    'bt.pill.viz':           '16+ visualisasi',

    'pc.label':              'CS 02 · Lintas Jalur',
    'pc.desc':               'Satukan serangan &amp; pertahanan di sistem modern: AWS/Azure/GCP IAM, Kubernetes/Falco eBPF, CI/CD &amp; SLSA/Cosign, Shift-Left SAST/DAST/ASVS, keamanan production AI/RAG/MCP, Atomic Red Team, FAIR risk, GRC (NIST CSF 2.0 / ISO 27001 / UU PDP), dan Master Glosarium A–Z.',
    'pc.pill.phase':         '5 fase',
    'pc.pill.topic':         '24 topik',
    'pc.pill.week':          '~10 minggu',
    'pc.pill.viz':           '12+ visualisasi',

    'ebook.callout':         '<strong style="color:var(--text);">Butuh versi ringkas untuk dibaca offline?</strong> Tersedia e-book PDF <em class="lc-blue-soft">Panduan Praktis Cybersecurity A–Z</em> (ID 83 hal &amp; EN 79 pages) gratis untuk publik.',
    'ebook.callout.btn':     'Lihat &amp; Unduh PDF ↓',

    // ── Open source & E-book section ──
    'os.label':              'Proyek Open Source',
    'os.github':             'Lihat di GitHub →',
    'os.oc.desc':            '<em style="color:var(--text2);font-style:italic;">Playful by Design. Powerful by Nature.</em> — framework agen multi-peran yang ringan, aman, dan self-improving untuk eksekusi tugas otonom. Memungkinkan language model mengamati, bernalar, dan berinteraksi dengan komputer, aplikasi, dan web untuk menyelesaikan tugas nyata.',
    'os.avl.desc':           'Laboratorium visual untuk mengamati apa yang sebenarnya dilakukan AI agent — prompt/response LLM, persetujuan tool call, hybrid RAG retrieval, semantic caching, dan evaluasi per-turn, semuanya live dalam satu layar lewat radial "Agent Loop Progress" graph dan sequence diagram full-width.',

    'ebook.license':         'Gratis Publik · SIL OFL 1.1',
    'ebook.title':           'Panduan Praktis Cybersecurity A–Z <span style="font-family:\'IBM Plex Mono\',monospace;font-size:11px;color:var(--text3);font-weight:400;">· ID &amp; EN</span>',
    'ebook.desc':            'Cheat sheet &amp; buku panduan praktis keamanan siber perusahaan dari A ke Z untuk pemula hingga praktisi — mencakup Red Team, Blue Team, Web &amp; API Security, Active Directory, AI/LLM, Cloud/CI-CD, SOC/SIEM, dan Cyber Deception. Tersedia dalam edisi Bahasa Indonesia &amp; English.',
    'ebook.pill1':           '8 Bagian · 30 Modul',
    'ebook.pill2':           '13 Diagram Vektor',
    'ebook.pill3':           '50+ Tools (Des 2026)',
    'ebook.read.id':         'Baca Online — ID (83 Hal)',
    'ebook.dl.id':           'Unduh PDF',
    'ebook.dl.note':         'Jumlah unduhan per bahasa dicatat otomatis &amp; read-only oleh GitHub Releases khusus tombol Unduh PDF (bukan Baca Online) — API GitHub memperbarui angka dalam ~1–2 menit.',

    // ── Human Initiative card (landing) ──
    'hi.card.label':         'Pelatihan Korporat',
    'hi.card.desc':          'Principal Tech Sage menyelenggarakan pelatihan <em style="color:var(--text2);font-style:italic;">Agentic AI</em> untuk tim Human Initiative — mencakup sesi daring dan onsite, dari konsep dasar agentic loop hingga praktik langsung membangun sistem agent.',
    'hi.card.cta':           'Lihat cerita lengkap →',

    // ── Author bar, CTA & footer ──
    'builtby.label':         'Author &amp; Kolaborator',
    'builtby.names':         'Hasbi (Author) · Faiz, Usamah, Mushlih &amp; Naufal (Reviewers)',
    'cta.kicker':            'Kerjasama',
    'cta.h2':                'Bawa <em class="cta-em" style="font-style:italic;background:linear-gradient(90deg,#58b4ff 0%,#9cdcfe 30%,#4ec9b0 55%,#d2a8ff 80%,#58b4ff 100%);background-size:200% auto;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:shimmer-slide 4s linear infinite;">AI &amp; Security literacy</em> ke organisasimu',
    'cta.desc':              'Dari seminar singkat hingga program kelas intensif — kami membantu tim dan organisasimu memahami AI, engineering, dan keamanan siber secara mendalam, bukan sekadar hype. Materi berbasis kurikulum yang terstruktur, disampaikan oleh praktisi yang membangun sistem production dan keamanan nyata.',
    'cta.btn':               'Hubungi Kami',
    'cta.feat1':             'Seminar &amp; Workshop',
    'cta.feat2':             'Kelas Intensif',
    'cta.feat3':             'Kolaborasi Konten',
    'footer.copy':           '© 2026 Principal Tech Sage',
    'footer.team':           'Tim',
    'footer.about':          'Tentang',
    'footer.collab':         'Kerjasama',

    // ── Curriculum navigation (JS-injected) ──
    'nav.prev':              '← Sebelumnya',
    'nav.next':              'Selanjutnya →',
    'nav.home':              '← Beranda',
    'nav.start':             'Mulai',
    'nav.phase-start':       'Mulai Fase',
    'nav.topic':             'Topik',
    'nav.done':              'Selesai!',
    'nav.back-all':          'Kembali ke Semua Topik',

    // ── Glossary (#glossary) ──
    'gl.badge':              'Referensi',
    'gl.h1':                 'Glosarium <em>Agentic AI</em>',
    'gl.desc':               'Istilah-istilah teknis yang digunakan di seluruh panduan ini, dengan penjelasan singkat dan konteks penggunaannya dalam agent engineering.',
    'gl.col.term':           'Istilah',
    'gl.col.desc':           'Penjelasan',
    'gl.agent':              'Sistem yang menggabungkan LLM dengan tools dan execution loop — dapat mengambil tindakan berulang sampai task selesai. Berbeda dari chatbot yang hanya menjawab satu pertanyaan.',
    'gl.loop':               'Pola eksekusi berulang: LLM reason → tool call → observe result → repeat. Loop ini yang membedakan agent dari one-shot LLM call.',
    'gl.attention':          'Mekanisme di Transformer yang memungkinkan setiap token "memperhatikan" token lain dalam context window. Dasar dari kemampuan reasoning LLM.',
    'gl.asyncio':            'Framework Python untuk concurrent programming tanpa multi-threading. Penting untuk agent yang memanggil banyak tools secara paralel. Gunakan <code>async/await</code> dan <code>asyncio.gather()</code>.',
    'gl.bpe':                'Algoritma tokenization yang memecah teks menjadi subword units. "tokenization" → ["token", "ization"]. Kata bahasa Indonesia sering terpecah lebih banyak daripada bahasa Inggris — ini mempengaruhi jumlah token dan biaya.',
    'gl.backpressure':       'Mekanisme sinyal "sistem penuh, kurangi input" dari downstream ke upstream. Penting agar agent tidak membanjiri tool atau database dengan request melebihi kapasitas.',
    'gl.context':            '"Working memory" LLM — semua teks (system prompt, history, tool results) yang bisa dilihat model saat satu inference. Model frontier modern mendukung context window mulai dari 128K hingga 1M+ token.',
    'gl.cot':                'Teknik prompting yang mendorong model untuk "berpikir langkah demi langkah" sebelum menjawab. Meningkatkan akurasi untuk masalah multi-step.',
    'gl.checkpoint':         'Menyimpan state agent ke storage persisten. Memungkinkan agent resume jika proses crash atau di-restart.',
    'gl.embedding':          'Representasi teks sebagai vektor angka berdimensi tinggi. Teks yang semantically similar menghasilkan vektor yang berdekatan. Dasar dari semantic search dan RAG.',
    'gl.emergent':           'Kemampuan yang muncul dari LLM berskala besar tanpa diprogram secara eksplisit — reasoning, analogy, code generation.',
    'gl.fanout':             'Pola distribusi kerja: Fan-out = satu task dibagi ke banyak subagent paralel. Fan-in = hasil dikumpulkan dan digabungkan.',
    'gl.stopreason':         'Alasan model berhenti generate. Anthropic memakai <code>stop_reason</code> (<code>end_turn</code> = selesai natural, <code>tool_use</code> = perlu tool, <code>max_tokens</code> = terpotong), sedangkan OpenAI Chat Completions memakai <code>finish_reason</code> (<code>stop</code>, <code>tool_calls</code>, <code>length</code>).',
    'gl.guardrails':         'Lapisan keamanan yang membatasi tindakan agent — input validation, output filtering, tool allowlist, human-in-the-loop untuk irreversible actions.',
    'gl.hallucination':      'LLM menghasilkan informasi yang terdengar meyakinkan tapi salah. Atasi dengan tools (grounding ke data nyata) dan verifikasi.',
    'gl.harness':            'Kode non-LLM yang mengorkestrasi agent: routing tool calls, injecting results, managing history, detecting stopping condition, handling errors.',
    'gl.hnsw':               'Hierarchical Navigable Small World — algoritma approximate nearest neighbor search. Cepat tapi approximate.',
    'gl.hitl':               'Pattern di mana agent berhenti dan meminta konfirmasi manusia sebelum tindakan irreversible atau berisiko tinggi.',
    'gl.kvcache':            'Key-Value Cache — menyimpan computed attention key-value pairs. Prompt caching Anthropic memanfaatkan ini — token yang sama tidak perlu diproses ulang.',
    'gl.mcp':                'Protokol standar terbuka (awalnya dikembangkan Anthropic) untuk menghubungkan LLM dengan tools dan data sources melalui transport <code>stdio</code> atau <code>Streamable HTTP</code> (pengganti HTTP+SSE legacy).',
    'gl.multiagent':         'Arsitektur dengan beberapa agent yang bekerja bersama. Orchestrator mendelegasikan ke subagent yang spesialis.',
    'gl.orchestrator':       'Agent tingkat tinggi yang merencanakan dan mendelegasikan ke subagent.',
    'gl.promptinj':          'Serangan di mana konten eksternal menyisipkan instruksi yang mengubah perilaku agent. Wajib dimitigasi di production.',
    'gl.rag':                'Menggabungkan vector search dengan LLM: query → semantic search → retrieve → inject ke context → generate.',
    'gl.react':              'Reasoning + Acting — agent bergantian "think" dan "act". Decision-making lebih transparan dan mudah di-debug.',
    'gl.temp':               'Parameter yang mengontrol keacakan output via sampling distribution. Catatan: sebagian model generasi terbaru (mis. seri Claude 5.x) meng-deprecate parameter sampling klasik — selalu ikuti dokumentasi provider.',
    'gl.token':              'Unit terkecil yang diproses LLM. Semua biaya dan limit dihitung dalam token.',
    'gl.toolcall':           'Mekanisme LLM menghasilkan structured request untuk menjalankan fungsi eksternal. Harness yang mengeksekusi dan mengembalikan hasilnya.',
    'gl.vectordb':           'Database yang dioptimalkan untuk menyimpan dan mencari embedding vectors. Contoh: Chroma, Qdrant, pgvector.',
    'gl.note':               'Glosarium ini akan terus diperbarui.',

    // ── About page ──
    'about.back':            '← Principal Tech Sage',
    'about.tag':             'Author &amp; Maintainer',
    'about.role':            'Software Engineer at VyPr AI · Agentic Security &amp; Backend Systems',
    'about.section.about':   'Tentang',
    'about.section.focus':   'Area Fokus',
    'about.section.site':    'Tentang Situs Ini',
    'about.bio':             'Hasbi adalah <strong>Software Engineer di VyPr AI</strong> yang membangun sistem <strong>agentic keamanan siber otonom</strong> untuk continuous penetration testing, pemetaan jalur serangan, dan validasi kerentanan secara otomatis. Ia juga berpengalaman merancang sistem backend scalable, arsitektur microservices, <strong>Retrieval-Augmented Generation (RAG)</strong>, dan orkestrasi multi-agent di production. Sebagai penulis dan pengelola utama Principal Tech Sage, ia membagikan catatan teknis mendalam agar praktisi AI, software engineering, dan keamanan siber benar-benar memahami cara kerja sistem dari dalam.',
    'about.focus.security':  'Agentic Cybersecurity',
    'about.focus.security.d':'Autonomous security agents, continuous pentesting, vulnerability validation',
    'about.focus.systems':   'Scalable Backend',
    'about.focus.systems.d': 'Microservices, distributed architecture, high-throughput backend',
    'about.focus.agents':    'AI Agents &amp; Orchestration',
    'about.focus.agents.d':  'Multi-agent loops, tool calling, sandboxing, workflow automation',
    'about.focus.rag':       'RAG &amp; Applied AI',
    'about.focus.rag.d':     'Retrieval-augmented generation, semantic search, production LLM pipelines',
    'about.site.body':       '<a href="/" style="color:var(--accent);text-decoration:none;">Principal Tech Sage</a> ditulis dan dikelola oleh Muhammad Hasbi Ashshiddieqy bersama para reviewer lintas domain — memuat 9 kurikulum (<strong style="color:var(--text);">AI Fundamentals</strong>, <strong style="color:var(--text);">Language Model</strong>, <strong style="color:var(--text);">Computer Vision</strong>, <strong style="color:var(--text);">Agentic AI</strong>, <strong style="color:var(--text);">MLOps</strong>, dan 4 jalur Cybersecurity: <strong style="color:var(--text);">Foundations</strong>, <strong style="color:var(--text);">Red Team</strong>, <strong style="color:var(--text);">Blue Team &amp; Cyber Deception</strong>, serta <strong style="color:var(--text);">Cloud/DevSecOps &amp; Purple Team</strong>), proyek open-source (<strong style="color:var(--text);">OpenClawn</strong> &amp; <strong style="color:var(--text);">AgentVizLab</strong>), dan buku gratis <strong style="color:var(--text);">Panduan Praktis Cybersecurity A–Z</strong> (ID &amp; EN).',
    'about.copy':            '© 2026 Muhammad Hasbi Ashshiddieqy',

    // ── Team page ──
    'team.back':             '← Principal Tech Sage',
    'team.tag':              'Author, Reviewers &amp; Kolaborator',
    'team.h1':               'Ditulis oleh <em>praktisi</em>,<br>ditinjau lintas disiplin',
    'team.desc':             'Platform catatan terbuka ini ditulis dan dikelola oleh Hasbi dengan tinjauan teknis dari reviewer sesuai bidangnya — sementara untuk proyek dan pelatihan nyata, kami berkolaborasi bersama sebagai satu tim.',
    'team.sec.author':       'Author &amp; Maintainer',
    'team.sec.reviewers':    'Technical Reviewers &amp; Project Collaborators',
    'team.sec.reviewers.sub':'Reviewer memvalidasi ketepatan teknis materi sesuai domain masing-masing dan berkolaborasi langsung pada proyek rekayasa maupun pelatihan.',
    'team.hasbi.badge':      'Author &amp; Maintainer',
    'team.hasbi.domain':     'AI · Backend · Cybersecurity',
    'team.hasbi.role':       'Software Engineer at VyPr AI · Agentic Security &amp; Backend Systems',
    'team.hasbi.bio':        'Membangun sistem agentic keamanan siber otonom untuk continuous pentesting dan validasi kerentanan di VyPr AI, serta merancang sistem backend scalable dan aplikasi AI di production. Penulis dan pengelola utama seluruh kurikulum, visualisasi interaktif, serta e-book di platform ini.',
    'team.faiz.badge':       'AI &amp; ML Reviewer · Project Collaborator',
    'team.faiz.role':        'AI Researcher · PhD Candidate at KAIST',
    'team.faiz.bio':         'Mengembangkan AI melalui penelitian, eksperimen, dan kolaborasi akademik di salah satu institusi AI terkemuka di Asia. Meninjau akurasi teknis materi AI/ML dan berkolaborasi pada proyek serta pelatihan.',
    'team.usamah.badge':     'AI &amp; ML Reviewer · Project Collaborator',
    'team.usamah.role':      'AI Engineer · ML Systems Builder',
    'team.usamah.bio':       'Berpengalaman dalam AI/ML engineering, computer vision, LLM systems, dan deployment solusi AI dari riset ke production. Meninjau akurasi teknis materi AI/ML dan berkolaborasi pada proyek serta pelatihan.',
    'team.mushlih.badge':    'Cybersecurity Reviewer',
    'team.mushlih.role':     'Cyber Security Consultant · Penetration Tester',
    'team.mushlih.bio':      'Konsultan keamanan siber dan penetration tester berpengalaman dalam security assessment aplikasi web, mobile, dan infrastruktur, serta founder Pentester.ID. Meninjau akurasi teknis dan kedalaman praktik pada materi Cybersecurity.',
    'team.naufal.badge':     'Cybersecurity Reviewer',
    'team.naufal.role':      'Software Engineer at VyPr AI · Agentic Security &amp; Pentesting',
    'team.naufal.bio':       'Membangun sistem agentic keamanan siber otonom bersama di VyPr AI sekaligus fokus mendalami penetration testing, keamanan aplikasi, dan jaringan internal. Meninjau ketepatan teknis serta praktik lapangan pada materi Cybersecurity.',
    'team.copy':             '© 2026 Principal Tech Sage',
    'team.footer.back':      '← Principal Tech Sage',

    // ── Human Initiative page ──
    'hi.tag':                'Case Study — Klien &amp; Mitra',
    'hi.h1':                 'Membekali tim <em>Human Initiative</em><br>dengan Agentic AI',
    'hi.desc':               'Principal Tech Sage menyelenggarakan pelatihan Agentic AI untuk tim Human Initiative — dari konsep dasar agentic loop hingga praktik langsung membangun sistem agent, disampaikan dalam dua format: kelas daring dan workshop tatap muka.',
    'hi.pill1':              'Training Agentic AI',
    'hi.pill2':              'Online + Onsite',
    'hi.pill3':              'Hands-on Workshop',
    'hi.pill4':              'Agustus 2026',
    'hi.about.lbl':          'Tentang Human Initiative',
    'hi.about.p1':           'Human Initiative adalah organisasi kemanusiaan yang bergerak di bidang filantropi dan pemberdayaan, dengan misi "Goodness for Dignity — menggerakkan kebaikan untuk memartabatkan kemanusiaan." Jangkauan program mereka membentang dari nasional hingga lintas negara, didukung oleh tim yang terus mengasah kapasitas di berbagai bidang, termasuk teknologi.',
    'hi.about.p2':           'Untuk memperkuat pemahaman tim internal terhadap perkembangan AI, khususnya sistem agentic yang kini banyak diadopsi di berbagai industri, Human Initiative menggandeng Principal Tech Sage sebagai mitra pelatihan.',
    'hi.prog.lbl':           'Program Pelatihan',
    'hi.prog.li1':           '<strong style="color:var(--text);">Kelas daring</strong> — pengenalan konsep agentic AI: agentic loop, tool calling, dan bagaimana LLM mengambil tindakan berulang untuk menyelesaikan tugas, disampaikan langsung oleh tim Principal Tech Sage.',
    'hi.prog.li2':           '<strong style="color:var(--text);">Workshop tatap muka</strong> — sesi hands-on di kantor Human Initiative, membahas flow konkret request-response antara model dan tool secara lebih mendalam serta praktik langsung membangun alur kerja agent.',
    'hi.prog.li3':           '<strong style="color:var(--text);">Instruktur</strong> — Muhammad Hasbi Ashshiddieqy, Faiz Ghifari Haznitrama, dan Usamah Jundi dari Principal Tech Sage.',
    'hi.doc.lbl':            'Dokumentasi',
    'hi.cap1':               'Kelas daring — pemaparan materi agentic AI',
    'hi.cap2':               'Kelas daring — sesi lanjutan bersama peserta HI',
    'hi.cap3':               'Workshop onsite — praktik flow agent &amp; tool call',
    'hi.cap4':               'Onsite — bersama tim Human Initiative',
    'hi.cta.h2':             'Ingin membawa <em class="cs-cta-em" style="font-style:italic;color:#58b4ff;">AI &amp; Security literacy</em> ke organisasimu juga?',
    'hi.cta.desc':           'Kami membantu tim dan organisasimu memahami AI dan keamanan siber secara mendalam — dari seminar singkat hingga workshop hands-on seperti yang kami jalankan bersama Human Initiative.',
    'hi.cta.btn':            'Hubungi Kami',
    // ── Search & Progress Tracker ──
    'search.btn':            'Cari',
    'search.placeholder':    'Cari topik, konsep, tool, atau istilah glosarium...',
    'search.empty':          'Tidak ada hasil yang cocok. Coba kata kunci lain.',
    'search.hint':           '↑↓ navigasi · Enter buka · Esc tutup',
    'progress.mark':         'Tandai Selesai',
    'progress.done':         'Selesai ✓',
    'progress.label':        'Progres Belajar',
    'progress.reset':        'Reset',
    'progress.reset.confirm':'Hapus seluruh progres belajar yang tersimpan?',
  },

  en: {
    // ── Header & Subnav ──
    'header.sub':            'Open Knowledge — AI, Engineering &amp; Cybersecurity',
    'header.phase':          'Phase',
    'subnav.curricula':      'Curricula',
    'subnav.team':           'Team',
    'subnav.about':          'About',

    // ── Sidebar ──
    'sidebar.back':          'All Topics',
    'sidebar.meet-team':     'Team &amp; Reviewers',
    'sidebar.practitioners': 'Author &amp; Reviewers',
    'sidebar.glossary':      'Glossary',

    // ── Landing hero ──
    'landing.tag':           'Open Knowledge · AI · Engineering · Cybersecurity',
    'landing.h1':            'Learn <em>AI, Engineering &amp; Cybersecurity</em><br>from Foundations to Production',
    'landing.desc':          'Open learning notes — written by practitioners building real-world AI, software engineering, and cybersecurity systems. Not just tutorials, but deep understanding from the inside out.',

    // ── Domain switcher & quick links ──
    'ds.eyebrow':            'Choose Your Learning Track',
    'ds.hint':               'Select a domain below to switch the curriculum map',
    'ds.ai.kicker':          'Domain 01 · 5 Curricula · 183 Topics',
    'ds.ai.title':           'AI &amp; Machine Learning',
    'ds.ai.sub':             'Foundations, LLM, Computer Vision, Agentic AI &amp; MLOps',
    'ds.cyber.kicker':       'Domain 02 · 4 Curricula · 113 Topics',
    'ds.cyber.title':        'Cybersecurity &amp; Ethical Hacking',
    'ds.cyber.sub':          'Foundations, Red Team, Blue Team &amp; Cloud/Purple',
    'ds.active':             'Active',
    'ds.cta':                'View Track →',
    'ql.os':                 '↓ Open Source &amp; E-Book PDF (ID / EN)',
    'ql.clients':            'Clients &amp; Partners',

    // ── Section dividers ──
    'div.aif':               'Foundations — start here',
    'div.ai.spec':           'Choose a specialization track',
    'div.ai.lm':             'Language &amp; Text Track',
    'div.ai.cv':             'Image &amp; Vision Track',
    'div.ai.orch':           'Orchestration — cross-track',
    'div.ai.prod':           'Production &amp; Ops — cross-track',
    'div.cs.tree':           'Cybersecurity Track — Foundations to Specialization',
    'div.cs.spec':           'Choose a security specialization track',
    'div.cs.rt':             'Red Team &amp; Offensive Track',
    'div.cs.bt':             'Blue Team &amp; Defensive Track',
    'div.cs.pc':             'Purple Team &amp; Cloud/DevSecOps — cross-track',
    'div.os':                'Open Source — building in public',
    'div.clients':           'Clients &amp; Partners — trusted to share knowledge',
    'card.open':             'Open →',

    // ── AI curriculum cards (counts synced with index.html) ──
    'aif.label':             'Curriculum 00',
    'aif.title':             'AI Fundamentals from Zero',
    'aif.desc':              'Start from zero with no technical background required. Learn AI, Machine Learning, Deep Learning, CNN, RNN/LSTM, and Transformers — complete with interactive visualizations so you truly understand, not just memorize.',
    'aif.pill.phase':        '6 phases',
    'aif.pill.topic':        '38 topics',
    'aif.pill.week':         '~6 weeks',
    'aif.pill.viz':          '26+ visualizations',

    'lm.label':              'Curriculum 01',
    'lm.label.mob':          'Curriculum 01 · Language &amp; Text Track',
    'lm.desc':               'From classical NLP to modern LLMs. Learn how language models work from the inside: tokenization, embeddings, neural networks, Transformers, pre-training, RLHF, and scaling laws.',
    'lm.pill.phase':         '6 phases',
    'lm.pill.topic':         '37 topics',
    'lm.pill.week':          '~10 weeks',
    'lm.pill.code':          '25+ code samples',

    'cv.label':              'Curriculum 01',
    'cv.label.mob':          'Curriculum 01 · Image &amp; Vision Track',
    'cv.desc':               'From pixels to production vision models. CNNs, object detection, segmentation, ViT, CLIP, and diffusion models — with two specialist tracks: Vision Systems and Generative CV.',
    'cv.pill.phase':         '6 phases',
    'cv.pill.topic':         '32 topics',
    'cv.pill.week':          '~15 weeks',
    'cv.pill.viz':           '20+ visualizations',

    'aa.label':              'Curriculum 02',
    'aa.desc':               'Build agents that orchestrate language, vision, and multimodal models. From harness &amp; tool calling to multi-agent systems, memory, observability, and production deployment — across domains.',
    'aa.pill.phase':         '6 phases',
    'aa.pill.topic':         '47 topics',
    'aa.pill.week':          '~16 weeks',
    'aa.pill.code':          '30+ code samples',

    'mlops.label':           'Curriculum 03',
    'mlops.desc':            'Training pipelines, experiment tracking, model registries, serving infrastructure, drift monitoring, and CI/CD for ML systems. Applies to both language and vision models.',
    'mlops.pill.phase':      '5 phases',
    'mlops.pill.topic':      '29 topics',
    'mlops.pill.week':       '~10 weeks',

    // ── Cybersecurity curriculum cards ──
    'csf.label':             'CS 00 · Foundations',
    'csf.badge':             'Required for All Tracks',
    'csf.desc':              'Complete foundation before specializing: ethics &amp; legality (UU PDP &amp; ITE), PTES, safe lab isolation, 55+ tools catalog, Linux &amp; Windows internals, Active Directory Fundamentals, process memory, networking/CIDR/Wireshark, HTTP/JWT/OAuth 2.0, through TLS 1.3, PKI, Argon2id &amp; Post-Quantum Crypto.',
    'csf.pill.phase':        '5 phases',
    'csf.pill.topic':        '24 topics',
    'csf.pill.week':         '~8 weeks',
    'csf.pill.viz':          '17+ visualizations',

    'rt.label.mob':          'CS 01 · Red Team &amp; Offensive Track',
    'rt.desc':               'From OSINT, Domain→IP mapping &amp; Nmap 7.99 to Web/API/GraphQL/LLM exploitation, Internal Recon &amp; Scanning, Linux &amp; Windows Privilege Escalation, Active Directory, Kerberos, ADCS, Ligolo-ng multi-hop pivoting, C2 beaconing, OPSEC/Telemetry Awareness, CVSS v4.0 &amp; professional pentest reporting.',
    'rt.pill.phase':         '6 phases',
    'rt.pill.topic':         '35 topics',
    'rt.pill.week':          '~15 weeks',
    'rt.pill.viz':           '23+ visualizations',

    'bt.label.mob':          'CS 01 · Blue Team &amp; Defensive Track',
    'bt.desc':               'Zero Trust, WAF/EDR, SIEM architecture (SPL/KQL/EQL), Detection-as-Code (Sigma, Suricata 8, Zeek 9, YARA), Threat Hunting, dedicated Honeypot &amp; Deception phase (VLAN 99, Canarytokens), plus IR/DFIR Volatility 3 &amp; UU PDP compliance.',
    'bt.pill.phase':         '6 phases',
    'bt.pill.topic':         '30 topics',
    'bt.pill.week':          '~14 weeks',
    'bt.pill.viz':           '16+ visualizations',

    'pc.label':              'CS 02 · Cross-Track',
    'pc.desc':               'Unite offense &amp; defense across modern stacks: AWS/Azure/GCP IAM, Kubernetes/Falco eBPF, CI/CD &amp; SLSA/Cosign, Shift-Left SAST/DAST/ASVS, production AI/RAG/MCP security, Atomic Red Team, FAIR risk, GRC (NIST CSF 2.0 / ISO 27001 / UU PDP), and Master Glossary A–Z.',
    'pc.pill.phase':         '5 phases',
    'pc.pill.topic':         '24 topics',
    'pc.pill.week':          '~10 weeks',
    'pc.pill.viz':           '12+ visualizations',

    'ebook.callout':         '<strong style="color:var(--text);">Need a concise offline edition?</strong> Download the free public PDF e-book <em class="lc-blue-soft">Practical Cybersecurity Guide A–Z</em> (ID 83p &amp; EN 79p).',
    'ebook.callout.btn':     'View &amp; Download PDF ↓',

    // ── Open source & E-book section ──
    'os.label':              'Open Source Project',
    'os.github':             'View on GitHub →',
    'os.oc.desc':            '<em style="color:var(--text2);font-style:italic;">Playful by Design. Powerful by Nature.</em> — a lightweight, secure, self-improving multi-role agent framework for autonomous task execution. Enables language models to observe, reason, and interact with computers, apps, and the web to complete real tasks.',
    'os.avl.desc':           'A visual laboratory for observing what AI agents actually do — LLM prompts/responses, tool-call approvals, hybrid RAG retrieval, semantic caching, and per-turn evaluation, all live on one screen via a radial "Agent Loop Progress" graph and full-width sequence diagram.',

    'ebook.license':         'Free Public · SIL OFL 1.1',
    'ebook.title':           'Practical Cybersecurity Guide A–Z <span style="font-family:\'IBM Plex Mono\',monospace;font-size:11px;color:var(--text3);font-weight:400;">· ID &amp; EN</span>',
    'ebook.desc':            'Enterprise cybersecurity cheat sheet &amp; practical handbook from A to Z for beginners to practitioners — covering Red Team, Blue Team, Web &amp; API Security, Active Directory, AI/LLM, Cloud/CI-CD, SOC/SIEM, and Cyber Deception. Available in Indonesian &amp; English editions.',
    'ebook.pill1':           '8 Parts · 30 Modules',
    'ebook.pill2':           '13 Vector Diagrams',
    'ebook.pill3':           '50+ Tools (Dec 2026)',
    'ebook.read.id':         'Read Online — ID (83p)',
    'ebook.dl.id':           'Download PDF',
    'ebook.dl.note':         'Per-language download counts are recorded automatically &amp; read-only by GitHub Releases for the Download PDF buttons (not Read Online) — GitHub API updates in ~1–2 minutes.',

    // ── Human Initiative card (landing) ──
    'hi.card.label':         'Corporate Training',
    'hi.card.desc':          'Principal Tech Sage delivered <em style="color:var(--text2);font-style:italic;">Agentic AI</em> training for the Human Initiative team — spanning online and onsite sessions, from agentic loop fundamentals to hands-on agent system building.',
    'hi.card.cta':           'Read full story →',

    // ── Author bar, CTA & footer ──
    'builtby.label':         'Author &amp; Collaborators',
    'builtby.names':         'Hasbi (Author) · Faiz, Usamah, Mushlih &amp; Naufal (Reviewers)',
    'cta.kicker':            'Collaboration',
    'cta.h2':                'Bring <em class="cta-em" style="font-style:italic;background:linear-gradient(90deg,#58b4ff 0%,#9cdcfe 30%,#4ec9b0 55%,#d2a8ff 80%,#58b4ff 100%);background-size:200% auto;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:shimmer-slide 4s linear infinite;">AI &amp; Security literacy</em> to your organization',
    'cta.desc':              'From short seminars to intensive cohorts — we help your teams deeply understand AI, engineering, and cybersecurity beyond the hype. Structured curriculum-based material delivered by practitioners building real production and security systems.',
    'cta.btn':               'Contact Us',
    'cta.feat1':             'Seminars &amp; Workshops',
    'cta.feat2':             'Intensive Classes',
    'cta.feat3':             'Content Collaboration',
    'footer.copy':           '© 2026 Principal Tech Sage',
    'footer.team':           'Team',
    'footer.about':          'About',
    'footer.collab':         'Collaborate',

    // ── Curriculum navigation ──
    'nav.prev':              '← Previous',
    'nav.next':              'Next →',
    'nav.home':              '← Home',
    'nav.start':             'Start',
    'nav.phase-start':       'Start Phase',
    'nav.topic':             'Topic',
    'nav.done':              'Done!',
    'nav.back-all':          'Back to All Topics',

    // ── Glossary (#glossary) ──
    'gl.badge':              'Reference',
    'gl.h1':                 '<em>Agentic AI</em> Glossary',
    'gl.desc':               'Key technical terms used across this guide, with concise definitions and their practical context in agent engineering.',
    'gl.col.term':           'Term',
    'gl.col.desc':           'Definition',
    'gl.agent':              'A system combining an LLM with tools and an execution loop — able to take repeated actions until a task is finished. Distinct from a chatbot that only answers one turn.',
    'gl.loop':               'Iterative execution pattern: LLM reason → tool call → observe result → repeat. This loop separates agents from one-shot LLM calls.',
    'gl.attention':          'Transformer mechanism allowing every token to "attend" to other tokens inside the context window. Core foundation of LLM reasoning.',
    'gl.asyncio':            'Python framework for concurrent programming without multi-threading. Essential when agents call multiple tools in parallel using <code>async/await</code> and <code>asyncio.gather()</code>.',
    'gl.bpe':                'Tokenization algorithm splitting text into subword units (e.g., "tokenization" → ["token", "ization"]). Non-English text often splits into more tokens, affecting context usage and cost.',
    'gl.backpressure':       'Flow-control signal telling upstream callers to slow down when downstream systems are saturated. Prevents agents from overloading tools or databases.',
    'gl.context':            'The LLM\'s "working memory" — all text (system prompt, history, tool results) visible in a single inference pass. Frontier models commonly support 128K to 1M+ tokens.',
    'gl.cot':                'Prompting technique encouraging a model to reason step by step before producing its final answer. Boosts accuracy on multi-step problems.',
    'gl.checkpoint':         'Persisting agent state to durable storage so execution can resume cleanly after crashes or restarts.',
    'gl.embedding':          'High-dimensional numeric vector representation of text. Semantically similar texts map close together — powering semantic search and RAG.',
    'gl.emergent':           'Capabilities that appear at large model scale without explicit programming — reasoning, analogy, and code synthesis.',
    'gl.fanout':             'Work distribution pattern: Fan-out splits one task across parallel subagents; Fan-in gathers and merges their results.',
    'gl.stopreason':         'Signal indicating why generation stopped. Anthropic uses <code>stop_reason</code> (<code>end_turn</code>, <code>tool_use</code>, <code>max_tokens</code>), while OpenAI Chat Completions uses <code>finish_reason</code> (<code>stop</code>, <code>tool_calls</code>, <code>length</code>).',
    'gl.guardrails':         'Safety layers constraining agent behavior — input validation, output filtering, tool allowlists, and human-in-the-loop gates for irreversible actions.',
    'gl.hallucination':      'When an LLM produces plausible-sounding but incorrect output. Mitigated via tool grounding against real data and verification checks.',
    'gl.harness':            'Non-LLM orchestration code surrounding the model: routing tool calls, injecting results, managing history, checking stop conditions, and handling errors.',
    'gl.hnsw':               'Hierarchical Navigable Small World — an approximate nearest neighbor search algorithm. Very fast, with tunable recall trade-offs.',
    'gl.hitl':               'Pattern where an agent pauses and requests explicit human approval before executing irreversible or high-risk actions.',
    'gl.kvcache':            'Key-Value Cache storing computed attention key/value tensors. Prompt caching leverages this so repeated prefixes are not recomputed.',
    'gl.mcp':                'Open standard protocol (originally created by Anthropic) connecting LLMs to tools and data sources over <code>stdio</code> or <code>Streamable HTTP</code> (superseding legacy HTTP+SSE).',
    'gl.multiagent':         'Architecture where multiple specialized agents collaborate. An orchestrator delegates focused subtasks to worker subagents.',
    'gl.orchestrator':       'High-level agent responsible for planning, delegating subtasks, and synthesizing outputs from subagents.',
    'gl.promptinj':          'Attack where untrusted external content injects instructions that hijack agent behavior. Must be mitigated in production.',
    'gl.rag':                'Combines vector retrieval with LLM generation: query → semantic search → retrieve → inject context → generate.',
    'gl.react':              'Reasoning + Acting — alternating thought and action steps so decision-making stays transparent and debuggable.',
    'gl.temp':               'Parameter controlling output randomness via sampling distribution. Note: some newer frontier models (e.g., Claude 5.x series) deprecate classic sampling parameters — always follow provider docs.',
    'gl.token':              'Smallest unit processed by an LLM. Context limits, latency, and API costs are all measured in tokens.',
    'gl.toolcall':           'Mechanism where an LLM emits a structured request to invoke an external function. The harness executes it and returns the output.',
    'gl.vectordb':           'Database optimized for storing and querying embedding vectors. Examples: Chroma, Qdrant, pgvector.',
    'gl.note':               'This glossary is continuously updated.',

    // ── About page ──
    'about.back':            '← Principal Tech Sage',
    'about.tag':             'Author &amp; Maintainer',
    'about.role':            'Software Engineer at VyPr AI · Agentic Security &amp; Backend Systems',
    'about.section.about':   'About',
    'about.section.focus':   'Focus Areas',
    'about.section.site':    'About This Site',
    'about.bio':             'Hasbi is a <strong>Software Engineer at VyPr AI</strong> building <strong>autonomous agentic cybersecurity</strong> systems for continuous penetration testing, attack-path mapping, and automated vulnerability validation. He also specializes in scalable backend engineering, microservices architecture, <strong>Retrieval-Augmented Generation (RAG)</strong>, and production multi-agent orchestration. As the primary author and maintainer of Principal Tech Sage, he shares deep engineering notes so AI, software, and cybersecurity practitioners truly understand systems from the inside out.',
    'about.focus.security':  'Agentic Cybersecurity',
    'about.focus.security.d':'Autonomous security agents, continuous pentesting, vulnerability validation',
    'about.focus.systems':   'Scalable Backend',
    'about.focus.systems.d': 'Microservices, distributed architecture, high-throughput backend',
    'about.focus.agents':    'AI Agents &amp; Orchestration',
    'about.focus.agents.d':  'Multi-agent loops, tool calling, sandboxing, workflow automation',
    'about.focus.rag':       'RAG &amp; Applied AI',
    'about.focus.rag.d':     'Retrieval-augmented generation, semantic search, production LLM pipelines',
    'about.site.body':       '<a href="/" style="color:var(--accent);text-decoration:none;">Principal Tech Sage</a> is authored and maintained by Muhammad Hasbi Ashshiddieqy with cross-domain technical reviewers — spanning 9 curricula (<strong style="color:var(--text);">AI Fundamentals</strong>, <strong style="color:var(--text);">Language Model</strong>, <strong style="color:var(--text);">Computer Vision</strong>, <strong style="color:var(--text);">Agentic AI</strong>, <strong style="color:var(--text);">MLOps</strong>, and 4 Cybersecurity tracks: <strong style="color:var(--text);">Foundations</strong>, <strong style="color:var(--text);">Red Team</strong>, <strong style="color:var(--text);">Blue Team &amp; Cyber Deception</strong>, and <strong style="color:var(--text);">Cloud/DevSecOps &amp; Purple Team</strong>), open-source projects (<strong style="color:var(--text);">OpenClawn</strong> &amp; <strong style="color:var(--text);">AgentVizLab</strong>), and the free <strong style="color:var(--text);">Practical Cybersecurity Guide A–Z</strong> (ID &amp; EN).',
    'about.copy':            '© 2026 Muhammad Hasbi Ashshiddieqy',

    // ── Team page ──
    'team.back':             '← Principal Tech Sage',
    'team.tag':              'Author, Reviewers &amp; Collaborators',
    'team.h1':               'Written by <em>practitioners</em>,<br>reviewed across disciplines',
    'team.desc':             'This open knowledge hub is authored and maintained by Hasbi with domain-specific technical review — while on real-world engineering and training projects, we collaborate together as one team.',
    'team.sec.author':       'Author &amp; Maintainer',
    'team.sec.reviewers':    'Technical Reviewers &amp; Project Collaborators',
    'team.sec.reviewers.sub':'Reviewers validate technical accuracy within their respective domains and collaborate directly on engineering projects and corporate workshops.',
    'team.hasbi.badge':      'Author &amp; Maintainer',
    'team.hasbi.domain':     'AI · Backend · Cybersecurity',
    'team.hasbi.role':       'Software Engineer at VyPr AI · Agentic Security &amp; Backend Systems',
    'team.hasbi.bio':        'Building autonomous agentic cybersecurity systems for continuous pentesting and vulnerability validation at VyPr AI, alongside scalable backend and production AI systems. Primary author and maintainer of all curricula, interactive visualizations, and e-books on this platform.',
    'team.faiz.badge':       'AI &amp; ML Reviewer · Project Collaborator',
    'team.faiz.role':        'AI Researcher · PhD Candidate at KAIST',
    'team.faiz.bio':         'Advancing AI through research, experimentation, and academic collaboration at one of Asia\'s leading AI institutions. Reviews technical accuracy across AI/ML tracks and collaborates on projects and workshops.',
    'team.usamah.badge':     'AI &amp; ML Reviewer · Project Collaborator',
    'team.usamah.role':      'AI Engineer · ML Systems Builder',
    'team.usamah.bio':       'Experienced in AI/ML engineering, computer vision, LLM systems, and deploying AI solutions from research to production. Reviews technical accuracy across AI/ML tracks and collaborates on projects and workshops.',
    'team.mushlih.badge':    'Cybersecurity Reviewer',
    'team.mushlih.role':     'Cyber Security Consultant · Penetration Tester',
    'team.mushlih.bio':      'Cybersecurity consultant and penetration tester experienced in web application, mobile, and infrastructure security assessments, and founder of Pentester.ID. Reviews technical accuracy and hands-on depth across the Cybersecurity tracks.',
    'team.naufal.badge':     'Cybersecurity Reviewer',
    'team.naufal.role':      'Software Engineer at VyPr AI · Agentic Security &amp; Pentesting',
    'team.naufal.bio':       'Co-building autonomous agentic cybersecurity systems at VyPr AI while focusing on penetration testing, application security, and internal network assessments. Reviews technical accuracy and operational realism across the Cybersecurity tracks.',
    'team.copy':             '© 2026 Principal Tech Sage',
    'team.footer.back':      '← Principal Tech Sage',

    // ── Human Initiative page ──
    'hi.tag':                'Case Study — Clients &amp; Partners',
    'hi.h1':                 'Equipping the <em>Human Initiative</em> team<br>with Agentic AI',
    'hi.desc':               'Principal Tech Sage delivered an Agentic AI training program for the Human Initiative team — from agentic loop fundamentals to hands-on agent system building, across both online classes and an onsite workshop.',
    'hi.pill1':              'Agentic AI Training',
    'hi.pill2':              'Online + Onsite',
    'hi.pill3':              'Hands-on Workshop',
    'hi.pill4':              'August 2026',
    'hi.about.lbl':          'About Human Initiative',
    'hi.about.p1':           'Human Initiative is a humanitarian organization focused on philanthropy and empowerment with the mission "Goodness for Dignity." Their programs span national and cross-border operations, backed by teams continually strengthening capabilities across disciplines including technology.',
    'hi.about.p2':           'To build internal fluency in modern AI — especially agentic systems being adopted across industries — Human Initiative partnered with Principal Tech Sage for tailored technical training.',
    'hi.prog.lbl':           'Training Program',
    'hi.prog.li1':           '<strong style="color:var(--text);">Online class</strong> — introduction to agentic AI: agentic loops, tool calling, and how LLMs take iterative actions to complete tasks, led directly by the Principal Tech Sage team.',
    'hi.prog.li2':           '<strong style="color:var(--text);">Onsite workshop</strong> — hands-on session at the Human Initiative office exploring concrete model/tool request-response flows and building practical agent workflows.',
    'hi.prog.li3':           '<strong style="color:var(--text);">Instructors</strong> — Muhammad Hasbi Ashshiddieqy, Faiz Ghifari Haznitrama, and Usamah Jundi from Principal Tech Sage.',
    'hi.doc.lbl':            'Documentation',
    'hi.cap1':               'Online class — agentic AI core session',
    'hi.cap2':               'Online class — follow-up session with HI participants',
    'hi.cap3':               'Onsite workshop — hands-on agent &amp; tool-call flow',
    'hi.cap4':               'Onsite — with the Human Initiative team',
    'hi.cta.h2':             'Want to bring <em class="cs-cta-em" style="font-style:italic;color:#58b4ff;">AI &amp; Security literacy</em> to your organization too?',
    'hi.cta.desc':           'We help teams and organizations understand AI and cybersecurity deeply — from short seminars to hands-on workshops like our program with Human Initiative.',
    'hi.cta.btn':            'Contact Us',
    // ── Search & Progress Tracker ──
    'search.btn':            'Search',
    'search.placeholder':    'Search topics, concepts, tools, or glossary terms...',
    'search.empty':          'No matching results. Try another keyword.',
    'search.hint':           '↑↓ navigate · Enter open · Esc close',
    'progress.mark':         'Mark Complete',
    'progress.done':         'Completed ✓',
    'progress.label':        'Learning Progress',
    'progress.reset':        'Reset',
    'progress.reset.confirm':'Clear all saved learning progress?',
  }
};

// ── State (localStorage persisted) ────────────────────────────────────────────
var currentLang = 'id';
var currentTheme = 'dark';
try {
  var savedLang = localStorage.getItem('ptw-lang');
  if (savedLang === 'id' || savedLang === 'en') currentLang = savedLang;
  var savedTheme = localStorage.getItem('pts-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') currentTheme = savedTheme;
} catch (e) {}

// Apply theme immediately so no flash occurs
function applyTheme(theme) {
  currentTheme = theme === 'light' ? 'light' : 'dark';
  if (currentTheme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  var btn = document.getElementById('theme-toggle');
  if (btn) {
    var nextLabel = currentTheme === 'light'
      ? (currentLang === 'en' ? 'Switch to Dark Mode' : 'Ganti ke Mode Gelap')
      : (currentLang === 'en' ? 'Switch to Light Mode' : 'Ganti ke Mode Terang');
    btn.setAttribute('aria-label', nextLabel);
    btn.setAttribute('title', nextLabel);
  }
}

function toggleTheme() {
  var next = currentTheme === 'light' ? 'dark' : 'light';
  try { localStorage.setItem('pts-theme', next); } catch (e) {}
  applyTheme(next);
}

// Translate a key
function t(key) {
  var dict = I18N[currentLang] || I18N.id;
  return dict[key] !== undefined ? dict[key] : (I18N.id[key] !== undefined ? I18N.id[key] : key);
}

// Apply all data-i18n attributes in DOM
function applyI18n() {
  document.querySelectorAll('[data-i18n]').forEach(function(el) {
    var key = el.getAttribute('data-i18n');
    var val = t(key);
    if (val !== undefined) el.innerHTML = val;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(function(el) {
    var key = el.getAttribute('data-i18n-placeholder');
    var val = t(key);
    if (val !== undefined) el.setAttribute('placeholder', val);
  });
  if (typeof updateProgressUI === 'function') updateProgressUI();
  document.documentElement.lang = currentLang;
  var btnId = document.querySelector('#lang-toggle [data-lang-id]');
  var btnEn = document.querySelector('#lang-toggle [data-lang-en]');
  if (btnId) {
    btnId.classList.toggle('active', currentLang === 'id');
    btnId.setAttribute('aria-pressed', currentLang === 'id' ? 'true' : 'false');
  }
  if (btnEn) {
    btnEn.classList.toggle('active', currentLang === 'en');
    btnEn.setAttribute('aria-pressed', currentLang === 'en' ? 'true' : 'false');
  }
  applyTheme(currentTheme);
  if (typeof activeCurriculum !== 'undefined' && activeCurriculum && typeof renderSidebar === 'function') {
    renderSidebar(activeCurriculum);
    var hs = document.getElementById('header-sub');
    if (hs && typeof getCurricLabel === 'function') hs.textContent = getCurricLabel(activeCurriculum);
  }
}

// Explicit language setter — reloads current curriculum fragment cleanly when inside a topic
function setLang(lang) {
  var target = lang === 'en' ? 'en' : 'id';
  if (target === currentLang) return;
  currentLang = target;
  try { localStorage.setItem('ptw-lang', currentLang); } catch (e) {}
  if (typeof activeCurriculum !== 'undefined' && activeCurriculum) {
    window.location.reload();
    return;
  }
  applyI18n();
}

function toggleLang() {
  setLang(currentLang === 'id' ? 'en' : 'id');
}

// Init theme right away before DOMContentLoaded
applyTheme(currentTheme);

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', applyI18n);
} else {
  applyI18n();
}
