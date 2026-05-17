import { useState, useEffect, useRef, useCallback } from "react";
import {
  Brain, Zap, MessageSquare, BarChart2, Lightbulb, Award,
  Menu, X, Bell, Search, ChevronDown, LogOut, User, Settings,
  Send, Smile, Home, LayoutDashboard, Bot, BookOpen, Star,
  TrendingUp, Target, Flame, Trophy, Heart, HelpCircle,
  AlertCircle, Sparkles, ArrowRight, CheckCircle, Moon, Sun,
  Play, ChevronRight, GraduationCap, Globe, Shield, Cpu,
  Activity, PieChart, Clock, RefreshCw, Bookmark, ThumbsUp,
  Coffee, Music, Wind, Headphones
} from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart as RechartsPie, Pie, Cell,
  AreaChart, Area, RadialBarChart, RadialBar, BarChart, Bar, Legend
} from "recharts";

/* ─────────────── STYLES ─────────────── */
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=DM+Sans:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg-primary: #050814;
    --bg-secondary: #0d1117;
    --bg-card: rgba(255,255,255,0.04);
    --bg-card-hover: rgba(255,255,255,0.07);
    --accent-purple: #8b5cf6;
    --accent-cyan: #06b6d4;
    --accent-pink: #ec4899;
    --accent-emerald: #10b981;
    --text-primary: #f0f0ff;
    --text-secondary: #9ca3af;
    --text-muted: #4b5563;
    --border: rgba(255,255,255,0.08);
    --border-accent: rgba(139,92,246,0.3);
    --glow-purple: 0 0 40px rgba(139,92,246,0.25);
    --glow-cyan: 0 0 40px rgba(6,182,212,0.25);
    --radius-sm: 8px;
    --radius-md: 12px;
    --radius-lg: 16px;
    --radius-xl: 24px;
  }

  html, body, #root { height: 100%; background: var(--bg-primary); color: var(--text-primary); font-family: 'DM Sans', sans-serif; }

  h1, h2, h3, h4, h5, h6 { font-family: 'Sora', sans-serif; }

  ::-webkit-scrollbar { width: 4px; height: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: rgba(139,92,246,0.4); border-radius: 4px; }

  .glass {
    background: rgba(255,255,255,0.04);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid rgba(255,255,255,0.08);
  }

  .glass-strong {
    background: rgba(13,17,23,0.85);
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
    border: 1px solid rgba(255,255,255,0.1);
  }

  .gradient-text {
    background: linear-gradient(135deg, #8b5cf6, #06b6d4);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .gradient-text-pink {
    background: linear-gradient(135deg, #ec4899, #8b5cf6);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .btn-primary {
    background: linear-gradient(135deg, #8b5cf6, #6d28d9);
    color: white;
    border: none;
    padding: 10px 24px;
    border-radius: 50px;
    font-family: 'Sora', sans-serif;
    font-weight: 600;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.3s ease;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    position: relative;
    overflow: hidden;
  }
  .btn-primary::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.2), transparent);
    opacity: 0;
    transition: opacity 0.3s;
  }
  .btn-primary:hover::before { opacity: 1; }
  .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(139,92,246,0.4); }
  .btn-primary:active { transform: translateY(0); }

  .btn-outline {
    background: transparent;
    color: var(--text-primary);
    border: 1px solid rgba(255,255,255,0.2);
    padding: 10px 24px;
    border-radius: 50px;
    font-family: 'Sora', sans-serif;
    font-weight: 500;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.3s ease;
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  .btn-outline:hover { background: rgba(255,255,255,0.08); border-color: rgba(139,92,246,0.5); color: #c4b5fd; }

  .card {
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: var(--radius-lg);
    transition: all 0.3s ease;
  }
  .card:hover {
    background: rgba(255,255,255,0.07);
    border-color: rgba(139,92,246,0.3);
    transform: translateY(-3px);
    box-shadow: 0 12px 40px rgba(0,0,0,0.3), 0 0 20px rgba(139,92,246,0.1);
  }

  .card-stat {
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: var(--radius-lg);
    padding: 20px 24px;
    transition: all 0.3s ease;
  }
  .card-stat:hover {
    border-color: rgba(139,92,246,0.4);
    box-shadow: var(--glow-purple);
  }

  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-12px); }
  }

  @keyframes pulse-glow {
    0%, 100% { box-shadow: 0 0 20px rgba(139,92,246,0.3); }
    50% { box-shadow: 0 0 50px rgba(139,92,246,0.6); }
  }

  @keyframes gradient-shift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  @keyframes slide-up {
    from { opacity: 0; transform: translateY(24px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes slide-in {
    from { opacity: 0; transform: translateX(-20px); }
    to { opacity: 1; transform: translateX(0); }
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @keyframes typing {
    0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
    40% { transform: scale(1); opacity: 1; }
  }

  @keyframes orbit {
    from { transform: rotate(0deg) translateX(120px) rotate(0deg); }
    to { transform: rotate(360deg) translateX(120px) rotate(-360deg); }
  }

  @keyframes counter { from { opacity: 0; transform: scale(0.5); } to { opacity: 1; transform: scale(1); } }
  @keyframes shimmer { from { background-position: -200% 0; } to { background-position: 200% 0; } }
  @keyframes spin { to { transform: rotate(360deg); } }

  .animate-float { animation: float 6s ease-in-out infinite; }
  .animate-float-delay { animation: float 6s ease-in-out 2s infinite; }
  .animate-pulse-glow { animation: pulse-glow 3s ease-in-out infinite; }
  .animate-slide-up { animation: slide-up 0.6s ease forwards; }
  .animate-fade { animation: fadeIn 0.5s ease forwards; }

  .page-enter { animation: slide-up 0.5s ease forwards; }

  .typing-dot {
    width: 8px; height: 8px; border-radius: 50%;
    background: var(--accent-purple);
    display: inline-block;
  }
  .typing-dot:nth-child(1) { animation: typing 1.2s 0s infinite; }
  .typing-dot:nth-child(2) { animation: typing 1.2s 0.2s infinite; }
  .typing-dot:nth-child(3) { animation: typing 1.2s 0.4s infinite; }

  .hero-gradient {
    background: radial-gradient(ellipse at 20% 50%, rgba(139,92,246,0.15) 0%, transparent 60%),
                radial-gradient(ellipse at 80% 20%, rgba(6,182,212,0.1) 0%, transparent 50%),
                radial-gradient(ellipse at 50% 80%, rgba(236,72,153,0.08) 0%, transparent 50%);
  }

  .section-title { font-family: 'Sora', sans-serif; font-weight: 700; }

  .badge {
    display: inline-flex; align-items: center; gap: 4px;
    padding: 4px 10px; border-radius: 50px;
    font-size: 12px; font-weight: 600;
  }

  .nav-link {
    color: var(--text-secondary);
    font-weight: 500;
    font-size: 14px;
    cursor: pointer;
    transition: color 0.2s;
    text-decoration: none;
  }
  .nav-link:hover { color: var(--text-primary); }

  .progress-bar-bg {
    background: rgba(255,255,255,0.08);
    border-radius: 50px;
    overflow: hidden;
    height: 6px;
  }
  .progress-bar-fill {
    height: 100%;
    border-radius: 50px;
    background: linear-gradient(90deg, #8b5cf6, #06b6d4);
    transition: width 1s ease;
  }

  .particle {
    position: absolute;
    border-radius: 50%;
    pointer-events: none;
    animation: float linear infinite;
  }

  .sidebar-item {
    display: flex; align-items: center; gap: 12px;
    padding: 10px 14px; border-radius: var(--radius-md);
    color: var(--text-secondary);
    font-size: 14px; font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease;
    text-decoration: none;
  }
  .sidebar-item:hover { background: rgba(255,255,255,0.06); color: var(--text-primary); }
  .sidebar-item.active { background: rgba(139,92,246,0.15); color: #c4b5fd; border-left: 2px solid #8b5cf6; }

  .chat-bubble-user {
    background: linear-gradient(135deg, #8b5cf6, #6d28d9);
    border-radius: 16px 16px 4px 16px;
    padding: 12px 16px;
    color: white;
    max-width: 75%;
    font-size: 14px;
    line-height: 1.6;
    box-shadow: 0 4px 20px rgba(139,92,246,0.3);
  }
  .chat-bubble-ai {
    background: rgba(255,255,255,0.06);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 16px 16px 16px 4px;
    padding: 12px 16px;
    max-width: 80%;
    font-size: 14px;
    line-height: 1.6;
  }

  .emotion-badge-happy { background: rgba(16,185,129,0.15); color: #34d399; border: 1px solid rgba(16,185,129,0.3); }
  .emotion-badge-sad { background: rgba(59,130,246,0.15); color: #60a5fa; border: 1px solid rgba(59,130,246,0.3); }
  .emotion-badge-confused { background: rgba(245,158,11,0.15); color: #fbbf24; border: 1px solid rgba(245,158,11,0.3); }
  .emotion-badge-angry { background: rgba(239,68,68,0.15); color: #f87171; border: 1px solid rgba(239,68,68,0.3); }
  .emotion-badge-motivated { background: rgba(139,92,246,0.15); color: #c4b5fd; border: 1px solid rgba(139,92,246,0.3); }
  .emotion-badge-stressed { background: rgba(236,72,153,0.15); color: #f472b6; border: 1px solid rgba(236,72,153,0.3); }

  .input-field {
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: var(--radius-md);
    padding: 12px 16px;
    color: var(--text-primary);
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    width: 100%;
    transition: border-color 0.2s, box-shadow 0.2s;
    outline: none;
  }
  .input-field:focus { border-color: rgba(139,92,246,0.6); box-shadow: 0 0 0 3px rgba(139,92,246,0.1); }
  .input-field::placeholder { color: var(--text-muted); }

  .notification-dot {
    position: absolute; top: 0; right: 0;
    width: 8px; height: 8px; border-radius: 50%;
    background: #ec4899;
    border: 2px solid var(--bg-primary);
  }

  @media (max-width: 768px) {
    .hide-mobile { display: none !important; }
    .full-mobile { width: 100% !important; }
  }
`;

/* ─────────────── MOCK DATA ─────────────── */
const MOCK_USER = {
  name: "Arjun Sharma", email: "arjun@edusense.ai",
  avatar: "AS", credits: 2840, streak: 12, rank: "Gold Scholar",
  level: 7, xp: 3400, nextLevelXp: 4000,
  subjects: ["Mathematics", "Physics", "Data Science", "Python"]
};

const WEEKLY_PERFORMANCE = [
  { day: "Mon", score: 72, focus: 65 },
  { day: "Tue", score: 78, focus: 70 },
  { day: "Wed", score: 65, focus: 55 },
  { day: "Thu", score: 88, focus: 82 },
  { day: "Fri", score: 91, focus: 88 },
  { day: "Sat", score: 85, focus: 79 },
  { day: "Sun", score: 94, focus: 90 },
];

const EMOTION_DATA = [
  { name: "Motivated", value: 38, color: "#8b5cf6" },
  { name: "Happy", value: 28, color: "#10b981" },
  { name: "Confused", value: 18, color: "#f59e0b" },
  { name: "Stressed", value: 10, color: "#ec4899" },
  { name: "Sad", value: 6, color: "#60a5fa" },
];

const SUBJECT_PROGRESS = [
  { subject: "Mathematics", progress: 78, color: "#8b5cf6" },
  { subject: "Physics", progress: 65, color: "#06b6d4" },
  { subject: "Data Science", progress: 88, color: "#10b981" },
  { subject: "Python", progress: 92, color: "#f59e0b" },
  { subject: "Statistics", progress: 55, color: "#ec4899" },
];

const BADGES = [
  { name: "7-Day Streak", icon: "🔥", color: "rgba(245,158,11,0.2)", border: "rgba(245,158,11,0.4)" },
  { name: "Top Scorer", icon: "🏆", color: "rgba(139,92,246,0.2)", border: "rgba(139,92,246,0.4)" },
  { name: "Fast Learner", icon: "⚡", color: "rgba(6,182,212,0.2)", border: "rgba(6,182,212,0.4)" },
  { name: "Quiz Master", icon: "🎯", color: "rgba(16,185,129,0.2)", border: "rgba(16,185,129,0.4)" },
  { name: "Night Owl", icon: "🦉", color: "rgba(139,92,246,0.15)", border: "rgba(139,92,246,0.3)" },
  { name: "Consistency", icon: "📚", color: "rgba(236,72,153,0.15)", border: "rgba(236,72,153,0.3)" },
];

const SUGGESTIONS = [
  { icon: "💡", title: "Break It Down", body: "Divide complex problems into micro-tasks. Try the Pomodoro method: 25 min focus + 5 min break.", color: "#8b5cf6", tag: "Study Tip" },
  { icon: "🧘", title: "Breathe & Reset", body: "Feeling stressed? Take 3 deep breaths. Step away for 5 minutes — your brain needs rest to absorb information.", color: "#06b6d4", tag: "Wellness" },
  { icon: "🎯", title: "Today's Goal", body: "Complete 2 Python exercises and review the recursion chapter. You're 88% there — keep going!", color: "#10b981", tag: "Goal" },
  { icon: "📖", title: "Spaced Repetition", body: "Review yesterday's notes for 10 minutes. Spaced repetition boosts retention by up to 80%.", color: "#f59e0b", tag: "Memory" },
  { icon: "🌟", title: "You're Doing Great", body: "Your consistency this week is in the top 15% of learners. Your dedication is paying off!", color: "#ec4899", tag: "Motivation" },
];

const INITIAL_CHAT = [
  { id: 1, role: "ai", text: "👋 Hi Arjun! I'm EduSense AI — your emotion-aware learning companion. How are you feeling today? What would you like to work on?", emotion: null, timestamp: "9:00 AM" },
];

const EMOTION_KEYWORDS = {
  confused: ["confused", "don't understand", "not understanding", "hard", "difficult", "stuck", "lost", "help me understand", "what is", "how does"],
  stressed: ["stressed", "anxious", "overwhelmed", "too much", "pressure", "exam", "test tomorrow", "nervous", "worried", "panic"],
  sad: ["sad", "depressed", "give up", "hate", "boring", "useless", "can't do", "failing", "failed", "hopeless"],
  happy: ["love", "excited", "great", "amazing", "awesome", "understood", "got it", "finally", "yes!", "easy"],
  motivated: ["let's go", "ready", "motivated", "determined", "practice", "let me try", "i will", "challenge", "improve", "learn"],
  angry: ["frustrated", "angry", "stupid", "why", "doesn't work", "broken", "error", "wrong", "keep failing"],
};

const AI_RESPONSES = {
  confused: [
    { reply: "No worries — confusion is the first step toward clarity! Let's break this down together. Which specific part is tripping you up?", tip: "Try explaining the concept back to me in your own words — it helps identify gaps." },
    { reply: "I can sense you're finding this tricky. That's completely normal. Let's simplify it step by step. 🧩", tip: "Visual diagrams and flowcharts can make abstract concepts click much faster." },
  ],
  stressed: [
    { reply: "Take a breath first. 🌬️ You've handled tough material before — this is no different. Let's tackle it calmly, one piece at a time.", tip: "If you have 2+ hours: start with the hardest topic first while your energy is high." },
    { reply: "Exam stress is real, but your preparation is stronger than your anxiety. Let's create a focused study plan right now.", tip: "Write down exactly what you need to cover — making the list reduces mental load instantly." },
  ],
  sad: [
    { reply: "Hey, it's okay to feel this way. Learning is hard, and struggling doesn't mean you're failing — it means you're trying. 💙", tip: "Celebrate micro-wins: finishing one problem counts. Start there." },
    { reply: "I hear you. Let's take it slow today. Even 15 minutes of focused review is a win worth celebrating.", tip: "Rest is part of learning. Your brain consolidates knowledge during breaks." },
  ],
  happy: [
    { reply: "That energy is 🔥! I love it when things click. Let's channel that momentum — ready for the next challenge?", tip: "This is the perfect time to tackle harder problems while you're in the flow state!" },
    { reply: "Fantastic! Understanding this concept opens the door to so much more. Want to explore a related topic?", tip: "Share your understanding with someone else — teaching is the ultimate retention tool." },
  ],
  motivated: [
    { reply: "That's the spirit! Your determination is your superpower. 🚀 Let's make the most of this session.", tip: "Set a specific goal for the next 30 minutes — specific goals outperform vague effort every time." },
    { reply: "Love the energy! Let's push your limits today. I'll give you progressively harder challenges as you go.", tip: "Log your progress — seeing growth over time compounds your motivation." },
  ],
  angry: [
    { reply: "Frustration is just passion without direction — let's redirect that energy. 💪 Tell me exactly where it broke for you.", tip: "Debugging mindset: assume the problem has a solution. Every expert has hit this exact wall." },
    { reply: "Errors are your best teachers. Let's decode exactly what went wrong — that's where the real learning lives.", tip: "Read the error message carefully, word by word. It usually tells you exactly what's happening." },
  ],
  neutral: [
    { reply: "Great question! Let me help you work through this thoroughly.", tip: "Consistency beats intensity — daily practice, even for 20 minutes, creates lasting knowledge." },
    { reply: "Happy to help! Let's explore this topic together and make it stick.", tip: "Try connecting this concept to something you already know — it anchors new information better." },
  ],
};

/* ─────────────── UTILITY FUNCTIONS ─────────────── */
function detectEmotion(text) {
  const lower = text.toLowerCase();
  for (const [emotion, keywords] of Object.entries(EMOTION_KEYWORDS)) {
    if (keywords.some(k => lower.includes(k))) return emotion;
  }
  return "neutral";
}

function getAIResponse(emotion) {
  const responses = AI_RESPONSES[emotion] || AI_RESPONSES.neutral;
  return responses[Math.floor(Math.random() * responses.length)];
}

function EmotionBadge({ emotion }) {
  const config = {
    happy: { label: "😊 Happy", cls: "emotion-badge-happy" },
    sad: { label: "😢 Sad", cls: "emotion-badge-sad" },
    confused: { label: "🤔 Confused", cls: "emotion-badge-confused" },
    angry: { label: "😤 Frustrated", cls: "emotion-badge-angry" },
    motivated: { label: "🚀 Motivated", cls: "emotion-badge-motivated" },
    stressed: { label: "😰 Stressed", cls: "emotion-badge-stressed" },
    neutral: { label: "😐 Neutral", cls: "emotion-badge-confused" },
  };
  const { label, cls } = config[emotion] || config.neutral;
  return (
    <span className={`badge ${cls}`} style={{ fontSize: 11 }}>
      {label}
    </span>
  );
}

/* ─────────────── PARTICLES BACKGROUND ─────────────── */
function ParticleField({ count = 20 }) {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 1,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 8 + 4,
    delay: Math.random() * 6,
    opacity: Math.random() * 0.4 + 0.1,
    color: ["#8b5cf6", "#06b6d4", "#ec4899"][Math.floor(Math.random() * 3)],
  }));
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      {particles.map(p => (
        <div key={p.id} style={{
          position: "absolute",
          width: p.size, height: p.size,
          borderRadius: "50%",
          left: `${p.x}%`, top: `${p.y}%`,
          background: p.color,
          opacity: p.opacity,
          animation: `float ${p.duration}s ${p.delay}s ease-in-out infinite`,
          boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
        }} />
      ))}
    </div>
  );
}

/* ─────────────── NAVBAR ─────────────── */
function Navbar({ onNavigate, currentPage }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const links = ["Home", "Features", "About"];
  return (
    <nav className="glass-strong" style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      padding: "0 32px", height: 68,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      borderBottom: "1px solid rgba(255,255,255,0.06)",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => onNavigate("home")}>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <Brain size={18} color="white" />
        </div>
        <span style={{ fontFamily: "Sora", fontWeight: 700, fontSize: 18 }}>
          <span className="gradient-text">EduSense</span>
          <span style={{ color: "var(--text-secondary)", fontWeight: 400 }}> AI</span>
        </span>
      </div>
      <div className="hide-mobile" style={{ display: "flex", alignItems: "center", gap: 32 }}>
        {links.map(l => (
          <span key={l} className="nav-link" onClick={() => {}}>
            {l}
          </span>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button className="btn-outline hide-mobile" onClick={() => onNavigate("login")} style={{ padding: "8px 20px", fontSize: 13 }}>
          Login
        </button>
        <button className="btn-primary" onClick={() => onNavigate("login")} style={{ padding: "8px 20px", fontSize: 13 }}>
          Get Started <ArrowRight size={14} />
        </button>
        <button onClick={() => setMobileOpen(!mobileOpen)} style={{ background: "none", border: "none", color: "var(--text-secondary)", cursor: "pointer", display: "none" }} className="show-mobile">
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </nav>
  );
}

/* ─────────────── DASHBOARD SIDEBAR ─────────────── */
function Sidebar({ activePage, onNavigate, collapsed, onToggle }) {
  const items = [
    { id: "dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { id: "chatbot", icon: Bot, label: "AI Chat" },
    { id: "performance", icon: BarChart2, label: "Analytics" },
    { id: "suggestions", icon: Lightbulb, label: "Suggestions" },
    { id: "courses", icon: BookOpen, label: "Courses" },
    { id: "awards", icon: Trophy, label: "Awards" },
  ];
  return (
    <aside style={{
      width: collapsed ? 68 : 240,
      height: "100vh", position: "fixed", left: 0, top: 0,
      background: "rgba(5,8,20,0.95)",
      backdropFilter: "blur(20px)",
      borderRight: "1px solid rgba(255,255,255,0.06)",
      padding: "80px 12px 24px",
      display: "flex", flexDirection: "column", gap: 4,
      zIndex: 900, transition: "width 0.3s ease",
      overflowX: "hidden",
    }}>
      <div style={{ padding: "8px 2px 16px", marginBottom: 8, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: "50%", flexShrink: 0,
            background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "Sora", fontWeight: 700, fontSize: 12, color: "white",
          }}>
            {MOCK_USER.avatar}
          </div>
          {!collapsed && (
            <div style={{ overflow: "hidden" }}>
              <div style={{ fontFamily: "Sora", fontWeight: 600, fontSize: 13, whiteSpace: "nowrap" }}>{MOCK_USER.name}</div>
              <div style={{ color: "var(--accent-purple)", fontSize: 11, fontWeight: 500 }}>{MOCK_USER.rank}</div>
            </div>
          )}
        </div>
      </div>
      {items.map(({ id, icon: Icon, label }) => (
        <button key={id} onClick={() => onNavigate(id)}
          style={{ background: "none", border: "none", padding: 0, textAlign: "left", width: "100%" }}>
          <div className={`sidebar-item ${activePage === id ? "active" : ""}`}
            style={{ borderLeft: activePage === id ? "2px solid #8b5cf6" : "2px solid transparent" }}>
            <Icon size={18} style={{ flexShrink: 0 }} />
            {!collapsed && <span>{label}</span>}
          </div>
        </button>
      ))}
      <div style={{ marginTop: "auto" }}>
        <button onClick={() => onNavigate("home")}
          style={{ background: "none", border: "none", padding: 0, width: "100%", textAlign: "left" }}>
          <div className="sidebar-item" style={{ color: "#f87171" }}>
            <LogOut size={18} />
            {!collapsed && <span>Logout</span>}
          </div>
        </button>
      </div>
    </aside>
  );
}

/* ─────────────── DASHBOARD TOPBAR ─────────────── */
function DashboardTopbar({ onToggleSidebar }) {
  const [showProfile, setShowProfile] = useState(false);
  return (
    <header style={{
      height: 64, position: "fixed", right: 0, top: 0, left: 0,
      background: "rgba(5,8,20,0.95)", backdropFilter: "blur(20px)",
      borderBottom: "1px solid rgba(255,255,255,0.06)",
      display: "flex", alignItems: "center", padding: "0 24px",
      justifyContent: "space-between", zIndex: 950,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <button onClick={onToggleSidebar} style={{ background: "none", border: "none", color: "var(--text-secondary)", cursor: "pointer" }}>
          <Menu size={20} />
        </button>
        <div style={{
          display: "flex", alignItems: "center", gap: 10,
          background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 50, padding: "6px 16px",
        }}>
          <Search size={14} color="var(--text-muted)" />
          <input placeholder="Search topics, courses..." style={{
            background: "none", border: "none", color: "var(--text-primary)",
            fontFamily: "DM Sans", fontSize: 13, outline: "none", width: 200,
          }} />
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(139,92,246,0.15)", border: "1px solid rgba(139,92,246,0.3)", borderRadius: 50, padding: "6px 14px" }}>
          <Star size={14} color="#c4b5fd" fill="#c4b5fd" />
          <span style={{ fontSize: 13, fontWeight: 600, color: "#c4b5fd" }}>{MOCK_USER.credits.toLocaleString()}</span>
        </div>
        <button style={{ position: "relative", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 50, width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <Bell size={16} color="var(--text-secondary)" />
          <div className="notification-dot" />
        </button>
        <div style={{ position: "relative" }}>
          <button onClick={() => setShowProfile(!showProfile)} style={{
            display: "flex", alignItems: "center", gap: 8,
            background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 50, padding: "4px 12px 4px 4px", cursor: "pointer",
          }}>
            <div style={{
              width: 28, height: 28, borderRadius: "50%",
              background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "Sora", fontWeight: 700, fontSize: 11, color: "white",
            }}>
              {MOCK_USER.avatar}
            </div>
            <span style={{ fontSize: 13, fontWeight: 500, color: "var(--text-primary)" }} className="hide-mobile">{MOCK_USER.name.split(" ")[0]}</span>
            <ChevronDown size={14} color="var(--text-muted)" />
          </button>
          {showProfile && (
            <div className="glass-strong" style={{
              position: "absolute", right: 0, top: 44, width: 200, borderRadius: 12, padding: 8, zIndex: 100,
            }}>
              {[["Profile", User], ["Settings", Settings], ["Logout", LogOut]].map(([label, Icon]) => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", borderRadius: 8, cursor: "pointer", fontSize: 14, color: label === "Logout" ? "#f87171" : "var(--text-primary)" }}
                  onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.07)"}
                  onMouseLeave={e => e.currentTarget.style.background = "none"}>
                  <Icon size={15} /> {label}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

/* ─────────────── HOME PAGE ─────────────── */
function HomePage({ onNavigate }) {
  const features = [
    { icon: Activity, title: "Emotion Detection", desc: "Real-time facial and textual emotion analysis to adapt your learning experience instantly.", color: "#8b5cf6" },
    { icon: Cpu, title: "Adaptive Learning", desc: "AI-curated content that evolves with your progress, ensuring you're always at the perfect challenge level.", color: "#06b6d4" },
    { icon: MessageSquare, title: "AI Chatbot", desc: "Your 24/7 emotionally intelligent study companion with subject expertise across all domains.", color: "#ec4899" },
    { icon: BarChart2, title: "Performance Tracking", desc: "Deep analytics with visualizations to track your learning journey and identify growth areas.", color: "#10b981" },
    { icon: Lightbulb, title: "Smart Suggestions", desc: "Personalized wellness tips, study strategies, and content recommendations powered by AI.", color: "#f59e0b" },
    { icon: Award, title: "Reward Credits", desc: "Gamified learning with XP, badges, streaks, and leaderboards to keep you consistently motivated.", color: "#a855f7" },
  ];

  const testimonials = [
    { name: "Priya Patel", role: "B.Tech Student", avatar: "PP", text: "EduSense AI literally changed how I study. The emotion detection helped me realize I was burning out — and the suggestions actually helped.", stars: 5 },
    { name: "Rahul Mehta", role: "Data Science Aspirant", avatar: "RM", text: "The adaptive chatbot is insane. It knows when I'm confused and explains things differently. My Python scores jumped 40% in 3 weeks.", stars: 5 },
    { name: "Ananya Singh", role: "Medical Student", avatar: "AS", text: "I love the credits system. It gamifies studying in a way that keeps me coming back every day. 21-day streak and counting!", stars: 5 },
  ];

  const steps = [
    { n: "01", title: "Create Your Profile", desc: "Sign up and set your learning goals, subjects, and preferred study style." },
    { n: "02", title: "Start a Session", desc: "Open the AI chatbot and start interacting. Your emotions are analyzed in real-time." },
    { n: "03", title: "Get Adaptive Feedback", desc: "Receive personalized responses, suggestions, and study plans based on your emotional state." },
    { n: "04", title: "Track & Grow", desc: "Monitor your performance with rich analytics and earn rewards for consistent effort." },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-primary)", overflow: "hidden" }}>
      <Navbar onNavigate={onNavigate} />

      {/* HERO */}
      <section className="hero-gradient" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", paddingTop: 68 }}>
        <ParticleField count={30} />
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center top, rgba(139,92,246,0.08) 0%, transparent 60%)" }} />
        <div style={{ position: "relative", zIndex: 2, textAlign: "center", maxWidth: 820, padding: "80px 32px", animation: "slide-up 0.8s ease forwards" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(139,92,246,0.12)", border: "1px solid rgba(139,92,246,0.3)", borderRadius: 50, padding: "6px 16px", marginBottom: 24, fontSize: 13, color: "#c4b5fd", fontWeight: 500 }}>
            <Sparkles size={14} /> Next-Gen AI Education Platform
          </div>
          <h1 style={{ fontSize: "clamp(42px, 7vw, 80px)", fontWeight: 800, lineHeight: 1.1, marginBottom: 20 }}>
            <span className="gradient-text">EduSense AI</span>
          </h1>
          <h2 style={{ fontSize: "clamp(18px, 3vw, 28px)", fontWeight: 400, color: "var(--text-secondary)", marginBottom: 24, letterSpacing: 1 }}>
            Emotion-Aware AI Learning Assistant
          </h2>
          <p style={{ fontSize: 17, color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: 40, maxWidth: 620, margin: "0 auto 40px" }}>
            The world's first emotionally intelligent education platform. EduSense detects your emotional state, adapts content in real time, and provides personalized guidance — turning every study session into a breakthrough.
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn-primary" onClick={() => onNavigate("login")} style={{ fontSize: 15, padding: "13px 32px" }}>
              Start Learning Free <ArrowRight size={16} />
            </button>
            <button className="btn-outline" style={{ fontSize: 15, padding: "13px 32px" }}>
              <Play size={16} /> Watch Demo
            </button>
          </div>
          <div style={{ display: "flex", gap: 40, justifyContent: "center", marginTop: 56, flexWrap: "wrap" }}>
            {[["50K+", "Active Learners"], ["95%", "Satisfaction Rate"], ["4.9★", "App Rating"], ["3M+", "Sessions Completed"]].map(([val, label]) => (
              <div key={label} style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 28 }} className="gradient-text">{val}</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating orbs */}
        <div style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)", top: "10%", right: "-10%", pointerEvents: "none" }} />
        <div style={{ position: "absolute", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 70%)", bottom: "10%", left: "-10%", pointerEvents: "none" }} />
      </section>

      {/* FEATURES */}
      <section style={{ padding: "100px 32px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div style={{ color: "#8b5cf6", fontSize: 13, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>PLATFORM FEATURES</div>
          <h2 className="section-title" style={{ fontSize: "clamp(28px, 4vw, 44px)", marginBottom: 16 }}>
            Everything You Need to <span className="gradient-text">Excel</span>
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: 16, maxWidth: 560, margin: "0 auto" }}>
            Six core pillars that make EduSense AI the smartest learning companion you've ever had.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
          {features.map((f, i) => (
            <div key={i} className="card" style={{ padding: 28, animation: `slide-up ${0.4 + i * 0.1}s ease forwards` }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: `${f.color}20`, border: `1px solid ${f.color}40`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18 }}>
                <f.icon size={22} color={f.color} />
              </div>
              <h3 style={{ fontFamily: "Sora", fontWeight: 600, fontSize: 17, marginBottom: 10 }}>{f.title}</h3>
              <p style={{ color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.7 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ padding: "80px 32px", background: "rgba(139,92,246,0.03)" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div style={{ color: "#06b6d4", fontSize: 13, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>HOW IT WORKS</div>
            <h2 className="section-title" style={{ fontSize: "clamp(26px, 4vw, 40px)" }}>Four Steps to <span className="gradient-text">Smarter Learning</span></h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 24 }}>
            {steps.map((s, i) => (
              <div key={i} style={{ position: "relative", textAlign: "center", padding: 28 }}>
                <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: "rgba(139,92,246,0.15)", marginBottom: 12 }}>{s.n}</div>
                <h3 style={{ fontFamily: "Sora", fontWeight: 600, fontSize: 16, marginBottom: 10 }}>{s.title}</h3>
                <p style={{ color: "var(--text-secondary)", fontSize: 13, lineHeight: 1.7 }}>{s.desc}</p>
                {i < 3 && <ChevronRight size={20} color="rgba(139,92,246,0.4)" style={{ position: "absolute", right: -12, top: "50%", transform: "translateY(-50%)" }} className="hide-mobile" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: "100px 32px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div style={{ color: "#ec4899", fontSize: 13, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>TESTIMONIALS</div>
          <h2 className="section-title" style={{ fontSize: "clamp(26px, 4vw, 40px)" }}>Loved by <span className="gradient-text-pink">Learners</span></h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: 20 }}>
          {testimonials.map((t, i) => (
            <div key={i} className="card" style={{ padding: 28 }}>
              <div style={{ display: "flex", gap: 2, marginBottom: 16 }}>
                {Array.from({ length: t.stars }).map((_, j) => <Star key={j} size={14} color="#f59e0b" fill="#f59e0b" />)}
              </div>
              <p style={{ color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.7, marginBottom: 20, fontStyle: "italic" }}>"{t.text}"</p>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg, #8b5cf6, #06b6d4)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Sora", fontWeight: 700, fontSize: 12, color: "white" }}>{t.avatar}</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{t.name}</div>
                  <div style={{ color: "var(--text-muted)", fontSize: 12 }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "80px 32px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, rgba(139,92,246,0.1) 0%, transparent 70%)" }} />
        <div style={{ position: "relative", zIndex: 2, maxWidth: 600, margin: "0 auto" }}>
          <h2 className="section-title" style={{ fontSize: "clamp(28px, 4vw, 42px)", marginBottom: 16 }}>
            Ready to <span className="gradient-text">Transform</span> Your Learning?
          </h2>
          <p style={{ color: "var(--text-secondary)", marginBottom: 32, fontSize: 16 }}>
            Join 50,000+ learners already experiencing the future of AI-powered education.
          </p>
          <button className="btn-primary" onClick={() => onNavigate("login")} style={{ fontSize: 16, padding: "14px 36px" }}>
            Get Started for Free <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "40px 32px", textAlign: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: "center", marginBottom: 16 }}>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: "linear-gradient(135deg, #8b5cf6, #06b6d4)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Brain size={14} color="white" />
          </div>
          <span style={{ fontFamily: "Sora", fontWeight: 700, fontSize: 16 }}>EduSense AI</span>
        </div>
        <p style={{ color: "var(--text-muted)", fontSize: 13 }}>
          © 2025 EduSense AI. Built with ❤️ for learners everywhere.
        </p>
      </footer>
    </div>
  );
}

/* ─────────────── LOGIN PAGE ─────────────── */
function LoginPage({ onNavigate }) {
  const [mode, setMode] = useState("login");
  const [step, setStep] = useState("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [countryCode, setCountryCode] = useState("+91");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [mockOtp] = useState(() => Math.floor(1000 + Math.random() * 9000).toString());

  const countries = [
    { code: "+91", flag: "🇮🇳", name: "India" },
    { code: "+1", flag: "🇺🇸", name: "USA" },
    { code: "+44", flag: "🇬🇧", name: "UK" },
    { code: "+61", flag: "🇦🇺", name: "Australia" },
    { code: "+971", flag: "🇦🇪", name: "UAE" },
  ];

  const handleSendOtp = () => {
    if (phone.length < 10) { setError("Please enter a valid 10-digit phone number."); return; }
    setError(""); setLoading(true);
    setTimeout(() => { setLoading(false); setStep("otp"); }, 1800);
  };

  const handleOtpChange = (val, idx) => {
    if (!/^\d*$/.test(val)) return;
    const next = [...otp];
    next[idx] = val;
    setOtp(next);
    if (val && idx < 3) document.getElementById(`otp-${idx + 1}`)?.focus();
  };

  const handleVerify = () => {
    const entered = otp.join("");
    if (entered !== mockOtp) { setError("Incorrect OTP. Hint: " + mockOtp); return; }
    setError(""); setLoading(true);
    setTimeout(() => { setLoading(false); setSuccess(true); setTimeout(() => onNavigate("dashboard"), 1200); }, 1600);
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "var(--bg-primary)", padding: 24, position: "relative", overflow: "hidden",
    }}>
      <ParticleField count={20} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 30% 50%, rgba(139,92,246,0.1) 0%, transparent 60%), radial-gradient(ellipse at 70% 30%, rgba(6,182,212,0.07) 0%, transparent 50%)" }} />

      <div style={{ position: "relative", zIndex: 2, width: "100%", maxWidth: 440 }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div onClick={() => onNavigate("home")} style={{
            display: "inline-flex", alignItems: "center", gap: 10,
            cursor: "pointer", marginBottom: 28,
          }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: "linear-gradient(135deg, #8b5cf6, #06b6d4)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Brain size={20} color="white" />
            </div>
            <span style={{ fontFamily: "Sora", fontWeight: 700, fontSize: 20 }}>EduSense <span style={{ color: "var(--text-secondary)" }}>AI</span></span>
          </div>
        </div>

        <div className="glass-strong" style={{ borderRadius: 20, padding: 36, border: "1px solid rgba(139,92,246,0.2)" }}>
          {success ? (
            <div style={{ textAlign: "center", padding: "20px 0" }}>
              <div style={{ width: 72, height: 72, borderRadius: "50%", background: "rgba(16,185,129,0.15)", border: "2px solid #10b981", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", animation: "pulse-glow 1s ease" }}>
                <CheckCircle size={32} color="#10b981" />
              </div>
              <h3 style={{ fontFamily: "Sora", fontWeight: 700, fontSize: 20, marginBottom: 8 }}>Welcome back, Arjun!</h3>
              <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>Redirecting to your dashboard...</p>
            </div>
          ) : (
            <>
              {/* Toggle */}
              <div style={{ display: "flex", background: "rgba(255,255,255,0.05)", borderRadius: 50, padding: 4, marginBottom: 28 }}>
                {["login", "register"].map(m => (
                  <button key={m} onClick={() => { setMode(m); setStep("phone"); setError(""); }} style={{
                    flex: 1, padding: "8px", borderRadius: 50, border: "none", cursor: "pointer",
                    background: mode === m ? "linear-gradient(135deg, #8b5cf6, #6d28d9)" : "transparent",
                    color: mode === m ? "white" : "var(--text-secondary)",
                    fontFamily: "Sora", fontWeight: 600, fontSize: 14, transition: "all 0.3s",
                  }}>
                    {m === "login" ? "Login" : "Register"}
                  </button>
                ))}
              </div>

              <h2 style={{ fontFamily: "Sora", fontWeight: 700, fontSize: 22, marginBottom: 6 }}>
                {step === "phone" ? (mode === "login" ? "Welcome Back 👋" : "Join EduSense AI 🚀") : "Verify OTP 🔐"}
              </h2>
              <p style={{ color: "var(--text-secondary)", fontSize: 14, marginBottom: 28 }}>
                {step === "phone" ? "Enter your phone number to continue" : `OTP sent to ${countryCode} ${phone}`}
              </p>

              {step === "phone" ? (
                <>
                  <div style={{ marginBottom: 16 }}>
                    <label style={{ display: "block", fontSize: 13, color: "var(--text-secondary)", marginBottom: 8, fontWeight: 500 }}>Phone Number</label>
                    <div style={{ display: "flex", gap: 10 }}>
                      <select value={countryCode} onChange={e => setCountryCode(e.target.value)} style={{
                        background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                        borderRadius: 10, padding: "12px 10px", color: "var(--text-primary)",
                        fontFamily: "DM Sans", fontSize: 14, outline: "none", width: 120, cursor: "pointer",
                      }}>
                        {countries.map(c => <option key={c.code} value={c.code} style={{ background: "#0d1117" }}>{c.flag} {c.code}</option>)}
                      </select>
                      <input className="input-field" type="tel" placeholder="9876543210" value={phone} onChange={e => setPhone(e.target.value)} maxLength={10} />
                    </div>
                  </div>
                  {error && <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 8, padding: "10px 14px", fontSize: 13, color: "#f87171", marginBottom: 16 }}>{error}</div>}
                  <button className="btn-primary" onClick={handleSendOtp} disabled={loading} style={{ width: "100%", justifyContent: "center", padding: 13, fontSize: 15 }}>
                    {loading ? <><div style={{ width: 18, height: 18, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "white", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} /> Sending OTP...</> : <><Send size={15} /> Send OTP</>}
                  </button>
                </>
              ) : (
                <>
                  <div style={{ marginBottom: 24 }}>
                    <label style={{ display: "block", fontSize: 13, color: "var(--text-secondary)", marginBottom: 12, fontWeight: 500 }}>Enter 4-digit OTP</label>
                    <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
                      {otp.map((v, i) => (
                        <input key={i} id={`otp-${i}`} maxLength={1} value={v}
                          onChange={e => handleOtpChange(e.target.value, i)}
                          style={{
                            width: 60, height: 60, textAlign: "center", fontSize: 24, fontFamily: "Sora",
                            fontWeight: 700, background: "rgba(255,255,255,0.05)",
                            border: `1.5px solid ${v ? "rgba(139,92,246,0.6)" : "rgba(255,255,255,0.1)"}`,
                            borderRadius: 12, color: "var(--text-primary)", outline: "none",
                            boxShadow: v ? "0 0 12px rgba(139,92,246,0.2)" : "none", transition: "all 0.2s",
                          }}
                        />
                      ))}
                    </div>
                    <p style={{ textAlign: "center", fontSize: 12, color: "var(--text-muted)", marginTop: 10 }}>
                      Demo OTP: <span style={{ color: "#c4b5fd", fontWeight: 600 }}>{mockOtp}</span>
                    </p>
                  </div>
                  {error && <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 8, padding: "10px 14px", fontSize: 13, color: "#f87171", marginBottom: 16 }}>{error}</div>}
                  <button className="btn-primary" onClick={handleVerify} disabled={loading} style={{ width: "100%", justifyContent: "center", padding: 13, fontSize: 15 }}>
                    {loading ? <><div style={{ width: 18, height: 18, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "white", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} /> Verifying...</> : <><CheckCircle size={15} /> Verify & {mode === "login" ? "Login" : "Register"}</>}
                  </button>
                  <button onClick={() => { setStep("phone"); setOtp(["","","",""]); setError(""); }} style={{ background: "none", border: "none", color: "var(--text-muted)", fontSize: 13, cursor: "pointer", width: "100%", textAlign: "center", marginTop: 12 }}>
                    ← Change Number
                  </button>
                </>
              )}
            </>
          )}
        </div>

        <p style={{ textAlign: "center", color: "var(--text-muted)", fontSize: 12, marginTop: 20 }}>
          By continuing, you agree to our Terms of Service & Privacy Policy.
        </p>
      </div>
    </div>
  );
}

/* ─────────────── DASHBOARD PAGE ─────────────── */
function DashboardPage() {
  const [animateProgress, setAnimateProgress] = useState(false);
  useEffect(() => { setTimeout(() => setAnimateProgress(true), 400); }, []);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload?.length) return (
      <div style={{ background: "#0d1117", border: "1px solid rgba(139,92,246,0.3)", borderRadius: 10, padding: "10px 14px", fontSize: 13 }}>
        <p style={{ color: "var(--text-secondary)", marginBottom: 6 }}>{label}</p>
        {payload.map(p => <p key={p.name} style={{ color: p.color, fontWeight: 600 }}>{p.name}: {p.value}%</p>)}
      </div>
    );
    return null;
  };

  return (
    <div style={{ animation: "slide-up 0.5s ease forwards" }}>
      {/* Welcome Banner */}
      <div className="glass" style={{ borderRadius: 20, padding: "24px 28px", marginBottom: 24, background: "linear-gradient(135deg, rgba(139,92,246,0.12), rgba(6,182,212,0.08))", border: "1px solid rgba(139,92,246,0.2)", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
        <div>
          <p style={{ color: "#c4b5fd", fontSize: 13, fontWeight: 500, marginBottom: 4 }}>Good Morning ☀️</p>
          <h2 style={{ fontFamily: "Sora", fontWeight: 700, fontSize: 24, marginBottom: 6 }}>Welcome back, {MOCK_USER.name.split(" ")[0]}!</h2>
          <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>You have a 12-day streak going. Keep it up! 🔥</p>
        </div>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          {[
            { label: "Daily Streak", value: "12 🔥", color: "#f59e0b" },
            { label: "Credits", value: "2,840 ⭐", color: "#8b5cf6" },
            { label: "Rank", value: MOCK_USER.rank, color: "#06b6d4" },
          ].map(s => (
            <div key={s.label} style={{ background: "rgba(0,0,0,0.3)", borderRadius: 12, padding: "10px 16px", textAlign: "center" }}>
              <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 4 }}>{s.label}</div>
              <div style={{ fontFamily: "Sora", fontWeight: 700, fontSize: 16, color: s.color }}>{s.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 16, marginBottom: 24 }}>
        {[
          { label: "Performance", value: "91%", icon: TrendingUp, color: "#10b981", change: "+4%" },
          { label: "Sessions Today", value: "3", icon: Activity, color: "#8b5cf6", change: "+1" },
          { label: "Topics Mastered", value: "24", icon: BookOpen, color: "#06b6d4", change: "+2" },
          { label: "XP This Week", value: "840", icon: Zap, color: "#f59e0b", change: "+120" },
        ].map(s => (
          <div key={s.label} className="card-stat">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: `${s.color}20`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <s.icon size={18} color={s.color} />
              </div>
              <span style={{ fontSize: 11, color: s.color, fontWeight: 600, background: `${s.color}15`, padding: "3px 8px", borderRadius: 50 }}>{s.change}</span>
            </div>
            <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 26, marginBottom: 4 }}>{s.value}</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 24 }} className="charts-grid">
        {/* Line Chart */}
        <div className="card" style={{ padding: 24 }}>
          <h3 style={{ fontFamily: "Sora", fontWeight: 600, fontSize: 15, marginBottom: 6 }}>Weekly Performance</h3>
          <p style={{ color: "var(--text-muted)", fontSize: 12, marginBottom: 20 }}>Score & Focus Index</p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={WEEKLY_PERFORMANCE}>
              <defs>
                <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="focusGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="day" stroke="rgba(255,255,255,0.2)" tick={{ fontSize: 11 }} />
              <YAxis stroke="rgba(255,255,255,0.2)" tick={{ fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="score" name="Score" stroke="#8b5cf6" strokeWidth={2} fill="url(#scoreGrad)" />
              <Area type="monotone" dataKey="focus" name="Focus" stroke="#06b6d4" strokeWidth={2} fill="url(#focusGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        {/* Pie Chart */}
        <div className="card" style={{ padding: 24 }}>
          <h3 style={{ fontFamily: "Sora", fontWeight: 600, fontSize: 15, marginBottom: 6 }}>Emotion Analytics</h3>
          <p style={{ color: "var(--text-muted)", fontSize: 12, marginBottom: 12 }}>Detected this week</p>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <ResponsiveContainer width="55%" height={180}>
              <RechartsPie>
                <Pie data={EMOTION_DATA} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4} dataKey="value">
                  {EMOTION_DATA.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
              </RechartsPie>
            </ResponsiveContainer>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
              {EMOTION_DATA.map(e => (
                <div key={e.name} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: e.color, flexShrink: 0 }} />
                  <span style={{ fontSize: 12, flex: 1 }}>{e.name}</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: e.color }}>{e.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Subject Progress */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 24 }}>
        <div className="card" style={{ padding: 24 }}>
          <h3 style={{ fontFamily: "Sora", fontWeight: 600, fontSize: 15, marginBottom: 20 }}>Subject Progress</h3>
          {SUBJECT_PROGRESS.map(s => (
            <div key={s.subject} style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontSize: 13, fontWeight: 500 }}>{s.subject}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: s.color }}>{s.progress}%</span>
              </div>
              <div className="progress-bar-bg">
                <div className="progress-bar-fill" style={{ width: animateProgress ? `${s.progress}%` : "0%", background: `linear-gradient(90deg, ${s.color}, ${s.color}99)` }} />
              </div>
            </div>
          ))}
        </div>

        {/* Badges */}
        <div className="card" style={{ padding: 24 }}>
          <h3 style={{ fontFamily: "Sora", fontWeight: 600, fontSize: 15, marginBottom: 8 }}>Achievement Badges</h3>
          <p style={{ color: "var(--text-muted)", fontSize: 12, marginBottom: 20 }}>Level 7 · Gold Scholar</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
            {BADGES.map(b => (
              <div key={b.name} style={{ background: b.color, border: `1px solid ${b.border}`, borderRadius: 12, padding: "14px 8px", textAlign: "center", cursor: "default" }}
                onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
                onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}>
                <div style={{ fontSize: 22, marginBottom: 6 }}>{b.icon}</div>
                <div style={{ fontSize: 10, fontWeight: 600, color: "var(--text-secondary)", lineHeight: 1.3 }}>{b.name}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 20, background: "rgba(139,92,246,0.1)", borderRadius: 10, padding: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ fontSize: 12, color: "var(--text-secondary)" }}>Level 7 Progress</span>
              <span style={{ fontSize: 12, color: "#c4b5fd" }}>{MOCK_USER.xp} / {MOCK_USER.nextLevelXp} XP</span>
            </div>
            <div className="progress-bar-bg">
              <div className="progress-bar-fill" style={{ width: animateProgress ? `${(MOCK_USER.xp / MOCK_USER.nextLevelXp) * 100}%` : "0%" }} />
            </div>
          </div>
        </div>
      </div>

      {/* Emotion State Cards */}
      <div>
        <h3 style={{ fontFamily: "Sora", fontWeight: 600, fontSize: 15, marginBottom: 16 }}>Today's Emotion Overview</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 14 }}>
          {[
            { emoji: "😊", label: "Happy", percent: 35, color: "#10b981", sessions: 3 },
            { emoji: "🤔", label: "Confused", percent: 25, color: "#f59e0b", sessions: 2 },
            { emoji: "😰", label: "Stressed", percent: 15, color: "#ec4899", sessions: 1 },
            { emoji: "🚀", label: "Motivated", percent: 25, color: "#8b5cf6", sessions: 4 },
          ].map(e => (
            <div key={e.label} style={{ background: `${e.color}10`, border: `1px solid ${e.color}30`, borderRadius: 14, padding: 18, textAlign: "center", transition: "all 0.3s" }}
              onMouseEnter={el => el.currentTarget.style.transform = "translateY(-4px)"}
              onMouseLeave={el => el.currentTarget.style.transform = "translateY(0)"}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{e.emoji}</div>
              <div style={{ fontFamily: "Sora", fontWeight: 700, fontSize: 14, marginBottom: 2 }}>{e.label}</div>
              <div style={{ fontSize: 20, fontWeight: 800, color: e.color, fontFamily: "Sora" }}>{e.percent}%</div>
              <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 4 }}>{e.sessions} sessions</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────── CHATBOT PAGE ─────────────── */
function ChatbotPage() {
  const [messages, setMessages] = useState(INITIAL_CHAT);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [chatList] = useState([
    { id: 1, title: "Python Basics", preview: "Tell me about loops", time: "2h ago", active: true },
    { id: 2, title: "Math: Calculus", preview: "Explain derivatives", time: "Yesterday" },
    { id: 3, title: "Physics Doubts", preview: "How does gravity work?", time: "3d ago" },
    { id: 4, title: "DSA Practice", preview: "Binary search help", time: "1w ago" },
  ]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, isTyping]);

  const sendMessage = useCallback(() => {
    const text = input.trim();
    if (!text) return;
    const emotion = detectEmotion(text);
    const userMsg = { id: Date.now(), role: "user", text, emotion, timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) };
    setMessages(prev => [...prev, userMsg]);
    setInput(""); setIsTyping(true);
    setTimeout(() => {
      const { reply, tip } = getAIResponse(emotion);
      const aiMsg = { id: Date.now() + 1, role: "ai", text: reply, tip, emotion, timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) };
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1400 + Math.random() * 800);
  }, [input]);

  const quickPrompts = [
    "I'm confused about recursion 🤔",
    "Explain neural networks simply",
    "I'm stressed about my exam 😰",
    "Let's practice Python! 🚀",
    "I finally understood sorting! 😊",
  ];

  return (
    <div style={{ display: "flex", height: "calc(100vh - 64px)", animation: "fadeIn 0.4s ease" }}>
      {/* Chat List Sidebar */}
      <div className="hide-mobile" style={{
        width: 260, borderRight: "1px solid rgba(255,255,255,0.06)",
        padding: "16px 12px", overflowY: "auto", flexShrink: 0,
        background: "rgba(0,0,0,0.2)",
      }}>
        <button className="btn-primary" style={{ width: "100%", justifyContent: "center", marginBottom: 16, padding: "9px 16px", fontSize: 13 }}>
          + New Chat
        </button>
        <p style={{ fontSize: 11, color: "var(--text-muted)", fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, marginBottom: 10, padding: "0 6px" }}>Recent</p>
        {chatList.map(c => (
          <div key={c.id} style={{
            padding: "10px 12px", borderRadius: 10, cursor: "pointer", marginBottom: 4,
            background: c.active ? "rgba(139,92,246,0.12)" : "transparent",
            border: c.active ? "1px solid rgba(139,92,246,0.25)" : "1px solid transparent",
            transition: "all 0.2s",
          }}
            onMouseEnter={e => { if (!c.active) e.currentTarget.style.background = "rgba(255,255,255,0.05)"; }}
            onMouseLeave={e => { if (!c.active) e.currentTarget.style.background = "transparent"; }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
              <span style={{ fontSize: 13, fontWeight: c.active ? 600 : 400, color: c.active ? "#c4b5fd" : "var(--text-primary)" }}>{c.title}</span>
              <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{c.time}</span>
            </div>
            <p style={{ fontSize: 12, color: "var(--text-muted)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.preview}</p>
          </div>
        ))}

        {/* Suggestions Panel */}
        <div style={{ marginTop: 20 }}>
          <p style={{ fontSize: 11, color: "var(--text-muted)", fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, marginBottom: 10, padding: "0 6px" }}>Today's Tips</p>
          <div style={{ background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.2)", borderRadius: 10, padding: 12 }}>
            <div style={{ fontSize: 20, marginBottom: 6 }}>💡</div>
            <p style={{ fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.6 }}>Try explaining a concept you learned out loud — it's the fastest way to solidify memory.</p>
          </div>
        </div>
      </div>

      {/* Main Chat */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Chat header */}
        <div style={{
          padding: "14px 24px", borderBottom: "1px solid rgba(255,255,255,0.06)",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          background: "rgba(0,0,0,0.1)",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              width: 38, height: 38, borderRadius: "50%",
              background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
              display: "flex", alignItems: "center", justifyContent: "center",
              animation: "pulse-glow 3s ease-in-out infinite",
            }}>
              <Brain size={18} color="white" />
            </div>
            <div>
              <div style={{ fontFamily: "Sora", fontWeight: 600, fontSize: 14 }}>EduSense AI</div>
              <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#10b981" }} />
                <span style={{ fontSize: 11, color: "#10b981" }}>Emotion-Aware · Online</span>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => setShowSuggestions(!showSuggestions)} style={{ background: showSuggestions ? "rgba(139,92,246,0.2)" : "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "6px 12px", color: "var(--text-secondary)", cursor: "pointer", fontSize: 12, display: "flex", alignItems: "center", gap: 6 }}>
              <Lightbulb size={14} /> Tips
            </button>
            <button style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "6px 12px", color: "var(--text-secondary)", cursor: "pointer", fontSize: 12 }}>
              <RefreshCw size={14} />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: "auto", padding: "24px", display: "flex", flexDirection: "column", gap: 20 }}>
          {messages.length === 1 && (
            <div style={{ textAlign: "center", padding: "20px 0" }}>
              <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 20, textTransform: "uppercase", letterSpacing: 1 }}>Try a quick prompt</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
                {quickPrompts.map(p => (
                  <button key={p} onClick={() => { setInput(p); }} style={{
                    background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 50, padding: "7px 14px", color: "var(--text-secondary)",
                    fontSize: 13, cursor: "pointer", transition: "all 0.2s",
                  }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(139,92,246,0.4)"; e.currentTarget.style.color = "#c4b5fd"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "var(--text-secondary)"; }}>
                    {p}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map(msg => (
            <div key={msg.id} style={{ display: "flex", flexDirection: "column", alignItems: msg.role === "user" ? "flex-end" : "flex-start", gap: 6, animation: "slide-up 0.3s ease forwards" }}>
              {msg.role === "ai" && msg.emotion && msg.emotion !== null && messages.indexOf(msg) > 0 && (
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginLeft: 48 }}>
                  <div style={{ width: 2, height: 12, background: "rgba(139,92,246,0.5)", borderRadius: 1 }} />
                  <span style={{ fontSize: 11, color: "var(--text-muted)" }}>Emotion detected:</span>
                  <EmotionBadge emotion={msg.emotion} />
                </div>
              )}
              <div style={{ display: "flex", alignItems: "flex-end", gap: 10, flexDirection: msg.role === "user" ? "row-reverse" : "row" }}>
                {msg.role === "ai" && (
                  <div style={{ width: 30, height: 30, borderRadius: "50%", background: "linear-gradient(135deg, #8b5cf6, #06b6d4)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Brain size={14} color="white" />
                  </div>
                )}
                <div>
                  <div className={msg.role === "user" ? "chat-bubble-user" : "chat-bubble-ai"}>
                    {msg.text}
                  </div>
                  {msg.tip && (
                    <div style={{ background: "rgba(6,182,212,0.08)", border: "1px solid rgba(6,182,212,0.2)", borderRadius: 10, padding: "8px 12px", marginTop: 8, maxWidth: "80%", display: "flex", gap: 8, alignItems: "flex-start" }}>
                      <Lightbulb size={13} color="#06b6d4" style={{ marginTop: 2, flexShrink: 0 }} />
                      <span style={{ fontSize: 12, color: "#67e8f9", lineHeight: 1.6 }}>{msg.tip}</span>
                    </div>
                  )}
                </div>
              </div>
              <span style={{ fontSize: 10, color: "var(--text-muted)", paddingLeft: msg.role === "ai" ? 40 : 0, paddingRight: msg.role === "user" ? 0 : 0 }}>{msg.timestamp}</span>
            </div>
          ))}

          {isTyping && (
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 30, height: 30, borderRadius: "50%", background: "linear-gradient(135deg, #8b5cf6, #06b6d4)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Brain size={14} color="white" />
              </div>
              <div className="chat-bubble-ai" style={{ display: "flex", gap: 6, alignItems: "center", padding: "14px 18px" }}>
                <span className="typing-dot" />
                <span className="typing-dot" />
                <span className="typing-dot" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div style={{ padding: "16px 24px", borderTop: "1px solid rgba(255,255,255,0.06)", background: "rgba(0,0,0,0.2)" }}>
          <div style={{ display: "flex", gap: 12, alignItems: "flex-end", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 16, padding: "10px 14px", transition: "border-color 0.2s" }}
            onFocus={e => e.currentTarget.style.borderColor = "rgba(139,92,246,0.5)"}
            onBlur={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"}>
            <textarea
              value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
              placeholder="Ask anything — I can sense your mood and help accordingly..."
              rows={1}
              style={{ flex: 1, background: "none", border: "none", outline: "none", color: "var(--text-primary)", fontFamily: "DM Sans", fontSize: 14, resize: "none", lineHeight: 1.6, paddingTop: 2, maxHeight: 120, overflow: "auto" }}
            />
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <button style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", padding: 4 }}>
                <Smile size={18} />
              </button>
              <button onClick={sendMessage} disabled={!input.trim() || isTyping} style={{
                width: 36, height: 36, borderRadius: "50%", border: "none", cursor: "pointer",
                background: input.trim() ? "linear-gradient(135deg, #8b5cf6, #6d28d9)" : "rgba(255,255,255,0.1)",
                color: "white", display: "flex", alignItems: "center", justifyContent: "center",
                transition: "all 0.2s", flexShrink: 0,
              }}>
                <Send size={15} />
              </button>
            </div>
          </div>
          <p style={{ fontSize: 11, color: "var(--text-muted)", textAlign: "center", marginTop: 8 }}>Enter to send · Shift+Enter for new line · Emotions auto-detected</p>
        </div>
      </div>

      {/* Suggestions Panel */}
      {showSuggestions && (
        <div className="hide-mobile" style={{
          width: 260, borderLeft: "1px solid rgba(255,255,255,0.06)",
          padding: "16px 12px", overflowY: "auto", background: "rgba(0,0,0,0.2)",
        }}>
          <h3 style={{ fontFamily: "Sora", fontWeight: 600, fontSize: 14, marginBottom: 16, padding: "0 4px" }}>Suggestions & Tips</h3>
          {SUGGESTIONS.map((s, i) => (
            <div key={i} style={{ background: `${s.color}10`, border: `1px solid ${s.color}25`, borderRadius: 12, padding: 14, marginBottom: 10, cursor: "pointer", transition: "all 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
              onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ fontSize: 16 }}>{s.icon}</span>
                  <span style={{ fontSize: 12, fontWeight: 600 }}>{s.title}</span>
                </div>
                <span style={{ fontSize: 10, color: s.color, background: `${s.color}20`, padding: "2px 6px", borderRadius: 50, fontWeight: 600 }}>{s.tag}</span>
              </div>
              <p style={{ fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.6 }}>{s.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─────────────── SUGGESTIONS PAGE ─────────────── */
function SuggestionsPage() {
  const categories = [
    { icon: BookOpen, label: "Study", color: "#8b5cf6" },
    { icon: Heart, label: "Wellness", color: "#ec4899" },
    { icon: Target, label: "Goals", color: "#10b981" },
    { icon: Coffee, label: "Breaks", color: "#f59e0b" },
  ];

  const cards = [
    ...SUGGESTIONS,
    { icon: "🧠", title: "Active Recall", body: "Close your notes and try to recall everything you just read. This is scientifically proven to triple retention compared to re-reading.", color: "#06b6d4", tag: "Study Tip" },
    { icon: "🎵", title: "Study Music", body: "Lo-fi or classical music at 40-60 BPM can improve focus by up to 15%. Try a dedicated study playlist.", color: "#8b5cf6", tag: "Productivity" },
  ];

  return (
    <div style={{ animation: "slide-up 0.5s ease forwards" }}>
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ fontFamily: "Sora", fontWeight: 700, fontSize: 24, marginBottom: 6 }}>Suggestions & Support</h2>
        <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>Personalized tips powered by your learning patterns and emotional state.</p>
      </div>

      <div style={{ display: "flex", gap: 10, marginBottom: 28, flexWrap: "wrap" }}>
        {categories.map(c => (
          <button key={c.label} style={{ display: "flex", alignItems: "center", gap: 8, background: `${c.color}15`, border: `1px solid ${c.color}30`, borderRadius: 50, padding: "8px 18px", color: c.color, fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.background = `${c.color}25`}
            onMouseLeave={e => e.currentTarget.style.background = `${c.color}15`}>
            <c.icon size={14} /> {c.label}
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 18 }}>
        {cards.map((s, i) => (
          <div key={i} className="card" style={{ padding: 24, borderLeft: `3px solid ${s.color}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 24 }}>{s.icon}</span>
                <h3 style={{ fontFamily: "Sora", fontWeight: 600, fontSize: 15 }}>{s.title}</h3>
              </div>
              <span style={{ fontSize: 11, color: s.color, background: `${s.color}15`, padding: "3px 8px", borderRadius: 50, fontWeight: 600, whiteSpace: "nowrap" }}>{s.tag}</span>
            </div>
            <p style={{ color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.7 }}>{s.body}</p>
            <button style={{ marginTop: 14, background: "none", border: "none", color: s.color, fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 4, padding: 0 }}>
              Apply Now <ArrowRight size={13} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────── PLACEHOLDER PAGE ─────────────── */
function PlaceholderPage({ title, subtitle, icon: Icon }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "60vh", textAlign: "center", animation: "fadeIn 0.5s ease" }}>
      <div style={{ width: 80, height: 80, borderRadius: 24, background: "rgba(139,92,246,0.12)", border: "1px solid rgba(139,92,246,0.3)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24 }}>
        <Icon size={36} color="#8b5cf6" />
      </div>
      <h2 style={{ fontFamily: "Sora", fontWeight: 700, fontSize: 24, marginBottom: 10 }}>{title}</h2>
      <p style={{ color: "var(--text-secondary)", fontSize: 15, maxWidth: 400 }}>{subtitle}</p>
      <div style={{ marginTop: 24, background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.2)", borderRadius: 50, padding: "8px 20px", fontSize: 13, color: "#c4b5fd" }}>
        Coming Soon ✨
      </div>
    </div>
  );
}

/* ─────────────── MAIN APP ─────────────── */
export default function App() {
  const [page, setPage] = useState("home");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeSection, setActiveSection] = useState("dashboard");

  // Inject global CSS
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = GLOBAL_CSS;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const navigate = (target) => {
    if (["dashboard", "chatbot", "performance", "suggestions", "courses", "awards"].includes(target)) {
      setPage("app");
      setActiveSection(target);
    } else {
      setPage(target);
    }
  };

  const sidebarWidth = sidebarCollapsed ? 68 : 240;

  if (page === "home") return <HomePage onNavigate={navigate} />;
  if (page === "login") return <LoginPage onNavigate={navigate} />;

  // App shell (Dashboard layout)
  const renderSection = () => {
    switch (activeSection) {
      case "dashboard": return <DashboardPage />;
      case "chatbot": return <ChatbotPage />;
      case "suggestions": return <SuggestionsPage />;
      case "performance": return <PlaceholderPage title="Deep Analytics" subtitle="Advanced performance reports with AI-powered insights are loading." icon={BarChart2} />;
      case "courses": return <PlaceholderPage title="Course Library" subtitle="Thousands of adaptive micro-courses tailored to your learning style." icon={BookOpen} />;
      case "awards": return <PlaceholderPage title="Awards & Leaderboard" subtitle="Your achievements, rankings, and global leaderboard standings." icon={Trophy} />;
      default: return <DashboardPage />;
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-primary)" }}>
      <DashboardTopbar onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <Sidebar activePage={activeSection} onNavigate={navigate} collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <main style={{
        marginLeft: sidebarWidth,
        marginTop: 64,
        padding: activeSection === "chatbot" ? 0 : "28px 28px 40px",
        minHeight: "calc(100vh - 64px)",
        transition: "margin-left 0.3s ease",
      }}>
        {activeSection !== "chatbot" ? (
          <div style={{ maxWidth: 1200 }}>
            {renderSection()}
          </div>
        ) : renderSection()}
      </main>
    </div>
  );
}
