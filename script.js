// ── State kurikulum aktif ─────────────────────────────────────────────────────
var activeCurriculum = null; // 'agentic-ai' | 'language-model'

// ── Canvas HiDPI helper ───────────────────────────────────────────────────────
function fixCanvasDPI(canvas, logicalW, logicalH) {
  var dpr = window.devicePixelRatio || 1;
  canvas.width = logicalW * dpr;
  canvas.height = logicalH * dpr;
  canvas.style.width = '100%';
  canvas.style.maxWidth = logicalW + 'px';
  canvas.style.height = 'auto';
  canvas.style.aspectRatio = logicalW + ' / ' + logicalH;
  canvas._lw = logicalW;
  canvas._lh = logicalH;
  var ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx: ctx, W: logicalW, H: logicalH };
}

// Keep all canvases inside an active topic crisp and aspect-ratio locked on any viewport
function syncResponsiveCanvases(root) {
  if (!root) return;
  var dpr = window.devicePixelRatio || 1;
  root.querySelectorAll('canvas').forEach(function(c) {
    // Skip hidden canvases (e.g. inactive tabs) so we never lock maxWidth from clientWidth=0
    if (c.offsetParent === null) return;
    if (!c.width || !c.height) return;
    if (!c._lw && !c._logicalW && c.width === 300 && c.height === 150 && !c.getAttribute('width')) return;
    var lw = c._lw || c._logicalW || Math.round(c.width / dpr);
    var lh = c._lh || c._logicalH || Math.round(c.height / dpr);
    if (!lw || !lh || lw < 80 || lh < 60) return;
    c.style.width = '100%';
    c.style.maxWidth = Math.round(lw) + 'px';
    c.style.height = 'auto';
    c.style.aspectRatio = lw + ' / ' + lh;
  });
}
window.syncResponsiveCanvases = syncResponsiveCanvases;

// ── Lazy-load (Agentic AI) ────────────────────────────────────────────────────
var FASE_FILES = {
  'i0':'topics/agentic-ai/fase0.html', 'i1':'topics/agentic-ai/fase1.html', 'i2':'topics/agentic-ai/fase2.html',
  'i3':'topics/agentic-ai/fase3.html', 'i4':'topics/agentic-ai/fase4.html', 'i5':'topics/agentic-ai/fase5.html'
};
var FASE_CONTAINERS = {
  'i0':'fase0-container','i1':'fase1-container','i2':'fase2-container',
  'i3':'fase3-container','i4':'fase4-container','i5':'fase5-container'
};

// ── Lazy-load (MLOps) ────────────────────────────────────────────────────────
var MLOPS_FASE_FILES = {
  'mlopsi1':'topics/mlops/fase1.html', 'mlopsi2':'topics/mlops/fase2.html',
  'mlopsi3':'topics/mlops/fase3.html', 'mlopsi4':'topics/mlops/fase4.html',
  'mlopsi5':'topics/mlops/fase5.html'
};
var MLOPS_FASE_CONTAINERS = {
  'mlopsi1':'mlopsfase1-container','mlopsi2':'mlopsfase2-container','mlopsi3':'mlopsfase3-container',
  'mlopsi4':'mlopsfase4-container','mlopsi5':'mlopsfase5-container'
};

// ── Lazy-load (AI Fundamentals) ──────────────────────────────────────────────
var AIF_FASE_FILES = {
  'aif0':'topics/ai-fundamentals/fase0.html', 'aif1':'topics/ai-fundamentals/fase1.html',
  'aif2':'topics/ai-fundamentals/fase2.html', 'aif3':'topics/ai-fundamentals/fase3.html',
  'aif4':'topics/ai-fundamentals/fase4.html', 'aif5':'topics/ai-fundamentals/fase5.html'
};
var AIF_FASE_CONTAINERS = {
  'aif0':'aiffase0-container','aif1':'aiffase1-container','aif2':'aiffase2-container',
  'aif3':'aiffase3-container','aif4':'aiffase4-container','aif5':'aiffase5-container'
};

// ── Lazy-load (Computer Vision) ──────────────────────────────────────────────
var CV_FASE_FILES = {
  'cvi0':'topics/computer-vision/fase0.html', 'cvi1':'topics/computer-vision/fase1.html',
  'cvi2':'topics/computer-vision/fase2.html', 'cvi3':'topics/computer-vision/fase3.html',
  'cvi4a':'topics/computer-vision/fase4a.html', 'cvi4b':'topics/computer-vision/fase4b.html',
  'cvi5':'topics/computer-vision/fase5.html'
};
var CV_FASE_CONTAINERS = {
  'cvi0':'cvfase0-container','cvi1':'cvfase1-container','cvi2':'cvfase2-container',
  'cvi3':'cvfase3-container','cvi4a':'cvfase4a-container','cvi4b':'cvfase4b-container',
  'cvi5':'cvfase5-container'
};

// ── Lazy-load (Language Model) ────────────────────────────────────────────────
var LM_FASE_FILES = {
  'lmi1':'topics/language-model/fase1.html', 'lmi2':'topics/language-model/fase2.html',
  'lmi3':'topics/language-model/fase3.html', 'lmi4':'topics/language-model/fase4.html',
  'lmi5':'topics/language-model/fase5.html', 'lmi6':'topics/language-model/fase6.html'
};
var LM_FASE_CONTAINERS = {
  'lmi1':'lmfase1-container','lmi2':'lmfase2-container','lmi3':'lmfase3-container',
  'lmi4':'lmfase4-container','lmi5':'lmfase5-container','lmi6':'lmfase6-container'
};

// ── Lazy-load (Cybersecurity 4-Track Tree) ────────────────────────────────────
var CSF_FASE_FILES = {
  'csf0':'topics/cyber-foundations/fase0.html', 'csf1':'topics/cyber-foundations/fase1.html',
  'csf2':'topics/cyber-foundations/fase2.html', 'csf3':'topics/cyber-foundations/fase3.html',
  'csf4':'topics/cyber-foundations/fase4.html'
};
var CSF_FASE_CONTAINERS = {
  'csf0':'csffase0-container','csf1':'csffase1-container','csf2':'csffase2-container',
  'csf3':'csffase3-container','csf4':'csffase4-container'
};
var RT_FASE_FILES = {
  'rt1':'topics/red-team/fase1.html', 'rt2':'topics/red-team/fase2.html',
  'rt3':'topics/red-team/fase3.html', 'rt4':'topics/red-team/fase4.html',
  'rt5':'topics/red-team/fase5.html', 'rt6':'topics/red-team/fase6.html'
};
var RT_FASE_CONTAINERS = {
  'rt1':'rtfase1-container','rt2':'rtfase2-container','rt3':'rtfase3-container',
  'rt4':'rtfase4-container','rt5':'rtfase5-container','rt6':'rtfase6-container'
};
var BT_FASE_FILES = {
  'bt1':'topics/blue-team/fase1.html', 'bt2':'topics/blue-team/fase2.html',
  'bt3':'topics/blue-team/fase3.html', 'bt4':'topics/blue-team/fase4.html',
  'bt5':'topics/blue-team/fase5.html', 'bt6':'topics/blue-team/fase6.html'
};
var BT_FASE_CONTAINERS = {
  'bt1':'btfase1-container','bt2':'btfase2-container','bt3':'btfase3-container',
  'bt4':'btfase4-container','bt5':'btfase5-container','bt6':'btfase6-container'
};
var PC_FASE_FILES = {
  'pc1':'topics/purple-cloud/fase1.html', 'pc2':'topics/purple-cloud/fase2.html',
  'pc3':'topics/purple-cloud/fase3.html', 'pc4':'topics/purple-cloud/fase4.html',
  'pc5':'topics/purple-cloud/fase5.html'
};
var PC_FASE_CONTAINERS = {
  'pc1':'pcfase1-container','pc2':'pcfase2-container','pc3':'pcfase3-container',
  'pc4':'pcfase4-container','pc5':'pcfase5-container'
};
var CS_ALL_FILES = Object.assign({}, CSF_FASE_FILES, RT_FASE_FILES, BT_FASE_FILES, PC_FASE_FILES);
var CS_ALL_CONTAINERS = Object.assign({}, CSF_FASE_CONTAINERS, RT_FASE_CONTAINERS, BT_FASE_CONTAINERS, PC_FASE_CONTAINERS);

var loadedFases = {};

