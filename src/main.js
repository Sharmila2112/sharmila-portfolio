// ============ PAGE LOADER ============
const loader = document.getElementById('loader');
const loaderPct = document.getElementById('loader-pct');
let pct = 0;
const loaderInterval = setInterval(() => {
  pct += Math.floor(Math.random() * 15) + 5;
  if (pct >= 100) {
    pct = 100;
    loaderPct.textContent = 100;
    clearInterval(loaderInterval);
    setTimeout(() => {
      loader.classList.add('fade-out');
      setTimeout(() => { loader.style.display = 'none'; startIntro(); }, 600);
    }, 300);
  } else {
    loaderPct.textContent = pct;
  }
}, 80);

function startIntro() {
  // Speak intro after load
  setTimeout(() => speakText("Hello! I'm Sharmila's AI Assistant. Welcome to her portfolio."), 1000);
}

// ============ CURSOR GLOW ============
const cursor = document.getElementById('cursor-glow');
document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
});

// ============ NAVBAR ============
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});
document.getElementById('hamburger').addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('open');
});
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => document.querySelector('.nav-links').classList.remove('open'));
});

// ============ THEME TOGGLE ============
const themeBtn = document.getElementById('theme-toggle');
themeBtn.addEventListener('click', () => {
  const isDark = !document.documentElement.dataset.theme;
  document.documentElement.dataset.theme = isDark ? 'light' : '';
  themeBtn.querySelector('.theme-icon').textContent = isDark ? '●' : '◐';
});

// ============ PARTICLES CANVAS ============
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
let W, H, particles = [];

function resizeCanvas() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', () => { resizeCanvas(); initParticles(); });

function initParticles() {
  particles = [];
  const count = Math.floor((W * H) / 14000);
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 2 + 0.5,
      a: Math.random() * 0.5 + 0.1,
      color: Math.random() > 0.5 ? '#00E5FF' : '#7C3AED'
    });
  }
}
initParticles();

let mouseX = W / 2, mouseY = H / 2;
document.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });

function drawParticles() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach((p, i) => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > W) p.vx *= -1;
    if (p.y < 0 || p.y > H) p.vy *= -1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color + Math.floor(p.a * 255).toString(16).padStart(2, '0');
    ctx.fill();

    // Connect nearby particles
    for (let j = i + 1; j < particles.length; j++) {
      const q = particles[j];
      const dx = p.x - q.x, dy = p.y - q.y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if (dist < 100) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        const opacity = (1 - dist / 100) * 0.12;
        ctx.strokeStyle = `rgba(0,229,255,${opacity})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  });
  requestAnimationFrame(drawParticles);
}
drawParticles();

// ============ TYPING ANIMATION ============
const typingEl = document.getElementById('typing-text');
const phrases = [
  "I build intelligent systems using AI, Computer Vision, LLMs and Robotics.",
  "Deploying YOLOv8 models on edge hardware in real time.",
  "Engineering multi-turn LLM chatbots with session memory.",
  "Building the future of humanoid robotics — one model at a time."
];
let phraseIdx = 0, charIdx = 0, isDeleting = false;

function type() {
  const current = phrases[phraseIdx];
  if (!isDeleting) {
    typingEl.textContent = current.slice(0, ++charIdx);
    if (charIdx === current.length) {
      isDeleting = true;
      setTimeout(type, 2000);
      return;
    }
  } else {
    typingEl.textContent = current.slice(0, --charIdx);
    if (charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
    }
  }
  setTimeout(type, isDeleting ? 40 : 65);
}
type();

// ============ COUNTER ANIMATION ============
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  let count = 0;
  const step = Math.ceil(target / 40);
  const timer = setInterval(() => {
    count = Math.min(count + step, target);
    el.textContent = count + (target > 10 ? '+' : '');
    if (count >= target) clearInterval(timer);
  }, 40);
}

// ============ SCROLL REVEAL + SKILL BARS ============
const revealEls = document.querySelectorAll('.reveal');
const skillBars = document.querySelectorAll('.skill-bar-fill');
const counters = document.querySelectorAll('.stat-num');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

revealEls.forEach(el => observer.observe(el));

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target;
      fill.style.width = fill.dataset.w + '%';
      skillObserver.unobserve(fill);
    }
  });
}, { threshold: 0.3 });

skillBars.forEach(bar => skillObserver.observe(bar));

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

counters.forEach(c => counterObserver.observe(c));

// ============ CONTACT FORM ============
document.getElementById('contact-form').addEventListener('submit', e => {
  const btn = e.target.querySelector('button[type="submit"]');
  btn.textContent = 'Sending...';
  btn.style.background = 'linear-gradient(135deg, #3b82f6, #2563eb)';
  btn.disabled = true;
});

// ============ WEB SPEECH API ============
const synth = window.speechSynthesis;
let isSpeaking = false;

function speakText(text) {
  if (!synth) return;
  synth.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.95;
  utterance.pitch = 1.1;
  utterance.volume = 0.85;
  const voices = synth.getVoices();
  const preferred = voices.find(v => v.name.includes('Samantha') || v.name.includes('Google UK English Female') || v.name.includes('Female'));
  if (preferred) utterance.voice = preferred;
  isSpeaking = true;
  utterance.onend = () => { isSpeaking = false; };
  synth.speak(utterance);
}

// Preload voices
if (synth.onvoiceschanged !== undefined) {
  synth.onvoiceschanged = () => synth.getVoices();
}

// ============ AI ASSISTANT ============
const assistantAnswers = {
  who: "Sharmila recently completed her B.Tech in AI & Data Science at SNS College of Engineering, Coimbatore. She's an aspiring AI Engineer with expertise in Computer Vision, Machine Learning, LLMs, and Robotics. She completed a one-year internship at Yoi Robotics Laboratory and is awaiting her graduation certificate.",
  projects: "Sharmila has built 3 key AI projects: a Real-Time Object Detection system using YOLOv8 with 15% mAP improvement, an Interview Preparation Bot using OpenAI API with multi-turn session memory, and an NLP-driven English Learning Bot with grammar correction and adaptive vocabulary.",
  skills: "Her core skills include Python, Machine Learning, Deep Learning, YOLOv5/v8, OpenCV, OpenAI API, LangChain, LlamaIndex, NLP, and Prompt Engineering. She's also experienced with TensorFlow, PyTorch, and embedded AI deployment on hardware.",
  hire: "You should hire Sharmila because she combines strong theoretical foundations with hands-on experience. Her robotics internship, AI certifications from Databricks, Coursera, IBM, and Deloitte, and her real-world projects in computer vision and LLMs make her an immediate, high-impact contributor to any AI team.",
  contact: "You can reach Sharmila at sharmila949231@gmail.com, call her at +91 8667847625, or connect on LinkedIn at linkedin.com/in/sharmila-a-a-abdul-razak. She recently completed her B.Tech and is currently awaiting her graduation certificate. She's an immediate joiner based in the Chennai region."
};

function getAssistantResponse(input) {
  const lower = input.toLowerCase();
  if (lower.includes('who') || lower.includes('sharmila') || lower.includes('introduce') || lower.includes('about')) return assistantAnswers.who;
  if (lower.includes('project') || lower.includes('built') || lower.includes('work') || lower.includes('yolo') || lower.includes('detection')) return assistantAnswers.projects;
  if (lower.includes('skill') || lower.includes('tech') || lower.includes('know') || lower.includes('language') || lower.includes('python')) return assistantAnswers.skills;
  if (lower.includes('hire') || lower.includes('why') || lower.includes('recruit') || lower.includes('job') || lower.includes('employ')) return assistantAnswers.hire;
  if (lower.includes('contact') || lower.includes('reach') || lower.includes('email') || lower.includes('phone') || lower.includes('linkedin')) return assistantAnswers.contact;
  return "Great question! I can tell you about Sharmila's background, projects, skills, or how to contact her. What would you like to know?";
}

function addMessage(text, type) {
  const msgs = document.getElementById('assistant-messages');
  const div = document.createElement('div');
  div.className = `message ${type}`;
  div.innerHTML = `<p>${text}</p>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
  if (type === 'assistant-msg') speakText(text);
}

const assistantToggle = document.getElementById('assistant-toggle');
const assistantClose = document.getElementById('assistant-close');
const aiAssistant = document.getElementById('ai-assistant');

assistantToggle.addEventListener('click', () => {
  aiAssistant.classList.add('open');
  speakText("Hello! I'm Sharmila's AI Assistant. How can I help you today?");
});
assistantClose.addEventListener('click', () => {
  aiAssistant.classList.remove('open');
  synth && synth.cancel();
});

document.querySelectorAll('.quick-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const q = btn.dataset.q;
    addMessage(btn.textContent, 'user-msg');
    setTimeout(() => addMessage(assistantAnswers[q], 'assistant-msg'), 500);
  });
});

document.getElementById('assistant-send').addEventListener('click', sendAssistantMsg);
document.getElementById('assistant-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') sendAssistantMsg();
});

function sendAssistantMsg() {
  const input = document.getElementById('assistant-input');
  const text = input.value.trim();
  if (!text) return;
  addMessage(text, 'user-msg');
  input.value = '';
  setTimeout(() => addMessage(getAssistantResponse(text), 'assistant-msg'), 600);
}

// Voice input
const micBtn = document.getElementById('assistant-mic');
if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SpeechRecognition();
  recognition.lang = 'en-US';
  recognition.continuous = false;
  recognition.interimResults = false;
  let micActive = false;

  micBtn.addEventListener('click', () => {
    if (micActive) { recognition.stop(); return; }
    micActive = true;
    micBtn.style.background = 'rgba(239, 68, 68, 0.3)';
    micBtn.style.borderColor = '#ef4444';
    recognition.start();
  });
  recognition.onresult = e => {
    const transcript = e.results[0][0].transcript;
    document.getElementById('assistant-input').value = transcript;
    sendAssistantMsg();
  };
  recognition.onend = () => {
    micActive = false;
    micBtn.style.background = '';
    micBtn.style.borderColor = '';
  };
} else {
  micBtn.title = 'Speech recognition not supported in this browser';
  micBtn.style.opacity = '0.4';
}