function loadFase(faseId) {
  if (loadedFases[faseId]) return loadedFases[faseId];
  var file = AIF_FASE_FILES[faseId] || MLOPS_FASE_FILES[faseId] || LM_FASE_FILES[faseId] || CV_FASE_FILES[faseId] || CS_ALL_FILES[faseId] || FASE_FILES[faseId];
  var containerId = AIF_FASE_CONTAINERS[faseId] || MLOPS_FASE_CONTAINERS[faseId] || LM_FASE_CONTAINERS[faseId] || CV_FASE_CONTAINERS[faseId] || CS_ALL_CONTAINERS[faseId] || FASE_CONTAINERS[faseId];
  if (!file || !containerId) return Promise.resolve();
  var container = document.getElementById(containerId);
  if (!container) return Promise.resolve();
  var fetchUrl = (typeof currentLang !== 'undefined' && currentLang === 'en') ? file.replace(/^topics\//, 'topics-en/') : file;
  var bustedUrl = fetchUrl + '?v=20261226a';
  loadedFases[faseId] = fetch(bustedUrl, { cache: 'no-cache' })
    .then(function(r){
      if (!r.ok && fetchUrl !== file) return fetch(file + '?v=20261226a', { cache: 'no-cache' });
      return r;
    })
    .then(function(r){ return r.text(); })
    .then(function(html){
      var scripts = [];
      var cleaned = html.replace(/<script\b[^>]*>([\s\S]*?)<\/script>/gi, function(_, code) {
        scripts.push(code);
        return '';
      });
      container.innerHTML = cleaned;
      injectNavBars();
      if (typeof updateProgressUI === 'function') updateProgressUI();
      setTimeout(function() {
        scripts.forEach(function(code) {
          var s = document.createElement('script');
          s.textContent = code;
          document.body.appendChild(s);
          document.body.removeChild(s);
        });
      }, 0);
    })
    .catch(function(err) {
      console.error('Gagal load fase:', file, err);
    });
  return loadedFases[faseId];
}

// ── Sidebar toggle ────────────────────────────────────────────────────────────
function toggleSB(){
  var s=document.getElementById('sidebar'),o=document.getElementById('overlay'),l=document.getElementById('layout');
  if(window.innerWidth<=768){
    s.classList.toggle('open');o.classList.toggle('open');
  } else {
    var isCollapsed=s.classList.toggle('collapsed');
    l.classList.toggle('layout--no-sidebar',isCollapsed);
  }
}

// ── Bilingual curriculum label helpers ────────────────────────────────────────
var EN_CURRIC_LABELS = {
  'ai-fundamentals': 'AI Fundamentals from Zero',
  'language-model': 'Language Model Fundamentals',
  'computer-vision': 'Computer Vision Mastery',
  'agentic-ai': 'Agentic AI Mastery',
  'mlops': 'MLOps & Model Deployment',
  'cyber-foundations': 'Cybersecurity Foundations',
  'red-team': 'Red Team & Offensive Pentesting',
  'blue-team': 'Blue Team, SOC & Cyber Deception',
  'purple-cloud': 'Cloud, DevSecOps & Purple Team Mastery'
};
var EN_PHASE_TITLES = {
  'aif0':'Phase 0 — AI Introduction','aif1':'Phase 1 — Classical ML','aif2':'Phase 2 — Neural Networks','aif3':'Phase 3 — CNN','aif4':'Phase 4 — RNN & LSTM','aif5':'Phase 5 — Transformer & LLM',
  'i0':'Phase 0 — Quick Start','i1':'Phase 1 — LLM Foundations','i2':'Phase 2 — Architecture','i3':'Phase 3 — Multi-Agent','i4':'Phase 4 — Production','i5':'Phase 5 — Build Agent',
  'mlopsi1':'Phase 1 — ML Pipeline','mlopsi2':'Phase 2 — Model Serving','mlopsi3':'Phase 3 — Infrastructure','mlopsi4':'Phase 4 — Monitoring','mlopsi5':'Phase 5 — CI/CD & Checklist',
  'cvi0':'Phase 0 — Intro to CV','cvi1':'Phase 1 — Image Processing','cvi2':'Phase 2 — Deep Learning CV','cvi3':'Phase 3 — Detection & Segmentation','cvi4a':'Phase 4A — Vision Systems','cvi4b':'Phase 4B — Generative CV','cvi5':'Phase 5 — Production',
  'lmi1':'Phase 1 — Classical NLP','lmi2':'Phase 2 — Neural Networks','lmi3':'Phase 3 — Transformer','lmi4':'Phase 4 — LLM','lmi5':'Phase 5 — Scaling & Production','lmi6':'Phase 6 — Generative AI in Practice',
  'csf0':'Phase 0 — Orientation &amp; Methodology','csf1':'Phase 1 — OS, AD, Memory &amp; Zones','csf2':'Phase 2 — Networking &amp; Packets','csf3':'Phase 3 — Web, HTTP &amp; Identity','csf4':'Phase 4 — Cryptography, TLS &amp; PQC',
  'rt1':'Phase 1 — Recon &amp; Triage','rt2':'Phase 2 — Web Exploitation','rt3':'Phase 3 — API, Logic &amp; AI Red','rt4':'Phase 4 — Internal &amp; PrivEsc','rt5':'Phase 5 — AD, Kerberos &amp; C2','rt6':'Phase 6 — Chaining &amp; Reporting',
  'bt1':'Phase 1 — Zero Trust &amp; Hardening','bt2':'Phase 2 — Telemetry &amp; SIEM','bt3':'Phase 3 — Detection Engineering','bt4':'Phase 4 — Hunting &amp; Malware','bt5':'Phase 5 — Honeypot &amp; Deception','bt6':'Phase 6 — IR &amp; DFIR Forensics',
  'pc1':'Phase 1 — Cloud Security &amp; IAM','pc2':'Phase 2 — Container &amp; K8s','pc3':'Phase 3 — CI/CD &amp; Supply Chain','pc4':'Phase 4 — AppSec, ASVS &amp; AI','pc5':'Phase 5 — Purple Team &amp; GRC'
};
var EN_TOPIC_LABELS = {
  // AI Fundamentals
  'aif0a':'0.1 What is AI?','aif0b':'0.2 AI vs ML vs Deep Learning','aif0c':'0.3 How Machines Learn','aif0d':'0.4 Three Types of Learning','aif0m':'0.5 Intuitive Math for ML','aif0g':'Phase 0 Glossary','aif0q':'Phase 0 Mini Quiz',
  'aif1a':'1.1 Linear Regression','aif1b':'1.2 Logistic Regression','aif1c':'1.3 Decision Tree','aif1d':'1.4 Random Forest','aif1e':'1.5 SVM','aif1f':'1.6 K-Means Clustering','aif1g':'1.7 Evaluation & Confusion Matrix',
  'aif2a':'2.1 Artificial Neuron','aif2b':'2.2 Activation Functions','aif2c':'2.3 Backpropagation','aif2d':'2.4 Interactive ANN','aif2f':'2.5 NN Training Issues','aif2e':'Experiment Playground',
  'aif3a':'3.1 Convolution & Filters','aif3b':'3.2 Feature Maps','aif3c':'3.3 Pooling','aif3d':'3.4 CNN Architectures','aif3e':'3.5 Transfer Learning',
  'aif4a':'4.1 RNN & Vanishing Gradient','aif4b':'4.2 LSTM Memory Cell','aif4d':'4.3 GRU — Gated Recurrent Unit','aif4c':'4.4 Seq2Seq & Applications','aif4e':'4.5 Attention vs Without Attention',
  'aif5a':'5.1 Attention Mechanism','aif5b':'5.2 Transformer Architecture','aif5c':'5.3 LLM & Pre-training','aif5f':'5.4 Tokenization','aif5g':'5.5 Temperature & Sampling','aif5d':'5.6 Modern Model Landscape','aif5e':'5.7 Where to Go From Here','aif5e1':'AI Ethics & Limitations',
  // Agentic AI
  's0a':'0.1 First Agent in 5 Minutes',
  's1a':'1.1 LLM as Reasoning Engine','s1b':'1.2 Agent vs Chatbot vs Pipeline','s1c':'1.3 ReAct, CoT & ToT Patterns','s1d':'1.4 Tool Calling Fundamentals','s1e':'1.5 Autonomy Spectrum','s1f':'1.6 KV Cache & Prompt Caching','s1g':'1.7 Token Counting & Context Budget','s1h':'1.8 System Prompt Engineering','s1i':'1.9 Prompt Injection & Adversarial Input',
  's2a':'2.1 Agent Harness & Orchestration Loop','s2b':'2.2 Memory Systems','s2c':'2.3 Tool Registry & Schema Design','s2d':'2.4 Context Management','s2e':'2.5 Planning & Task Decomposition','s2f':'2.6 Structured Output & Robust Parsing','s2g':'2.7 RAG & Semantic Retrieval','s2h':'2.8 Agent Checkpointing & Resume','s2i':'2.9 Streaming Response Handling','s2j':'2.10 Session & Conversation Management',
  's3a':'3.1 Orchestrator-Subagent Pattern','s3b':'3.2 Parallelism & Fan-Out/Fan-In','s3c':'3.3 MCP — Model Context Protocol','s3d':'3.4 Agent Design Patterns','s3e':'3.5 Communication & State Sharing','s3f':'3.6 Agent Handoff & Trust Boundary','s3g':'3.7 Agent-to-Agent Protocol & Negotiation',
  's4a':'4.1 Error Handling & Retry Strategies','s4b':'4.2 Observability & Distributed Tracing','s4c':'4.3 Latency & Cost Optimization','s4d':'4.4 Safety & Guardrails','s4e':'4.5 Testing & Evals Framework','s4f':'4.6 Rate Limiting & Backpressure','s4g':'4.7 Deployment Patterns','s4h':'4.8 Context Engineering','s4i':'4.9 Agent Evaluation Taxonomy','s4j':'4.10 Production Checklist','s4k':'4.11 CI/CD & Prompt Versioning',
  's5a':'5.1 Inside OpenClaw Architecture','s5b':'5.2 Computer Use Agent','s5c':'5.3 Coding Agent Architecture','s5d':'5.4 Framework Landscape 2026','s5f':'5.5 Voice & Multimodal Agent','s5g':'5.6 VLM as Reasoning Engine','s5h':'5.7 Multimodal Tool Calling','s5i':'5.8 Vision Pipeline Orchestration','s5e':'5.9 Agent Engineer Skills Checklist',
  // MLOps
  'mlops1z':'1.0 Data Quality & Validation','mlops1a':'1.1 Why MLOps?','mlops1b':'1.2 Data Versioning (DVC)','mlops1c':'1.3 Experiment Tracking (MLflow)','mlops1d':'1.4 Model Registry','mlops1e':'1.5 Pipeline Orchestration',
  'mlops2a':'2.1 Serving Fundamentals','mlops2b':'2.2 FastAPI for ML','mlops2c':'2.3 Triton Inference Server','mlops2d':'2.4 Model Optimization','mlops2e':'2.5 Serving Patterns','mlops2f':'2.6 LLMOps Serving & Observability',
  'mlops3a':'3.1 Docker for ML','mlops3b':'3.2 Kubernetes for ML','mlops3c':'3.3 Ray Distributed','mlops3d':'3.4 Feature Store','mlops3e':'3.5 Cloud ML Platforms',
  'mlops4a':'4.1 ML Monitoring Fundamentals','mlops4b':'4.2 Evidently AI','mlops4c':'4.3 Prometheus & Grafana','mlops4d':'4.4 Alerting & Incident Response','mlops4e':'4.5 Retraining Triggers','mlops4f':'4.6 A/B Testing for ML','mlops4g':'4.7 Feedback Loops',
  'mlops5a':'5.1 CI/CD for ML','mlops5b':'5.2 Model Testing Strategies','mlops5c':'5.3 Deployment Strategies','mlops5d':'5.4 Cost Optimization','mlops5e':'5.5 MLOps Maturity & Checklist',
  // Computer Vision
  'cv0a':'0.1 Intro to Computer Vision',
  'cv1a':'1.1 Image Representation & Pixels','cv1b':'1.2 Classical Filters & Convolution','cv1c':'1.3 Edge Detection','cv1d':'1.4 Geometric Transformations','cv1e':'1.5 Color Spaces & Histograms',
  'cv2a':'2.1 CNN for Vision','cv2b':'2.2 Transfer Learning & Fine-tuning','cv2c':'2.3 Vision Transformer (ViT)','cv2d':'2.4 Data Augmentation','cv2e':'2.5 Loss Functions for Vision','cv2f':'2.6 Model Evaluation & Metrics',
  'cv3a':'3.1 Object Detection Fundamentals','cv3b':'3.2 YOLO Family','cv3c':'3.3 Semantic Segmentation','cv3d':'3.4 Instance Segmentation (Mask R-CNN)','cv3e':'3.5 Keypoint & Pose Estimation',
  'cv4aa':'4A.1 Model Optimization & Pruning','cv4ab':'4A.2 Quantization & TensorRT','cv4ac':'4A.3 ONNX & Cross-platform Deployment','cv4ad':'4A.4 Edge Deployment (Jetson, RPi)','cv4ae':'4A.5 Real-time Vision Pipeline',
  'cv4ba':'4B.1 CLIP & Vision-Language Models','cv4bb':'4B.2 Diffusion Models Fundamentals','cv4bc':'4B.3 Stable Diffusion & Fine-tuning','cv4bd':'4B.4 Image Editing & Inpainting','cv4be':'4B.5 Video Generation & Temporal Models',
  'cv5a':'5.1 End-to-end CV System Design','cv5b':'5.2 Serving Vision Models (Triton)','cv5c':'5.3 Monitoring & Drift Detection','cv5d':'5.4 Annotation & Active Learning','cv5e':'5.5 CV Engineer Checklist',
  // Language Model
  'lm1a':'1.1 Classical NLP','lm1b':'1.2 Text Representation','lm1c':'1.3 Word Embeddings','lm1d':'1.4 Classical Language Modeling','lm1e':'1.5 Subword Tokenization','lm1f':'1.6 NLP Evaluation',
  'lm2a':'2.1 Neural Network Foundations','lm2b':'2.2 CNN for Text','lm2c':'2.3 RNN & Vanishing Gradient','lm2d':'2.4 LSTM & GRU','lm2e':'2.5 Seq2Seq & Encoder-Decoder','lm2f':'2.6 Regularization & Training',
  'lm3a':'3.1 Attention Mechanism','lm3b':'3.2 Self-Attention','lm3c':'3.3 Multi-Head & Positional Encoding','lm3d':'3.4 Transformer Architecture','lm3e':'3.5 Transformer Variants',
  'lm4z':'4.0 Data Curation for Pre-training','lm4a':'4.1 LLM Pre-training','lm4b':'4.2 BERT — Encoder LLM','lm4c':'4.3 GPT — Decoder LLM','lm4d':'4.4 Fine-tuning Strategies','lm4e':'4.5 RLHF & Alignment','lm4f':'4.6 LLM Evaluation','lm4g':'4.7 Reasoning Models, RLVR & GRPO',
  'lm5a':'5.1 Scaling Laws','lm5b':'5.2 Mixture of Experts','lm5c':'5.3 Inference Optimization','lm5d':'5.4 Multimodal LLM','lm5e':'5.5 Choosing the Right LLM','lm5f':'5.6 Distributed Training',
  'lm6a':'6.1 Prompt Engineering','lm6b':'6.2 RAG','lm6c':'6.3 Function Calling','lm6d':'6.4 LLM Application Dev','lm6e':'6.5 Guardrails & Eval','lm6f':'6.6 LLM in Production',
  // Cybersecurity Foundations
  'csf0a':'0.1 Ethics, Legality & Scope','csf0b':'0.2 Pentest Methodology (7 PTES Phases)','csf0c':'0.3 Safe Practice Lab Setup','csf0d':'0.4 Master Tools & Versions Catalog (55+)',
  'csf1a':'1.1 Linux Internals, Capabilities & Auditd','csf1b':'1.2 Windows Internals, SAM/LSASS & Sysmon','csf1f':'1.3 Active Directory Fundamentals','csf1c':'1.4 Process Memory, ELF/PE, ASLR & DEP','csf1d':'1.5 Security Scripting (Bash/PS/Python)','csf1e':'1.6 Enterprise Network Zones (DMZ/VLAN)','csf1g':'1.7 Reverse Engineering & Binary Triage',
  'csf2a':'2.1 OSI L1–L7 & Attack Map','csf2b':'2.2 TCP/IP, UDP & CIDR Subnetting','csf2c':'2.3 DNS, DNSSEC, ARP, DHCP & BGP','csf2d':'2.4 Wireshark 5.0.1 & tcpdump Deep-Dive',
  'csf3a':'3.1 HTTP/1.1/2/3 & Security Headers','csf3b':'3.2 Cookies & Stateful vs Stateless Sessions','csf3c':'3.3 JWT Internals & Signature Attacks','csf3d':'3.4 OAuth 2.0, OIDC, PKCE & SAML SSO','csf3e':'3.5 REST, GraphQL, gRPC & WebSocket',
  'csf4a':'4.1 Symmetric, Asymmetric & AEAD Crypto','csf4b':'4.2 Hashing, KDF, Argon2id & Passwords','csf4c':'4.3 TLS 1.3 Handshake, PKI & mTLS','csf4d':'4.4 HSM/TPM, Passkeys & Post-Quantum',
  // Red Team
  'rt1a':'1.1 Passive OSINT & ASM','rt1b':'1.2 Nmap 7.99, Masscan & NSE','rt1c':'1.3 Subdomain, Web & API Discovery','rt1d':'1.4 Nuclei 3.2+ Custom Templates','rt1e':'1.5 Risk Triage (CVSS/EPSS/KEV)','rt1f':'1.6 Initial Access & Phishing Simulation',
  'rt2a':'2.1 Intercepting Proxy Mastery','rt2b':'2.2 SQLi Deep-Dive & Defense','rt2c':'2.3 SSRF, CMDi, SSTI & Deserialization','rt2d':'2.4 XSS, CSP Bypass, CSRF & CORS','rt2e':'2.5 Request Smuggling, Upload & LFI',
  'rt3a':'3.1 Access Control, IDOR/BOLA & BFLA','rt3b':'3.2 Race Conditions (TOCTOU) & Logic','rt3c':'3.3 OWASP API Top 10:2023','rt3d':'3.4 GraphQL, gRPC & WebSocket','rt3e':'3.5 AI/LLM & Agentic Red Teaming','rt3f':'3.6 Mobile Application Security (MASVS)',
  'rt4z':'4.0 Internal Network Recon & Scoped Scanning','rt4a':'4.1 Internal Network & NTLM Relay','rt4b':'4.2 Password Auditing & Hashcat','rt4c':'4.3 Exploitation & Safe Shells','rt4d':'4.4 Linux Privilege Escalation','rt4e':'4.5 Windows Privilege Escalation',
  'rt5a':'5.1 AD Enumeration & BloodHound','rt5b':'5.2 Kerberos Exploitation Deep-Dive','rt5c':'5.3 ADCS ESC1–ESC8 & Tier-0','rt5d':'5.4 Pivoting & Tunneling (Ligolo-ng)','rt5e':'5.5 C2 Architecture & Beaconing','rt5f':'5.6 OPSEC, Detection Surface & Telemetry','rt5g':'5.7 Cloud & Hybrid Identity Attack Paths',
  'rt6a':'6.1 Attack Chaining & Kill Chain','rt6b':'6.2 Post-Exploit, Impact & Cleanup','rt6c':'6.3 CVSS v4.0 Scoring & Impact','rt6d':'6.4 Executive & Technical Reporting','rt6e':'6.5 Retesting & Patch Verification',
  // Blue Team
  'bt1a':'1.1 Defense-in-Depth & Zero Trust','bt1b':'1.2 Network Segmentation, NGFW & IPS','bt1c':'1.3 WAF, OWASP CRS & DDoS Defense','bt1d':'1.4 Endpoint Hardening, CIS & EDR','bt1e':'1.5 Identity Defense, FIDO2 & PAM',
  'bt2a':'2.1 Security Telemetry Map','bt2b':'2.2 Log Pipelines, ECS/OCSF & Integrity','bt2c':'2.3 SIEM Architecture & Sizing','bt2d':'2.4 Multi-SIEM Query Lab (SPL/KQL/EQL)','bt2e':'2.5 SOC Operations Tier 1–3 & SOAR',
  'bt3a':'3.1 Detection-as-Code & Pyramid of Pain','bt3b':'3.2 Sigma Rule Engineering','bt3c':'3.3 Suricata 8, Zeek 9 & JA4+','bt3d':'3.4 YARA 4.x Authoring','bt3e':'3.5 Alert Triage, MISP & Noise Reduction',
  'bt4a':'4.1 Proactive Threat Hunting (PEAK)','bt4b':'4.2 MITRE ATT&CK Coverage Heatmap','bt4c':'4.3 Static Malware Triage & Entropy','bt4d':'4.4 Dynamic Malware Sandboxing','bt4e':'4.5 CTI, Diamond Model & STIX/TAXII',
  'bt5a':'5.1 Cyber Deception & MITRE Engage','bt5b':'5.2 Honeypots (Cowrie/Dionaea/T-Pot)','bt5c':'5.3 VLAN 99 Isolation & Golden Rules','bt5d':'5.4 Honeytokens & AD Decoys','bt5e':'5.5 Telemetry & Auto-Block Pipeline',
  'bt6a':'6.1 IR PICERL & NIST SP 800-61r3','bt6b':'6.2 Containment & Eradication Playbooks','bt6c':'6.3 Memory Forensics (Volatility 3)','bt6d':'6.4 Disk & Timeline Forensics (Plaso)','bt6e':'6.5 Chain of Custody & UU PDP 3×24h',
  // Purple & Cloud
  'pc1a':'1.1 Cloud Shared Responsibility','pc1b':'1.2 Cloud IAM Evaluation & Escalation','pc1c':'1.3 VPC, PrivateLink & IMDSv2','pc1d':'1.4 KMS, Storage Hardening & Secrets','pc1e':'1.5 CSPM, CDR & Terraform/Checkov',
  'pc2a':'2.1 Container Internals & Seccomp','pc2b':'2.2 Distroless, Trivy 0.77 & Signing','pc2c':'2.3 K8s RBAC, PSS & OPA/Kyverno','pc2d':'2.4 NetworkPolicy, mTLS & Falco eBPF',
  'pc3a':'3.1 OWASP CI/CD Top 10 & PPE','pc3b':'3.2 Gitleaks & Short-Lived OIDC','pc3c':'3.3 SCA & Dependency Confusion','pc3d':'3.4 SBOM, SLSA 0–3 & Cosign','pc3e':'3.5 Hardening Actions & Runners',
  'pc4a':'4.1 Secure SDLC & Shift-Left Gates','pc4b':'4.2 Threat Modeling (STRIDE/PASTA)','pc4c':'4.3 SAST (Semgrep) & DAST (ZAP)','pc4d':'4.4 OWASP ASVS & Secure Coding','pc4e':'4.5 Securing AI, RAG & MCP Systems',
  'pc5a':'5.1 Purple Team Methodology','pc5b':'5.2 Atomic Red Team & Caldera','pc5c':'5.3 Security Metrics & FAIR Risk','pc5d':'5.4 GRC (NIST CSF 2.0/ISO/UU PDP)','pc5e':'5.5 Master Glossary A–Z (50+)'
};
var EN_PAGE_LABELS = {
  'home':'Home','fi0':'Phase 0 — Quick Start','fi1':'Phase 1 — Foundations','fi2':'Phase 2 — Architecture','fi3':'Phase 3 — Multi-Agent','fi4':'Phase 4 — Production','fi5':'Phase 5 — Build Agent',
  'aifhome':'AI Fundamentals Home','aifi0':'Phase 0 — AI Introduction','aifi1':'Phase 1 — Classical ML','aifi2':'Phase 2 — Neural Networks','aifi3':'Phase 3 — CNN','aifi4':'Phase 4 — RNN & LSTM','aifi5':'Phase 5 — Transformer & LLM',
  'mlopshome':'MLOps Home','mlopsfi1':'Phase 1 — ML Pipeline','mlopsfi2':'Phase 2 — Model Serving','mlopsfi3':'Phase 3 — Infrastructure','mlopsfi4':'Phase 4 — Monitoring','mlopsfi5':'Phase 5 — CI/CD & Checklist',
  'cvhome':'CV Home','cvfi0':'Phase 0 — Intro to CV','cvfi1':'Phase 1 — Image Processing','cvfi2':'Phase 2 — Deep Learning CV','cvfi3':'Phase 3 — Detection & Segmentation','cvfi4a':'Phase 4A — Vision Systems','cvfi4b':'Phase 4B — Generative CV','cvfi5':'Phase 5 — Production',
  'lmhome':'LM Home','lmfi1':'Phase 1 — Classical NLP','lmfi2':'Phase 2 — Neural Networks','lmfi3':'Phase 3 — Transformer','lmfi4':'Phase 4 — LLM','lmfi5':'Phase 5 — Scaling & Production','lmfi6':'Phase 6 — Generative AI in Practice',
  'csfhome':'Foundations Home','csffi0':'Phase 0 — Orientation & Methodology','csffi1':'Phase 1 — OS, Memory & Architecture','csffi2':'Phase 2 — Networking & Packets','csffi3':'Phase 3 — Web, HTTP & Identity','csffi4':'Phase 4 — Cryptography, TLS & PQC',
  'rthome':'Red Team Home','rtfi1':'Phase 1 — Recon & Vulnerability Triage','rtfi2':'Phase 2 — Web Exploitation','rtfi3':'Phase 3 — API, Logic & AI Red Team','rtfi4':'Phase 4 — Internal Network & PrivEsc','rtfi5':'Phase 5 — AD, Kerberos & C2','rtfi6':'Phase 6 — Chaining, CVSS & Reporting',
  'bthome':'Blue Team Home','btfi1':'Phase 1 — Zero Trust & Hardening','btfi2':'Phase 2 — Telemetry, SIEM & SOC','btfi3':'Phase 3 — Detection Engineering','btfi4':'Phase 4 — Threat Hunting & Malware','btfi5':'Phase 5 — Honeypot & Deception','btfi6':'Phase 6 — Incident Response & DFIR',
  'pchome':'Purple & Cloud Home','pcfi1':'Phase 1 — Cloud Security & IAM','pcfi2':'Phase 2 — Container & Kubernetes','pcfi3':'Phase 3 — CI/CD & Supply Chain','pcfi4':'Phase 4 — AppSec, ASVS & AI Sec','pcfi5':'Phase 5 — Purple Team, GRC & Glossary'
};
function isEnLang() {
  return typeof currentLang !== 'undefined' && currentLang === 'en';
}
function getCurricLabel(id) {
  if (isEnLang() && EN_CURRIC_LABELS[id]) return EN_CURRIC_LABELS[id];
  var ct = (typeof CS_TRACKS !== 'undefined') ? CS_TRACKS[id] : null;
  if (ct) return ct.title;
  if (id === 'language-model') return 'Language Model Fundamentals';
  if (id === 'mlops') return 'MLOps & Model Deployment';
  if (id === 'ai-fundamentals') return 'AI Fundamentals dari Nol';
  if (id === 'computer-vision') return 'Computer Vision Mastery';
  return 'Agentic AI Mastery';
}
window.getCurricLabel = getCurricLabel;

// ── Curriculum open/close ─────────────────────────────────────────────────────
function openCurriculum(id) {
  var ct = (typeof CS_TRACKS !== 'undefined') ? CS_TRACKS[id] : null;
  enterCurriculum(id, getCurricLabel(id));
  var firstFase = ct ? ct.firstFase
    : id === 'language-model' ? 'lmi1' : id === 'mlops' ? 'mlopsi1' : id === 'ai-fundamentals' ? 'aif0' : id === 'computer-vision' ? 'cvi0' : 'i0';
  var startPage = ct ? ct.startPage
    : id === 'language-model' ? 'lmfi1' : id === 'mlops' ? 'mlopsfi1' : id === 'ai-fundamentals' ? 'aifi0' : id === 'computer-vision' ? 'cvfi0' : 'fi0';
  loadFase(firstFase).then(function(){ goToPage(startPage); });
}

function selectDomain(domain, skipHash) {
  var d = (domain === 'cyber') ? 'cyber' : 'ai';
  var tabAi = document.getElementById('tab-ai');
  var tabCyber = document.getElementById('tab-cyber');
  var panelAi = document.getElementById('panel-ai');
  var panelCyber = document.getElementById('panel-cyber');
  if (tabAi) { tabAi.classList.toggle('active', d === 'ai'); tabAi.setAttribute('aria-selected', d === 'ai' ? 'true' : 'false'); }
  if (tabCyber) { tabCyber.classList.toggle('active', d === 'cyber'); tabCyber.setAttribute('aria-selected', d === 'cyber' ? 'true' : 'false'); }
  if (panelAi) panelAi.classList.toggle('domain-panel--active', d === 'ai');
  if (panelCyber) panelCyber.classList.toggle('domain-panel--active', d === 'cyber');
  try { sessionStorage.setItem('pts_active_domain', d); } catch (e) {}
  if (!skipHash) history.replaceState(null, '', d === 'cyber' ? '#track-cyber' : '#track-ai');
}
window.selectDomain = selectDomain;

function showLanding() {
  var prevCurric = activeCurriculum;
  activeCurriculum = null;
  var sb = document.getElementById('sidebar');
  var ov = document.getElementById('overlay');
  // Sembunyikan sidebar & overlay sekaligus
  sb.classList.remove('open');
  sb.classList.add('sidebar--hidden');
  ov.classList.remove('open');
  if (typeof updateProgressUI === 'function') setTimeout(updateProgressUI, 0);
  ov.style.display = 'none';
  hideAll();
  document.getElementById('landing').classList.add('landing--active');
  document.getElementById('layout').classList.add('layout--no-sidebar');
  document.getElementById('header-sub').innerHTML = (typeof t === 'function' ? t('header.sub') : 'Open Knowledge — AI, Engineering &amp; Cybersecurity');
  if (prevCurric && typeof CS_TRACKS !== 'undefined' && CS_TRACKS[prevCurric]) selectDomain('cyber', true);
  else if (prevCurric) selectDomain('ai', true);
  history.replaceState(null,'','#');
  document.querySelector('.main').scrollTo({top:0});
  document.querySelectorAll('.cs').forEach(function(s){ s.style.display='none'; });
  var ham = document.querySelector('.ham');
  if (ham) ham.classList.remove('ham--visible');
}

// ── Sidebar dinamis ───────────────────────────────────────────────────────────
function renderSidebar(curriculum) {
  var sc = document.getElementById('sidebar-content');
  if (curriculum === 'ai-fundamentals') {
    sc.innerHTML = [
      '<div class="sidebar-topic-label">'+(isEnLang() ? EN_CURRIC_LABELS['ai-fundamentals'] : 'AI Fundamentals dari Nol')+'</div>',
      sbPhase('aif0','Fase 0 — Pengenalan AI','aifi0',[
        ['aif0a','0.1 Apa itu AI?'],
        ['aif0b','0.2 AI vs ML vs Deep Learning'],
        ['aif0c','0.3 Cara Mesin Belajar'],
        ['aif0d','0.4 Tiga Jenis Pembelajaran'],
        ['aif0m','0.5 Fondasi Matematika Intuitif'],
        ['aif0g','Glosarium Fase 0'],
        ['aif0q','Mini Kuis Fase 0']
      ]),
      sbPhase('aif1','Fase 1 — ML Klasik','aifi1',[
        ['aif1a','1.1 Linear Regression'],
        ['aif1b','1.2 Logistic Regression'],
        ['aif1c','1.3 Decision Tree'],
        ['aif1d','1.4 Random Forest'],
        ['aif1e','1.5 SVM'],
        ['aif1f','1.6 K-Means Clustering'],
        ['aif1g','1.7 Evaluasi & Confusion Matrix']
      ]),
      sbPhase('aif2','Fase 2 — Neural Networks','aifi2',[
        ['aif2a','2.1 Neuron Tiruan'],
        ['aif2b','2.2 Activation Functions'],
        ['aif2c','2.3 Backpropagation'],
        ['aif2d','2.4 ANN Interaktif'],
        ['aif2f','2.5 Masalah Training NN'],
        ['aif2e','Playground Eksperimen']
      ]),
      sbPhase('aif3','Fase 3 — CNN','aifi3',[
        ['aif3a','3.1 Konvolusi & Filter'],
        ['aif3b','3.2 Feature Maps'],
        ['aif3c','3.3 Pooling'],
        ['aif3d','3.4 Arsitektur CNN'],
        ['aif3e','3.5 Transfer Learning']
      ]),
      sbPhase('aif4','Fase 4 — RNN & LSTM','aifi4',[
        ['aif4a','4.1 RNN & Vanishing Gradient'],
        ['aif4b','4.2 LSTM Memory Cell'],
        ['aif4d','4.3 GRU — Gated Recurrent Unit'],
        ['aif4c','4.4 Seq2Seq & Aplikasi'],
        ['aif4e','4.5 Attention vs Tanpa Attention']
      ]),
      sbPhase('aif5','Fase 5 — Transformer & LLM','aifi5',[
        ['aif5a','5.1 Attention Mechanism'],
        ['aif5b','5.2 Arsitektur Transformer'],
        ['aif5c','5.3 LLM & Pre-training'],
        ['aif5f','5.4 Tokenisasi'],
        ['aif5g','5.5 Temperature & Sampling'],
        ['aif5d','5.6 Peta Model Modern'],
        ['aif5e','5.7 Dari Sini, Ke Mana?'],
        ['aif5e1','Etika & Limitasi AI']
      ])
    ].join('');
  } else if (curriculum === 'agentic-ai') {
    sc.innerHTML = [
      '<div class="sidebar-topic-label">Agentic AI Mastery</div>',
      sbPhase('i0','Fase 0 — Mulai Cepat','fi0',[
        ['s0a','0.1 Agent Pertama']
      ]),
      sbPhase('i1','Fase 1 — Fondasi LLM','fi1',[
        ['s1a','1.1 LLM sebagai Reasoning Engine'],
        ['s1b','1.2 Agent vs Chatbot vs Pipeline'],
        ['s1c','1.3 ReAct, CoT & ToT'],
        ['s1d','1.4 Tool Calling Fundamentals'],
        ['s1e','1.5 Autonomy Spectrum'],
        ['s1f','1.6 KV Cache & Prompt Caching'],
        ['s1g','1.7 Token Counting & Context Budget'],
        ['s1h','1.8 System Prompt Engineering'],
        ['s1i','1.9 Prompt Injection']
      ]),
      sbPhase('i2','Fase 2 — Architecture','fi2',[
        ['s2a','2.1 Agent Harness & Loop'],
        ['s2b','2.2 Memory Systems'],
        ['s2c','2.3 Tool Registry & Schema'],
        ['s2d','2.4 Context Management'],
        ['s2e','2.5 Planning & Decomposition'],
        ['s2f','2.6 Structured Output'],
        ['s2g','2.7 RAG & Semantic Retrieval'],
        ['s2h','2.8 Checkpointing & Resume'],
        ['s2i','2.9 Streaming'],
        ['s2j','2.10 Session Management']
      ]),
      sbPhase('i3','Fase 3 — Multi-Agent','fi3',[
        ['s3a','3.1 Orchestrator-Subagent'],
        ['s3b','3.2 Parallelism & Fan-Out'],
        ['s3c','3.3 MCP'],
        ['s3d','3.4 Design Patterns'],
        ['s3e','3.5 Komunikasi & State'],
        ['s3f','3.6 Agent Handoff'],
        ['s3g','3.7 Agent-to-Agent Protocol']
      ]),
      sbPhase('i4','Fase 4 — Production','fi4',[
        ['s4a','4.1 Error Handling & Retry'],
        ['s4b','4.2 Observability & Tracing'],
        ['s4c','4.3 Latency & Cost'],
        ['s4d','4.4 Safety & Guardrails'],
        ['s4e','4.5 Testing & Evals'],
        ['s4f','4.6 Rate Limiting'],
        ['s4g','4.7 Deployment Patterns'],
        ['s4h','4.8 Context Engineering'],
        ['s4i','4.9 Evaluation Taxonomy'],
        ['s4j','4.10 Production Checklist'],
        ['s4k','4.11 CI/CD & Prompt Versioning']
      ]),
      sbPhase('i5','Fase 5 — Build Agent','fi5',[
        ['s5a','5.1 Bedah OpenClaw'],
        ['s5b','5.2 Computer Use Agent'],
        ['s5c','5.3 Coding Agent'],
        ['s5d','5.4 Framework Landscape 2026'],
        ['s5f','5.5 Voice & Multimodal'],
        ['s5g','5.6 VLM Reasoning Engine'],
        ['s5h','5.7 Multimodal Tool Calling'],
        ['s5i','5.8 Vision Pipeline Orchestration'],
        ['s5e','5.9 Checklist Keahlian']
      ]),
      sbGlossary()
    ].join('');
  } else if (curriculum === 'mlops') {
    sc.innerHTML = [
      '<div class="sidebar-topic-label">MLOps & Model Deployment</div>',
      sbPhase('mlopsi1','Fase 1 — ML Pipeline','mlopsfi1',[
        ['mlops1z','1.0 Data Quality & Validation'],
        ['mlops1a','1.1 Kenapa MLOps?'],
        ['mlops1b','1.2 Data Versioning (DVC)'],
        ['mlops1c','1.3 Experiment Tracking (MLflow)'],
        ['mlops1d','1.4 Model Registry'],
        ['mlops1e','1.5 Pipeline Orchestration']
      ]),
      sbPhase('mlopsi2','Fase 2 — Model Serving','mlopsfi2',[
        ['mlops2a','2.1 Serving Fundamentals'],
        ['mlops2b','2.2 FastAPI untuk ML'],
        ['mlops2c','2.3 Triton Inference Server'],
        ['mlops2d','2.4 Model Optimization'],
        ['mlops2e','2.5 Serving Patterns'],
        ['mlops2f','2.6 LLMOps Serving & Observability']
      ]),
      sbPhase('mlopsi3','Fase 3 — Infrastructure','mlopsfi3',[
        ['mlops3a','3.1 Docker untuk ML'],
        ['mlops3b','3.2 Kubernetes untuk ML'],
        ['mlops3c','3.3 Ray Distributed'],
        ['mlops3d','3.4 Feature Store'],
        ['mlops3e','3.5 Cloud ML Platforms']
      ]),
      sbPhase('mlopsi4','Fase 4 — Monitoring','mlopsfi4',[
        ['mlops4a','4.1 ML Monitoring Fundamentals'],
        ['mlops4b','4.2 Evidently AI'],
        ['mlops4c','4.3 Prometheus & Grafana'],
        ['mlops4d','4.4 Alerting & Incident Response'],
        ['mlops4e','4.5 Retraining Triggers'],
        ['mlops4f','4.6 A/B Testing untuk ML'],
        ['mlops4g','4.7 Feedback Loops']
      ]),
      sbPhase('mlopsi5','Fase 5 — CI/CD & Checklist','mlopsfi5',[
        ['mlops5a','5.1 CI/CD untuk ML'],
        ['mlops5b','5.2 Model Testing Strategies'],
        ['mlops5c','5.3 Deployment Strategies'],
        ['mlops5d','5.4 Cost Optimization'],
        ['mlops5e','5.5 MLOps Maturity & Checklist']
      ])
    ].join('');
  } else if (curriculum === 'computer-vision') {
    sc.innerHTML = [
      '<div class="sidebar-topic-label">Computer Vision Mastery</div>',
      sbPhase('cvi0','Fase 0 — Pengenalan CV','cvfi0',[
        ['cv0a','0.1 Pengenalan Computer Vision']
      ]),
      sbPhase('cvi1','Fase 1 — Image Processing','cvfi1',[
        ['cv1a','1.1 Representasi Gambar & Piksel'],
        ['cv1b','1.2 Filter & Konvolusi Klasik'],
        ['cv1c','1.3 Edge Detection'],
        ['cv1d','1.4 Transformasi Geometris'],
        ['cv1e','1.5 Color Spaces & Histograms']
      ]),
      sbPhase('cvi2','Fase 2 — Deep Learning CV','cvfi2',[
        ['cv2a','2.1 CNN untuk Vision'],
        ['cv2b','2.2 Transfer Learning'],
        ['cv2c','2.3 Vision Transformer (ViT)'],
        ['cv2d','2.4 Data Augmentation'],
        ['cv2e','2.5 Loss Functions'],
        ['cv2f','2.6 Model Evaluation']
      ]),
      sbPhase('cvi3','Fase 3 — Detection & Segmentation','cvfi3',[
        ['cv3a','3.1 Object Detection Fundamentals'],
        ['cv3b','3.2 YOLO Family'],
        ['cv3c','3.3 Semantic Segmentation'],
        ['cv3d','3.4 Instance Segmentation'],
        ['cv3e','3.5 Keypoint & Pose Estimation']
      ]),
      sbPhase('cvi4a','Fase 4A — Vision Systems','cvfi4a',[
        ['cv4aa','4A.1 Model Optimization'],
        ['cv4ab','4A.2 Quantization & TensorRT'],
        ['cv4ac','4A.3 ONNX Deployment'],
        ['cv4ad','4A.4 Edge Deployment'],
        ['cv4ae','4A.5 Real-time Pipeline']
      ]),
      sbPhase('cvi4b','Fase 4B — Generative CV','cvfi4b',[
        ['cv4ba','4B.1 CLIP & VLM'],
        ['cv4bb','4B.2 Diffusion Models'],
        ['cv4bc','4B.3 Stable Diffusion'],
        ['cv4bd','4B.4 Image Editing'],
        ['cv4be','4B.5 Video Generation']
      ]),
      sbPhase('cvi5','Fase 5 — Production','cvfi5',[
        ['cv5a','5.1 CV System Design'],
        ['cv5b','5.2 Serving Vision Models'],
        ['cv5c','5.3 Monitoring & Drift'],
        ['cv5d','5.4 Anotasi & Active Learning'],
        ['cv5e','5.5 Checklist CV Engineer']
      ])
    ].join('');
  } else if (typeof CS_TRACKS !== 'undefined' && CS_TRACKS[curriculum]) {
    var ctSb = CS_TRACKS[curriculum];
    sc.innerHTML = ['<div class="sidebar-topic-label">' + ctSb.sidebarTitle + '</div>']
      .concat(ctSb.sidebar.map(function(p){ return sbPhase(p[0], p[1], p[2], p[3]); }))
      .join('');
  } else {
    sc.innerHTML = [
      '<div class="sidebar-topic-label">Language Model Fundamentals</div>',
      sbPhase('lmi1','Fase 1 — NLP Klasik','lmfi1',[
        ['lm1a','1.1 NLP Klasik'],
        ['lm1b','1.2 Representasi Teks'],
        ['lm1c','1.3 Word Embeddings'],
        ['lm1d','1.4 Language Modeling Klasik'],
        ['lm1e','1.5 Subword Tokenization'],
        ['lm1f','1.6 Evaluasi NLP']
      ]),
      sbPhase('lmi2','Fase 2 — Neural Network','lmfi2',[
        ['lm2a','2.1 Fondasi Neural Network'],
        ['lm2b','2.2 CNN untuk Teks'],
        ['lm2c','2.3 RNN & Vanishing Gradient'],
        ['lm2d','2.4 LSTM & GRU'],
        ['lm2e','2.5 Seq2Seq & Encoder-Decoder'],
        ['lm2f','2.6 Regularisasi & Training']
      ]),
      sbPhase('lmi3','Fase 3 — Transformer','lmfi3',[
        ['lm3a','3.1 Attention Mechanism'],
        ['lm3b','3.2 Self-Attention'],
        ['lm3c','3.3 Multi-Head & Positional Encoding'],
        ['lm3d','3.4 Arsitektur Transformer'],
        ['lm3e','3.5 Varian Transformer']
      ]),
      sbPhase('lmi4','Fase 4 — LLM','lmfi4',[
        ['lm4z','4.0 Data Curation untuk Pre-training'],
        ['lm4a','4.1 Pre-training LLM'],
        ['lm4b','4.2 BERT — Encoder LLM'],
        ['lm4c','4.3 GPT — Decoder LLM'],
        ['lm4d','4.4 Fine-tuning Strategies'],
        ['lm4e','4.5 RLHF & Alignment'],
        ['lm4f','4.6 LLM Evaluation'],
        ['lm4g','4.7 Reasoning Models, RLVR & GRPO']
      ]),
      sbPhase('lmi5','Fase 5 — Scaling & Produksi','lmfi5',[
        ['lm5a','5.1 Scaling Laws'],
        ['lm5b','5.2 Mixture of Experts'],
        ['lm5c','5.3 Inference Optimization'],
        ['lm5d','5.4 Multimodal LLM'],
        ['lm5e','5.5 Memilih LLM yang Tepat'],
        ['lm5f','5.6 Distributed Training']
      ]),
      sbPhase('lmi6','Fase 6 — Generative AI in Practice','lmfi6',[
        ['lm6a','6.1 Prompt Engineering'],
        ['lm6b','6.2 RAG'],
        ['lm6c','6.3 Function Calling'],
        ['lm6d','6.4 LLM Application Dev'],
        ['lm6e','6.5 Guardrails & Eval'],
        ['lm6f','6.6 LLM in Production']
      ])
    ].join('');
  }
  // rebind accordion events
  document.querySelectorAll('.sph').forEach(function(h){
    h.onclick = function(){
      var items = document.getElementById(h.dataset.target);
      if (!items) return;
      var fi = h.dataset.fi;
      var wasOpen = items.classList.contains('open');
      document.querySelectorAll('.sits').forEach(function(i){i.classList.remove('open');});
      document.querySelectorAll('.sph').forEach(function(p){p.classList.remove('active');});
      if (!wasOpen){
        items.classList.add('open');
        h.classList.add('active');
        if (fi) loadFase(h.dataset.faseId).then(function(){ goToPage(fi); });
      }
    };
  });
  // rebind topic links
  document.querySelectorAll('.sit').forEach(function(a){
    a.addEventListener('click', function(e){
      e.preventDefault();
      var id = a.getAttribute('href').replace('#','');
      var allTopics = (typeof CS_TRACKS !== 'undefined' && CS_TRACKS[activeCurriculum]) ? CS_TRACKS[activeCurriculum].topics
        : activeCurriculum === 'language-model' ? LM_TOPICS : activeCurriculum === 'mlops' ? MLOPS_TOPICS : activeCurriculum === 'ai-fundamentals' ? AIF_TOPICS : activeCurriculum === 'computer-vision' ? CV_TOPICS : TOPICS;
      var idx = allTopics.indexOf(id);
      if (idx >= 0) goTo(idx);
      document.getElementById('sidebar').classList.remove('open');
      document.getElementById('overlay').classList.remove('open');
    });
  });
  if (typeof renderSidebarProgress === 'function') renderSidebarProgress(curriculum);
  if (typeof updateProgressUI === 'function') updateProgressUI();
}

function sbPhase(id, label, fi, items) {
  var faseId = id; // accordion id doubles as faseId key
  var useEn = isEnLang();
  var phaseLabel = (useEn && EN_PHASE_TITLES[id]) ? EN_PHASE_TITLES[id] : label;
  var links = items.map(function(it){
    var itemLabel = (useEn && EN_TOPIC_LABELS[it[0]]) ? EN_TOPIC_LABELS[it[0]] : it[1];
    return '<a class="sit" href="#'+it[0]+'">'+itemLabel+'</a>';
  }).join('');
  return '<div class="sph" data-target="'+id+'" data-fi="'+fi+'" data-fase-id="'+faseId+'">'
    +'<span>'+phaseLabel+'</span>'
    +'<svg class="arrow" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>'
    +'</div>'
    +'<div class="sits" id="'+id+'">'+links+'</div>';
}

function sbGlossary() {
  var glLabel = isEnLang() ? 'Glossary' : 'Glosarium';
  return '<div style="padding:4px 16px 2px;"><a class="sit" style="display:flex;align-items:center;gap:6px;padding:5px 0;font-size:11px;color:var(--text3);" href="#glossary" onclick="goToPage(\'glossary\');return false;"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>'+glLabel+'</a></div>';
}

// ── AI FUNDAMENTALS Topics ────────────────────────────────────────────────────
var AIF_TOPICS = [
  'aif0a','aif0b','aif0c','aif0d','aif0m','aif0g','aif0q',
  'aif1a','aif1b','aif1c','aif1d','aif1e','aif1f','aif1g',
  'aif2a','aif2b','aif2c','aif2d','aif2f','aif2e',
  'aif3a','aif3b','aif3c','aif3d','aif3e',
  'aif4a','aif4b','aif4d','aif4c','aif4e',
  'aif5a','aif5b','aif5c','aif5f','aif5g','aif5d','aif5e','aif5e1'
];
var AIF_TOPIC_LABELS = {
  'aif0a':'0.1 Apa itu AI?','aif0b':'0.2 AI vs ML vs Deep Learning','aif0c':'0.3 Cara Mesin Belajar','aif0d':'0.4 Tiga Jenis Pembelajaran','aif0m':'0.5 Fondasi Matematika Intuitif','aif0g':'Glosarium Fase 0','aif0q':'Mini Kuis Fase 0',
  'aif1a':'1.1 Linear Regression','aif1b':'1.2 Logistic Regression','aif1c':'1.3 Decision Tree','aif1d':'1.4 Random Forest','aif1e':'1.5 SVM','aif1f':'1.6 K-Means Clustering','aif1g':'1.7 Evaluasi & Confusion Matrix',
  'aif2a':'2.1 Neuron Tiruan','aif2b':'2.2 Activation Functions','aif2c':'2.3 Backpropagation','aif2d':'2.4 ANN Interaktif','aif2f':'2.5 Masalah Training NN','aif2e':'Playground Eksperimen',
  'aif3a':'3.1 Konvolusi & Filter','aif3b':'3.2 Feature Maps','aif3c':'3.3 Pooling','aif3d':'3.4 Arsitektur CNN','aif3e':'3.5 Transfer Learning',
  'aif4a':'4.1 RNN & Vanishing Gradient','aif4b':'4.2 LSTM Memory Cell','aif4d':'4.3 GRU — Gated Recurrent Unit','aif4c':'4.4 Seq2Seq & Aplikasi','aif4e':'4.5 Attention vs Tanpa Attention',
  'aif5a':'5.1 Attention Mechanism','aif5b':'5.2 Arsitektur Transformer','aif5c':'5.3 LLM & Pre-training','aif5f':'5.4 Tokenisasi','aif5g':'5.5 Temperature & Sampling','aif5d':'5.6 Peta Model Modern','aif5e':'5.7 Dari Sini, Ke Mana?','aif5e1':'Etika & Limitasi AI'
};
var AIF_PHASE_MAP = {
  'aif0a':'aif0','aif0b':'aif0','aif0c':'aif0','aif0d':'aif0','aif0m':'aif0','aif0g':'aif0','aif0q':'aif0',
  'aif1a':'aif1','aif1b':'aif1','aif1c':'aif1','aif1d':'aif1','aif1e':'aif1','aif1f':'aif1','aif1g':'aif1',
  'aif2a':'aif2','aif2b':'aif2','aif2c':'aif2','aif2d':'aif2','aif2f':'aif2','aif2e':'aif2',
  'aif3a':'aif3','aif3b':'aif3','aif3c':'aif3','aif3d':'aif3','aif3e':'aif3',
  'aif4a':'aif4','aif4b':'aif4','aif4d':'aif4','aif4c':'aif4','aif4e':'aif4',
  'aif5a':'aif5','aif5b':'aif5','aif5c':'aif5','aif5f':'aif5','aif5g':'aif5','aif5d':'aif5','aif5e':'aif5','aif5e1':'aif5'
};
var AIF_PHASE_NUMS = {'aif0':'0','aif1':'1','aif2':'2','aif3':'3','aif4':'4','aif5':'5'};
// idx: 0-6=aif0(7), 7-13=aif1(7), 14-19=aif2(6), 20-24=aif3(5), 25-29=aif4(5), 30-37=aif5(8)
var AIF_PHASE_LAST  = {6:'aifi1', 13:'aifi2', 19:'aifi3', 24:'aifi4', 29:'aifi5'};
var AIF_PHASE_FIRST = {0:'aifhome', 7:'aifi1', 14:'aifi2', 20:'aifi3', 25:'aifi4', 30:'aifi5'};
var AIF_PAGE_LABELS = {'aifhome':'Beranda AI Fundamentals','aifi0':'Fase 0 — Pengenalan AI','aifi1':'Fase 1 — ML Klasik','aifi2':'Fase 2 — Neural Networks','aifi3':'Fase 3 — CNN','aifi4':'Fase 4 — RNN & LSTM','aifi5':'Fase 5 — Transformer & LLM'};
var AIF_PHASE_INTRO_MAP = {'aif0':'aifi0','aif1':'aifi1','aif2':'aifi2','aif3':'aifi3','aif4':'aifi4','aif5':'aifi5'};
var AIF_PAGES = ['aifi0','aifi1','aifi2','aifi3','aifi4','aifi5'];

// ── AGENTIC AI Topics ─────────────────────────────────────────────────────────
var TOPICS = [
  's0a',
  's1a','s1b','s1c','s1d','s1e','s1f','s1g','s1h','s1i',
  's2a','s2b','s2c','s2d','s2e','s2f','s2g','s2h','s2i','s2j',
  's3a','s3b','s3c','s3d','s3e','s3f','s3g',
  's4a','s4b','s4c','s4d','s4e','s4f','s4g','s4h','s4i','s4j','s4k',
  's5a','s5b','s5c','s5d','s5f','s5g','s5h','s5i','s5e'
];

var TOPIC_LABELS = {
  's0a':'0.1 Agent Pertama dalam 5 Menit',
  's1a':'1.1 LLM sebagai Reasoning Engine','s1b':'1.2 Agent vs Chatbot vs Pipeline','s1c':'1.3 ReAct, CoT, & ToT Patterns','s1d':'1.4 Tool Calling Fundamentals','s1e':'1.5 Autonomy Spectrum','s1f':'1.6 KV Cache & Prompt Caching','s1g':'1.7 Token Counting & Context Budget','s1h':'1.8 System Prompt Engineering','s1i':'1.9 Prompt Injection & Adversarial Input',
  's2a':'2.1 Agent Harness & Orchestration Loop','s2b':'2.2 Memory Systems','s2c':'2.3 Tool Registry & Schema Design','s2d':'2.4 Context Management','s2e':'2.5 Planning & Task Decomposition','s2f':'2.6 Structured Output & Robust Parsing','s2g':'2.7 RAG & Semantic Retrieval','s2h':'2.8 Agent Checkpointing & Resume','s2i':'2.9 Streaming Response Handling','s2j':'2.10 Session & Conversation Management',
  's3a':'3.1 Orchestrator-Subagent Pattern','s3b':'3.2 Parallelism & Fan-Out/Fan-In','s3c':'3.3 MCP — Model Context Protocol','s3d':'3.4 Agent Design Patterns','s3e':'3.5 Komunikasi & State Sharing','s3f':'3.6 Agent Handoff & Trust Boundary','s3g':'3.7 Agent-to-Agent Protocol & Negotiation',
  's4a':'4.1 Error Handling & Retry Strategies','s4b':'4.2 Observability & Distributed Tracing','s4c':'4.3 Latency & Cost Optimization','s4d':'4.4 Safety & Guardrails','s4e':'4.5 Testing & Evals Framework','s4f':'4.6 Rate Limiting & Backpressure','s4g':'4.7 Deployment Patterns','s4h':'4.8 Context Engineering','s4i':'4.9 Agent Evaluation Taxonomy','s4j':'4.10 Production Checklist','s4k':'4.11 CI/CD & Prompt Versioning',
  's5a':'5.1 Bedah Arsitektur OpenClaw','s5b':'5.2 Computer Use Agent','s5c':'5.3 Coding Agent Architecture','s5d':'5.4 Framework Landscape 2026','s5f':'5.5 Voice & Multimodal Agent','s5g':'5.6 VLM sebagai Reasoning Engine','s5h':'5.7 Multimodal Tool Calling','s5i':'5.8 Vision Pipeline Orchestration','s5e':'5.9 Checklist Keahlian Agent Engineer'
};

var PHASE_MAP = {
  's0a':'i0',
  's1a':'i1','s1b':'i1','s1c':'i1','s1d':'i1','s1e':'i1','s1f':'i1','s1g':'i1','s1h':'i1','s1i':'i1',
  's2a':'i2','s2b':'i2','s2c':'i2','s2d':'i2','s2e':'i2','s2f':'i2','s2g':'i2','s2h':'i2','s2i':'i2','s2j':'i2',
  's3a':'i3','s3b':'i3','s3c':'i3','s3d':'i3','s3e':'i3','s3f':'i3','s3g':'i3',
  's4a':'i4','s4b':'i4','s4c':'i4','s4d':'i4','s4e':'i4','s4f':'i4','s4g':'i4','s4h':'i4','s4i':'i4','s4j':'i4','s4k':'i4',
  's5a':'i5','s5b':'i5','s5c':'i5','s5d':'i5','s5f':'i5','s5g':'i5','s5h':'i5','s5i':'i5','s5e':'i5'
};
var PHASE_NUMS = {'i0':'0','i1':'1','i2':'2','i3':'3','i4':'4','i5':'5'};
var PHASE_LAST  = {0:'fi1', 9:'fi2', 19:'fi3', 26:'fi4', 37:'fi5'};
var PHASE_FIRST = {0:'home', 1:'fi1', 10:'fi2', 20:'fi3', 27:'fi4', 38:'fi5'};
var PAGE_LABELS = {'home':'Beranda','fi0':'Fase 0 — Mulai Cepat','fi1':'Fase 1 — Fondasi','fi2':'Fase 2 — Architecture','fi3':'Fase 3 — Multi-Agent','fi4':'Fase 4 — Production','fi5':'Fase 5 — Build Agent'};
var PHASE_INTRO_MAP = {'i0':'fi0','i1':'fi1','i2':'fi2','i3':'fi3','i4':'fi4','i5':'fi5'};

// ── MLOPS Topics ──────────────────────────────────────────────────────────────
var MLOPS_TOPICS = [
  'mlops1z',
  'mlops1a','mlops1b','mlops1c','mlops1d','mlops1e',
  'mlops2a','mlops2b','mlops2c','mlops2d','mlops2e','mlops2f',
  'mlops3a','mlops3b','mlops3c','mlops3d','mlops3e',
  'mlops4a','mlops4b','mlops4c','mlops4d','mlops4e','mlops4f','mlops4g',
  'mlops5a','mlops5b','mlops5c','mlops5d','mlops5e'
];
var MLOPS_TOPIC_LABELS = {
  'mlops1z':'1.0 Data Quality & Validation',
  'mlops1a':'1.1 Kenapa MLOps?','mlops1b':'1.2 Data Versioning','mlops1c':'1.3 Experiment Tracking','mlops1d':'1.4 Model Registry','mlops1e':'1.5 Pipeline Orchestration',
  'mlops2a':'2.1 Serving Fundamentals','mlops2b':'2.2 FastAPI untuk ML','mlops2c':'2.3 Triton Inference Server','mlops2d':'2.4 Model Optimization','mlops2e':'2.5 Serving Patterns','mlops2f':'2.6 LLMOps Serving & Observability',
  'mlops3a':'3.1 Docker untuk ML','mlops3b':'3.2 Kubernetes untuk ML','mlops3c':'3.3 Ray Distributed','mlops3d':'3.4 Feature Store','mlops3e':'3.5 Cloud ML Platforms',
  'mlops4a':'4.1 ML Monitoring Fundamentals','mlops4b':'4.2 Evidently AI','mlops4c':'4.3 Prometheus & Grafana','mlops4d':'4.4 Alerting & Incident Response','mlops4e':'4.5 Retraining Triggers','mlops4f':'4.6 A/B Testing untuk ML','mlops4g':'4.7 Feedback Loops',
  'mlops5a':'5.1 CI/CD untuk ML','mlops5b':'5.2 Model Testing Strategies','mlops5c':'5.3 Deployment Strategies','mlops5d':'5.4 Cost Optimization','mlops5e':'5.5 MLOps Maturity & Checklist'
};
var MLOPS_PHASE_MAP = {
  'mlops1z':'mlopsi1',
  'mlops1a':'mlopsi1','mlops1b':'mlopsi1','mlops1c':'mlopsi1','mlops1d':'mlopsi1','mlops1e':'mlopsi1',
  'mlops2a':'mlopsi2','mlops2b':'mlopsi2','mlops2c':'mlopsi2','mlops2d':'mlopsi2','mlops2e':'mlopsi2','mlops2f':'mlopsi2',
  'mlops3a':'mlopsi3','mlops3b':'mlopsi3','mlops3c':'mlopsi3','mlops3d':'mlopsi3','mlops3e':'mlopsi3',
  'mlops4a':'mlopsi4','mlops4b':'mlopsi4','mlops4c':'mlopsi4','mlops4d':'mlopsi4','mlops4e':'mlopsi4','mlops4f':'mlopsi4','mlops4g':'mlopsi4',
  'mlops5a':'mlopsi5','mlops5b':'mlopsi5','mlops5c':'mlopsi5','mlops5d':'mlopsi5','mlops5e':'mlopsi5'
};
var MLOPS_PHASE_NUMS = {'mlopsi1':'1','mlopsi2':'2','mlopsi3':'3','mlopsi4':'4','mlopsi5':'5'};
var MLOPS_PHASE_LAST  = {5:'mlopsfi2', 11:'mlopsfi3', 16:'mlopsfi4', 23:'mlopsfi5'};
var MLOPS_PHASE_FIRST = {0:'mlopshome', 6:'mlopsfi2', 12:'mlopsfi3', 17:'mlopsfi4', 24:'mlopsfi5'};
var MLOPS_PAGE_LABELS = {'mlopshome':'Beranda MLOps','mlopsfi1':'Fase 1 — ML Pipeline','mlopsfi2':'Fase 2 — Model Serving','mlopsfi3':'Fase 3 — Infrastructure','mlopsfi4':'Fase 4 — Monitoring','mlopsfi5':'Fase 5 — CI/CD & Checklist'};
var MLOPS_PHASE_INTRO_MAP = {'mlopsi1':'mlopsfi1','mlopsi2':'mlopsfi2','mlopsi3':'mlopsfi3','mlopsi4':'mlopsfi4','mlopsi5':'mlopsfi5'};

// ── LANGUAGE MODEL Topics ─────────────────────────────────────────────────────
var LM_TOPICS = [
  'lm1a','lm1b','lm1c','lm1d','lm1e','lm1f',
  'lm2a','lm2b','lm2c','lm2d','lm2e','lm2f',
  'lm3a','lm3b','lm3c','lm3d','lm3e',
  'lm4z','lm4a','lm4b','lm4c','lm4d','lm4e','lm4f','lm4g',
  'lm5a','lm5b','lm5c','lm5d','lm5e','lm5f',
  'lm6a','lm6b','lm6c','lm6d','lm6e','lm6f'
];

var LM_TOPIC_LABELS = {
  'lm1a':'1.1 NLP Klasik','lm1b':'1.2 Representasi Teks','lm1c':'1.3 Word Embeddings','lm1d':'1.4 Language Modeling Klasik','lm1e':'1.5 Subword Tokenization','lm1f':'1.6 Evaluasi NLP',
  'lm2a':'2.1 Fondasi Neural Network','lm2b':'2.2 CNN untuk Teks','lm2c':'2.3 RNN & Vanishing Gradient','lm2d':'2.4 LSTM & GRU','lm2e':'2.5 Seq2Seq & Encoder-Decoder','lm2f':'2.6 Regularisasi & Training',
  'lm3a':'3.1 Attention Mechanism','lm3b':'3.2 Self-Attention','lm3c':'3.3 Multi-Head & Positional Encoding','lm3d':'3.4 Arsitektur Transformer','lm3e':'3.5 Varian Transformer',
  'lm4z':'4.0 Data Curation untuk Pre-training',
  'lm4a':'4.1 Pre-training LLM','lm4b':'4.2 BERT — Encoder LLM','lm4c':'4.3 GPT — Decoder LLM','lm4d':'4.4 Fine-tuning Strategies','lm4e':'4.5 RLHF & Alignment','lm4f':'4.6 LLM Evaluation','lm4g':'4.7 Reasoning Models, RLVR & GRPO',
  'lm5a':'5.1 Scaling Laws','lm5b':'5.2 Mixture of Experts','lm5c':'5.3 Inference Optimization','lm5d':'5.4 Multimodal LLM','lm5e':'5.5 Memilih LLM yang Tepat','lm5f':'5.6 Distributed Training',
  'lm6a':'6.1 Prompt Engineering','lm6b':'6.2 RAG','lm6c':'6.3 Function Calling','lm6d':'6.4 LLM Application Dev','lm6e':'6.5 Guardrails & Eval','lm6f':'6.6 LLM in Production'
};

var LM_PHASE_MAP = {
  'lm1a':'lmi1','lm1b':'lmi1','lm1c':'lmi1','lm1d':'lmi1','lm1e':'lmi1','lm1f':'lmi1',
  'lm2a':'lmi2','lm2b':'lmi2','lm2c':'lmi2','lm2d':'lmi2','lm2e':'lmi2','lm2f':'lmi2',
  'lm3a':'lmi3','lm3b':'lmi3','lm3c':'lmi3','lm3d':'lmi3','lm3e':'lmi3',
  'lm4z':'lmi4',
  'lm4a':'lmi4','lm4b':'lmi4','lm4c':'lmi4','lm4d':'lmi4','lm4e':'lmi4','lm4f':'lmi4','lm4g':'lmi4',
  'lm5a':'lmi5','lm5b':'lmi5','lm5c':'lmi5','lm5d':'lmi5','lm5e':'lmi5','lm5f':'lmi5',
  'lm6a':'lmi6','lm6b':'lmi6','lm6c':'lmi6','lm6d':'lmi6','lm6e':'lmi6','lm6f':'lmi6'
};
var LM_PHASE_NUMS = {'lmi1':'1','lmi2':'2','lmi3':'3','lmi4':'4','lmi5':'5','lmi6':'6'};
// idx 0-5=lm1(6), 6-11=lm2(6), 12-16=lm3(5), 17-24=lm4(8), 25-30=lm5(6), 31-36=lm6(6)
var LM_PHASE_LAST  = {5:'lmfi2', 11:'lmfi3', 16:'lmfi4', 24:'lmfi5', 30:'lmfi6'};
var LM_PHASE_FIRST = {0:'lmhome', 6:'lmfi2', 12:'lmfi3', 17:'lmfi4', 25:'lmfi5', 31:'lmfi6'};
var LM_PAGE_LABELS = {'lmhome':'Beranda LM','lmfi1':'Fase 1 — NLP Klasik','lmfi2':'Fase 2 — Neural Network','lmfi3':'Fase 3 — Transformer','lmfi4':'Fase 4 — LLM','lmfi5':'Fase 5 — Scaling & Produksi','lmfi6':'Fase 6 — Generative AI in Practice'};
var LM_PHASE_INTRO_MAP = {'lmi1':'lmfi1','lmi2':'lmfi2','lmi3':'lmfi3','lmi4':'lmfi4','lmi5':'lmfi5','lmi6':'lmfi6'};

// ── COMPUTER VISION Topics ────────────────────────────────────────────────────
var CV_TOPICS = [
  'cv0a',
  'cv1a','cv1b','cv1c','cv1d','cv1e',
  'cv2a','cv2b','cv2c','cv2d','cv2e','cv2f',
  'cv3a','cv3b','cv3c','cv3d','cv3e',
  'cv4aa','cv4ab','cv4ac','cv4ad','cv4ae',
  'cv4ba','cv4bb','cv4bc','cv4bd','cv4be',
  'cv5a','cv5b','cv5c','cv5d','cv5e'
];
var CV_TOPIC_LABELS = {
  'cv0a':'0.1 Pengenalan Computer Vision',
  'cv1a':'1.1 Representasi Gambar & Piksel','cv1b':'1.2 Filter & Konvolusi Klasik','cv1c':'1.3 Edge Detection','cv1d':'1.4 Transformasi Geometris','cv1e':'1.5 Color Spaces & Histograms',
  'cv2a':'2.1 CNN untuk Vision','cv2b':'2.2 Transfer Learning & Fine-tuning','cv2c':'2.3 Vision Transformer (ViT)','cv2d':'2.4 Data Augmentation','cv2e':'2.5 Loss Functions untuk Vision','cv2f':'2.6 Model Evaluation & Metrics',
  'cv3a':'3.1 Object Detection Fundamentals','cv3b':'3.2 YOLO Family','cv3c':'3.3 Semantic Segmentation','cv3d':'3.4 Instance Segmentation (Mask R-CNN)','cv3e':'3.5 Keypoint Detection & Pose Estimation',
  'cv4aa':'4A.1 Model Optimization & Pruning','cv4ab':'4A.2 Quantization & TensorRT','cv4ac':'4A.3 ONNX & Cross-platform Deployment','cv4ad':'4A.4 Edge Deployment (Jetson, RPi)','cv4ae':'4A.5 Real-time Vision Pipeline',
  'cv4ba':'4B.1 CLIP & Vision-Language Models','cv4bb':'4B.2 Diffusion Models Fundamentals','cv4bc':'4B.3 Stable Diffusion & Fine-tuning','cv4bd':'4B.4 Image Editing & Inpainting','cv4be':'4B.5 Video Generation & Temporal Models',
  'cv5a':'5.1 End-to-end CV System Design','cv5b':'5.2 Serving Vision Models (Triton)','cv5c':'5.3 Monitoring & Drift Detection','cv5d':'5.4 Anotasi & Active Learning','cv5e':'5.5 Checklist CV Engineer'
};
var CV_PHASE_MAP = {
  'cv0a':'cvi0',
  'cv1a':'cvi1','cv1b':'cvi1','cv1c':'cvi1','cv1d':'cvi1','cv1e':'cvi1',
  'cv2a':'cvi2','cv2b':'cvi2','cv2c':'cvi2','cv2d':'cvi2','cv2e':'cvi2','cv2f':'cvi2',
  'cv3a':'cvi3','cv3b':'cvi3','cv3c':'cvi3','cv3d':'cvi3','cv3e':'cvi3',
  'cv4aa':'cvi4a','cv4ab':'cvi4a','cv4ac':'cvi4a','cv4ad':'cvi4a','cv4ae':'cvi4a',
  'cv4ba':'cvi4b','cv4bb':'cvi4b','cv4bc':'cvi4b','cv4bd':'cvi4b','cv4be':'cvi4b',
  'cv5a':'cvi5','cv5b':'cvi5','cv5c':'cvi5','cv5d':'cvi5','cv5e':'cvi5'
};
var CV_PHASE_NUMS = {'cvi0':'0','cvi1':'1','cvi2':'2','cvi3':'3','cvi4a':'4A','cvi4b':'4B','cvi5':'5'};
// PHASE_LAST: last global index before a phase boundary → page to go to
// idx 0=cv0a(1), 1-5=cv1(5), 6-11=cv2(6), 12-16=cv3(5), 17-21=cv4a(5), 22-26=cv4b(5), 27-31=cv5(5)
var CV_PHASE_LAST  = {0:'cvfi1', 5:'cvfi2', 11:'cvfi3', 16:'cvfi4a', 21:'cvfi4b', 26:'cvfi5'};
var CV_PHASE_FIRST = {0:'cvhome', 1:'cvfi1', 6:'cvfi2', 12:'cvfi3', 17:'cvfi4a', 22:'cvfi4b', 27:'cvfi5'};
var CV_PAGE_LABELS = {'cvhome':'Beranda CV','cvfi0':'Fase 0 — Pengenalan CV','cvfi1':'Fase 1 — Image Processing','cvfi2':'Fase 2 — Deep Learning CV','cvfi3':'Fase 3 — Detection & Segmentation','cvfi4a':'Fase 4A — Vision Systems','cvfi4b':'Fase 4B — Generative CV','cvfi5':'Fase 5 — Production'};
var CV_PHASE_INTRO_MAP = {'cvi0':'cvfi0','cvi1':'cvfi1','cvi2':'cvfi2','cvi3':'cvfi3','cvi4a':'cvfi4a','cvi4b':'cvfi4b','cvi5':'cvfi5'};
var CV_PAGES = ['cvhome','cvfi0','cvfi1','cvfi2','cvfi3','cvfi4a','cvfi4b','cvfi5'];

// ── CYBERSECURITY 4-TRACK TREE (Foundations, Red, Blue, Purple/Cloud) ────────
var CSF_TOPICS = [
  'csf0a','csf0b','csf0c','csf0d',
  'csf1a','csf1b','csf1f','csf1c','csf1d','csf1e','csf1g',
  'csf2a','csf2b','csf2c','csf2d',
  'csf3a','csf3b','csf3c','csf3d','csf3e',
  'csf4a','csf4b','csf4c','csf4d'
];
var CSF_TOPIC_LABELS = {
  'csf0a':'0.1 Etika, Legalitas & Ruang Lingkup','csf0b':'0.2 Metodologi Pentest (7 Fase PTES)','csf0c':'0.3 Setup Lab Praktik Aman','csf0d':'0.4 Katalog Master Tools & Versi (55+)',
  'csf1a':'1.1 Linux Internals, Capabilities & Auditd','csf1b':'1.2 Windows Internals, SAM/LSASS & Sysmon','csf1f':'1.3 Active Directory Fundamentals','csf1c':'1.4 Memori Proses, ELF/PE, ASLR & DEP','csf1d':'1.5 Security Scripting (Bash/PS/Python)','csf1e':'1.6 Zona Jaringan Enterprise (DMZ/VLAN)','csf1g':'1.7 Reverse Engineering & Binary Triage',
  'csf2a':'2.1 OSI L1–L7 & Peta Serangan','csf2b':'2.2 TCP/IP, UDP & CIDR Subnetting','csf2c':'2.3 DNS, DNSSEC, ARP, DHCP & BGP','csf2d':'2.4 Wireshark 5.0.1 & tcpdump Deep-Dive',
  'csf3a':'3.1 HTTP/1.1/2/3 & Security Headers','csf3b':'3.2 Cookies & Stateful vs Stateless Session','csf3c':'3.3 JWT Internals & Signature Attacks','csf3d':'3.4 OAuth 2.0, OIDC, PKCE & SAML SSO','csf3e':'3.5 REST, GraphQL, gRPC & WebSocket',
  'csf4a':'4.1 Kriptografi Simetris, Asimetris & AEAD','csf4b':'4.2 Hashing, KDF, Argon2id & Password','csf4c':'4.3 TLS 1.3 Handshake, PKI & mTLS','csf4d':'4.4 HSM/TPM, Passkeys & Post-Quantum'
};
var CSF_PHASE_MAP = {
  'csf0a':'csf0','csf0b':'csf0','csf0c':'csf0','csf0d':'csf0',
  'csf1a':'csf1','csf1b':'csf1','csf1f':'csf1','csf1c':'csf1','csf1d':'csf1','csf1e':'csf1','csf1g':'csf1',
  'csf2a':'csf2','csf2b':'csf2','csf2c':'csf2','csf2d':'csf2',
  'csf3a':'csf3','csf3b':'csf3','csf3c':'csf3','csf3d':'csf3','csf3e':'csf3',
  'csf4a':'csf4','csf4b':'csf4','csf4c':'csf4','csf4d':'csf4'
};
var CSF_PHASE_NUMS = {'csf0':'0','csf1':'1','csf2':'2','csf3':'3','csf4':'4'};
var CSF_PHASE_LAST  = {3:'csffi1', 10:'csffi2', 14:'csffi3', 19:'csffi4'};
var CSF_PHASE_FIRST = {0:'csfhome', 4:'csffi1', 11:'csffi2', 15:'csffi3', 20:'csffi4'};
var CSF_PAGE_LABELS = {'csfhome':'Beranda Foundations','csffi0':'Fase 0 — Orientasi & Metodologi','csffi1':'Fase 1 — OS, Memori & Arsitektur','csffi2':'Fase 2 — Jaringan & Paket','csffi3':'Fase 3 — Web, HTTP & Identitas','csffi4':'Fase 4 — Kriptografi, TLS & PQC'};
var CSF_PHASE_INTRO_MAP = {'csf0':'csffi0','csf1':'csffi1','csf2':'csffi2','csf3':'csffi3','csf4':'csffi4'};
var CSF_PAGES = ['csfhome','csffi0','csffi1','csffi2','csffi3','csffi4'];

var RT_TOPICS = [
  'rt1a','rt1b','rt1c','rt1d','rt1e','rt1f',
  'rt2a','rt2b','rt2c','rt2d','rt2e',
  'rt3a','rt3b','rt3c','rt3d','rt3e','rt3f',
  'rt4z','rt4a','rt4b','rt4c','rt4d','rt4e',
  'rt5a','rt5b','rt5c','rt5d','rt5e','rt5f','rt5g',
  'rt6a','rt6b','rt6c','rt6d','rt6e'
];
var RT_TOPIC_LABELS = {
  'rt1a':'1.1 Passive OSINT & ASM','rt1b':'1.2 Nmap 7.99, Masscan & NSE','rt1c':'1.3 Subdomain, Web & API Discovery','rt1d':'1.4 Nuclei 3.2+ Custom Templates','rt1e':'1.5 Triase Risiko (CVSS/EPSS/KEV)','rt1f':'1.6 Initial Access & Phishing Simulation',
  'rt2a':'2.1 Intercepting Proxy Mastery','rt2b':'2.2 SQLi Deep-Dive & Defense','rt2c':'2.3 SSRF, CMDi, SSTI & Deserialization','rt2d':'2.4 XSS, CSP Bypass, CSRF & CORS','rt2e':'2.5 Request Smuggling, Upload & LFI',
  'rt3a':'3.1 Access Control, IDOR/BOLA & BFLA','rt3b':'3.2 Race Conditions (TOCTOU) & Logic','rt3c':'3.3 OWASP API Top 10:2023','rt3d':'3.4 GraphQL, gRPC & WebSocket','rt3e':'3.5 AI/LLM & Agentic Red Teaming','rt3f':'3.6 Mobile Application Security (MASVS)',
  'rt4z':'4.0 Internal Network Recon & Scoped Scanning','rt4a':'4.1 Internal Network & NTLM Relay','rt4b':'4.2 Password Auditing & Hashcat','rt4c':'4.3 Exploitation & Safe Shells','rt4d':'4.4 Linux Privilege Escalation','rt4e':'4.5 Windows Privilege Escalation',
  'rt5a':'5.1 AD Enumeration & BloodHound','rt5b':'5.2 Kerberos Exploitation Deep-Dive','rt5c':'5.3 ADCS ESC1–ESC8 & Tier-0','rt5d':'5.4 Pivoting & Tunneling (Ligolo-ng)','rt5e':'5.5 C2 Architecture & Beaconing','rt5f':'5.6 OPSEC, Detection Surface & Telemetry Awareness','rt5g':'5.7 Cloud & Hybrid Identity Attack Paths',
  'rt6a':'6.1 Attack Chaining & Kill Chain','rt6b':'6.2 Post-Exploit, Impact & Cleanup','rt6c':'6.3 CVSS v4.0 Scoring & Impact','rt6d':'6.4 Executive & Technical Reporting','rt6e':'6.5 Retesting & Patch Verification'
};
var RT_PHASE_MAP = {
  'rt1a':'rt1','rt1b':'rt1','rt1c':'rt1','rt1d':'rt1','rt1e':'rt1','rt1f':'rt1',
  'rt2a':'rt2','rt2b':'rt2','rt2c':'rt2','rt2d':'rt2','rt2e':'rt2',
  'rt3a':'rt3','rt3b':'rt3','rt3c':'rt3','rt3d':'rt3','rt3e':'rt3','rt3f':'rt3',
  'rt4z':'rt4','rt4a':'rt4','rt4b':'rt4','rt4c':'rt4','rt4d':'rt4','rt4e':'rt4',
  'rt5a':'rt5','rt5b':'rt5','rt5c':'rt5','rt5d':'rt5','rt5e':'rt5','rt5f':'rt5','rt5g':'rt5',
  'rt6a':'rt6','rt6b':'rt6','rt6c':'rt6','rt6d':'rt6','rt6e':'rt6'
};
var RT_PHASE_NUMS = {'rt1':'1','rt2':'2','rt3':'3','rt4':'4','rt5':'5','rt6':'6'};
var RT_PHASE_LAST  = {5:'rtfi2', 10:'rtfi3', 16:'rtfi4', 22:'rtfi5', 29:'rtfi6'};
var RT_PHASE_FIRST = {0:'rthome', 6:'rtfi2', 11:'rtfi3', 17:'rtfi4', 23:'rtfi5', 30:'rtfi6'};
var RT_PAGE_LABELS = {'rthome':'Beranda Red Team','rtfi1':'Fase 1 — Recon & Vulnerability Triage','rtfi2':'Fase 2 — Web Exploitation','rtfi3':'Fase 3 — API, Logic & AI Red Team','rtfi4':'Fase 4 — Internal Network & PrivEsc','rtfi5':'Fase 5 — AD, Kerberos & C2','rtfi6':'Fase 6 — Chaining, CVSS & Reporting'};
var RT_PHASE_INTRO_MAP = {'rt1':'rtfi1','rt2':'rtfi2','rt3':'rtfi3','rt4':'rtfi4','rt5':'rtfi5','rt6':'rtfi6'};
var RT_PAGES = ['rthome','rtfi1','rtfi2','rtfi3','rtfi4','rtfi5','rtfi6'];

var BT_TOPICS = [
  'bt1a','bt1b','bt1c','bt1d','bt1e',
  'bt2a','bt2b','bt2c','bt2d','bt2e',
  'bt3a','bt3b','bt3c','bt3d','bt3e',
  'bt4a','bt4b','bt4c','bt4d','bt4e',
  'bt5a','bt5b','bt5c','bt5d','bt5e',
  'bt6a','bt6b','bt6c','bt6d','bt6e'
];
var BT_TOPIC_LABELS = {
  'bt1a':'1.1 Defense-in-Depth & Zero Trust','bt1b':'1.2 Network Segmentation, NGFW & IPS','bt1c':'1.3 WAF, OWASP CRS & DDoS Defense','bt1d':'1.4 Endpoint Hardening, CIS & EDR','bt1e':'1.5 Identity Defense, FIDO2 & PAM',
  'bt2a':'2.1 Security Telemetry Map','bt2b':'2.2 Log Pipelines, ECS/OCSF & Integrity','bt2c':'2.3 SIEM Architecture & Sizing','bt2d':'2.4 Multi-SIEM Query Lab (SPL/KQL/EQL)','bt2e':'2.5 SOC Operations Tier 1–3 & SOAR',
  'bt3a':'3.1 Detection-as-Code & Pyramid of Pain','bt3b':'3.2 Sigma Rule Engineering','bt3c':'3.3 Suricata 8, Zeek 9 & JA4+','bt3d':'3.4 YARA 4.x Authoring','bt3e':'3.5 Alert Triage, MISP & Noise Reduction',
  'bt4a':'4.1 Proactive Threat Hunting (PEAK)','bt4b':'4.2 MITRE ATT&CK Coverage Heatmap','bt4c':'4.3 Static Malware Triage & Entropy','bt4d':'4.4 Dynamic Malware Sandboxing','bt4e':'4.5 CTI, Diamond Model & STIX/TAXII',
  'bt5a':'5.1 Cyber Deception & MITRE Engage','bt5b':'5.2 Honeypots (Cowrie/Dionaea/T-Pot)','bt5c':'5.3 Isolasi VLAN 99 & Aturan Emas','bt5d':'5.4 Honeytokens & AD Decoys','bt5e':'5.5 Telemetry & Auto-Block Pipeline',
  'bt6a':'6.1 IR PICERL & NIST SP 800-61r3','bt6b':'6.2 Containment & Eradication Playbooks','bt6c':'6.3 Memory Forensics (Volatility 3)','bt6d':'6.4 Disk & Timeline Forensics (Plaso)','bt6e':'6.5 Chain of Custody & UU PDP 3×24h'
};
var BT_PHASE_MAP = {
  'bt1a':'bt1','bt1b':'bt1','bt1c':'bt1','bt1d':'bt1','bt1e':'bt1',
  'bt2a':'bt2','bt2b':'bt2','bt2c':'bt2','bt2d':'bt2','bt2e':'bt2',
  'bt3a':'bt3','bt3b':'bt3','bt3c':'bt3','bt3d':'bt3','bt3e':'bt3',
  'bt4a':'bt4','bt4b':'bt4','bt4c':'bt4','bt4d':'bt4','bt4e':'bt4',
  'bt5a':'bt5','bt5b':'bt5','bt5c':'bt5','bt5d':'bt5','bt5e':'bt5',
  'bt6a':'bt6','bt6b':'bt6','bt6c':'bt6','bt6d':'bt6','bt6e':'bt6'
};
var BT_PHASE_NUMS = {'bt1':'1','bt2':'2','bt3':'3','bt4':'4','bt5':'5','bt6':'6'};
var BT_PHASE_LAST  = {4:'btfi2', 9:'btfi3', 14:'btfi4', 19:'btfi5', 24:'btfi6'};
var BT_PHASE_FIRST = {0:'bthome', 5:'btfi2', 10:'btfi3', 15:'btfi4', 20:'btfi5', 25:'btfi6'};
var BT_PAGE_LABELS = {'bthome':'Beranda Blue Team','btfi1':'Fase 1 — Zero Trust & Hardening','btfi2':'Fase 2 — Telemetry, SIEM & SOC','btfi3':'Fase 3 — Detection Engineering','btfi4':'Fase 4 — Threat Hunting & Malware','btfi5':'Fase 5 — Honeypot & Deception','btfi6':'Fase 6 — Incident Response & DFIR'};
var BT_PHASE_INTRO_MAP = {'bt1':'btfi1','bt2':'btfi2','bt3':'btfi3','bt4':'btfi4','bt5':'btfi5','bt6':'btfi6'};
var BT_PAGES = ['bthome','btfi1','btfi2','btfi3','btfi4','btfi5','btfi6'];

var PC_TOPICS = [
  'pc1a','pc1b','pc1c','pc1d','pc1e',
  'pc2a','pc2b','pc2c','pc2d',
  'pc3a','pc3b','pc3c','pc3d','pc3e',
  'pc4a','pc4b','pc4c','pc4d','pc4e',
  'pc5a','pc5b','pc5c','pc5d','pc5e'
];
var PC_TOPIC_LABELS = {
  'pc1a':'1.1 Cloud Shared Responsibility','pc1b':'1.2 Cloud IAM Evaluation & Escalation','pc1c':'1.3 VPC, PrivateLink & IMDSv2','pc1d':'1.4 KMS, Storage Hardening & Secrets','pc1e':'1.5 CSPM, CDR & Terraform/Checkov',
  'pc2a':'2.1 Container Internals & Seccomp','pc2b':'2.2 Distroless, Trivy 0.77 & Signing','pc2c':'2.3 K8s RBAC, PSS & OPA/Kyverno','pc2d':'2.4 NetworkPolicy, mTLS & Falco eBPF',
  'pc3a':'3.1 OWASP CI/CD Top 10 & PPE','pc3b':'3.2 Gitleaks & Short-Lived OIDC','pc3c':'3.3 SCA & Dependency Confusion','pc3d':'3.4 SBOM, SLSA 0–3 & Cosign','pc3e':'3.5 Hardening Actions & Runners',
  'pc4a':'4.1 Secure SDLC & Shift-Left Gates','pc4b':'4.2 Threat Modeling (STRIDE/PASTA)','pc4c':'4.3 SAST (Semgrep) & DAST (ZAP)','pc4d':'4.4 OWASP ASVS & Secure Coding','pc4e':'4.5 Securing AI, RAG & MCP Systems',
  'pc5a':'5.1 Purple Team Methodology','pc5b':'5.2 Atomic Red Team & Caldera','pc5c':'5.3 Security Metrics & FAIR Risk','pc5d':'5.4 GRC (NIST CSF 2.0/ISO/UU PDP)','pc5e':'5.5 Master Glosarium A–Z (50+)'
};
var PC_PHASE_MAP = {
  'pc1a':'pc1','pc1b':'pc1','pc1c':'pc1','pc1d':'pc1','pc1e':'pc1',
  'pc2a':'pc2','pc2b':'pc2','pc2c':'pc2','pc2d':'pc2',
  'pc3a':'pc3','pc3b':'pc3','pc3c':'pc3','pc3d':'pc3','pc3e':'pc3',
  'pc4a':'pc4','pc4b':'pc4','pc4c':'pc4','pc4d':'pc4','pc4e':'pc4',
  'pc5a':'pc5','pc5b':'pc5','pc5c':'pc5','pc5d':'pc5','pc5e':'pc5'
};
var PC_PHASE_NUMS = {'pc1':'1','pc2':'2','pc3':'3','pc4':'4','pc5':'5'};
var PC_PHASE_LAST  = {4:'pcfi2', 8:'pcfi3', 13:'pcfi4', 18:'pcfi5'};
var PC_PHASE_FIRST = {0:'pchome', 5:'pcfi2', 9:'pcfi3', 14:'pcfi4', 19:'pcfi5'};
var PC_PAGE_LABELS = {'pchome':'Beranda Purple & Cloud','pcfi1':'Fase 1 — Cloud Security & IAM','pcfi2':'Fase 2 — Container & Kubernetes','pcfi3':'Fase 3 — CI/CD & Supply Chain','pcfi4':'Fase 4 — AppSec, ASVS & AI Sec','pcfi5':'Fase 5 — Purple Team, GRC & Glosarium'};
var PC_PHASE_INTRO_MAP = {'pc1':'pcfi1','pc2':'pcfi2','pc3':'pcfi3','pc4':'pcfi4','pc5':'pcfi5'};
var PC_PAGES = ['pchome','pcfi1','pcfi2','pcfi3','pcfi4','pcfi5'];

var CS_TRACKS = {
  'cyber-foundations': {
    title: 'Cybersecurity Foundations',
    sidebarTitle: 'CS 00 · Cybersecurity Foundations',
    firstFase: 'csf0', startPage: 'csffi0', totalPhases: 5,
    topics: CSF_TOPICS, labels: CSF_TOPIC_LABELS, phaseMap: CSF_PHASE_MAP, phaseNums: CSF_PHASE_NUMS,
    phaseLast: CSF_PHASE_LAST, phaseFirst: CSF_PHASE_FIRST, pageLabels: CSF_PAGE_LABELS,
    introMap: CSF_PHASE_INTRO_MAP, pages: CSF_PAGES, homeId: 'csfhome',
    sidebar: [
      ['csf0','Fase 0 — Orientasi &amp; Metodologi','csffi0',[['csf0a','0.1 Etika, Legalitas &amp; RoE'],['csf0b','0.2 Metodologi PTES (7 Fase)'],['csf0c','0.3 Setup Lab Praktik Aman'],['csf0d','0.4 Katalog Tools (55+)']]],
      ['csf1','Fase 1 — OS, AD, Memori &amp; Zona','csffi1',[['csf1a','1.1 Linux Internals &amp; Auditd'],['csf1b','1.2 Windows, LSASS &amp; Sysmon'],['csf1f','1.3 Active Directory Fundamentals'],['csf1c','1.4 Memori Proses, ELF/PE'],['csf1d','1.5 Security Scripting'],['csf1e','1.6 Zona Jaringan (DMZ/VLAN)'],['csf1g','1.7 Reverse Engineering Basics']]],
      ['csf2','Fase 2 — Jaringan &amp; Paket','csffi2',[['csf2a','2.1 OSI L1–L7 &amp; Attack Map'],['csf2b','2.2 TCP/IP, UDP &amp; CIDR'],['csf2c','2.3 DNS, ARP, DHCP &amp; BGP'],['csf2d','2.4 Wireshark 5 &amp; tcpdump']]],
      ['csf3','Fase 3 — Web, HTTP &amp; Identitas','csffi3',[['csf3a','3.1 HTTP/1-3 &amp; Sec Headers'],['csf3b','3.2 Cookies &amp; Session'],['csf3c','3.3 JWT &amp; Signature Attacks'],['csf3d','3.4 OAuth 2.0, PKCE &amp; SAML'],['csf3e','3.5 REST, GraphQL &amp; gRPC']]],
      ['csf4','Fase 4 — Kriptografi, TLS &amp; PQC','csffi4',[['csf4a','4.1 Simetris, Asimetris &amp; AEAD'],['csf4b','4.2 Hashing &amp; Argon2id'],['csf4c','4.3 TLS 1.3, PKI &amp; mTLS'],['csf4d','4.4 HSM, Passkeys &amp; PQC']]]
    ]
  },
  'red-team': {
    title: 'Red Team & Offensive Pentesting',
    sidebarTitle: 'CS 01 · Red Team &amp; Offensive',
    firstFase: 'rt1', startPage: 'rtfi1', totalPhases: 6,
    topics: RT_TOPICS, labels: RT_TOPIC_LABELS, phaseMap: RT_PHASE_MAP, phaseNums: RT_PHASE_NUMS,
    phaseLast: RT_PHASE_LAST, phaseFirst: RT_PHASE_FIRST, pageLabels: RT_PAGE_LABELS,
    introMap: RT_PHASE_INTRO_MAP, pages: RT_PAGES, homeId: 'rthome',
    sidebar: [
      ['rt1','Fase 1 — Recon &amp; Triage','rtfi1',[['rt1a','1.1 Passive OSINT &amp; ASM'],['rt1b','1.2 Nmap 7.99 &amp; Masscan'],['rt1c','1.3 Web &amp; API Discovery'],['rt1d','1.4 Nuclei 3.2+ Templates'],['rt1e','1.5 Triase CVSS/EPSS/KEV'],['rt1f','1.6 Initial Access &amp; Phishing Sim']]],
      ['rt2','Fase 2 — Web Exploitation','rtfi2',[['rt2a','2.1 Intercepting Proxy'],['rt2b','2.2 SQL Injection Deep-Dive'],['rt2c','2.3 SSRF, CMDi &amp; SSTI'],['rt2d','2.4 XSS, CSP, CSRF &amp; CORS'],['rt2e','2.5 Smuggling, Upload &amp; LFI']]],
      ['rt3','Fase 3 — API, Logic &amp; AI Red','rtfi3',[['rt3a','3.1 IDOR/BOLA &amp; Access Ctrl'],['rt3b','3.2 Race Condition (TOCTOU)'],['rt3c','3.3 OWASP API Top 10:2023'],['rt3d','3.4 GraphQL, gRPC &amp; WS'],['rt3e','3.5 AI/LLM &amp; Agentic Red'],['rt3f','3.6 Mobile App Security']]],
      ['rt4','Fase 4 — Internal &amp; PrivEsc','rtfi4',[['rt4z','4.0 Internal Recon &amp; Scanning'],['rt4a','4.1 ARP/LLMNR &amp; NTLM Relay'],['rt4b','4.2 Password &amp; Hashcat'],['rt4c','4.3 Exploit &amp; Safe Shells'],['rt4d','4.4 Linux PrivEsc'],['rt4e','4.5 Windows PrivEsc']]],
      ['rt5','Fase 5 — AD, Kerberos &amp; C2','rtfi5',[['rt5a','5.1 AD &amp; BloodHound'],['rt5b','5.2 Kerberos Exploitation'],['rt5c','5.3 ADCS ESC1–ESC8'],['rt5d','5.4 Pivoting &amp; Ligolo-ng'],['rt5e','5.5 C2 &amp; Beaconing'],['rt5f','5.6 OPSEC &amp; Telemetry Surface'],['rt5g','5.7 Cloud &amp; Hybrid Identity']]],
      ['rt6','Fase 6 — Chaining &amp; Reporting','rtfi6',[['rt6a','6.1 Attack Chaining'],['rt6b','6.2 Post-Exploit &amp; Cleanup'],['rt6c','6.3 CVSS v4.0 Calculator'],['rt6d','6.4 Pentest Reporting'],['rt6e','6.5 Retesting &amp; Verification']]]
    ]
  },
  'blue-team': {
    title: 'Blue Team, SOC & Cyber Deception',
    sidebarTitle: 'CS 01 · Blue Team &amp; SOC',
    firstFase: 'bt1', startPage: 'btfi1', totalPhases: 6,
    topics: BT_TOPICS, labels: BT_TOPIC_LABELS, phaseMap: BT_PHASE_MAP, phaseNums: BT_PHASE_NUMS,
    phaseLast: BT_PHASE_LAST, phaseFirst: BT_PHASE_FIRST, pageLabels: BT_PAGE_LABELS,
    introMap: BT_PHASE_INTRO_MAP, pages: BT_PAGES, homeId: 'bthome',
    sidebar: [
      ['bt1','Fase 1 — Zero Trust &amp; Hardening','btfi1',[['bt1a','1.1 Defense-in-Depth &amp; ZT'],['bt1b','1.2 Segmentasi, NGFW &amp; IPS'],['bt1c','1.3 WAF, CRS &amp; DDoS'],['bt1d','1.4 Endpoint, CIS &amp; EDR'],['bt1e','1.5 Identity, FIDO2 &amp; PAM']]],
      ['bt2','Fase 2 — Telemetry &amp; SIEM','btfi2',[['bt2a','2.1 Telemetry Map'],['bt2b','2.2 Log Pipeline ECS/OCSF'],['bt2c','2.3 SIEM Arch &amp; Sizing'],['bt2d','2.4 SPL / KQL / EQL Lab'],['bt2e','2.5 SOC Tier 1–3 &amp; SOAR']]],
      ['bt3','Fase 3 — Detection Engineering','btfi3',[['bt3a','3.1 DaC &amp; Pyramid of Pain'],['bt3b','3.2 Sigma Rule Engineering'],['bt3c','3.3 Suricata 8, Zeek 9 &amp; JA4+'],['bt3d','3.4 YARA 4.x Authoring'],['bt3e','3.5 Triage, MISP &amp; Tuning']]],
      ['bt4','Fase 4 — Hunting &amp; Malware','btfi4',[['bt4a','4.1 Threat Hunting (PEAK)'],['bt4b','4.2 ATT&amp;CK Heatmap'],['bt4c','4.3 Static Malware &amp; Entropy'],['bt4d','4.4 Dynamic Sandboxing'],['bt4e','4.5 CTI &amp; STIX/TAXII']]],
      ['bt5','Fase 5 — Honeypot &amp; Deception','btfi5',[['bt5a','5.1 MITRE Engage &amp; Deception'],['bt5b','5.2 Cowrie, Dionaea &amp; T-Pot'],['bt5c','5.3 Isolasi VLAN 99'],['bt5d','5.4 Honeytokens &amp; AD Decoys'],['bt5e','5.5 Auto-Block SIEM Pipeline']]],
      ['bt6','Fase 6 — IR &amp; DFIR Forensics','btfi6',[['bt6a','6.1 PICERL &amp; NIST 800-61r3'],['bt6b','6.2 Containment Playbooks'],['bt6c','6.3 Volatility 3 Memory'],['bt6d','6.4 Disk &amp; Plaso Timeline'],['bt6e','6.5 Custody &amp; UU PDP 3×24h']]]
    ]
  },
  'purple-cloud': {
    title: 'Cloud, DevSecOps & Purple Team Mastery',
    sidebarTitle: 'CS 02 · Cloud &amp; Purple Team',
    firstFase: 'pc1', startPage: 'pcfi1', totalPhases: 5,
    topics: PC_TOPICS, labels: PC_TOPIC_LABELS, phaseMap: PC_PHASE_MAP, phaseNums: PC_PHASE_NUMS,
    phaseLast: PC_PHASE_LAST, phaseFirst: PC_PHASE_FIRST, pageLabels: PC_PAGE_LABELS,
    introMap: PC_PHASE_INTRO_MAP, pages: PC_PAGES, homeId: 'pchome',
    sidebar: [
      ['pc1','Fase 1 — Cloud Security &amp; IAM','pcfi1',[['pc1a','1.1 Shared Responsibility'],['pc1b','1.2 IAM Policy Engine'],['pc1c','1.3 VPC, SG &amp; IMDSv2'],['pc1d','1.4 KMS, Storage &amp; Secrets'],['pc1e','1.5 CSPM, CDR &amp; IaC']]],
      ['pc2','Fase 2 — Container &amp; K8s','pcfi2',[['pc2a','2.1 Namespaces &amp; Seccomp'],['pc2b','2.2 Distroless &amp; Trivy 0.77'],['pc2c','2.3 K8s RBAC &amp; OPA/Kyverno'],['pc2d','2.4 NetPolicy &amp; Falco eBPF']]],
      ['pc3','Fase 3 — CI/CD &amp; Supply Chain','pcfi3',[['pc3a','3.1 OWASP CI/CD &amp; PPE'],['pc3b','3.2 Gitleaks &amp; OIDC'],['pc3c','3.3 SCA &amp; Dep Confusion'],['pc3d','3.4 SBOM, SLSA &amp; Cosign'],['pc3e','3.5 Actions &amp; Runners']]],
      ['pc4','Fase 4 — AppSec, ASVS &amp; AI','pcfi4',[['pc4a','4.1 Shift-Left SSDLC Gates'],['pc4b','4.2 STRIDE/PASTA Modeling'],['pc4c','4.3 Semgrep SAST &amp; DAST'],['pc4d','4.4 OWASP ASVS Coding'],['pc4e','4.5 AI, RAG &amp; MCP Security']]],
      ['pc5','Fase 5 — Purple Team &amp; GRC','pcfi5',[['pc5a','5.1 Purple Team Loop'],['pc5b','5.2 Atomic Red &amp; Caldera'],['pc5c','5.3 Metrics &amp; FAIR Risk'],['pc5d','5.4 NIST CSF, ISO &amp; UU PDP'],['pc5e','5.5 Master Glosarium A–Z']]]
    ]
  }
};
var CS_ALL_TOPICS = CSF_TOPICS.concat(RT_TOPICS).concat(BT_TOPICS).concat(PC_TOPICS);
var CS_ALL_PAGES = CSF_PAGES.concat(RT_PAGES).concat(BT_PAGES).concat(PC_PAGES);
var CS_ALL_INTRO_MAP = Object.assign({}, CSF_PHASE_INTRO_MAP, RT_PHASE_INTRO_MAP, BT_PHASE_INTRO_MAP, PC_PHASE_INTRO_MAP);

// Backward-compatible redirects for legacy #cs* bookmarks
var LEGACY_CS_REDIRECT = {
  'cshome':'csffi0','csfi0':'csffi0','csfi1':'csffi1','csfi2':'rtfi1','csfi3':'rtfi2','csfi4':'rtfi4','csfi5':'pcfi1','csfi6':'btfi1',
  'cs0a':'csf0a','cs0b':'csf0b','cs0c':'csf0c','cs0d':'csf0d',
  'cs1a':'csf1a','cs1b':'csf2b','cs1c':'csf3c','cs1d':'csf4b',
  'cs2a':'rt1a','cs2b':'rt1b','cs2c':'rt1c','cs2d':'rt1e',
  'cs3a':'rt2a','cs3b':'rt2b','cs3c':'rt2c','cs3d':'rt3a','cs3e':'rt2d','cs3f':'rt3c',
  'cs4a':'rt4a','cs4b':'rt4d','cs4c':'rt5a','cs4d':'rt5d',
  'cs5a':'pc1a','cs5b':'pc2c','cs5c':'pc3a',
  'cs6a':'bt1a','cs6b':'bt2c','cs6c':'bt5b','cs6d':'bt6a','cs6e':'pc5e'
};

function findCsTrackByTopic(hash) {
  var keys = Object.keys(CS_TRACKS);
  for (var i = 0; i < keys.length; i++) {
    var k = keys[i];
    if (CS_TRACKS[k].topics.indexOf(hash) >= 0) return { id: k, track: CS_TRACKS[k], idx: CS_TRACKS[k].topics.indexOf(hash) };
  }
  return null;
}
function findCsTrackByPage(hash) {
  var keys = Object.keys(CS_TRACKS);
  for (var i = 0; i < keys.length; i++) {
    var k = keys[i];
    if (CS_TRACKS[k].pages.indexOf(hash) >= 0) return { id: k, track: CS_TRACKS[k] };
  }
  return null;
}

var currentIdx = 0;

// ── Inject nav bars ───────────────────────────────────────────────────────────
function injectNavBars() {
  var topics, phaseLastMap, phaseFirstMap, pageLabels;
  var ctNav = CS_TRACKS[activeCurriculum];
  if (ctNav) {
    topics = ctNav.topics; phaseLastMap = ctNav.phaseLast; phaseFirstMap = ctNav.phaseFirst; pageLabels = ctNav.pageLabels;
  } else if (activeCurriculum === 'language-model') {
    topics = LM_TOPICS; phaseLastMap = LM_PHASE_LAST; phaseFirstMap = LM_PHASE_FIRST; pageLabels = LM_PAGE_LABELS;
  } else if (activeCurriculum === 'mlops') {
    topics = MLOPS_TOPICS; phaseLastMap = MLOPS_PHASE_LAST; phaseFirstMap = MLOPS_PHASE_FIRST; pageLabels = MLOPS_PAGE_LABELS;
  } else if (activeCurriculum === 'ai-fundamentals') {
    topics = AIF_TOPICS; phaseLastMap = AIF_PHASE_LAST; phaseFirstMap = AIF_PHASE_FIRST; pageLabels = AIF_PAGE_LABELS;
  } else if (activeCurriculum === 'computer-vision') {
    topics = CV_TOPICS; phaseLastMap = CV_PHASE_LAST; phaseFirstMap = CV_PHASE_FIRST; pageLabels = CV_PAGE_LABELS;
  } else {
    topics = TOPICS; phaseLastMap = PHASE_LAST; phaseFirstMap = PHASE_FIRST; pageLabels = PAGE_LABELS;
  }

  topics.forEach(function(id, idx) {
    var el = document.getElementById(id);
    if (!el || el.querySelector('.topic-nav')) return;
    var isVeryLast = idx === topics.length - 1;
    var nextPageId = phaseLastMap[idx];
    var prevPageId = phaseFirstMap[idx];

    var nextLabel, nextBtn;
    if (isVeryLast) {
      nextLabel = t('nav.done') || 'Selesai!';
      nextBtn = '<button class="tnbtn primary" onclick="showLanding()">'+(t('nav.back-all')||'Kembali ke Semua Topik')+' ↺</button>';
    } else if (nextPageId) {
      nextLabel = (isEnLang() && EN_PAGE_LABELS[nextPageId]) ? EN_PAGE_LABELS[nextPageId] : (pageLabels[nextPageId] || nextPageId);
      nextBtn = '<button class="tnbtn primary" onclick="goToPage(\''+nextPageId+'\')">'+(t('nav.next')||'Selanjutnya →')+'</button>';
    } else {
      var nextTid = topics[idx+1];
      nextLabel = (isEnLang() && EN_TOPIC_LABELS[nextTid]) ? EN_TOPIC_LABELS[nextTid] : ((ctNav ? ctNav.labels : activeCurriculum === 'language-model' ? LM_TOPIC_LABELS : activeCurriculum === 'mlops' ? MLOPS_TOPIC_LABELS : activeCurriculum === 'ai-fundamentals' ? AIF_TOPIC_LABELS : activeCurriculum === 'computer-vision' ? CV_TOPIC_LABELS : TOPIC_LABELS)[nextTid] || '');
      nextBtn = '<button class="tnbtn primary next-btn-t" data-idx="'+idx+'">'+(t('nav.next')||'Selanjutnya →')+'</button>';
    }

    var prevBtn;
    if (prevPageId === 'home' || prevPageId === 'lmhome' || prevPageId === 'mlopshome' || prevPageId === 'aifhome' || prevPageId === 'cvhome' || prevPageId === 'csfhome' || prevPageId === 'rthome' || prevPageId === 'bthome' || prevPageId === 'pchome') {
      prevBtn = '<button class="tnbtn" onclick="showLanding()">← '+(t('sidebar.back')||'Semua Topik')+'</button>';
    } else if (prevPageId) {
      prevBtn = '<button class="tnbtn" onclick="goToPage(\''+prevPageId+'\')">'+(t('nav.prev')||'← Sebelumnya')+'</button>';
    } else if (idx > 0) {
      prevBtn = '<button class="tnbtn prev-btn" data-idx="'+idx+'">'+(t('nav.prev')||'← Sebelumnya')+'</button>';
    } else {
      prevBtn = '<button class="tnbtn" disabled>'+(t('nav.prev')||'← Sebelumnya')+'</button>';
    }

    var doneBtn = '<button type="button" class="tnbtn tnbtn-done" data-done-id="'+id+'" onclick="toggleTopicDone(\''+id+'\')">'+((typeof isTopicDone === 'function' && isTopicDone(id)) ? (t('progress.done')||'Selesai ✓') : (t('progress.mark')||'Tandai Selesai'))+'</button>';
    var nav = document.createElement('div');
    nav.className = 'topic-nav';
    nav.innerHTML =
      '<div class="topic-nav-info">'
      + '<div class="topic-nav-counter">'+(t('nav.topic')||'Topik')+' '+(idx+1)+' / '+topics.length+'</div>'
      + '<div class="topic-nav-title">'+nextLabel+'</div>'
      + '</div>'
      + '<div class="topic-nav-btns">'+doneBtn+prevBtn+nextBtn+'</div>';
    el.appendChild(nav);
  });
}

// ── hideAll ───────────────────────────────────────────────────────────────────
var AA_PAGES = ['glossary','fi0','fi1','fi2','fi3','fi4','fi5'];
var LM_PAGES = ['lmfi1','lmfi2','lmfi3','lmfi4','lmfi5','lmfi6'];
var MLOPS_PAGES = ['mlopsfi1','mlopsfi2','mlopsfi3','mlopsfi4','mlopsfi5'];

function hideAll() {
  var allPageIds = AA_PAGES.concat(LM_PAGES).concat(MLOPS_PAGES).concat(AIF_PAGES).concat(CV_PAGES).concat(CS_ALL_PAGES);
  allPageIds.forEach(function(id){
    var el = document.getElementById(id);
    if (el) { el.classList.remove('page-home--active'); el.classList.remove('fase-intro--active'); }
  });
  TOPICS.concat(LM_TOPICS).concat(MLOPS_TOPICS).concat(AIF_TOPICS).concat(CV_TOPICS).concat(CS_ALL_TOPICS).forEach(function(id){
    var el = document.getElementById(id);
    if (el) el.classList.remove('sub--active');
  });
  document.querySelectorAll('.cs').forEach(function(s){ s.style.display='none'; });
}

// ── goToPage ──────────────────────────────────────────────────────────────────
var HOME_PAGE_IDS = ['glossary'];

function goToPage(pageId, skipPush) {
  // cari fase yang harus di-load untuk page ini
  var faseId = null;
  Object.keys(PHASE_INTRO_MAP).forEach(function(k){ if (PHASE_INTRO_MAP[k] === pageId) faseId = k; });
  Object.keys(MLOPS_PHASE_INTRO_MAP).forEach(function(k){ if (MLOPS_PHASE_INTRO_MAP[k] === pageId) faseId = faseId || k; });
  Object.keys(LM_PHASE_INTRO_MAP).forEach(function(k){ if (LM_PHASE_INTRO_MAP[k] === pageId) faseId = k; });
  Object.keys(AIF_PHASE_INTRO_MAP).forEach(function(k){ if (AIF_PHASE_INTRO_MAP[k] === pageId) faseId = k; });
  Object.keys(CV_PHASE_INTRO_MAP).forEach(function(k){ if (CV_PHASE_INTRO_MAP[k] === pageId) faseId = k; });
  Object.keys(CS_ALL_INTRO_MAP).forEach(function(k){ if (CS_ALL_INTRO_MAP[k] === pageId) faseId = k; });

  if (faseId) {
    loadFase(faseId).then(function(){
      _showPage(pageId, skipPush);
      // Auto-open sidebar submenu for this fase
      document.querySelectorAll('.sits').forEach(function(i){i.classList.remove('open');});
      document.querySelectorAll('.sph').forEach(function(p){p.classList.remove('active');});
      var grp = document.getElementById(faseId);
      if (grp) { grp.classList.add('open'); if (grp.previousElementSibling) grp.previousElementSibling.classList.add('active'); }
    });
  } else {
    _showPage(pageId, skipPush);
  }
}

function _showPage(pageId, skipPush) {
  hideAll();
  var el = document.getElementById(pageId);
  if (!el) return;
  if (HOME_PAGE_IDS.indexOf(pageId) !== -1) {
    el.classList.add('page-home--active');
  } else {
    el.classList.add('fase-intro--active');
    var parentSection = el.closest('.cs');
    if (parentSection) parentSection.style.display = 'block';
  }
  if (!skipPush) history.pushState(null,'','#'+pageId);
  document.querySelector('.main').scrollTo({top:0,behavior:'smooth'});
  window.scrollTo({top:0,behavior:'smooth'});
}

// ── goTo ──────────────────────────────────────────────────────────────────────
function goTo(idx, skipPush) {
  var ctGo = CS_TRACKS[activeCurriculum];
  var topics = ctGo ? ctGo.topics : activeCurriculum === 'language-model' ? LM_TOPICS : activeCurriculum === 'mlops' ? MLOPS_TOPICS : activeCurriculum === 'ai-fundamentals' ? AIF_TOPICS : activeCurriculum === 'computer-vision' ? CV_TOPICS : TOPICS;
  var phaseMap = ctGo ? ctGo.phaseMap : activeCurriculum === 'language-model' ? LM_PHASE_MAP : activeCurriculum === 'mlops' ? MLOPS_PHASE_MAP : activeCurriculum === 'ai-fundamentals' ? AIF_PHASE_MAP : activeCurriculum === 'computer-vision' ? CV_PHASE_MAP : PHASE_MAP;
  var phaseNums = ctGo ? ctGo.phaseNums : activeCurriculum === 'language-model' ? LM_PHASE_NUMS : activeCurriculum === 'mlops' ? MLOPS_PHASE_NUMS : activeCurriculum === 'ai-fundamentals' ? AIF_PHASE_NUMS : activeCurriculum === 'computer-vision' ? CV_PHASE_NUMS : PHASE_NUMS;
  var phaseIntroMap = ctGo ? ctGo.introMap : activeCurriculum === 'language-model' ? LM_PHASE_INTRO_MAP : activeCurriculum === 'mlops' ? MLOPS_PHASE_INTRO_MAP : activeCurriculum === 'ai-fundamentals' ? AIF_PHASE_INTRO_MAP : activeCurriculum === 'computer-vision' ? CV_PHASE_INTRO_MAP : PHASE_INTRO_MAP;

  if (idx < 0 || idx >= topics.length) return;
  var nextId = topics[idx];
  var faseId = phaseMap[nextId];

  loadFase(faseId).then(function(){
    hideAll();
    var el = document.getElementById(nextId);
    if (!el) return;
    el.classList.add('sub--active');
    currentIdx = idx;

    var parentSection = el.closest('.cs');
    if (parentSection) parentSection.style.display = 'block';

    document.querySelector('.main').scrollTo({top:0,behavior:'smooth'});
    window.scrollTo({top:0,behavior:'smooth'});
    if (!skipPush) history.pushState(null,'','#'+nextId);

    document.querySelectorAll('.sit').forEach(function(a){
      a.classList.toggle('active', a.getAttribute('href')==='#'+nextId);
    });

    if (faseId) {
      document.querySelectorAll('.sits').forEach(function(i){i.classList.remove('open');});
      document.querySelectorAll('.sph').forEach(function(p){p.classList.remove('active');});
      var grp = document.getElementById(faseId);
      if (grp) { grp.classList.add('open'); if (grp.previousElementSibling) grp.previousElementSibling.classList.add('active'); }
      var pv = document.getElementById('pv');
      if (pv) pv.textContent = phaseNums[faseId]||'1';
      var ptot = document.getElementById('ptot');
      if (ptot) ptot.textContent = ctGo ? ctGo.totalPhases : activeCurriculum === 'language-model' ? 6 : activeCurriculum === 'computer-vision' ? 6 : activeCurriculum === 'ai-fundamentals' ? 6 : activeCurriculum === 'mlops' ? 5 : 6;
    }

    el.querySelectorAll('.cbar-fill').forEach(function(bar){
      var tw = bar.style.getPropertyValue('--tw') || bar.getAttribute('data-tw');
      if (!bar.getAttribute('data-tw')) bar.setAttribute('data-tw', bar.style.width||tw);
      bar.style.width='0';
      setTimeout(function(){ bar.style.transition='width 1.2s cubic-bezier(.4,0,.2,1)'; bar.style.width=bar.getAttribute('data-tw')||tw; },80);
    });
    // Ensure canvases redraw cleanly once the active topic is visible & keep aspect ratio locked
    requestAnimationFrame(function(){
      window.dispatchEvent(new Event('resize'));
      syncResponsiveCanvases(el);
      setTimeout(function(){
        window.dispatchEvent(new Event('resize'));
        syncResponsiveCanvases(el);
      }, 60);
    });
  });
}

// ── Button delegation (prev/next) ─────────────────────────────────────────────
document.addEventListener('click', function(e){
  var pb = e.target.closest('.prev-btn');
  var nb = e.target.closest('.next-btn-t');
  if (pb) goTo(parseInt(pb.dataset.idx)-1);
  if (nb) goTo(parseInt(nb.dataset.idx)+1);
});

// ── Init ──────────────────────────────────────────────────────────────────────
function enterCurriculum(id, label) {
  activeCurriculum = id;
  hideAll();
  document.getElementById('landing').classList.remove('landing--active');
  document.getElementById('sidebar').classList.remove('sidebar--hidden');
  document.getElementById('layout').classList.remove('layout--no-sidebar');
  renderSidebar(id);
  document.getElementById('header-sub').textContent = getCurricLabel(id) || label;
  var ham = document.querySelector('.ham');
  if (ham) ham.classList.add('ham--visible');
}

(function(){
  var rawHash = location.hash.replace('#','');
  var hash = LEGACY_CS_REDIRECT[rawHash] || rawHash;
  document.querySelectorAll('.cs').forEach(function(s){ s.style.display='none'; });

  var lmTopicIdx = LM_TOPICS.indexOf(hash);
  var aaTopicIdx = TOPICS.indexOf(hash);
  var mlopsTopicIdx = MLOPS_TOPICS.indexOf(hash);
  var aifTopicIdx = AIF_TOPICS.indexOf(hash);
  var cvTopicIdx = CV_TOPICS.indexOf(hash);
  var csTopicHit = findCsTrackByTopic(hash);
  var csPageHit = findCsTrackByPage(hash);

  if (!hash || hash === 'landing' || hash === 'track-ai' || hash === 'ai' || hash === 'track-cyber' || hash === 'cybersecurity' || hash === 'cyber') {
    document.getElementById('landing').classList.add('landing--active');
    document.getElementById('sidebar').classList.add('sidebar--hidden');
    var ham = document.querySelector('.ham'); if (ham) ham.classList.remove('ham--visible');
    if (hash === 'track-cyber' || hash === 'cybersecurity' || hash === 'cyber') selectDomain('cyber', true);
    else if (hash === 'track-ai' || hash === 'ai') selectDomain('ai', true);
    else {
      var savedDom = null;
      try { savedDom = sessionStorage.getItem('pts_active_domain'); } catch (e) {}
      if (savedDom === 'cyber' || savedDom === 'ai') selectDomain(savedDom, true);
    }
  } else if (aifTopicIdx >= 0) {
    enterCurriculum('ai-fundamentals','AI Fundamentals dari Nol');
    goTo(aifTopicIdx, true);
  } else if (AIF_PAGES.indexOf(hash) >= 0) {
    enterCurriculum('ai-fundamentals','AI Fundamentals dari Nol');
    var aifFaseId = null;
    Object.keys(AIF_PHASE_INTRO_MAP).forEach(function(k){ if (AIF_PHASE_INTRO_MAP[k]===hash) aifFaseId=k; });
    if (aifFaseId) loadFase(aifFaseId).then(function(){ goToPage(hash, true); });
    else goToPage(hash, true);
  } else if (cvTopicIdx >= 0) {
    enterCurriculum('computer-vision','Computer Vision Mastery');
    goTo(cvTopicIdx, true);
  } else if (CV_PAGES.indexOf(hash) >= 0) {
    enterCurriculum('computer-vision','Computer Vision Mastery');
    var cvFaseId = null;
    Object.keys(CV_PHASE_INTRO_MAP).forEach(function(k){ if (CV_PHASE_INTRO_MAP[k]===hash) cvFaseId=k; });
    if (cvFaseId) loadFase(cvFaseId).then(function(){ goToPage(hash, true); });
    else goToPage(hash, true);
  } else if (lmTopicIdx >= 0) {
    enterCurriculum('language-model','Language Model Fundamentals');
    goTo(lmTopicIdx, true);
  } else if (LM_PAGES.indexOf(hash) >= 0) {
    enterCurriculum('language-model','Language Model Fundamentals');
    var lmFaseId = null;
    Object.keys(LM_PHASE_INTRO_MAP).forEach(function(k){ if (LM_PHASE_INTRO_MAP[k]===hash) lmFaseId=k; });
    if (lmFaseId) loadFase(lmFaseId).then(function(){ goToPage(hash, true); });
    else goToPage(hash, true);
  } else if (aaTopicIdx >= 0) {
    enterCurriculum('agentic-ai','Agentic AI Mastery');
    goTo(aaTopicIdx, true);
  } else if (AA_PAGES.indexOf(hash) >= 0) {
    enterCurriculum('agentic-ai','Agentic AI Mastery');
    var faseId = null;
    Object.keys(PHASE_INTRO_MAP).forEach(function(k){ if (PHASE_INTRO_MAP[k]===hash) faseId=k; });
    if (faseId) loadFase(faseId).then(function(){ goToPage(hash, true); });
    else goToPage(hash, true);
  } else if (csTopicHit) {
    enterCurriculum(csTopicHit.id, csTopicHit.track.title);
    goTo(csTopicHit.idx, true);
  } else if (csPageHit) {
    enterCurriculum(csPageHit.id, csPageHit.track.title);
    var csFaseId = null;
    Object.keys(csPageHit.track.introMap).forEach(function(k){ if (csPageHit.track.introMap[k]===hash) csFaseId=k; });
    if (csFaseId) loadFase(csFaseId).then(function(){ goToPage(hash, true); });
    else goToPage(hash, true);
  } else if (mlopsTopicIdx >= 0) {
    enterCurriculum('mlops','MLOps & Model Deployment');
    goTo(mlopsTopicIdx, true);
  } else if (MLOPS_PAGES.indexOf(hash) >= 0) {
    enterCurriculum('mlops','MLOps & Model Deployment');
    var mlopsFaseId = null;
    Object.keys(MLOPS_PHASE_INTRO_MAP).forEach(function(k){ if (MLOPS_PHASE_INTRO_MAP[k]===hash) mlopsFaseId=k; });
    if (mlopsFaseId) loadFase(mlopsFaseId).then(function(){ goToPage(hash, true); });
    else goToPage(hash, true);
  } else {
    document.getElementById('landing').classList.add('landing--active');
    document.getElementById('sidebar').classList.add('sidebar--hidden');
  }

  window.addEventListener('popstate', function() {
    var rawH = location.hash.replace('#','');
    var h = LEGACY_CS_REDIRECT[rawH] || rawH;
    if (!h || h === 'landing' || h === 'track-ai' || h === 'ai' || h === 'track-cyber' || h === 'cybersecurity' || h === 'cyber') {
      showLanding();
      if (h === 'track-cyber' || h === 'cybersecurity' || h === 'cyber') selectDomain('cyber', true);
      else if (h === 'track-ai' || h === 'ai') selectDomain('ai', true);
      return;
    }
    var lmIdx = LM_TOPICS.indexOf(h), aaIdx = TOPICS.indexOf(h), mlIdx = MLOPS_TOPICS.indexOf(h), aifIdx = AIF_TOPICS.indexOf(h), cvIdx = CV_TOPICS.indexOf(h);
    var csHitPop = findCsTrackByTopic(h), csPagePop = findCsTrackByPage(h);
    if (aifIdx >= 0) {
      if (activeCurriculum !== 'ai-fundamentals') enterCurriculum('ai-fundamentals','AI Fundamentals dari Nol');
      goTo(aifIdx, true);
    } else if (csHitPop) {
      if (activeCurriculum !== csHitPop.id) enterCurriculum(csHitPop.id, csHitPop.track.title);
      goTo(csHitPop.idx, true);
    } else if (cvIdx >= 0) {
      if (activeCurriculum !== 'computer-vision') enterCurriculum('computer-vision','Computer Vision Mastery');
      goTo(cvIdx, true);
    } else if (lmIdx >= 0) {
      if (activeCurriculum !== 'language-model') enterCurriculum('language-model','Language Model Fundamentals');
      goTo(lmIdx, true);
    } else if (aaIdx >= 0) {
      if (activeCurriculum !== 'agentic-ai') enterCurriculum('agentic-ai','Agentic AI Mastery');
      goTo(aaIdx, true);
    } else if (mlIdx >= 0) {
      if (activeCurriculum !== 'mlops') enterCurriculum('mlops','MLOps & Model Deployment');
      goTo(mlIdx, true);
    } else if (AIF_PAGES.indexOf(h) >= 0) {
      if (activeCurriculum !== 'ai-fundamentals') enterCurriculum('ai-fundamentals','AI Fundamentals dari Nol');
      goToPage(h, true);
    } else if (CV_PAGES.indexOf(h) >= 0) {
      if (activeCurriculum !== 'computer-vision') enterCurriculum('computer-vision','Computer Vision Mastery');
      goToPage(h, true);
    } else if (LM_PAGES.indexOf(h) >= 0) {
      if (activeCurriculum !== 'language-model') enterCurriculum('language-model','Language Model Fundamentals');
      goToPage(h, true);
    } else if (AA_PAGES.indexOf(h) >= 0) {
      if (activeCurriculum !== 'agentic-ai') enterCurriculum('agentic-ai','Agentic AI Mastery');
      goToPage(h, true);
    } else if (csPagePop) {
      if (activeCurriculum !== csPagePop.id) enterCurriculum(csPagePop.id, csPagePop.track.title);
      goToPage(h, true);
    } else if (MLOPS_PAGES.indexOf(h) >= 0) {
      if (activeCurriculum !== 'mlops') enterCurriculum('mlops','MLOps & Model Deployment');
      goToPage(h, true);
    }
  });
})();

// ── Read-only PDF download counter (GitHub Releases) ──────────────────────────
(function loadPdfDownloadCounts() {
  var elId = document.getElementById('dl-count-id');
  var elEn = document.getElementById('dl-count-en');
  if (!elId && !elEn) return;

  var OWNER_REPO = 'MuhammadHasbiAshshiddieqy/MuhammadHasbiAshshiddieqy.github.io';
  var TAG = 'cybersecurity-guide-v1.0';
  var ASSET_ID = 'Panduan-Praktis-Cybersecurity-A-Z.pdf';
  var ASSET_EN = 'Practical-Cybersecurity-Guide-A-Z.pdf';
  var CACHE_KEY = 'pts_pdf_dl_v1';
  var CACHE_TTL_MS = 30 * 1000;

  function formatCount(n, lang) {
    var num = Number(n);
    if (!Number.isFinite(num) || num < 0) return '—';
    var formatted = num.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US');
    return formatted + (lang === 'id' ? ' unduhan' : (num === 1 ? ' download' : ' downloads'));
  }

  function renderCounts(idCount, enCount) {
    if (elId && idCount !== null && idCount !== undefined) elId.textContent = formatCount(idCount, 'id');
    if (elEn && enCount !== null && enCount !== undefined) elEn.textContent = formatCount(enCount, 'en');
  }

  function readCache() {
    try {
      var raw = sessionStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || Date.now() - parsed.ts > CACHE_TTL_MS) return null;
      return parsed;
    } catch (e) { return null; }
  }

  function writeCache(idCount, enCount) {
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), id: idCount, en: enCount }));
    } catch (e) {}
  }

  function fetchShieldFallback(assetName) {
    var url = 'https://img.shields.io/github/downloads/' + OWNER_REPO + '/' + TAG + '/' + assetName + '.json';
    return fetch(url, { cache: 'no-store' })
      .then(function(r) { return r.ok ? r.json() : null; })
      .then(function(data) {
        if (!data || typeof data.value !== 'string') return null;
        var clean = data.value.trim();
        var m = clean.match(/^(\d+(?:\.\d+)?[kKmM]?)\b/);
        if (!m) return null;
        if (/^\d+$/.test(m[1])) return parseInt(m[1], 10);
        return m[1];
      })
      .catch(function() { return null; });
  }

  function fetchCounts(force) {
    if (!force) {
      var cached = readCache();
      if (cached) {
        renderCounts(cached.id, cached.en);
        return;
      }
    }
    fetch('https://api.github.com/repos/' + OWNER_REPO + '/releases/tags/' + TAG, {
      headers: { 'Accept': 'application/vnd.github+json' },
      cache: 'no-store'
    })
      .then(function(r) {
        if (!r.ok) throw new Error('GH API ' + r.status);
        return r.json();
      })
      .then(function(release) {
        var idCount = null, enCount = null;
        (release.assets || []).forEach(function(a) {
          if (a.name === ASSET_ID && typeof a.download_count === 'number') idCount = a.download_count;
          if (a.name === ASSET_EN && typeof a.download_count === 'number') enCount = a.download_count;
        });
        if (idCount !== null || enCount !== null) {
          renderCounts(idCount, enCount);
          writeCache(idCount, enCount);
        }
      })
      .catch(function() {
        Promise.all([fetchShieldFallback(ASSET_ID), fetchShieldFallback(ASSET_EN)]).then(function(res) {
          var idVal = res[0], enVal = res[1];
          if (typeof idVal === 'number' || typeof enVal === 'number') {
            renderCounts(idVal, enVal);
            writeCache(idVal, enVal);
          } else {
            if (elId && typeof idVal === 'string') elId.textContent = idVal + ' unduhan';
            if (elEn && typeof enVal === 'string') elEn.textContent = enVal + ' downloads';
          }
        });
      });
  }

  window.handlePdfDownloadClick = function() {
    try { sessionStorage.removeItem(CACHE_KEY); } catch (e) {}
    setTimeout(function() { fetchCounts(true); }, 4000);
    setTimeout(function() { fetchCounts(true); }, 10000);
  };

  fetchCounts(false);
})();

// ── Learning Progress Tracker (localStorage: pts_progress_v1) ────────────────
(function initProgressTracker() {
  var PROG_KEY = 'pts_progress_v1';

  function getCompletedMap() {
    try {
      var raw = localStorage.getItem(PROG_KEY);
      if (!raw) return {};
      var parsed = JSON.parse(raw);
      return (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function saveCompletedMap(map) {
    try { localStorage.setItem(PROG_KEY, JSON.stringify(map)); } catch (e) {}
  }

  function isTopicDone(id) {
    if (!id) return false;
    return !!getCompletedMap()[id];
  }

  function getCurricTopics(cid) {
    if (!cid) return [];
    if (typeof CS_TRACKS !== 'undefined' && CS_TRACKS[cid]) return CS_TRACKS[cid].topics;
    if (cid === 'ai-fundamentals') return AIF_TOPICS;
    if (cid === 'language-model') return LM_TOPICS;
    if (cid === 'computer-vision') return CV_TOPICS;
    if (cid === 'agentic-ai') return TOPICS;
    if (cid === 'mlops') return MLOPS_TOPICS;
    return [];
  }

  function renderSidebarProgress(cid) {
    var sc = document.getElementById('sidebar-content');
    if (!sc) return;
    var existing = document.getElementById('sb-progress-bar');
    if (existing) existing.remove();
    var topics = getCurricTopics(cid);
    if (!topics.length) return;

    var box = document.createElement('div');
    box.id = 'sb-progress-bar';
    box.className = 'sb-progress';
    box.innerHTML =
      '<div class="sb-progress-hdr">'
      + '<span>' + (typeof t === 'function' ? (t('progress.label') || 'Progres Belajar') : 'Progres Belajar') + '</span>'
      + '<button type="button" class="sb-progress-reset" onclick="resetProgress()">' + (typeof t === 'function' ? (t('progress.reset') || 'Reset') : 'Reset') + '</button>'
      + '</div>'
      + '<div class="sb-progress-track"><div class="sb-progress-fill" id="sb-progress-fill"></div></div>'
      + '<div class="sb-progress-stats"><span id="sb-progress-count">0 / ' + topics.length + '</span><span id="sb-progress-pct">0%</span></div>';

    var lbl = sc.querySelector('.sidebar-topic-label');
    if (lbl && lbl.parentNode === sc) {
      if (lbl.nextSibling) sc.insertBefore(box, lbl.nextSibling);
      else sc.appendChild(box);
    } else {
      sc.insertBefore(box, sc.firstChild);
    }
    updateProgressUI();
  }

  function updateProgressUI() {
    var map = getCompletedMap();
    var doneLbl = (typeof t === 'function' ? t('progress.done') : '') || 'Selesai ✓';
    var markLbl = (typeof t === 'function' ? t('progress.mark') : '') || 'Tandai Selesai';

    // 1. Update bottom nav complete buttons
    document.querySelectorAll('.tnbtn-done[data-done-id]').forEach(function(btn) {
      var id = btn.getAttribute('data-done-id');
      var done = !!map[id];
      btn.classList.toggle('is-done', done);
      btn.setAttribute('aria-pressed', done ? 'true' : 'false');
      btn.textContent = done ? doneLbl : markLbl;
    });

    // 2. Update sidebar links
    document.querySelectorAll('#sidebar-content .sit').forEach(function(a) {
      var href = a.getAttribute('href') || '';
      if (href.charAt(0) !== '#') return;
      var id = href.slice(1);
      a.classList.toggle('is-done', !!map[id]);
    });

    // 3. Update active curriculum .flist-item cards
    var curTopics = getCurricTopics(activeCurriculum);
    if (curTopics.length) {
      document.querySelectorAll('.flist-item').forEach(function(card) {
        var oc = card.getAttribute('onclick') || '';
        var m = oc.match(/goTo\(\s*(\d+)\s*\)/);
        if (!m) return;
        var tid = curTopics[parseInt(m[1], 10)];
        card.classList.toggle('is-done', !!(tid && map[tid]));
      });
    }

    // 4. Update sidebar progress bar
    var sbBar = document.getElementById('sb-progress-bar');
    if (sbBar && curTopics.length) {
      var doneCount = 0;
      curTopics.forEach(function(tid) { if (map[tid]) doneCount++; });
      var pct = Math.round((doneCount / curTopics.length) * 100);
      var fill = document.getElementById('sb-progress-fill');
      var cnt = document.getElementById('sb-progress-count');
      var pctEl = document.getElementById('sb-progress-pct');
      var lblEl = sbBar.querySelector('.sb-progress-hdr span');
      var rstEl = sbBar.querySelector('.sb-progress-reset');
      if (fill) fill.style.width = pct + '%';
      if (cnt) cnt.textContent = doneCount + ' / ' + curTopics.length;
      if (pctEl) pctEl.textContent = pct + '%';
      if (lblEl && typeof t === 'function') lblEl.textContent = t('progress.label') || 'Progres Belajar';
      if (rstEl && typeof t === 'function') rstEl.textContent = t('progress.reset') || 'Reset';
    }

    // 5. Update landing .topic-card[data-curric] progress badges
    document.querySelectorAll('.topic-card[data-curric]').forEach(function(card) {
      var cid = card.getAttribute('data-curric');
      var list = getCurricTopics(cid);
      var meta = card.querySelector('.topic-card-meta');
      if (!meta || !list.length) return;
      var oldBadge = meta.querySelector('.card-prog-badge');
      var dc = 0;
      list.forEach(function(tid) { if (map[tid]) dc++; });
      if (dc > 0) {
        if (!oldBadge) {
          oldBadge = document.createElement('span');
          oldBadge.className = 'card-prog-badge';
          meta.appendChild(oldBadge);
        }
        oldBadge.textContent = dc + '/' + list.length + ' ✓';
      } else if (oldBadge) {
        oldBadge.remove();
      }
    });
  }

  function toggleTopicDone(id) {
    if (!id) return;
    var map = getCompletedMap();
    if (map[id]) delete map[id];
    else map[id] = 1;
    saveCompletedMap(map);
    updateProgressUI();
  }

  function resetProgress() {
    var msg = (typeof t === 'function' ? t('progress.reset.confirm') : '') || 'Hapus seluruh progres belajar yang tersimpan?';
    if (typeof confirm === 'function' && !confirm(msg)) return;
    saveCompletedMap({});
    updateProgressUI();
  }

  window.getCompletedMap = getCompletedMap;
  window.isTopicDone = isTopicDone;
  window.toggleTopicDone = toggleTopicDone;
  window.resetProgress = resetProgress;
  window.renderSidebarProgress = renderSidebarProgress;
  window.updateProgressUI = updateProgressUI;

  updateProgressUI();
})();

// ── Global Command-Palette Search (Cmd+K / Ctrl+K) ───────────────────────────
(function initGlobalSearch() {
  var searchIndex = null;
  var activeIdx = 0;
  var currentHits = [];

  function escapeHtml(s) {
    return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  function buildIndex() {
    var items = [];
    var specs = [
      { id: 'ai-fundamentals', domain: 'ai', nameId: 'AI Fundamentals dari Nol', topics: AIF_TOPICS, labels: AIF_TOPIC_LABELS, phaseMap: AIF_PHASE_MAP },
      { id: 'language-model', domain: 'ai', nameId: 'Language Model Fundamentals', topics: LM_TOPICS, labels: LM_TOPIC_LABELS, phaseMap: LM_PHASE_MAP },
      { id: 'computer-vision', domain: 'ai', nameId: 'Computer Vision Mastery', topics: CV_TOPICS, labels: CV_TOPIC_LABELS, phaseMap: CV_PHASE_MAP },
      { id: 'agentic-ai', domain: 'ai', nameId: 'Agentic AI Mastery', topics: TOPICS, labels: TOPIC_LABELS, phaseMap: PHASE_MAP },
      { id: 'mlops', domain: 'ai', nameId: 'MLOps & Model Deployment', topics: MLOPS_TOPICS, labels: MLOPS_TOPIC_LABELS, phaseMap: MLOPS_PHASE_MAP },
      { id: 'cyber-foundations', domain: 'cyber', nameId: 'Cybersecurity Foundations', topics: CSF_TOPICS, labels: CSF_TOPIC_LABELS, phaseMap: CSF_PHASE_MAP },
      { id: 'red-team', domain: 'cyber', nameId: 'Red Team & Offensive Pentesting', topics: RT_TOPICS, labels: RT_TOPIC_LABELS, phaseMap: RT_PHASE_MAP },
      { id: 'blue-team', domain: 'cyber', nameId: 'Blue Team, SOC & Cyber Deception', topics: BT_TOPICS, labels: BT_TOPIC_LABELS, phaseMap: BT_PHASE_MAP },
      { id: 'purple-cloud', domain: 'cyber', nameId: 'Cloud, DevSecOps & Purple Team Mastery', topics: PC_TOPICS, labels: PC_TOPIC_LABELS, phaseMap: PC_PHASE_MAP }
    ];

    specs.forEach(function(sp) {
      var nameEn = EN_CURRIC_LABELS[sp.id] || sp.nameId;
      sp.topics.forEach(function(tid, idx) {
        var lblId = sp.labels[tid] || tid;
        var lblEn = EN_TOPIC_LABELS[tid] || lblId;
        var pid = sp.phaseMap[tid] || '';
        var phEn = (EN_PHASE_TITLES[pid] || '').replace(/&amp;/g, '&');
        var hay = (tid + ' ' + lblId + ' ' + lblEn + ' ' + sp.nameId + ' ' + nameEn + ' ' + phEn + ' ' + sp.domain).toLowerCase();
        items.push({
          kind: 'topic',
          domain: sp.domain,
          curricId: sp.id,
          curricIdName: sp.nameId,
          curricEnName: nameEn,
          topicId: tid,
          topicIdx: idx,
          titleId: lblId,
          titleEn: lblEn,
          phaseEn: phEn,
          hay: hay
        });
      });
    });

    // Include #glossary entries
    document.querySelectorAll('#glossary .gc').forEach(function(card) {
      var termEl = card.querySelector('.gt') || card.querySelector('h4') || card.querySelector('strong');
      var descEl = card.querySelector('.gd') || card.querySelector('p');
      var term = termEl ? termEl.textContent.trim() : card.textContent.trim().slice(0, 48);
      var desc = descEl ? descEl.textContent.trim() : '';
      if (!term) return;
      items.push({
        kind: 'glossary',
        domain: 'glossary',
        curricId: 'agentic-ai',
        curricIdName: 'Glosarium',
        curricEnName: 'Glossary',
        topicId: 'glossary',
        topicIdx: -1,
        titleId: term,
        titleEn: term,
        phaseEn: desc.slice(0, 120),
        hay: (term + ' ' + desc + ' glosarium glossary').toLowerCase()
      });
    });

    return items;
  }

  function ensureIndex() {
    if (!searchIndex) searchIndex = buildIndex();
    return searchIndex;
  }

  function scoreItem(it, q) {
    if (!q) return it.kind === 'topic' ? 1 : 0;
    var isEn = (typeof isEnLang === 'function') && isEnLang();
    var title = (isEn ? it.titleEn : it.titleId).toLowerCase();
    var otherTitle = (isEn ? it.titleId : it.titleEn).toLowerCase();
    if (it.topicId.toLowerCase() === q) return 120;
    if (title.indexOf(q) === 0) return 100;
    if (otherTitle.indexOf(q) === 0) return 90;
    if (title.indexOf(q) >= 0) return 75;
    if (otherTitle.indexOf(q) >= 0) return 65;
    if (it.topicId.toLowerCase().indexOf(q) >= 0) return 55;
    if (it.hay.indexOf(q) >= 0) return it.kind === 'topic' ? 35 : 25;
    return 0;
  }

  function renderResults(rawQ) {
    var listEl = document.getElementById('search-results');
    var countEl = document.getElementById('search-count');
    if (!listEl) return;

    var q = (rawQ || '').trim().toLowerCase();
    var all = ensureIndex();
    var scored = [];

    if (!q) {
      // Show curated starting points from both domains
      var starterIds = ['aif0a','aif0m','lm4g','mlops2f','s0a','csf0a','csf1g','rt1a','rt1f','rt2a','rt3f','rt5g','bt1a','pc1a'];
      starterIds.forEach(function(sid) {
        var found = all.find(function(x) { return x.topicId === sid; });
        if (found) scored.push({ item: found, score: 1 });
      });
    } else {
      var tokens = q.split(/\s+/).filter(Boolean);
      all.forEach(function(it) {
        var s = 0;
        for (var i = 0; i < tokens.length; i++) {
          var ts = scoreItem(it, tokens[i]);
          if (ts === 0) return;
          s += ts;
        }
        if (tokens.length > 1) s += scoreItem(it, q);
        scored.push({ item: it, score: s });
      });
      scored.sort(function(a, b) { return b.score - a.score; });
    }

    var totalMatches = scored.length;
    currentHits = scored.slice(0, 24).map(function(x) { return x.item; });
    activeIdx = 0;

    if (countEl) {
      if (!q) countEl.textContent = all.filter(function(x) { return x.kind === 'topic'; }).length + (isEnLang() ? ' topics' : ' topik');
      else countEl.textContent = totalMatches + (isEnLang() ? ' results' : ' hasil');
    }

    if (!currentHits.length) {
      var emptyMsg = (typeof t === 'function' ? t('search.empty') : '') || 'Tidak ada hasil yang cocok. Coba kata kunci lain.';
      listEl.innerHTML = '<div class="search-empty">' + escapeHtml(emptyMsg) + '</div>';
      return;
    }

    var en = (typeof isEnLang === 'function') && isEnLang();
    listEl.innerHTML = currentHits.map(function(it, i) {
      var title = en ? it.titleEn : it.titleId;
      var curric = en ? it.curricEnName : it.curricIdName;
      var sub = it.kind === 'glossary' ? it.phaseEn : (curric + (it.phaseEn ? ' · ' + it.phaseEn : ''));
      var tagCls = it.domain === 'cyber' ? 'search-item-tag--cyber' : (it.domain === 'glossary' ? 'search-item-tag--glossary' : 'search-item-tag--ai');
      var tagTxt = it.domain === 'cyber' ? 'Cyber' : (it.domain === 'glossary' ? (en ? 'Glossary' : 'Glosarium') : 'AI/ML');
      return '<button type="button" class="search-item' + (i === 0 ? ' active' : '') + '" role="option" data-sidx="' + i + '">'
        + '<span class="search-item-main">'
        + '<span class="search-item-title">' + escapeHtml(title) + '</span>'
        + '<span class="search-item-sub">' + escapeHtml(sub) + '</span>'
        + '</span>'
        + '<span class="search-item-tag ' + tagCls + '">' + tagTxt + '</span>'
        + '</button>';
    }).join('');
  }

  function updateActiveHit(next) {
    if (!currentHits.length) return;
    activeIdx = (next + currentHits.length) % currentHits.length;
    var items = document.querySelectorAll('#search-results .search-item');
    items.forEach(function(el, i) {
      var isA = i === activeIdx;
      el.classList.toggle('active', isA);
      if (isA && typeof el.scrollIntoView === 'function') el.scrollIntoView({ block: 'nearest' });
    });
  }

  function openHit(item) {
    if (!item) return;
    closeSearchModal();
    if (item.kind === 'glossary') {
      if (!activeCurriculum) enterCurriculum('agentic-ai', getCurricLabel('agentic-ai'));
      goToPage('glossary');
      return;
    }
    if (activeCurriculum !== item.curricId) {
      enterCurriculum(item.curricId, getCurricLabel(item.curricId));
    }
    goTo(item.topicIdx);
  }

  function openSearchModal() {
    var modal = document.getElementById('search-modal');
    var input = document.getElementById('search-input');
    if (!modal || !input) return;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (typeof t === 'function') input.setAttribute('placeholder', t('search.placeholder'));
    renderResults(input.value);
    setTimeout(function() { input.focus(); input.select(); }, 20);
  }

  function closeSearchModal() {
    var modal = document.getElementById('search-modal');
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.addEventListener('keydown', function(e) {
    var isMetaK = (e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K');
    if (isMetaK) {
      var modalEl = document.getElementById('search-modal');
      if (!modalEl) return;
      e.preventDefault();
      if (modalEl.classList.contains('open')) closeSearchModal();
      else openSearchModal();
      return;
    }
    var modal = document.getElementById('search-modal');
    if (!modal || !modal.classList.contains('open')) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeSearchModal();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      updateActiveHit(activeIdx + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      updateActiveHit(activeIdx - 1);
    } else if (e.key === 'Enter') {
      var hit = currentHits[activeIdx];
      if (hit) {
        e.preventDefault();
        openHit(hit);
      }
    }
  });

  var inp = document.getElementById('search-input');
  if (inp) {
    inp.addEventListener('input', function() { renderResults(inp.value); });
  }
  var resBox = document.getElementById('search-results');
  if (resBox) {
    resBox.addEventListener('click', function(e) {
      var btn = e.target.closest('.search-item');
      if (!btn) return;
      var i = parseInt(btn.getAttribute('data-sidx'), 10);
      openHit(currentHits[i]);
    });
  }

  window.openSearchModal = openSearchModal;
  window.closeSearchModal = closeSearchModal;
})();
