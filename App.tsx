import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  BookOpen, Lock, LockKeyhole, Unlock, Timer, X, Check, ChevronDown,
  FlaskConical, Globe2, Languages, PenLine, BadgePercent, Smartphone,
  Wallet, QrCode, GraduationCap, FileDown, Shapes, HelpCircle, RefreshCcw,
  Globe, Server, Link2, ArrowRight, ShieldCheck, Zap, Settings, KeyRound,
  Trash2, UploadCloud, ExternalLink, ScrollText, Mail, MonitorSmartphone, Play,
  Search, Menu, User, Home, Wrench, Info, Phone, Calculator, Trophy,
  NotebookPen, ClipboardList, FileText, TrendingUp, Target, Lightbulb,
  Sparkles, Star, Bold, Italic, Underline, Heading2, List, ListOrdered, Highlighter,
  AlignLeft, AlignCenter, AlignRight, AlignJustify, Undo2, Redo2, Save,
  Download, Plus, Bot, Send, Loader2, Volume2, Pilcrow,
  type LucideIcon,
} from "lucide-react";
import logoUrl from "./logo.webp";
import mascotUrl from "./mascot.png";
import { OFFLINE_DICTIONARY } from "./dictionary";

/* ---------------- types & constants ---------------- */
type NoteValue = { name: string; description: string; subject: string; chapter: string; type: "Free" | "Premium"; pages: number | null };
type NoteRecord = { id: string; value: NoteValue };

const SUBJECTS = [
  { name: "Science", icon: "flask", blurb: "Physics, Chemistry and Biology — concepts, diagrams and reactions explained step by step." },
  { name: "Maths", icon: "sigma", blurb: "Formulas, worked examples and board-pattern questions for every chapter." },
  { name: "Social Science", icon: "globe", blurb: "History, Geography, Civics and Economics in clear, exam-ready points." },
  { name: "English", icon: "lang", blurb: "Literature summaries, writing formats and grammar made simple." },
  { name: "Hindi", icon: "pen", blurb: "Path summaries, vyakaran and answer-writing practice." },
  { name: "Sanskrit", icon: "scroll", blurb: "Shloka meanings, vyakaran tables and translation practice." },
];

/* Explore cards, exactly as the reference layout */
const EXPLORE: { label: string; filter: string; tint: string; badge: string; icon?: LucideIcon; letter?: string; cta: string }[] = [
  { label: "Mathematics", filter: "Maths", tint: "#e3eeff", badge: "#2f7cf6", icon: Calculator, cta: "Explore chapters" },
  { label: "Science", filter: "Science", tint: "#e2f6ec", badge: "#12a150", icon: FlaskConical, cta: "Explore chapters" },
  { label: "Social Science", filter: "Social Science", tint: "#ffede3", badge: "#f0732f", icon: Globe2, cta: "Explore chapters" },
  { label: "English", filter: "English", tint: "#eee9ff", badge: "#7c5cfc", icon: BookOpen, cta: "Explore chapters" },
  { label: "Hindi", filter: "Hindi", tint: "#ffe7f0", badge: "#e84a7f", letter: "", cta: "Explore chapters" },
  { label: "Revision", filter: "All", tint: "#e0f7fa", badge: "#0e9bb5", icon: RefreshCcw, cta: "Quick Revision" },
];

type ToolKey = "ai" | "dictionary" | "notes";
const TOOLS: { key: ToolKey; name: string; desc: string; tint: string; badge: string; icon: LucideIcon }[] = [
  { key: "ai", name: "AI Doubt Solver", desc: "Ask any Class 10 doubt", tint: "#e0f7fa", badge: "#0a2540", icon: Bot },
  { key: "dictionary", name: "Dictionary", desc: "Meaning, example & Hindi", tint: "#eee9ff", badge: "#7c5cfc", icon: BookOpen },
  { key: "notes", name: "My Notes", desc: "Write & save revision notes", tint: "#e3eeff", badge: "#1d6ff2", icon: NotebookPen },
];

/* V2 navigation order: 1) Notepad, 2) Dictionary, 3) AI Solver. */
const TOOL_NAV: { key: ToolKey; label: string; icon: LucideIcon }[] = [
  { key: "notes", label: "Notepad", icon: NotebookPen },
  { key: "dictionary", label: "Dictionary", icon: BookOpen },
  { key: "ai", label: "AI Solver", icon: Bot },
];

/* Floating glass navigation: every section reachable from the left. */
const GLASS_NAV: { id: string; label: string; icon: LucideIcon }[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "subjects", label: "Subjects", icon: BookOpen },
  { id: "notes", label: "Notepad", icon: NotebookPen },
  { id: "dictionary", label: "Dictionary", icon: Languages },
  { id: "ai", label: "AI Solver", icon: Bot },
  { id: "pricing", label: "Pricing", icon: BadgePercent },
  { id: "login", label: "Login", icon: User },
];
const MOBILE_NAV: { id: string; label: string; icon: LucideIcon }[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "notes", label: "Notepad", icon: NotebookPen },
  { id: "dictionary", label: "Dictionary", icon: Languages },
  { id: "ai", label: "AI Solver", icon: Bot },
];

const NAV = [
  { id: "home", label: "Home", icon: Home },
  { id: "subjects", label: "Subjects", icon: BookOpen },
  { id: "tools", label: "Tools", icon: Wrench },
  { id: "about", label: "About", icon: Info },
  { id: "contact", label: "Contact", icon: Phone },
];

const FAQS = [
  { q: "What do I get in the free trial?", a: "For 30 minutes, every Premium note in the Tenth Vault library unlocks. No payment and no login needed — just tap \"Start 30-Minute Free Trial\" and start reading." },
  { q: "How long does the ₹90 plan last?", a: "A full 2 months (60 days) of access to every published note on Tenth Vault across all subjects: Science, Maths, Social Science, English, Hindi and Sanskrit." },
  { q: "How does the promo code work?", a: "Enter a promo code in the pricing section and tap Apply. FIRST50 or CLASS10 each give 50% off, bringing the price from ₹90 to ₹45. Only one promo code can be applied at a time." },
  { q: "How do I pay?", a: "Through UPI, PhonePe or Paytm. The Tenth Vault UPI payment gateway is being connected; until then, checkout runs in demo mode and no real money is charged." },
  { q: "How do I log in? Is there a password?", a: "There is no password at all. Login is a demo in this preview: enter your email and a 6-digit code to see the login design. No real OTP is sent, and no Supabase URL, publishable key, or secret key is needed or stored. In the live setup, Supabase keys are kept only in Vercel environment variables — never in website code or in this preview." },
  { q: "Can I use my account on two devices?", a: "No. One Tenth Vault account can be used on one device only. If you login on a new device, you will be automatically logged out from the previous device. This Single Device Login policy helps stop piracy and account sharing." },
  { q: "Who can access the Admin Panel?", a: "Admin access is given only to the owner's email. Students cannot access the Tenth Vault Admin Panel." },
  { q: "Where do the notes come from?", a: "Notes are published by the admin through the Tenth Vault Admin Panel. Whatever is published there appears here immediately for every visitor." },
  { q: "Will PDF downloads be available?", a: "Yes — PDF upload and download will be connected when Tenth Vault is deployed with the payment gateway. For now, published note details appear on the website." },
  { q: "How do the Dictionary and My Notes work?", a: "The Dictionary in Study Tools is an Offline Dictionary - works without internet. It is built into Tenth Vault with common English and Class 10 words, showing part of speech, simple English meaning, Hindi meaning and an example sentence instantly, so words like photosynthesis, refraction and gravity appear right away. My Notes is your own document editor — write with headings, lists and highlights, save your note in Tenth Vault, reopen it anytime, or download it as a Word document (.doc)." },
  { q: "How does the AI Doubt Solver work?", a: "It is powered by Gemini Flash-Lite through a secure backend. No API key is ever put in the website code. Until GEMINI_API_KEY is added in Vercel Environment Variables, the solver shows a friendly \"AI is being connected\" message, with clearly labelled demo explanations for sample doubts." },
];

/* ---------------- study tools data ---------------- */
type DictEntry = { word: string; pos: string; meaning: string; example: string; hindi: string; pron: string };
const DICTIONARY: DictEntry[] = [
  ["photosynthesis","noun","The process by which green plants make food using sunlight, water and carbon dioxide.","Photosynthesis takes place mainly in the leaves of a plant."," ","foh-toh-SIN-thuh-sis"],
  ["respiration","noun","The process of releasing energy from food inside living cells.","Respiration in cells releases energy for growth and movement.","","res-puh-RAY-shun"],
  ["refraction","noun","The bending of light when it passes from one medium to another.","Refraction makes a pencil in water look bent.","","ri-FRAK-shun"],
  ["reflection","noun","The bouncing back of light from a surface.","Reflection in a plane mirror forms a virtual image.","","ri-FLEK-shun"],
  ["electricity","noun","A form of energy caused by the movement of electric charge.","Electricity flows through the wire when the circuit is complete."," / ","i-lek-TRIS-i-tee"],
  ["magnetism","noun","The force by which a magnet attracts or repels some materials.","Magnetism helps a compass needle point north.","","MAG-nuh-tiz-um"],
  ["polynomial","noun","An algebraic expression with one or more terms and whole-number powers.","x squared plus 3x plus 2 is a polynomial.","","pol-ee-NOH-mee-ul"],
  ["quadratic","adjective","Related to an equation in which the highest power of the variable is two.","A quadratic equation has two roots.","","kwod-RAT-ik"],
  ["trigonometry","noun","The branch of mathematics that studies the relations between sides and angles of triangles.","Trigonometry helps us find the height of a tower.","","trig-uh-NOM-i-tree"],
  ["probability","noun","The measure of how likely an event is to happen.","The probability of getting heads is one-half.","","prob-uh-BIL-i-tee"],
  ["equation","noun","A mathematical statement showing that two expressions are equal.","Solve the equation to find the value of x.","","i-KWAY-zhun"],
  ["triangle","noun","A closed figure with three sides and three angles.","The angles of a triangle add up to 180 degrees.","","TRY-ang-gul"],
  ["circumference","noun","The distance around the boundary of a circle.","The circumference of a circle is 2 pi r.","","sur-KUM-fuh-runs"],
  ["democracy","noun","A system of government in which people choose their representatives through elections.","In a democracy, every adult citizen can vote.","","di-MOK-ruh-see"],
  ["constitution","noun","The supreme written law of a country that lays down how it will be governed.","The Constitution of India came into force in 1950.","","kon-sti-TYOO-shun"],
  ["federalism","noun","A system in which power is divided between a central government and state governments.","Federalism allows states to make laws on local subjects.","","FED-uh-ruh-liz-um"],
  ["monsoon","noun","A seasonal wind that brings heavy rain to South Asia in summer.","The monsoon is important for farming in India.","","mon-SOON"],
  ["agriculture","noun","The practice of growing crops and rearing animals for food and other products.","Agriculture is the main occupation in many villages.","","AG-ri-kul-chur"],
  ["industry","noun","Economic activity connected with making goods in factories.","The textile industry employs many workers.","","IN-duh-stree"],
  ["revolution","noun","A great and sudden change, often in government or society.","The French Revolution changed ideas about rights.","","rev-uh-LOO-shun"],
  ["independence","noun","Freedom from the control or rule of another country.","India gained independence in 1947.","","in-di-PEN-duns"],
  ["civilization","noun","An advanced society with its own culture, cities and system of government.","The Indus Valley civilization had planned cities.","","siv-i-ly-ZAY-shun"],
  ["environment","noun","The natural world around us, including air, water, land and living things.","We must protect the environment for the future.","","in-VY-run-munt"],
  ["pollution","noun","The presence of harmful substances in air, water or land.","Air pollution affects our health.","","puh-LOO-shun"],
  ["renewable","adjective","Able to be replaced naturally and not used up, like solar or wind energy.","Solar energy is a renewable source of power.","","ri-NYOO-uh-bul"],
  ["oxidation","noun","A chemical reaction in which a substance gains oxygen or loses electrons.","Oxidation of iron in moist air causes rusting.","","ok-si-DAY-shun"],
  ["corrosion","noun","The slow destruction of a metal by reaction with air, water or chemicals.","Painting iron prevents corrosion."," /  ","kuh-ROH-zhun"],
  ["catalyst","noun","A substance that speeds up a chemical reaction without being used up.","A catalyst makes the reaction faster.","","KAT-uh-list"],
  ["heredity","noun","The passing of traits from parents to their children.","Heredity decides many of our features.","","huh-RED-i-tee"],
  ["evolution","noun","The slow change in living organisms over many generations.","Evolution explains how species change over time."," / ","ev-uh-LOO-shun"],
  ["gravity","noun","The force that attracts objects towards each other, especially towards the Earth.","Gravity keeps us on the ground.","","GRAV-i-tee"],
  ["metaphor","noun","A figure of speech that describes something as if it were something else.","Calling time a thief is a metaphor.","","MET-uh-for"],
  ["synonym","noun","A word that has the same or a similar meaning as another word.","Happy is a synonym of joyful."," ","SIN-uh-nim"],
  ["antonym","noun","A word that has the opposite meaning of another word.","Hot is an antonym of cold."," ","AN-tuh-nim"],
  ["grammar","noun","The rules that explain how words are used in a language.","Good grammar makes your answers clear.","","GRAM-ur"],
  ["vocabulary","noun","All the words a person knows or uses in a language.","Reading daily improves your vocabulary.","","vuh-KAB-yuh-ler-ee"],
  ["literature","noun","Written works such as stories, poems and plays that are valued for their quality.","English literature includes poems and prose lessons.","","LIT-ruh-chur"],
  ["curious","adjective","Eager to know or learn something.","Curious students ask good questions.","","KYOO-ree-us"],
  ["achieve","verb","To succeed in doing something after effort.","You can achieve 90 percent with regular revision.","  /  ","uh-CHEEV"],
  ["prepare","verb","To get ready for something.","Prepare a timetable before the board exams."," ","pri-PAIR"],
].map(([word, pos, meaning, example, hindi, pron]) => ({ word, pos, meaning, example, hindi, pron }));

/* Full offline dictionary: the hand-written Class 10 entries above plus the
   large embedded word list in dictionary.ts (1000+ words in total). Search
   checks this first, so results are instant with no internet. */
const ALL_DICTIONARY: DictEntry[] = [
  ...DICTIONARY,
  ...OFFLINE_DICTIONARY.filter((e) => !DICTIONARY.some((d) => d.word === e.word)),
];

/* Starter / suggestion list of common Class 10 words. Every word here is in
   the embedded offline dictionary, so tapping one shows its result instantly. */
const STARTER_WORDS = [
  "photosynthesis", "respiration", "refraction", "electricity", "polynomial",
  "quadratic", "trigonometry", "probability", "democracy", "constitution",
  "monsoon", "agriculture", "industry", "revolution", "independence",
  "environment", "pollution", "renewable", "oxidation", "heredity",
  "evolution", "gravity", "metaphor", "synonym", "antonym", "grammar",
  "vocabulary", "literature", "curious", "achieve", "prepare", "energy",
  "force", "motion", "acid", "metal", "carbon", "oxygen", "triangle",
  "circle", "angle", "fraction", "decimal", "history", "geography",
  "economy", "government", "freedom", "justice", "knowledge", "courage",
  "discipline", "patience", "honest", "brave", "ancient", "modern",
  "journey", "adventure", "mystery", "victory", "challenge", "discover",
  "imagine", "observe", "measure", "compare", "explain", "describe",
  "important", "necessary", "possible", "different", "beautiful",
];
const WORDS_OF_DAY = [
  "perseverance", "curiosity", "courage", "knowledge", "discipline",
  "patience", "gravity", "metaphor", "renewable", "democracy",
  "adventure", "discover",
];
const wordOfDayIndex = Math.floor(Date.now() / 86400000) % WORDS_OF_DAY.length;
const TODAYS_WORDS = [0, 1, 2].map((k) => WORDS_OF_DAY[(wordOfDayIndex + k) % WORDS_OF_DAY.length]);

type DictMeaning = { pos: string; definition: string; example?: string };
type DictResult = {
  word: string; phonetic: string; hindi: string;
  source: string; meanings: DictMeaning[];
};
const builtinResult = (e: DictEntry): DictResult => ({
  word: e.word, phonetic: e.pron, hindi: e.hindi,
  source: "Offline Dictionary",
  meanings: [{ pos: e.pos, definition: e.meaning, example: e.example }],
});

/* Offline Dictionary - works without internet. Every word below is
   embedded in the app; dictionary search never makes a network call. */
function spellingSuggestions(word: string): string[] {
  const pool = Array.from(new Set([...ALL_DICTIONARY.map((d) => d.word), ...STARTER_WORDS]));
  const dist = (a: string, b: string) => {
    const dp = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      let prev = dp[0]; dp[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const tmp = dp[j];
        dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
        prev = tmp;
      }
    }
    return dp[b.length];
  };
  return pool
    .filter((w) => w !== word)
    .map((w) => ({ w, rank: w.startsWith(word) ? 0 : word.length >= 3 && w.startsWith(word.slice(0, 3)) ? 1 : word.length >= 4 && w.includes(word.slice(0, 4)) ? 2 : 3, d: dist(word, w) }))
    .filter((x) => x.rank <= 2 || x.d <= 2)
    .sort((a, b) => a.rank - b.rank || a.d - b.d || a.w.length - b.w.length)
    .slice(0, 8)
    .map((x) => x.w);
}

type MyNoteValue = { title: string; html: string; text: string };
type MyNoteRecord = { id: string; value: MyNoteValue };

/* Keep only safe formatting tags/styles from the editor before saving or reopening. */
function sanitizeHtml(html: string): string {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const allowed = new Set(["B","STRONG","I","EM","U","H2","H3","P","DIV","BR","UL","OL","LI","SPAN","MARK"]);
  const drop = new Set(["SCRIPT","STYLE","IFRAME","OBJECT","EMBED","LINK","META","IMG","A","FORM","INPUT","BUTTON"]);
  Array.from(doc.body.querySelectorAll("*")).reverse().forEach((el) => {
    if (drop.has(el.tagName)) { el.remove(); return; }
    if (!allowed.has(el.tagName)) { el.replaceWith(...Array.from(el.childNodes)); return; }
    const style = el.getAttribute("style") || "";
    const safe = style.split(";").map((s) => s.trim()).filter((s) =>
      /^background-color:\s*(#[0-9a-f]{3,8}|rgb\(\d+,\s*\d+,\s*\d+\)|yellow|cyan)$/i.test(s) ||
      /^text-align:\s*(left|center|right|justify)$/i.test(s)).join("; ");
    Array.from(el.attributes).forEach((a) => el.removeAttribute(a.name));
    if (safe) el.setAttribute("style", safe);
  });
  return doc.body.innerHTML;
}

const AI_OFFLINE_MSG = "AI is being connected. Add GEMINI_API_KEY in Vercel Environment Variables to activate Gemini Flash-Lite.";
const AI_DEMOS: { match: string[]; answer: string }[] = [
  { match: ["sky", "blue"], answer: "Step 1: Sunlight looks white, but it is made of many colours.\nStep 2: Air molecules scatter short blue light much more than other colours. This is called scattering of light.\nStep 3: This scattered blue light reaches our eyes from all directions.\nAnswer: That is why the sky appears blue." },
  { match: ["photosynthesis"], answer: "Step 1: Green plants take in carbon dioxide from the air and water from the soil.\nStep 2: Chlorophyll in leaves traps sunlight.\nStep 3: Using this energy, the plant makes glucose (food) and releases oxygen.\nAnswer: 6CO2 + 6H2O, in sunlight with chlorophyll, gives C6H12O6 + 6O2." },
  { match: ["quadratic", "formula"], answer: "Step 1: Write the equation as ax squared + bx + c = 0.\nStep 2: Note the values of a, b and c with their signs.\nStep 3: Put them in x = [-b plus or minus square root of (b squared - 4ac)] divided by 2a.\nStep 4: Simplify both values. These are the two roots." },
];

const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
const fmtH = (s: number) => `${String(Math.floor(s / 3600)).padStart(2, "0")}:${fmt(s % 3600)}`;
const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

async function api(body: unknown) {
  const res = await fetch("actions", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  const json = await res.json().catch(() => null);
  if (!res.ok || !json || json.error) throw new Error(json?.error || "Request failed. Please try again.");
  return json.data;
}

/* ---------------- motion helpers ---------------- */
function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setInView(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${inView ? "in" : ""} ${className}`} style={{ "--d": `${delay}ms` } as CSSProperties}>{children}</div>;
}

function SubjectIcon({ icon, className = "h-6 w-6" }: { icon: string; className?: string }) {
  const p = { className, strokeWidth: 1.8 };
  if (icon === "flask") return <FlaskConical {...p} />;
  if (icon === "sigma") return <Calculator {...p} />;
  if (icon === "globe") return <Globe2 {...p} />;
  if (icon === "lang") return <Languages {...p} />;
  if (icon === "scroll") return <ScrollText {...p} />;
  return <PenLine {...p} />;
}
const subjectIcon = (name: string) => SUBJECTS.find((s) => s.name === name)?.icon ?? "flask";
const subjectTint = (name: string) => EXPLORE.find((s) => s.filter === name) ?? { tint: "#e0f7fa", badge: "#0e9bb5" };

/* Brand logo: the supplied image already has a pure black background, white
   “Tenth Vault” text with a clear space, and a cyan graduation cap. It is
   always shown on black so there is no white box, border, or halo. */
function LogoMark({ size = "h-10 w-10" }: { size?: string }) {
  return (
    <span className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-black ${size}`}>
      <img src={logoUrl} alt="Tenth Vault" className="h-full w-auto max-w-full object-contain" />
    </span>
  );
}

/* Hero illustration: stacked books + graduation cap, drawn in SVG */
function HeroArt() {
  return (
    <svg viewBox="0 0 440 360" role="img" aria-label="Stack of study books with a graduation cap" className="h-auto w-full max-w-[440px]">
      <circle cx="220" cy="180" r="150" fill="#dbeafe" />
      <circle cx="220" cy="180" r="118" fill="#eff6ff" />
      <circle cx="76" cy="86" r="7" fill="#22d3ee" />
      <circle cx="372" cy="70" r="9" fill="#93c5fd" />
      <circle cx="392" cy="238" r="6" fill="#f9a8d4" />
      <path d="M58 210l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#22d3ee" />
      <path d="M366 140l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#2f7cf6" />
      {/* floating badges */}
      <g>
        <circle cx="92" cy="150" r="27" fill="#fff" stroke="#dbeafe" strokeWidth="2" />
        <text x="92" y="158" textAnchor="middle" fontFamily="Fredoka,sans-serif" fontWeight="700" fontSize="19" fill="#1d6ff2">A+</text>
      </g>
      <g>
        <circle cx="352" cy="196" r="25" fill="#fff" stroke="#dbeafe" strokeWidth="2" />
        <path d="M341 196l8 8 15-16" fill="none" stroke="#12a150" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* stacked books */}
      <g>
        <rect x="118" y="282" width="212" height="42" rx="10" fill="#0a2540" />
        <rect x="118" y="282" width="26" height="42" rx="10" fill="#123a63" />
        <rect x="158" y="296" width="104" height="9" rx="4.5" fill="#ffffff" opacity=".85" />
        <rect x="132" y="240" width="190" height="42" rx="10" fill="#22d3ee" />
        <rect x="132" y="240" width="24" height="42" rx="10" fill="#0891b2" />
        <rect x="170" y="254" width="92" height="9" rx="4.5" fill="#0a2540" opacity=".75" />
        <rect x="122" y="198" width="202" height="42" rx="10" fill="#1d6ff2" />
        <rect x="122" y="198" width="25" height="42" rx="10" fill="#1559c7" />
        <rect x="161" y="212" width="110" height="9" rx="4.5" fill="#ffffff" opacity=".9" />
      </g>
      {/* graduation cap */}
      <g transform="rotate(-7 222 168)">
        <path d="M222 118 L322 158 L222 198 L122 158 Z" fill="#0a2540" />
        <path d="M168 178 v34 c0 16 108 16 108 0 v-34 l-54 20z" fill="#123a63" />
        <line x1="322" y1="158" x2="322" y2="206" stroke="#22d3ee" strokeWidth="6" strokeLinecap="round" />
        <circle cx="322" cy="214" r="9" fill="#22d3ee" />
      </g>
      {/* pencil */}
      <g transform="rotate(24 338 292)">
        <rect x="328" y="248" width="18" height="66" rx="4" fill="#f0732f" />
        <path d="M328 314 h18 l-9 20z" fill="#ffe3c2" />
        <path d="M333 326 h8 l-4 8z" fill="#0a2540" />
        <rect x="328" y="248" width="18" height="12" rx="4" fill="#e84a7f" />
      </g>
      <ellipse cx="222" cy="336" rx="128" ry="10" fill="#0a2540" opacity=".08" />
    </svg>
  );
}

/* ---------------- app ---------------- */
export default function App() {
  const [trialLeft, setTrialLeft] = useState<number | null>(null);
  const [trialUsed, setTrialUsed] = useState(false);
  const [offerLeft, setOfferLeft] = useState(2 * 3600);
  const [purchased, setPurchased] = useState(false);
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [activeNav, setActiveNav] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileSearch, setMobileSearch] = useState(false);
  const [reader, setReader] = useState<NoteRecord | null>(null);
  const [lockMsg, setLockMsg] = useState<string | null>(null);
  const [trialEndPopup, setTrialEndPopup] = useState(false);
  const [promoInput, setPromoInput] = useState("");
  const [promo, setPromo] = useState<string | null>(null);
  const [promoMsg, setPromoMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [checkout, setCheckout] = useState(false);
  const [payDone, setPayDone] = useState(false);
  const [method, setMethod] = useState("UPI");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [payError, setPayError] = useState<string | null>(null);
  const [paying, setPaying] = useState(false);
  const [joined, setJoined] = useState<number | null>(null);

  const [loginOpen, setLoginOpen] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [otpStep, setOtpStep] = useState(false);
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const [resendIn, setResendIn] = useState(0);
  const [loginMsg, setLoginMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  const [notes, setNotes] = useState<NoteRecord[]>([]);
  const [notesLoading, setNotesLoading] = useState(true);
  const [notesError, setNotesError] = useState<string | null>(null);

  const [adminOpen, setAdminOpen] = useState(false);
  const [draft, setDraft] = useState({ name: "", description: "", subject: "Science", chapter: "", type: "Free" as "Free" | "Premium", pages: "" });
  const [publishing, setPublishing] = useState(false);
  const [adminMsg, setAdminMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [upiLink, setUpiLink] = useState("");
  const [upiInput, setUpiInput] = useState("");
  const [settingsId, setSettingsId] = useState<string | null>(null);
  const [savingLink, setSavingLink] = useState(false);
  const [linkMsg, setLinkMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [buddyHidden, setBuddyHidden] = useState(false);
  const [buddyWiggle, setBuddyWiggle] = useState(false);
  const [toolActive, setToolActive] = useState("");
  const [activeTool, setActiveTool] = useState<ToolKey | null>(null);
  const editorDraftRef = useRef("");

  /* dictionary */
  const [dictInput, setDictInput] = useState("photosynthesis");
  const [dictResult, setDictResult] = useState<DictResult | null>(builtinResult(DICTIONARY[0]));
  const [dictMsg, setDictMsg] = useState<string | null>(null);
  const [dictBusy, setDictBusy] = useState(false);
  const [dictSuggestions, setDictSuggestions] = useState<string[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  /* my notes editor */
  const editorRef = useRef<HTMLDivElement>(null);
  const [myTitle, setMyTitle] = useState("");
  const [wordCount, setWordCount] = useState(0);
  const [myNotes, setMyNotes] = useState<MyNoteRecord[]>([]);
  const [myNotesMsg, setMyNotesMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [editingMyId, setEditingMyId] = useState<string | null>(null);
  const [savingMy, setSavingMy] = useState(false);
  const [confirmMyDeleteId, setConfirmMyDeleteId] = useState<string | null>(null);
  const myIdemRef = useRef<{ key: string; fp: string } | null>(null);

  /* AI doubt solver */
  const [aiQuestion, setAiQuestion] = useState("");
  const [aiSubject, setAiSubject] = useState("Science");
  const [aiBusy, setAiBusy] = useState(false);
  const [aiAnswer, setAiAnswer] = useState<string | null>(null);
  const [aiDemo, setAiDemo] = useState<string | null>(null);
  const [aiMsg, setAiMsg] = useState<string | null>(null);
  const idemRef = useRef<{ key: string; fp: string } | null>(null);
  const noteIdemRef = useRef<{ key: string; fp: string } | null>(null);

  const trialActive = trialLeft !== null && trialLeft > 0;
  const unlockedAll = trialActive || purchased;
  const price = promo ? 45 : 90;

  useEffect(() => { document.title = "Tenth Vault — Your Learning Space for Class 10"; }, []);
  useEffect(() => { const t = setInterval(() => setOfferLeft((s) => (s > 0 ? s - 1 : 0)), 1000); return () => clearInterval(t); }, []);
  useEffect(() => {
    if (!trialActive) return;
    const t = setInterval(() => setTrialLeft((s) => (s === null ? null : s - 1)), 1000);
    return () => clearInterval(t);
  }, [trialActive]);
  useEffect(() => { if (trialLeft === 0 && !purchased) { setTrialEndPopup(true); setReader(null); } }, [trialLeft, purchased]);
  useEffect(() => {
    if (resendIn <= 0) return;
    const t = setInterval(() => setResendIn((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [resendIn > 0]);

  const loadNotes = async () => {
    setNotesLoading(true);
    try {
      const data = await api({ action: "records.list", args: { collection: "notes" } });
      const records: NoteRecord[] = (data?.records ?? [])
        .filter((r: any) => r?.value && typeof r.value.name === "string")
        .map((r: any) => ({ id: r.id, value: {
          name: r.value.name,
          description: typeof r.value.description === "string" ? r.value.description : "",
          subject: typeof r.value.subject === "string" ? r.value.subject : "Science",
          chapter: typeof r.value.chapter === "string" ? r.value.chapter : "",
          type: r.value.type === "Premium" ? "Premium" : "Free",
          pages: typeof r.value.pages === "number" ? r.value.pages : null,
        } }));
      setNotes(records.reverse());
      setNotesError(null);
    } catch { setNotesError("Published notes could not be loaded right now."); }
    finally { setNotesLoading(false); }
  };
  const loadSettings = async () => {
    try {
      const data = await api({ action: "records.list", args: { collection: "settings" } });
      const rec = (data?.records ?? []).find((r: any) => r?.value?.key === "upi_payment_link");
      if (rec) { setSettingsId(rec.id); const url = typeof rec.value.url === "string" ? rec.value.url : "";
        if (url.startsWith("https://")) { setUpiLink(url); setUpiInput(url); } }
    } catch { /* unavailable in preview */ }
  };
  const loadJoined = async () => {
    try {
      const data = await api({ action: "records.list", args: { collection: "enrollments", limit: 100 } });
      setJoined((data?.records ?? []).length);
    } catch { /* hidden in preview */ }
  };
  const loadMyNotes = async () => {
    try {
      const data = await api({ action: "records.list", args: { collection: "my_notes" } });
      const records: MyNoteRecord[] = (data?.records ?? [])
        .filter((r: any) => r?.value && typeof r.value.title === "string")
        .map((r: any) => ({ id: r.id, value: {
          title: r.value.title,
          html: typeof r.value.html === "string" ? r.value.html : "",
          text: typeof r.value.text === "string" ? r.value.text : "",
        } }));
      setMyNotes(records.reverse());
    } catch { /* saved notes unavailable in preview until records load */ }
  };
  useEffect(() => { loadNotes(); loadSettings(); loadJoined(); loadMyNotes(); }, []);

  const goNav = (id: string) => {
    setActiveNav(id); setMenuOpen(false);
    if (id === "home") window.scrollTo({ top: 0, behavior: "smooth" });
    else scrollTo(id);
  };
  /* Study tools open one at a time in their own panel, never in the page flow. */
  const openTool = (tool: ToolKey) => {
    if (activeTool === "notes" && tool !== "notes" && editorRef.current)
      editorDraftRef.current = editorRef.current.innerHTML;
    setActiveNav("tools"); setMenuOpen(false); setActiveTool(tool);
  };
  const closeTool = () => {
    if (activeTool === "notes" && editorRef.current)
      editorDraftRef.current = editorRef.current.innerHTML;
    setActiveTool(null);
  };
  const activeGlass = activeTool ?? (["home", "subjects", "pricing"].includes(activeNav) ? activeNav : "");
  const handleGlassNav = (id: string) => {
    if (id === "login") { openLogin(); return; }
    if (id === "notes" || id === "dictionary" || id === "ai") { openTool(id as ToolKey); return; }
    closeTool();
    goNav(id);
  };
  useEffect(() => {
    if (activeTool !== "notes") return;
    const t = window.setTimeout(() => {
      const el = editorRef.current;
      if (!el || !editorDraftRef.current || (el.innerText ?? "").trim()) return;
      const parsed = new DOMParser().parseFromString(sanitizeHtml(editorDraftRef.current), "text/html");
      el.replaceChildren(...Array.from(parsed.body.childNodes).map((n) => document.importNode(n, true)));
      const text = (el.innerText ?? "").trim();
      setWordCount(text ? text.split(/\s+/).length : 0);
    }, 0);
    return () => window.clearTimeout(t);
  }, [activeTool]);
  const runSearch = () => {
    const q = query.trim().toLowerCase();
    const match = SUBJECTS.find((s) => q && (s.name.toLowerCase().includes(q) || q.includes(s.name.toLowerCase()) || (s.name === "Maths" && q.includes("math"))));
    if (match && !notes.some((n) => `${n.value.name} ${n.value.chapter}`.toLowerCase().includes(q))) setFilter(match.name);
    else if (q) setFilter("All");
    setMobileSearch(false);
    scrollTo("notes");
  };
  const exploreSubject = (f: string) => { setFilter(f); setQuery(""); setActiveNav("subjects"); scrollTo("notes"); };

  const openLogin = () => { setLoginOpen(true); setMenuOpen(false); setOtpStep(false); setOtp(["", "", "", "", "", ""]); setResendIn(0); setLoginMsg(null); };
  const openAdmin = () => { setAdminOpen(true); setMenuOpen(false); setAdminMsg(null); setLinkMsg(null); };
  const sendOtpDemo = () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(loginEmail.trim())) { setLoginMsg({ ok: false, text: "Please enter a valid email address first." }); return; }
    setOtpStep(true); setOtp(["", "", "", "", "", ""]); setResendIn(30);
    setLoginMsg({ ok: true, text: "Demo only: no OTP has been sent. Enter any 6 digits to preview the verification step." });
    setTimeout(() => otpRefs.current[0]?.focus(), 50);
  };
  const resendOtpDemo = () => {
    if (resendIn > 0) return;
    setOtp(["", "", "", "", "", ""]); setResendIn(30);
    setLoginMsg({ ok: true, text: "Demo only: no OTP has been sent. Enter any 6 digits to preview verification." });
    setTimeout(() => otpRefs.current[0]?.focus(), 50);
  };
  const verifyOtpDemo = () => {
    if (otp.join("").length < 6) { setLoginMsg({ ok: false, text: "Please enter all 6 digits of the OTP." }); return; }
    setLoginMsg({ ok: false, text: "Demo login only: no real OTP is checked, so you have not been logged in. Notes, trial, pricing, and promo codes still work in demo mode." });
  };
  const handleOtpChange = (index: number, raw: string) => {
    const digits = raw.replace(/\D/g, "");
    if (!digits) { setOtp((p) => p.map((d, i) => (i === index ? "" : d))); return; }
    setOtp((p) => { const n = [...p]; digits.slice(0, 6 - index).split("").forEach((d, k) => { n[index + k] = d; }); return n; });
    otpRefs.current[Math.min(index + digits.length, 5)]?.focus();
  };

  const startTrial = () => { setTrialLeft(30 * 60); setTrialUsed(true); setLockMsg(null); setTrialEndPopup(false); setMenuOpen(false); scrollTo("notes"); };
  const openNote = (note: NoteRecord) => {
    if (note.value.type === "Free" || unlockedAll) { setReader(note); setLockMsg(null); }
    else setLockMsg(`"${note.value.name}" is a Premium note in the Tenth Vault library. The 30-minute free trial unlocks it for free — or unlock 2 months of access for ₹${price}.`);
  };
  const applyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) { setPromoMsg({ ok: false, text: "Enter a promo code first, then tap Apply." }); return; }
    if (promo) { setPromoMsg({ ok: false, text: `Only one promo code can be applied — ${promo} is already active. Remove it first to use another.` }); return; }
    if (code === "FIRST50" || code === "CLASS10") { setPromo(code); setPromoMsg({ ok: true, text: `${code} applied — 50% OFF. Price reduced from ₹90 to ₹45.` }); }
    else setPromoMsg({ ok: false, text: `"${code}" is not a valid code. Try FIRST50 or CLASS10.` });
  };

  const publishNote = async () => {
    if (draft.name.trim().length < 2) { setAdminMsg({ ok: false, text: "Note name is required." }); return; }
    if (draft.description.trim().length < 5) { setAdminMsg({ ok: false, text: "Description is required." }); return; }
    const pagesNum = draft.pages.trim() === "" ? null : Number(draft.pages);
    if (pagesNum !== null && (!Number.isInteger(pagesNum) || pagesNum < 1 || pagesNum > 2000)) { setAdminMsg({ ok: false, text: "Pages must be a whole number, or leave it blank." }); return; }
    const value: NoteValue = { name: draft.name.trim(), description: draft.description.trim(), subject: draft.subject, chapter: draft.chapter.trim(), type: draft.type, pages: pagesNum };
    const fp = JSON.stringify(value);
    if (!noteIdemRef.current || noteIdemRef.current.fp !== fp)
      noteIdemRef.current = { key: `note-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`, fp };
    setPublishing(true); setAdminMsg(null);
    try {
      const created = await api({ action: "records.create", args: { collection: "notes", value, idempotency_key: noteIdemRef.current.key } });
      setNotes((prev) => [{ id: created.id, value }, ...prev.filter((n) => n.id !== created.id)]);
      setDraft({ name: "", description: "", subject: draft.subject, chapter: "", type: "Free", pages: "" });
      noteIdemRef.current = null;
      setAdminMsg({ ok: true, text: `"${value.name}" is published in Tenth Vault and now visible on the website for all visitors.` });
    } catch (e) { setAdminMsg({ ok: false, text: `Could not publish: ${e instanceof Error ? e.message : "network error"}. Nothing was saved — please try again.` }); }
    finally { setPublishing(false); }
  };
  const deleteNote = async (note: NoteRecord) => {
    setDeletingId(note.id);
    try {
      await api({ action: "records.delete", args: { collection: "notes", id: note.id } });
      setNotes((prev) => prev.filter((n) => n.id !== note.id));
      setConfirmDeleteId(null);
      setAdminMsg({ ok: true, text: `"${note.value.name}" has been unpublished and removed from Tenth Vault.` });
    } catch (e) { setAdminMsg({ ok: false, text: `Could not delete: ${e instanceof Error ? e.message : "network error"}.` }); }
    finally { setDeletingId(null); }
  };
  const saveUpiLink = async () => {
    const url = upiInput.trim();
    if (url !== "") { let ok = false; try { ok = new URL(url).protocol === "https:"; } catch { ok = false; }
      if (!ok) { setLinkMsg({ ok: false, text: "Enter a valid payment link starting with https:// — or leave it blank to clear it." }); return; } }
    setSavingLink(true); setLinkMsg(null);
    const value = { key: "upi_payment_link", url };
    try {
      if (settingsId) await api({ action: "records.replace", args: { collection: "settings", id: settingsId, value } });
      else { const created = await api({ action: "records.create", args: { collection: "settings", value } }); setSettingsId(created.id); }
      setUpiLink(url);
      setLinkMsg({ ok: true, text: url ? "UPI payment link saved. The Tenth Vault checkout Buy button now opens this link." : "UPI payment link cleared. Checkout is back to demo mode." });
    } catch (e) { setLinkMsg({ ok: false, text: `Could not save the link: ${e instanceof Error ? e.message : "network error"}.` }); }
    finally { setSavingLink(false); }
  };
  const pay = async () => {
    if (name.trim().length < 2) { setPayError("Please enter your name."); return; }
    if (!/^[6-9]\d{9}$/.test(mobile.trim())) { setPayError("Please enter a valid 10-digit mobile number."); return; }
    setPaying(true); setPayError(null);
    const value = { name: name.trim(), mobile: mobile.trim(), plan: "Tenth Vault — 2 months", amount: price, promo: promo ?? "", method };
    const fp = JSON.stringify(value);
    if (!idemRef.current || idemRef.current.fp !== fp)
      idemRef.current = { key: `enroll-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`, fp };
    try {
      await api({ action: "records.create", args: { collection: "enrollments", value, idempotency_key: idemRef.current.key } });
      setPurchased(true); setPayDone(true); setTrialEndPopup(false); loadJoined();
    } catch (e) { setPayError(`Payment could not be completed: ${e instanceof Error ? e.message : "network error"}. Please try again — no money was charged.`); }
    finally { setPaying(false); }
  };

  /* ---------- dictionary ---------- */
  const lookupWord = async (raw?: string) => {
    const word = (raw ?? dictInput).trim().toLowerCase().replace(/\s+/g, " ");
    if (!word) { setDictMsg("Type a word first, then tap Search."); setDictSuggestions([]); return; }
    setDictInput(word);
    /* 1) Exact match in the embedded offline dictionary — instant, no internet. */
    const offline = ALL_DICTIONARY.find((d) => d.word === word);
    if (offline) {
      setDictBusy(false);
      setDictMsg(null);
      setDictSuggestions([]);
      setDictResult(builtinResult(offline));
      setRecentSearches((prev) => [word, ...prev.filter((w) => w !== word)].slice(0, 8));
      return;
    }
    /* Not in the embedded dictionary: friendly message + nearest words.
       No network call is ever made for dictionary search. */
    const near = spellingSuggestions(word);
    setDictBusy(false);
    setDictResult(null);
    setDictSuggestions(near);
    setDictMsg(near.length
      ? "This word is not in the offline dictionary yet. Try one of these nearest words:"
      : "This word is not in the offline dictionary yet.");
  };

  /* ---------- my notes editor ---------- */
  const syncWordCount = () => {
    const text = editorRef.current?.innerText ?? "";
    setWordCount(text.trim() ? text.trim().split(/\s+/).length : 0);
  };
  const exec = (cmd: string, value?: string) => {
    setToolActive(cmd + (value ?? ""));
    editorRef.current?.focus();
    try { document.execCommand("styleWithCSS", false, "true"); } catch { /* older browser */ }
    document.execCommand(cmd, false, value);
    syncWordCount();
  };
  const newMyNote = () => {
    setEditingMyId(null); setMyTitle(""); setMyNotesMsg(null); myIdemRef.current = null;
    if (editorRef.current) editorRef.current.innerHTML = "";
    setWordCount(0);
    editorRef.current?.focus();
  };
  const openMyNote = (note: MyNoteRecord) => {
    setEditingMyId(note.id); setMyTitle(note.value.title); setMyNotesMsg(null);
    if (editorRef.current) {
      const parsed = new DOMParser().parseFromString(sanitizeHtml(note.value.html), "text/html");
      editorRef.current.replaceChildren(...Array.from(parsed.body.childNodes).map((n) => document.importNode(n, true)));
    }
    setTimeout(syncWordCount, 0);
    scrollTo("my-notes");
  };
  const saveMyNote = async () => {
    const title = myTitle.trim();
    const html = sanitizeHtml(editorRef.current?.innerHTML ?? "");
    const text = (editorRef.current?.innerText ?? "").trim();
    if (title.length < 2) { setMyNotesMsg({ ok: false, text: "Give your note a title first, then tap Save Note." }); return; }
    if (!text) { setMyNotesMsg({ ok: false, text: "Write something in the document first, then tap Save Note." }); return; }
    if (html.length > 12000) { setMyNotesMsg({ ok: false, text: "This note is too long to save. Shorten it a little and try again — you can still download it." }); return; }
    const value: MyNoteValue = { title, html, text: text.slice(0, 6000) };
    setSavingMy(true); setMyNotesMsg(null);
    try {
      if (editingMyId) {
        await api({ action: "records.replace", args: { collection: "my_notes", id: editingMyId, value } });
        setMyNotes((prev) => prev.map((n) => (n.id === editingMyId ? { id: n.id, value } : n)));
        setMyNotesMsg({ ok: true, text: `"${title}" is saved. Your changes will be here when you come back.` });
      } else {
        const fp = JSON.stringify(value);
        if (!myIdemRef.current || myIdemRef.current.fp !== fp)
          myIdemRef.current = { key: `mynote-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`, fp };
        const created = await api({ action: "records.create", args: { collection: "my_notes", value, idempotency_key: myIdemRef.current.key } });
        setEditingMyId(created.id);
        setMyNotes((prev) => [{ id: created.id, value }, ...prev.filter((n) => n.id !== created.id)]);
        myIdemRef.current = null;
        setMyNotesMsg({ ok: true, text: `"${title}" is saved in Tenth Vault. Find it in your saved notes below.` });
      }
    } catch (e) {
      setMyNotesMsg({ ok: false, text: `Could not save: ${e instanceof Error ? e.message : "network error"}. Your writing is still in the editor — please try again.` });
    } finally { setSavingMy(false); }
  };
  const deleteMyNote = async (note: MyNoteRecord) => {
    try {
      await api({ action: "records.delete", args: { collection: "my_notes", id: note.id } });
      setMyNotes((prev) => prev.filter((n) => n.id !== note.id));
      setConfirmMyDeleteId(null);
      if (editingMyId === note.id) newMyNote();
      setMyNotesMsg({ ok: true, text: `"${note.value.title}" has been deleted.` });
    } catch (e) {
      setMyNotesMsg({ ok: false, text: `Could not delete: ${e instanceof Error ? e.message : "network error"}.` });
    }
  };
  const downloadMyNote = () => {
    const title = myTitle.trim() || "Tenth Vault Note";
    const html = sanitizeHtml(editorRef.current?.innerHTML ?? "");
    const text = (editorRef.current?.innerText ?? "").trim();
    if (!text) { setMyNotesMsg({ ok: false, text: "Write something first, then download your note." }); return; }
    const esc = title.replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const doc = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>${esc}</title><style>body{font-family:Calibri,Arial,sans-serif;line-height:1.7;color:#12263a}h1{color:#0a2540}h2{color:#0a2540}</style></head><body><h1>${esc}</h1>${html}<p style="color:#5b6b7c">Made with Tenth Vault — Class 10</p></body></html>`;
    const url = URL.createObjectURL(new Blob(["\ufeff", doc], { type: "application/msword" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${title.replace(/[^\w\- ]+/g, "").trim().replace(/\s+/g, "-") || "tenth-vault-note"}.doc`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    setMyNotesMsg({ ok: true, text: `"${title}" is downloading as a Word document (.doc).` });
  };

  /* ---------- AI doubt solver (Gemini Flash-Lite via secure backend) ---------- */
  const askAi = async (raw?: string) => {
    const question = (raw ?? aiQuestion).trim();
    if (question.length < 4) { setAiMsg("Type your doubt first — for example, \"Why is the sky blue?\""); setAiAnswer(null); setAiDemo(null); return; }
    setAiQuestion(question);
    setAiBusy(true); setAiMsg(null); setAiAnswer(null); setAiDemo(null);
    /* No API key ever lives in this frontend, and this deployment has no
       secure Gemini backend endpoint connected yet — so never fake a real
       Gemini answer. Show the connecting message, plus a clearly labelled
       demo explanation for sample doubts. */
    window.setTimeout(() => {
      setAiMsg(AI_OFFLINE_MSG);
      const lower = question.toLowerCase();
      const demo = AI_DEMOS.find((d) => d.match.every((m) => lower.includes(m)));
      if (demo) setAiDemo(demo.answer);
      setAiBusy(false);
    }, 650);
  };

  const q = query.trim().toLowerCase();
  const shownNotes = notes.filter((n) =>
    (filter === "All" || n.value.subject === filter) &&
    (!q || `${n.value.name} ${n.value.description} ${n.value.subject} ${n.value.chapter}`.toLowerCase().includes(q)));

  const inputCls = "mt-2 w-full rounded-2xl border border-[var(--line)] bg-[#f7fbff] px-4 py-3 font-semibold text-[var(--ink)] placeholder:text-[#93a5b8] focus:border-[var(--blue)] focus:bg-white focus:outline-none";
  const primaryBtn = "btn-arrow inline-flex items-center justify-center gap-2 rounded-full bg-[var(--blue)] font-display font-semibold text-white shadow-[0_12px_24px_-12px_rgba(29,111,242,.8)] transition hover:bg-[var(--blue-dark)]";
  const ghostBtn = "btn-arrow inline-flex items-center justify-center gap-2 rounded-full border-2 border-[var(--line)] bg-white font-display font-semibold text-[var(--navy)] transition hover:border-[var(--blue)] hover:text-[var(--blue)]";
  const msgCls = (ok: boolean) => `rounded-2xl border px-4 py-3 font-bold leading-relaxed ${ok ? "border-[#b7e4c7] bg-[#eafaf0] text-[#146c2e]" : "border-[#ffc9c0] bg-[#fff1ee] text-[#a83a26]"}`;
  const sectionTitle = "font-display flex items-center gap-3 text-[clamp(1.55rem,5vw,2.2rem)] font-semibold leading-tight text-[var(--navy)]";
  const titleBadge = "grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[var(--blue-soft)] text-[var(--blue)]";

  return (
    <div data-safe-area-inset-root className="warm-shell min-h-screen overflow-x-clip pb-[76px] text-[var(--ink)] lg:pb-0 lg:pl-[136px]"
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}>

      {/* ---------- V2: desktop left sidebar (76px) + mobile bottom tool bar ---------- */}
      <aside aria-label="Quick navigation" className="glass-panel nav-glossy fixed left-4 top-1/2 z-50 hidden w-[92px] -translate-y-1/2 flex-col items-center overflow-hidden px-2 py-4 lg:flex"><span aria-hidden="true" className="nav-cyan-top absolute inset-x-0 top-0 z-10 h-[7px] bg-[linear-gradient(90deg,#22d3ee_0%,#1d6ff2_50%,#22d3ee_100%)]" />
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-[2px] bg-black"><img src={logoUrl} alt="Tenth Vault" className="h-full w-auto object-contain" /></span>
        <span className="mt-3 h-px w-10 bg-[#c9a27e]/60" aria-hidden="true" />
        <div className="mt-4 flex flex-col gap-1.5">
          {GLASS_NAV.map((item) => {
            const isActive = activeGlass === item.id;
            return (
              <button key={item.id} onClick={() => handleGlassNav(item.id)} aria-label={item.label} aria-pressed={isActive} title={item.label}
                className={`glass-item group relative flex w-[72px] flex-col items-center gap-1 px-1 py-2.5 text-[10px] font-bold leading-tight ${isActive ? "active" : ""}`}>
                <span className={`absolute left-0 top-1/2 h-7 w-[3px] -translate-y-1/2 rounded-full ${isActive ? "bg-[#22d3ee] shadow-[0_0_10px_#22d3ee]" : "bg-transparent"}`} aria-hidden="true" />
                <item.icon className={`h-6 w-6 ${isActive ? "text-[#8a5a2e]" : "text-[#5b6b7c] group-hover:text-[#0a2540]"}`} strokeWidth={1.9} />
                <span className={isActive ? "text-[#0a2540]" : "text-[#5b6b7c] group-hover:text-[#0a2540]"}>{item.label}</span>
              </button>
            );
          })}
        </div>
        <div className="mt-4 flex flex-col items-center gap-2 border-t border-[#c9a27e]/40 pt-3">
          <img src={mascotUrl} alt="Tenth Vault book mascot" className="h-12 w-12 rounded-[2px] bg-[#e8dcc8]/70 object-cover p-1" />
          <span className="px-2 text-center text-[9px] font-bold leading-tight text-[#8a5a2e]">CLASS 10<br />CBSE</span>
        </div>
      </aside>
      <nav aria-label="Quick navigation" className="glass-bottom fixed bottom-0 left-0 right-0 z-50 grid grid-cols-4 pb-[env(safe-area-inset-bottom)] lg:hidden">
        {MOBILE_NAV.map((item) => {
          const isActive = activeGlass === item.id;
          return (
            <button key={item.id} onClick={() => handleGlassNav(item.id)} aria-pressed={isActive}
              className={`glass-bottom-item relative flex flex-col items-center gap-1 py-2.5 text-[11px] font-bold transition ${isActive ? "active text-[#0a2540]" : "text-[#5b6b7c]"}`}>
              <item.icon className={`h-6 w-6 ${isActive ? "text-[#8a5a2e]" : "text-[#93a5b8]"}`} strokeWidth={1.9} />
              <span>{item.label}</span>
              <span className={`absolute bottom-0 h-[3px] w-12 rounded-full ${isActive ? "bg-[#22d3ee]" : "bg-transparent"}`} aria-hidden="true" />
            </button>
          );
        })}
      </nav>

      {/* ---------- header: black bar, logo image only ---------- */}
      <header data-safe-area-sticky-top className="sticky z-40 bg-black shadow-[0_10px_30px_-18px_rgba(0,0,0,.8)]"
        style={{ top: "var(--safe-area-inset-top)" }}>
        <div className="mx-auto flex max-w-6xl items-center gap-3 bg-black px-4 py-2.5 sm:px-6">
          <button onClick={() => goNav("home")} className="flex min-w-0 items-center bg-black text-left" aria-label="Tenth Vault home">
            <img src={logoUrl} alt="Tenth Vault" className="h-11 w-auto max-w-[240px] object-contain" />
          </button>

          <nav className="mx-auto hidden items-center gap-1 lg:flex" aria-label="Main">
            {NAV.map((n) => (
              <button key={n.id} onClick={() => goNav(n.id)}
                className={`relative rounded-full px-4 py-2 font-display text-[15px] font-medium transition ${activeNav === n.id ? "text-white" : "text-white/65 hover:text-white"}`}>
                {n.label}
                {activeNav === n.id && <span className="absolute inset-x-4 -bottom-0.5 h-[3px] rounded-full bg-[var(--yellow)]" />}
              </button>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            {purchased ? (
              <span className="hidden items-center gap-1.5 rounded-full bg-[var(--yellow)] px-3 py-2 text-sm font-extrabold text-[var(--navy)] sm:inline-flex"><Unlock className="h-4 w-4" /> Premium Active</span>
            ) : trialActive ? (
              <span className="hidden items-center gap-2 sm:inline-flex">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-sm font-extrabold text-[#a9ccff]">
                  <span className="pulse-dot h-2 w-2 rounded-full bg-[#7db4ff]" /> Trial {fmt(trialLeft!)}
                </span>
                <button onClick={() => setTrialLeft(0)} className="rounded-full border border-dashed border-white/30 px-2.5 py-2 text-xs font-bold text-white/60 hover:text-white">Demo: End Trial</button>
              </span>
            ) : null}
            <label className="keep-round hidden items-center gap-2 rounded-full bg-white/10 py-2 pl-3.5 pr-2 md:flex">
              <Search className="h-4 w-4 shrink-0 text-white/55" />
              <input value={query} onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") runSearch(); }}
                placeholder="Search notes…" aria-label="Search notes"
                className="w-28 bg-transparent text-sm font-semibold text-white placeholder:text-white/45 focus:outline-none xl:w-36" />
            </label>
            <button onClick={() => setMobileSearch((v) => !v)} aria-label="Search" aria-expanded={mobileSearch}
              className="grid h-10 w-10 place-items-center rounded-full text-white transition hover:bg-white/10 md:hidden">
              <Search className="h-5 w-5" />
            </button>
            <button onClick={openLogin} aria-label="Login with Email OTP"
              className="hidden h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-[var(--blue)] sm:grid">
              <User className="h-5 w-5" />
            </button>
            <button onClick={openAdmin} aria-label="Admin Panel"
              className="hidden h-10 w-10 place-items-center rounded-full text-white/60 transition hover:bg-white/10 hover:text-white lg:grid">
              <Settings className="h-5 w-5" />
            </button>
            <button onClick={() => setMenuOpen((v) => !v)} aria-label="Menu" aria-expanded={menuOpen}
              className="grid h-10 w-10 place-items-center rounded-full text-white transition hover:bg-white/10 lg:hidden">
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {mobileSearch && (
          <div className="fade-in bg-black px-4 pb-3 md:hidden">
            <div className="keep-round flex items-center gap-1 rounded-full bg-white p-1.5 pl-4">
              <Search className="h-5 w-5 shrink-0 text-[#93a5b8]" />
              <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") runSearch(); }}
                placeholder="Search subjects, chapters…" aria-label="Search subjects and chapters"
                className="min-w-0 flex-1 bg-transparent px-2 py-1.5 font-semibold text-[var(--ink)] placeholder:text-[#93a5b8] focus:outline-none" />
              <button onClick={runSearch} aria-label="Search now" className="keep-round grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--blue)] text-white"><ArrowRight className="h-5 w-5" /></button>
            </div>
          </div>
        )}

        {menuOpen && (
          <nav className="fade-in border-t border-white/10 bg-black px-4 pb-4 pt-2 lg:hidden" aria-label="Menu">
            {NAV.map((n) => (
              <button key={n.id} onClick={() => goNav(n.id)}
                className={`flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left font-display text-lg font-medium ${activeNav === n.id ? "bg-white/10 text-white" : "text-white/70"}`}>
                <n.icon className="h-5 w-5 text-[#7db4ff]" /> {n.label}
              </button>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button onClick={openLogin} className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 px-4 py-3 font-display font-medium text-white"><Mail className="h-4 w-4" /> Login</button>
              <button onClick={openAdmin} className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 px-4 py-3 font-display font-medium text-white"><Settings className="h-4 w-4" /> Admin</button>
            </div>
            {!trialActive && !purchased && (
              <button onClick={startTrial} className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--yellow)] px-4 py-3.5 font-display font-semibold text-[var(--navy)]">
                <Play className="h-4 w-4" /> Start 30-Minute Free Trial
              </button>
            )}
          </nav>
        )}

        {trialActive && (
          <div className="bg-[var(--blue)] px-4 py-1.5 text-center text-[13px] font-extrabold text-white">
            Your free trial is running — all Premium notes are unlocked. {fmt(trialLeft!)} remaining.
            <button onClick={() => setTrialLeft(0)} className="ml-2 underline underline-offset-2 sm:hidden">End trial (demo)</button>
          </div>
        )}
      </header>

      {/* ---------- hero ---------- */}
      <section id="home" className="hero-bg relative overflow-hidden">
        <div className="dots pointer-events-none absolute -left-6 top-10 h-36 w-36 opacity-60" aria-hidden="true" />
        <div className="dots pointer-events-none absolute -right-4 bottom-16 h-28 w-28 opacity-50" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 pb-12 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-[1.05fr_.95fr] lg:pb-16">
          <div className="min-w-0">
            <h1 className="rise font-display text-[clamp(2.5rem,9vw,4.4rem)] font-semibold leading-[1.08] text-[var(--navy)]">
              Your{" "}
              <span className="relative inline-block whitespace-nowrap text-[var(--blue)]">
                Learning
                <svg className="underline-stroke absolute -bottom-1 left-0 w-full" viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M3 10 C 55 3, 140 3, 197 8" fill="none" stroke="#22d3ee" strokeWidth="6" strokeLinecap="round" />
                </svg>
              </span>{" "}
              Space.
            </h1>
            <p className="rise mt-4 max-w-lg text-[17px] font-semibold leading-relaxed text-[var(--ink-soft)]" style={{ "--d": "120ms" } as CSSProperties}>
              Everything you need for your Class 10 journey.
            </p>
            <p className="rise mt-2 max-w-lg leading-relaxed text-[var(--ink-soft)]" style={{ "--d": "180ms" } as CSSProperties}>
              Simple, clear notes for Science, Maths, Social Science, English, Hindi and Sanskrit.
              Read free for <b className="text-[var(--navy)]">30 minutes</b> first — pay only if the notes help you.
            </p>

            <div className="keep-round rise mt-7 flex max-w-xl items-center gap-1 rounded-full bg-white p-1.5 pl-5 shadow-[0_16px_36px_-18px_rgba(10,37,64,.35)] ring-1 ring-[var(--line)]" style={{ "--d": "260ms" } as CSSProperties}>
              <Search className="h-5 w-5 shrink-0 text-[#93a5b8]" />
              <input value={query} onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") runSearch(); }}
                placeholder="Search subjects, chapters…" aria-label="Search subjects and chapters"
                className="min-w-0 flex-1 bg-transparent px-2.5 py-2 font-semibold text-[var(--ink)] placeholder:text-[#93a5b8] focus:outline-none" />
              <button onClick={runSearch} aria-label="Search" className="keep-round grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[var(--blue)] text-white transition hover:bg-[var(--blue-dark)] sm:hidden">
                <ArrowRight className="h-5 w-5" />
              </button>
              <button onClick={runSearch} className="keep-round btn-arrow hidden shrink-0 items-center gap-2 rounded-full bg-[var(--blue)] px-6 py-3 font-display font-semibold text-white transition hover:bg-[var(--blue-dark)] sm:inline-flex">
                Search <ArrowRight className="arr h-4 w-4" />
              </button>
            </div>

            <ul className="rise mt-7 flex flex-wrap gap-x-7 gap-y-3" style={{ "--d": "340ms" } as CSSProperties}>
              {[
                { icon: Lightbulb, label: "Study Smart", color: "#e59a00", tint: "#fff3d6" },
                { icon: Target, label: "Score High", color: "#e84a7f", tint: "#ffe7f0" },
                { icon: Trophy, label: "Achieve 90%+", color: "#12a150", tint: "#e2f6ec" },
              ].map((f) => (
                <li key={f.label} className="inline-flex items-center gap-2.5 font-display font-medium text-[var(--navy)]">
                  <span className="grid h-9 w-9 place-items-center rounded-full" style={{ background: f.tint, color: f.color }}>
                    <f.icon className="h-[18px] w-[18px]" strokeWidth={2} />
                  </span>
                  {f.label}
                </li>
              ))}
            </ul>

            <div className="rise mt-8 flex flex-wrap items-center gap-3" style={{ "--d": "420ms" } as CSSProperties}>
              {purchased ? (
                <button onClick={() => scrollTo("notes")} className={`${primaryBtn} px-6 py-3.5`}><Unlock className="h-5 w-5" /> Premium Active — Read Notes</button>
              ) : trialActive ? (
                <button onClick={() => scrollTo("notes")} className={`${primaryBtn} px-6 py-3.5`}><Timer className="h-5 w-5" /> Trial Running — {fmt(trialLeft!)} Left</button>
              ) : (
                <button onClick={startTrial} className={`${primaryBtn} px-6 py-3.5`}><KeyRound className="h-5 w-5" /> Start 30-Minute Free Trial <ArrowRight className="arr h-5 w-5" /></button>
              )}
              <button onClick={() => scrollTo("pricing")} className={`${ghostBtn} px-6 py-3.5`}>See Pricing — ₹{price}</button>
              {joined !== null && joined > 0 && (
                <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[var(--ink-soft)]">
                  <GraduationCap className="h-4 w-4 text-[var(--blue)]" /> {joined} student{joined > 1 ? "s" : ""} joined Tenth Vault
                </span>
              )}
            </div>

            <div className="rise mt-8" style={{ "--d": "500ms" } as CSSProperties}>
              <p className="eyebrow">Study Tools</p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {TOOLS.map((t) => (
                  <button key={t.key} onClick={() => openTool(t.key)} aria-label={`Open ${t.name}`}
                    className="tool-glow group inline-flex items-center gap-2.5 bg-black py-2 pl-2 pr-4 text-left text-white shadow-[0_14px_28px_-16px_rgba(0,0,0,.8)] transition hover:bg-[var(--navy)]">
                    <span className="grid h-9 w-9 shrink-0 place-items-center bg-[#22d3ee] text-black transition group-hover:bg-white">
                      <t.icon className="h-5 w-5" strokeWidth={2} />
                    </span>
                    <span className="tool-label font-display font-medium leading-tight text-white">{t.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="rise relative mx-auto w-full min-w-0 max-w-[440px] pb-7" style={{ "--d": "220ms" } as CSSProperties}>
            <div className="mascot-tilt mascot-hero relative mx-auto w-[min(78vw,360px)]"><span className="mascot-bubble absolute -top-1 right-2 z-20">Hi!</span>
              <div className="absolute inset-x-6 bottom-8 top-10 rounded-full bg-[#dbeafe]" aria-hidden="true" />
              <div className="absolute inset-x-14 bottom-14 top-16 rounded-full bg-[#eff6ff]" aria-hidden="true" />
              <Sparkles className="twinkle absolute left-0 top-10 h-7 w-7 text-[#22d3ee]" aria-hidden="true" />
              <Sparkles className="twinkle-2 absolute right-1 top-20 h-6 w-6 text-[var(--blue)]" aria-hidden="true" />
              <Star className="twinkle-3 absolute bottom-24 left-1 h-5 w-5 text-[#f59e0b]" aria-hidden="true" />
              <BookOpen className="twinkle-2 absolute bottom-32 right-0 h-6 w-6 text-[#12a150]" aria-hidden="true" />
              <img src={mascotUrl} alt="Tenth Vault book mascot wearing a graduation cap, holding a pencil and a Tenth Vault book"
                className="mascot-float mascot-img relative mx-auto block h-auto w-full select-none" draggable={false} />
            </div>
            <div className="price-flip absolute -bottom-1 left-1/2 flex w-max max-w-full -translate-x-1/2 items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-extrabold text-[var(--navy)] shadow-[0_14px_30px_-14px_rgba(10,37,64,.4)] ring-1 ring-[var(--line)]">
              {unlockedAll
                ? <><Unlock className="h-4 w-4 shrink-0 text-[#12a150]" /> {purchased ? "Premium unlocked" : `Trial unlocked · ${fmt(trialLeft!)}`}</>
                : <><Lock className="h-4 w-4 shrink-0 text-[var(--blue)]" /> ₹{price} for 2 months{promo ? ` · ${promo}` : ""}</>}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- explore subjects ---------- */}
      <section id="subjects" className="mx-auto max-w-6xl px-4 pb-4 pt-10 sm:px-6 sm:pt-14">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className={sectionTitle}><span className={titleBadge}><BookOpen className="h-6 w-6" strokeWidth={1.9} /></span> Explore Subjects</h2>
            <button onClick={() => exploreSubject("All")} className="btn-arrow inline-flex items-center gap-1.5 font-display font-medium text-[var(--blue)] hover:text-[var(--blue-dark)]">
              View All <ArrowRight className="arr h-4 w-4" />
            </button>
          </div>
        </Reveal>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-6">
          {EXPLORE.map((s, i) => (
            <Reveal key={s.label} delay={i * 60}>
              <button onClick={() => exploreSubject(s.filter)}
                className="keep-round group lift shine-box flex h-full w-full flex-col items-start rounded-3xl p-5 text-left"
                style={{ background: s.tint }}>
                <span className="keep-round grid h-14 w-14 place-items-center rounded-full text-white shadow-[0_10px_20px_-10px_rgba(10,37,64,.55)]" style={{ background: s.badge }}>
                  {s.icon ? <s.icon className="h-7 w-7" strokeWidth={1.8} /> : <span className="font-display text-[26px] font-semibold leading-none">{s.letter}</span>}
                </span>
                <span className="font-display mt-4 text-[19px] font-semibold leading-snug text-[var(--navy)] [overflow-wrap:anywhere]">{s.label}</span>
                <span className="mt-1.5 inline-flex items-center gap-1 text-sm font-extrabold" style={{ color: s.badge }}>
                  {s.cta} <ArrowRight className="card-arrow h-4 w-4" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
        <Reveal delay={80}>
          <p className="mt-4 flex flex-wrap items-center gap-2 text-sm font-bold text-[var(--ink-soft)]">
            Also in your vault:
            <button onClick={() => exploreSubject("Sanskrit")} className="keep-round inline-flex items-center gap-1.5 rounded-full bg-[#e0f7fa] px-3.5 py-1.5 font-extrabold text-[#0b7d92] transition hover:bg-[#c8f0f5]">
              <ScrollText className="h-4 w-4" /> Sanskrit <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </p>
        </Reveal>
      </section>

      {/* ---------- learning tools ---------- */}
      <section id="tools" className="mx-auto max-w-6xl px-4 pb-4 pt-10 sm:px-6 sm:pt-14">
        <Reveal>
          <h2 className={sectionTitle}><span className={titleBadge}><Wrench className="h-6 w-6" strokeWidth={1.9} /></span> Study Tools</h2>
        </Reveal>
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          {TOOLS.map((t, i) => (
            <Reveal key={t.name} delay={i * 60}>
              <button onClick={() => openTool(t.key)} aria-label={`Open ${t.name}`}
                className="group lift shine-box relative flex h-full w-full flex-col items-start rounded-3xl p-5 text-left"
                style={{ background: t.tint }}>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white shadow-[0_8px_18px_-10px_rgba(10,37,64,.45)]" style={{ color: t.badge }}>
                  <t.icon className="h-6 w-6" strokeWidth={1.9} />
                </span>
                <span className="font-display mt-4 pr-8 text-[19px] font-semibold leading-snug text-[var(--navy)] [overflow-wrap:anywhere]">{t.name}</span>
                <span className="mt-1 pr-8 text-sm font-bold leading-snug text-[var(--ink-soft)]">{t.desc}</span>
                <span className="card-arrow absolute bottom-4 right-4 grid h-9 w-9 place-items-center rounded-full text-white" style={{ background: t.badge }}>
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- study tools panel: one tool open at a time ---------- */}
      {activeTool && (
      <div className="fade-in fixed inset-0 z-50 overflow-y-auto bg-[var(--navy)]/70 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))] backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Study Tools">
        <div className="flex min-h-full items-start justify-center">
          <div className={`panel-in relative w-full ${activeTool === "notes" ? "max-w-5xl" : "max-w-3xl"} bg-white p-5 shadow-2xl sm:p-7`}>
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className={sectionTitle}><span className={titleBadge}><Sparkles className="h-6 w-6" strokeWidth={1.9} /></span> Study <span className="gradient-text">Tools</span></h2>
            <div className="flex flex-wrap gap-2">
              {TOOLS.map((t) => (
                <button key={t.key} onClick={() => openTool(t.key)} aria-pressed={activeTool === t.key}
                  className={`inline-flex items-center gap-2 px-4 py-2 font-display text-sm font-semibold transition ${activeTool === t.key ? "bg-black text-white" : "border-2 border-[var(--line)] bg-white text-[var(--navy)] hover:border-[var(--blue)] hover:text-[var(--blue)]"}`}>
                  <t.icon className="h-4 w-4 text-[#0891b2]" strokeWidth={2} /> {t.name}
                </button>
              ))}
              <button onClick={closeTool} aria-label="Close study tools"
                className="inline-flex items-center gap-1.5 bg-[var(--navy)] px-4 py-2 font-display text-sm font-semibold text-white transition hover:bg-[var(--blue)]">
                <X className="h-4 w-4" /> Close
              </button>
            </div>
          </div>
          <div className="gradient-accent mt-4 h-1.5 w-28" aria-hidden="true" />
          <p className="mt-3 max-w-2xl font-semibold leading-relaxed text-[var(--ink-soft)]">Look up a word, ask a doubt, and write your own revision notes — all inside Tenth Vault.</p>
        </Reveal>

        <div className="mt-7">
          {/* Dictionary */}
          {activeTool === "dictionary" && (
          <Reveal>
            <article id="dictionary" className="rounded-[24px] border border-[var(--line)] bg-white p-5 shadow-[0_18px_40px_-28px_rgba(10,37,64,.5)] sm:p-7">
              <h3 className="font-display flex items-center gap-3 text-2xl font-semibold text-[var(--navy)]">
                <span className="grid h-11 w-11 shrink-0 place-items-center bg-[#eee9ff] text-[#7c5cfc]"><Languages className="h-6 w-6" strokeWidth={1.9} /></span>
                Dictionary
              </h3>
              <p className="mt-2 font-semibold leading-relaxed text-[var(--ink-soft)]">Search English words with part of speech, simple English meaning, Hindi meaning and an example sentence. {ALL_DICTIONARY.length.toLocaleString("en-IN")} words are built in for instant results.</p>
              <p className="mt-1.5 text-sm font-extrabold text-[#7c5cfc]">Offline Dictionary - works without internet</p>
              <div className="keep-round mt-5 flex items-center gap-1 rounded-full bg-[#f7fbff] p-1.5 pl-5 ring-1 ring-[var(--line)] focus-within:ring-2 focus-within:ring-[var(--blue)]">
                <Search className="h-5 w-5 shrink-0 text-[#93a5b8]" />
                <input value={dictInput} onChange={(e) => {
                    const v = e.target.value;
                    setDictInput(v);
                    const w = v.trim().toLowerCase();
                    setDictSuggestions(w.length >= 2
                      ? ALL_DICTIONARY.filter((d) => d.word.startsWith(w) && d.word !== w).slice(0, 8).map((d) => d.word)
                      : []);
                    if (w) setDictMsg(null);
                  }}
                  onKeyDown={(e) => { if (e.key === "Enter") lookupWord(); }}
                  placeholder="Search a word…" aria-label="Search a word in the dictionary"
                  className="min-w-0 flex-1 bg-transparent px-2.5 py-2 font-semibold text-[var(--ink)] placeholder:text-[#93a5b8] focus:outline-none" />
                <button onClick={() => lookupWord()} disabled={dictBusy}
                  className="keep-round btn-arrow inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--blue)] px-5 py-2.5 font-display font-semibold text-white transition hover:bg-[var(--blue-dark)] disabled:opacity-60">
                  {dictBusy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />} Search
                </button>
              </div>
              <div className="mt-5">
                <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[#7c5cfc]">
                  <Star className="h-4 w-4" strokeWidth={2} /> Word of the day
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {TODAYS_WORDS.map((w, i) => (
                    <button key={w} onClick={() => lookupWord(w)} disabled={dictBusy}
                      className={`px-3 py-1.5 text-sm font-extrabold transition disabled:opacity-50 ${i === 0 ? "bg-[#7c5cfc] text-white hover:bg-[#6847e0]" : "bg-[#eee9ff] text-[#5b3fd4] hover:bg-[#e0d6ff]"}`}>
                      {w}
                    </button>
                  ))}
                </div>
              </div>
              {recentSearches.length > 0 && (
                <div className="mt-4">
                  <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[#93a5b8]">
                    <RefreshCcw className="h-3.5 w-3.5" strokeWidth={2.2} /> Recent searches
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {recentSearches.map((w) => (
                      <button key={w} onClick={() => lookupWord(w)} disabled={dictBusy}
                        className={`px-3 py-1.5 text-sm font-extrabold transition disabled:opacity-50 ${dictResult?.word === w ? "bg-[var(--blue)] text-white" : "bg-[#f2f7fd] text-[var(--ink-soft)] hover:bg-[var(--blue-soft)] hover:text-[var(--blue)]"}`}>
                        {w}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div className="mt-4">
                <p className="text-xs font-extrabold uppercase tracking-wide text-[#93a5b8]">Class 10 starter words — tap to search</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {STARTER_WORDS.slice(0, 12).map((w) => (
                    <button key={w} onClick={() => lookupWord(w)} disabled={dictBusy}
                      className={`px-3 py-1.5 text-sm font-extrabold transition disabled:opacity-50 ${dictResult?.word === w ? "bg-[var(--blue)] text-white" : "bg-[#f2f7fd] text-[var(--ink-soft)] hover:bg-[var(--blue-soft)] hover:text-[var(--blue)]"}`}>
                      {w}
                    </button>
                  ))}
                </div>
              </div>
              {dictMsg && <p className="fade-in mt-5 rounded-2xl border border-[#cfe3ff] bg-[var(--blue-soft)] px-4 py-3 font-bold leading-relaxed text-[var(--navy)]">{dictMsg}</p>}
              {dictSuggestions.length > 0 && (
                <div className="fade-in mt-3 flex flex-wrap items-center gap-2">
                  <span className="text-sm font-extrabold text-[var(--ink-soft)]">Suggestions:</span>
                  {dictSuggestions.map((w) => (
                    <button key={w} onClick={() => lookupWord(w)} disabled={dictBusy}
                      className="bg-[#fff3d6] px-3 py-1.5 text-sm font-extrabold text-[#8a5d00] transition hover:bg-[#ffe9b8] disabled:opacity-50">
                      {w}
                    </button>
                  ))}
                </div>
              )}
              {dictResult && (
                <div className="fade-in mt-5 border-t-2 border-dashed border-[#cfe3ff] pt-5" aria-live="polite">
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="font-display text-[clamp(1.8rem,6vw,2.4rem)] font-semibold leading-none text-[var(--navy)] [overflow-wrap:anywhere]">{dictResult.word}</span>
                    <span className="bg-[#eee9ff] px-2.5 py-1 text-xs font-extrabold uppercase tracking-wide text-[#5b3fd4]">{dictResult.source}</span>
                  </p>
                  {dictResult.phonetic && (
                    <p className="mt-3 flex min-w-0 items-center gap-2 font-bold text-[var(--ink-soft)]">
                      <Volume2 className="h-4 w-4 shrink-0 text-[var(--blue)]" />
                      Pronunciation: <span className="text-[var(--navy)] [overflow-wrap:anywhere]">{dictResult.phonetic}</span>
                    </p>
                  )}
                  <ol className="mt-4 space-y-4">
                    {dictResult.meanings.map((m, i) => (
                      <li key={`${m.pos}-${i}`} className="min-w-0">
                        <p className="flex flex-wrap items-start gap-2.5">
                          <span className="font-display shrink-0 font-semibold text-[var(--blue)]">{i + 1}.</span>
                          <span className="shrink-0 bg-[#e2f6ec] px-2.5 py-1 text-xs font-extrabold uppercase tracking-wide text-[#0d7a3e]">{m.pos}</span>
                          <span className="min-w-0 flex-1 basis-48 text-[17px] font-semibold leading-relaxed text-[var(--ink)] [overflow-wrap:anywhere]">{m.definition}</span>
                        </p>
                        {m.example && (
                          <p className="ml-7 mt-2 border-l-4 border-[#22d3ee] bg-[#f7fbff] px-4 py-3 font-semibold italic leading-relaxed text-[var(--ink-soft)] [overflow-wrap:anywhere]">“{m.example}”</p>
                        )}
                      </li>
                    ))}
                  </ol>
                  <p className="mt-5 bg-[#f7fbff] px-4 py-3 font-bold text-[var(--ink-soft)] ring-1 ring-[var(--line)]">
                    Hindi meaning:{" "}
                    {dictResult.hindi
                      ? <span className="text-[var(--navy)] [overflow-wrap:anywhere]">{dictResult.hindi}</span>
                      : <span className="font-semibold">not available for this word right now.</span>}
                  </p>
                </div>
              )}
            </article>
          </Reveal>
          )}

          {/* AI Doubt Solver */}
          {activeTool === "ai" && (
          <Reveal delay={90}>
            <article id="ai-doubt-solver" className="relative overflow-hidden rounded-[24px] bg-[var(--navy)] p-5 shadow-[0_22px_44px_-26px_rgba(10,37,64,.8)] sm:p-7">
              <div className="dots pointer-events-none absolute -right-4 -top-6 h-28 w-28 opacity-25" aria-hidden="true" />
              <div className="relative">
                <h3 className="font-display flex flex-wrap items-center gap-3 text-2xl font-semibold text-white">
                  <span className="grid h-11 w-11 shrink-0 place-items-center bg-[#22d3ee] text-[var(--navy)]"><Bot className="h-6 w-6" strokeWidth={1.9} /></span>
                  AI Doubt Solver
                  <span className="bg-white/10 px-2.5 py-1 text-xs font-extrabold uppercase tracking-wide text-[#7dd3fc]">Gemini Flash-Lite</span>
                </h3>
                <p className="mt-2 font-semibold leading-relaxed text-white/70">Ask any Class 10 doubt and get a clear, step-by-step answer in simple language.</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-[170px_1fr]">
                  <label className="block font-display font-medium text-white">Subject
                    <select value={aiSubject} onChange={(e) => setAiSubject(e.target.value)} aria-label="Subject for your doubt"
                      className="mt-2 w-full border border-white/20 bg-white/10 px-3.5 py-3 font-semibold text-white focus:border-[#22d3ee] focus:outline-none [&>option]:text-[var(--navy)]">
                      {SUBJECTS.map((s) => <option key={s.name} value={s.name}>{s.name}</option>)}
                    </select>
                  </label>
                  <label className="block font-display font-medium text-white">Your doubt
                    <textarea value={aiQuestion} onChange={(e) => setAiQuestion(e.target.value)} rows={3}
                      placeholder="Type your question… e.g. Why is the sky blue?"
                      className="mt-2 w-full resize-y border border-white/20 bg-white/10 px-4 py-3 font-semibold text-white placeholder:text-white/40 focus:border-[#22d3ee] focus:outline-none" />
                  </label>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["Why is the sky blue?", "Explain photosynthesis", "How do I use the quadratic formula?"].map((sample) => (
                    <button key={sample} onClick={() => askAi(sample)} disabled={aiBusy}
                      className="border border-white/25 px-3 py-1.5 text-sm font-extrabold text-white/80 transition hover:border-[#22d3ee] hover:text-white disabled:opacity-50">{sample}</button>
                  ))}
                </div>
                <button onClick={() => askAi()} disabled={aiBusy}
                  className="btn-arrow mt-5 inline-flex w-full items-center justify-center gap-2 bg-[#22d3ee] px-6 py-4 font-display text-lg font-semibold text-[var(--navy)] transition hover:bg-[#67e8f9] disabled:opacity-60">
                  {aiBusy ? <><Loader2 className="h-5 w-5 animate-spin" /> Thinking step by step…</> : <><Send className="h-5 w-5" /> Ask AI <ArrowRight className="arr h-5 w-5" /></>}
                </button>
                <div className="mt-5 min-h-[120px] bg-white/[.07] p-4 ring-1 ring-white/10" aria-live="polite">
                  {aiBusy ? (
                    <p className="flex items-center gap-2.5 font-bold text-white/75"><Loader2 className="h-5 w-5 animate-spin text-[#22d3ee]" /> Reading your {aiSubject} doubt and preparing a simple explanation…</p>
                  ) : aiAnswer ? (
                    <>
                      <p className="eyebrow !text-[#22d3ee]">Step-by-step answer · {aiSubject}</p>
                      <p className="mt-2 whitespace-pre-wrap font-semibold leading-relaxed text-white [overflow-wrap:anywhere]">{aiAnswer}</p>
                    </>
                  ) : aiMsg ? (
                    <>
                      <p className="border border-[#f5c86b]/50 bg-[#f5c86b]/10 px-4 py-3 font-bold leading-relaxed text-[#fde9bd]">{aiMsg}</p>
                      {aiDemo && (
                        <div className="fade-in mt-4">
                          <p className="eyebrow !text-[#22d3ee]">Demo explanation — preview only, not a Gemini answer</p>
                          <p className="mt-2 whitespace-pre-wrap font-semibold leading-relaxed text-white [overflow-wrap:anywhere]">{aiDemo}</p>
                        </div>
                      )}
                    </>
                  ) : (
                    <p className="font-semibold leading-relaxed text-white/55">Your step-by-step answer will appear here. Try a sample doubt above, or type your own question.</p>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
          )}
        </div>

        {/* My Notes editor */}
        {activeTool === "notes" && (
        <Reveal delay={60}>
          <article id="my-notes" className="mt-4 rounded-[24px] border border-[var(--line)] bg-white shadow-[0_18px_40px_-28px_rgba(10,37,64,.5)]">
            <div className="flex flex-wrap items-center gap-3 p-5 pb-0 sm:p-7 sm:pb-0">
              <h3 className="font-display flex items-center gap-3 text-2xl font-semibold text-[var(--navy)]">
                <span className="grid h-11 w-11 shrink-0 place-items-center bg-[var(--blue-soft)] text-[var(--blue)]"><NotebookPen className="h-6 w-6" strokeWidth={1.9} /></span>
                My Notes
              </h3>
              <span className="text-sm font-extrabold text-[var(--ink-soft)]">{wordCount} word{wordCount === 1 ? "" : "s"}{editingMyId ? " · editing a saved note" : ""}</span>
              <button onClick={newMyNote} className={`${ghostBtn} ml-auto px-4 py-2.5 text-sm`}><Plus className="h-4 w-4" /> New Note</button>
            </div>

            <div className="mx-5 mt-5 flex flex-wrap items-center gap-1 bg-[#f2f7fd] p-2 ring-1 ring-[var(--line)] sm:mx-7" role="toolbar" aria-label="Formatting toolbar">
              {([
                ["Bold", Bold, "bold", undefined], ["Italic", Italic, "italic", undefined], ["Underline", Underline, "underline", undefined],
                ["Heading", Heading2, "formatBlock", "h2"], ["Normal text", Pilcrow, "formatBlock", "p"],
                ["Bullet list", List, "insertUnorderedList", undefined], ["Numbered list", ListOrdered, "insertOrderedList", undefined],
                ["Highlight", Highlighter, "hiliteColor", "#bff3ff"],
                ["Align left", AlignLeft, "justifyLeft", undefined], ["Align centre", AlignCenter, "justifyCenter", undefined],
                ["Align right", AlignRight, "justifyRight", undefined], ["Justify", AlignJustify, "justifyFull", undefined],
                ["Undo", Undo2, "undo", undefined], ["Redo", Redo2, "redo", undefined],
              ] as [string, LucideIcon, string, string | undefined][]).map(([label, Icon, cmd, value]) => (
                <button key={label} type="button" title={label} aria-label={label}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => exec(cmd, value)}
                  className={`grid h-10 w-10 place-items-center transition ${toolActive === cmd + (value ?? "") ? "bg-[var(--blue)] text-white" : "text-[var(--navy)] hover:bg-white hover:text-[var(--blue)]"}`}>
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </button>
              ))}
              <span className="ml-auto hidden px-2 text-xs font-extrabold uppercase tracking-wide text-[#93a5b8] sm:block">Select text, then format</span>
            </div>

            <div className="bg-[#e8dcc8]/60 px-3 py-5 sm:px-7 sm:py-7">
              <div className="notebook-paper relative mx-auto max-w-3xl pl-2 pr-5 py-6 sm:pl-2 sm:pr-9 sm:py-8">
                <div className="notebook-holes pointer-events-none absolute inset-y-0 left-0 w-7" aria-hidden="true" />
                <div className="relative pl-[52px]">
                  <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-dashed border-[rgba(96,150,210,.45)] pb-3 text-[13px] font-extrabold text-[var(--ink-soft)]">
                    <span>Date: <span className="text-[var(--navy)]">{new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span></span>
                    <span className="inline-flex items-center gap-1.5 bg-[#eaf3ff] px-2.5 py-1 text-[var(--blue)] ring-1 ring-[#cfe3ff]">Subject: Class 10</span>
                    <span className="ml-auto">Page: {myNotes.length + 1}</span>
                  </div>
                  <input value={myTitle} onChange={(e) => setMyTitle(e.target.value)}
                    placeholder="Note title — e.g. Light: Reflection and Refraction"
                    aria-label="Note title"
                    className="font-display w-full bg-transparent pb-1 text-[clamp(1.3rem,5vw,1.8rem)] font-semibold leading-[28px] text-[var(--navy)] placeholder:text-[#b6c4d4] focus:outline-none" />
                  <div className="relative mt-1">
                    {wordCount === 0 && (
                      <p className="pointer-events-none absolute left-0 top-0 font-semibold leading-[28px] text-[#b6c4d4]">Start writing your revision notes here…<br />Use the toolbar above for headings, lists and highlights.</p>
                    )}
                    <div ref={editorRef} contentEditable suppressContentEditableWarning
                      onInput={syncWordCount} role="textbox" aria-multiline="true" aria-label="Write your note"
                      className="doc-editor min-h-[308px] font-semibold text-[var(--ink)] [overflow-wrap:anywhere]" />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 px-5 pb-6 sm:px-7">
              <button onClick={saveMyNote} disabled={savingMy} className={`${primaryBtn} px-6 py-3.5 disabled:opacity-60`}>
                {savingMy ? <><Loader2 className="h-5 w-5 animate-spin" /> Saving…</> : <><Save className="h-5 w-5" /> Save Note</>}
              </button>
              <button onClick={downloadMyNote} className={`${ghostBtn} px-6 py-3.5`}><Download className="h-5 w-5" /> Download (.doc)</button>
              <span className="text-sm font-bold text-[var(--ink-soft)]">Saved notes stay in Tenth Vault after reload.</span>
            </div>
            {myNotesMsg && <p className={`fade-in mx-5 mb-6 sm:mx-7 ${msgCls(myNotesMsg.ok)}`}>{myNotesMsg.text}</p>}

            <div className="border-t border-[var(--line)] px-5 py-6 sm:px-7">
              <h4 className="font-display text-lg font-semibold text-[var(--navy)]">Saved Notes{myNotes.length ? ` (${myNotes.length})` : ""}</h4>
              {myNotes.length === 0 ? (
                <p className="mt-2 font-semibold text-[var(--ink-soft)]">No saved notes yet. Write above and tap Save Note.</p>
              ) : (
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {myNotes.map((note) => (
                    <div key={note.id} className={`notebook-grid lift shine-box flex flex-col border p-4 ${editingMyId === note.id ? "border-[var(--blue)]" : "border-[var(--line)]"}`}>
                      <p className="font-display font-semibold leading-snug text-[var(--navy)] [overflow-wrap:anywhere]">{note.value.title}</p>
                      <p className="mt-1.5 line-clamp-3 flex-1 text-sm font-semibold leading-relaxed text-[var(--ink-soft)] [overflow-wrap:anywhere]">{note.value.text}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <button onClick={() => openMyNote(note)} className={`${primaryBtn} px-4 py-2 text-sm`}>Open</button>
                        {confirmMyDeleteId === note.id ? (
                          <>
                            <button onClick={() => deleteMyNote(note)} className="bg-[#e0523d] px-4 py-2 text-sm font-extrabold text-white">Yes, Delete</button>
                            <button onClick={() => setConfirmMyDeleteId(null)} className={`${ghostBtn} px-4 py-2 text-sm`}>Cancel</button>
                          </>
                        ) : (
                          <button onClick={() => setConfirmMyDeleteId(note.id)} className="inline-flex items-center gap-1.5 border-2 border-[#ffc9c0] px-4 py-2 text-sm font-extrabold text-[#c2432e] hover:bg-[#fff1ee]"><Trash2 className="h-4 w-4" /> Delete</button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </article>
        </Reveal>
        )}
          </div>
        </div>
      </div>
      )}

      {/* ---------- notes library ---------- */}
      <main id="notes" className="mx-auto max-w-6xl px-4 pb-4 pt-12 sm:px-6 sm:pt-16">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className={sectionTitle}>
              <span className={titleBadge}><NotebookPen className="h-6 w-6" strokeWidth={1.9} /></span> Your Notes Vault
              <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wide ${unlockedAll ? "bg-[#e2f6ec] text-[#0d7a3e]" : "bg-[var(--blue-soft)] text-[var(--blue)]"}`}>
                {unlockedAll ? <><Unlock className="h-3.5 w-3.5" /> Open</> : <><Lock className="h-3.5 w-3.5" /> Premium locked</>}
              </span>
            </h2>
          </div>
          <p className="mt-3 max-w-2xl font-semibold leading-relaxed text-[var(--ink-soft)]">
            {unlockedAll
              ? "The vault is open — every published Tenth Vault note is unlocked. Open any note to read it."
              : "Free notes are open for everyone. Premium notes unlock during the free trial or with the 2-month Tenth Vault plan."}
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-6 flex flex-wrap gap-2">
            {["All", ...SUBJECTS.map((s) => s.name)].map((s) => (
              <button key={s} onClick={() => setFilter(s)}
                className={`keep-round rounded-full px-4 py-2 text-sm font-extrabold transition ${filter === s ? "bg-[var(--blue)] text-white shadow-[0_10px_20px_-12px_rgba(29,111,242,.9)]" : "bg-[#f2f7fd] text-[var(--ink-soft)] hover:bg-[var(--blue-soft)] hover:text-[var(--blue)]"}`}>
                {s === "All" ? "All Subjects" : s}
              </button>
            ))}
            {q && (
              <button onClick={() => setQuery("")} className="inline-flex items-center gap-1.5 rounded-full bg-[#fff3d6] px-4 py-2 text-sm font-extrabold text-[#8a5d00]">
                Search: “{query.trim()}” <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </Reveal>

        {lockMsg && (
          <div className="fade-in mt-6 flex flex-wrap items-center gap-3 rounded-3xl border border-[#cfe3ff] bg-[var(--blue-soft)] p-4 sm:p-5">
            <Lock className="h-5 w-5 shrink-0 text-[var(--blue)]" strokeWidth={2} />
            <p className="min-w-0 flex-1 font-bold text-[var(--navy)] [overflow-wrap:anywhere]">{lockMsg}</p>
            {!trialUsed && <button onClick={startTrial} className={`${primaryBtn} px-4 py-2.5 text-sm`}>Start Free Trial</button>}
            <button onClick={() => scrollTo("pricing")} className={`${ghostBtn} px-4 py-2.5 text-sm`}>Unlock Premium — ₹{price}</button>
          </div>
        )}

        {notesLoading ? (
          <p className="mt-12 text-center font-bold text-[var(--ink-soft)]">Opening the Tenth Vault library…</p>
        ) : shownNotes.length === 0 ? (
          <Reveal delay={60}>
            <div className="mt-6 rounded-[28px] border-2 border-dashed border-[#cfe3ff] bg-[#f7fbff] px-6 py-14 text-center">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[var(--blue-soft)] text-[var(--blue)]"><LockKeyhole className="h-8 w-8" strokeWidth={1.6} /></span>
              <p className="font-display mx-auto mt-5 max-w-md text-[22px] font-semibold leading-snug text-[var(--navy)]">
                {notes.length === 0 ? "The vault is being stocked. New notes are published here first."
                  : q ? `No notes match “${query.trim()}”.`
                  : `No ${filter} notes published in Tenth Vault yet.`}
              </p>
              <p className="mx-auto mt-2 max-w-md font-semibold leading-relaxed text-[var(--ink-soft)]">
                {notes.length === 0
                  ? "Start the free trial now, and every Premium note published will unlock the moment it lands."
                  : "Try another subject or search, or check back — notes appear here as soon as they are published."}
              </p>
              {notesError && <p className="mt-3 font-bold text-[#a83a26]">{notesError}</p>}
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {!trialActive && !purchased && <button onClick={startTrial} className={`${primaryBtn} px-5 py-3 text-sm`}>Start 30-Minute Free Trial <ArrowRight className="arr h-4 w-4" /></button>}
                {(q || filter !== "All") && <button onClick={() => { setQuery(""); setFilter("All"); }} className={`${ghostBtn} px-5 py-3 text-sm`}>Show All Notes</button>}
                <button onClick={openAdmin} className={`${ghostBtn} px-5 py-3 text-sm`}><Settings className="h-4 w-4" /> Admin: Publish a Note</button>
              </div>
            </div>
          </Reveal>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shownNotes.map((note, i) => {
              const open = note.value.type === "Free" || unlockedAll;
              const tint = subjectTint(note.value.subject);
              return (
                <Reveal key={note.id} delay={(i % 3) * 70}>
                  <article className="lift shine-box flex h-full flex-col rounded-[24px] border border-[var(--line)] bg-white p-6 shadow-[0_14px_32px_-24px_rgba(10,37,64,.45)]">
                    <div className="flex items-center gap-3">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-white" style={{ background: tint.badge }}>
                        <SubjectIcon icon={subjectIcon(note.value.subject)} className="h-6 w-6" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-display font-semibold leading-tight text-[var(--navy)] [overflow-wrap:anywhere]">{note.value.subject}</p>
                        {note.value.chapter && <p className="text-sm font-bold text-[var(--ink-soft)] [overflow-wrap:anywhere]">{note.value.chapter}</p>}
                      </div>
                      <span className={`ml-auto shrink-0 rounded-full px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide ${note.value.type === "Free" || unlockedAll ? "bg-[#e2f6ec] text-[#0d7a3e]" : "bg-[#fff3d6] text-[#8a5d00]"}`}>
                        {note.value.type === "Free" ? "Free" : unlockedAll ? "Unlocked" : "Premium"}
                      </span>
                    </div>
                    <h3 className="font-display mt-5 text-[21px] font-semibold leading-snug text-[var(--navy)] [overflow-wrap:anywhere]">{note.value.name}</h3>
                    <p className="mt-2 flex-1 font-semibold leading-relaxed text-[var(--ink-soft)] [overflow-wrap:anywhere]">{note.value.description}</p>
                    {note.value.pages !== null && <p className="mt-4 text-sm font-extrabold text-[#93a5b8]">{note.value.pages} pages</p>}
                    <button onClick={() => openNote(note)} className={`${open ? primaryBtn : ghostBtn} mt-5 w-full py-3`}>
                      {open ? <><BookOpen className="h-5 w-5" strokeWidth={1.9} /> Read Note</> : <><Lock className="h-5 w-5 text-[var(--blue)]" strokeWidth={1.9} /> Locked — Premium</>}
                    </button>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </main>

      {/* ---------- how it works / about ---------- */}
      <section id="about" className="mx-auto max-w-6xl px-4 pb-4 pt-12 sm:px-6 sm:pt-16">
        <Reveal>
          <p className="eyebrow">How It Works</p>
          <h2 className={`${sectionTitle} mt-2`}>Reading in under a minute.</h2>
        </Reveal>
        <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            { icon: Mail, tint: "#e3eeff", badge: "#2f7cf6", t: "Login with Email OTP (Demo)", d: "No password to remember or forget. Preview the email + 6-digit OTP steps in demo mode — no real OTP is sent.", action: <button onClick={openLogin} className="mt-4 inline-flex items-center gap-1.5 font-display font-medium text-[var(--blue)]">See the demo login <ArrowRight className="h-4 w-4" /></button> },
            { icon: Timer, tint: "#e2f6ec", badge: "#12a150", t: "Start free, or pay ₹90", d: "Try every Premium note free for 30 minutes. Like it? Unlock 2 months for ₹90 — or ₹45 with a promo code.", action: <button onClick={startTrial} className="mt-4 inline-flex items-center gap-1.5 font-display font-medium text-[var(--blue)]">Start the trial <ArrowRight className="h-4 w-4" /></button> },
            { icon: BookOpen, tint: "#fff3d6", badge: "#e59a00", t: "Read your notes", d: "The whole vault opens on your phone — every subject, every published chapter, whenever you revise.", action: <button onClick={() => scrollTo("notes")} className="mt-4 inline-flex items-center gap-1.5 font-display font-medium text-[var(--blue)]">Browse the library <ArrowRight className="h-4 w-4" /></button> },
          ].map((s, i) => (
            <Reveal key={s.t} delay={i * 80}>
              <div className="lift shine-box flex h-full flex-col rounded-[24px] p-6" style={{ background: s.tint }}>
                <span className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-full text-white" style={{ background: s.badge }}><s.icon className="h-6 w-6" strokeWidth={1.8} /></span>
                  <span className="font-display text-3xl font-semibold text-[var(--navy)]/15">0{i + 1}</span>
                </span>
                <h3 className="font-display mt-4 text-xl font-semibold text-[var(--navy)]">{s.t}</h3>
                <p className="mt-1.5 flex-1 font-semibold leading-relaxed text-[var(--ink-soft)]">{s.d}</p>
                {s.action}
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: MonitorSmartphone, t: "One account, one device", d: "Login on a new device and the old one logs out automatically. Your paid access stays yours." },
            { icon: Zap, t: "Instant access", d: "Access starts right after payment — no waiting, no approval, no manual activation." },
            { icon: FileDown, t: "PDF notes", d: "Chapter PDFs open inside the vault, with download connected at deployment." },
            { icon: BadgePercent, t: "Honest promo codes", d: "FIRST50 and CLASS10 each take 50% off. One code at a time, price shown before you pay." },
          ].map((f, i) => (
            <Reveal key={f.t} delay={i * 60}>
              <div>
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[var(--blue-soft)] text-[var(--blue)]"><f.icon className="h-6 w-6" strokeWidth={1.8} /></span>
                <h3 className="font-display mt-3 text-lg font-semibold text-[var(--navy)]">{f.t}</h3>
                <p className="mt-1 font-semibold leading-relaxed text-[var(--ink-soft)]">{f.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- trial highlight ---------- */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-16">
        <Reveal>
          <div className="flex flex-wrap items-center gap-6 rounded-[28px] bg-[var(--blue-soft)] px-6 py-9 sm:px-10">
            <div className="min-w-0 flex-1 basis-72">
              <p className="eyebrow">Free Trial</p>
              <h2 className="font-display mt-2 text-[clamp(1.6rem,5vw,2.4rem)] font-semibold leading-tight text-[var(--navy)]">
                {trialActive ? <>Your trial is running — <span className="text-[var(--blue)] tabular-nums">{fmt(trialLeft!)}</span> left.</> : "30 minutes. Every Premium note. Free."}
              </h2>
              <p className="mt-2 max-w-xl font-semibold leading-relaxed text-[var(--ink-soft)]">No payment, no login, no card. Open the vault, read the real notes, then decide.</p>
            </div>
            {purchased
              ? <button onClick={() => scrollTo("notes")} className={`${primaryBtn} px-6 py-4`}>Premium Active — Read Notes <ArrowRight className="arr h-5 w-5" /></button>
              : trialActive
                ? <button onClick={() => scrollTo("notes")} className={`${primaryBtn} px-6 py-4`}>Back to Your Notes <ArrowRight className="arr h-5 w-5" /></button>
                : <button onClick={startTrial} className={`${primaryBtn} px-6 py-4`}><Timer className="h-5 w-5" /> Start 30-Minute Free Trial <ArrowRight className="arr h-5 w-5" /></button>}
          </div>
        </Reveal>
      </section>

      {/* ---------- pricing ---------- */}
      <section id="pricing" className="mx-auto max-w-6xl px-4 pb-4 pt-12 sm:px-6 sm:pt-16">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Pricing</p>
              <h2 className={`${sectionTitle} mt-2`}>One plan. One price. No confusion.</h2>
            </div>
            <p className="inline-flex items-center gap-2 rounded-full bg-[#fff3d6] px-4 py-2 font-display font-medium text-[#8a5d00]">
              <Zap className="h-4 w-4" /> 2-hour offer <span className="tabular-nums text-[var(--navy)]">{fmtH(offerLeft)}</span>
            </p>
          </div>
        </Reveal>

        <div className="mt-7 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Reveal>
            <div className="lift shine-box relative h-full rounded-[28px] border border-[var(--line)] bg-white p-6 shadow-[0_20px_44px_-28px_rgba(10,37,64,.5)] sm:p-8">
              <span className="absolute right-5 top-5 rounded-full bg-[var(--yellow)] px-3 py-1 font-display text-sm font-semibold text-[var(--navy)]">50% OFF</span>
              <p className="eyebrow flex items-center gap-2"><LockKeyhole className="h-4 w-4" /> Full Access — 2 Months</p>
              <p className="mt-5 flex flex-wrap items-end gap-x-3">
                <span className="font-display text-6xl font-semibold leading-none text-[var(--navy)] tabular-nums">₹{price}</span>
                <span className="pb-1 text-xl font-extrabold text-[#93a5b8] line-through">₹{promo ? 90 : 199}</span>
                <span className="pb-1.5 font-bold text-[var(--ink-soft)]">/ 2 months</span>
              </p>
              <p className="mt-2 font-extrabold text-[#0d7a3e]">{promo ? `${promo} applied — you save ₹45.` : "That is just ₹1.50 per day."}</p>
              <ul className="mt-6 space-y-3.5 border-t border-[var(--line)] pt-6 font-bold text-[var(--ink)]">
                {[
                  [BookOpen, "All published Tenth Vault notes, every subject"],
                  [FileDown, "PDF download for every chapter (coming with deployment)"],
                  [Shapes, "Diagrams explained step by step"],
                  [HelpCircle, "Important questions in board pattern"],
                  [RefreshCcw, "Last-minute revision notes"],
                  [MonitorSmartphone, "Single Device Login — one account, one device only"],
                ].map(([Icon, text]: any) => (
                  <li key={text} className="flex min-w-0 items-center gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[var(--blue-soft)] text-[var(--blue)]"><Icon className="h-4 w-4" strokeWidth={2} /></span>
                    <span className="min-w-0 [overflow-wrap:anywhere]">{text}</span>
                  </li>
                ))}
              </ul>
              <button disabled={purchased} onClick={() => { setCheckout(true); setPayDone(false); setPayError(null); }}
                className={`${primaryBtn} mt-8 w-full py-4 text-lg disabled:opacity-70`}>
                {purchased ? "Premium Active — Start Reading" : <>Unlock Tenth Vault — Only ₹{price} <ArrowRight className="arr h-5 w-5" /></>}
              </button>
              <p className="mt-4 flex items-center justify-center gap-1.5 text-sm font-bold text-[var(--ink-soft)]">
                <ShieldCheck className="h-4 w-4 text-[#12a150]" strokeWidth={2} /> UPI · PhonePe · Paytm — access starts right after payment
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="flex h-full flex-col rounded-[28px] border-2 border-dashed border-[#bcd8ff] bg-[#f7fbff] p-6 sm:p-8">
              <h3 className="font-display flex items-center gap-2.5 text-2xl font-semibold text-[var(--navy)]"><BadgePercent className="h-7 w-7 text-[var(--blue)]" strokeWidth={1.8} /> Apply a Promo Code</h3>
              <p className="mt-3 font-semibold leading-relaxed text-[var(--ink-soft)]">Two promo codes are available — <b className="text-[var(--navy)]">only one can be applied</b>, and each gives 50% off, from ₹90 to ₹45. Tap a code, then tap Apply:</p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {["FIRST50", "CLASS10"].map((c) => (
                  <button key={c} onClick={() => { setPromoInput(c); setPromoMsg(null); }}
                    className={`rounded-2xl border-2 border-dashed px-4 py-2.5 font-display text-lg font-semibold tracking-wider transition ${promo === c ? "border-[var(--blue)] bg-[var(--blue)] text-white" : "border-[#9cc4ff] bg-white text-[var(--blue)] hover:bg-[var(--blue-soft)]"}`}>
                    {c}{promo === c && " "}
                  </button>
                ))}
              </div>
              <div className="mt-5 flex gap-2">
                <input value={promoInput} onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                  placeholder="Enter promo code" aria-label="Promo code"
                  className="min-w-0 flex-1 rounded-full border border-[var(--line)] bg-white px-5 py-3 font-extrabold uppercase tracking-wider text-[var(--ink)] placeholder:normal-case placeholder:tracking-normal placeholder:text-[#93a5b8] focus:border-[var(--blue)] focus:outline-none" />
                <button onClick={applyPromo} className={`${primaryBtn} shrink-0 px-6 py-3`}>Apply</button>
              </div>
              {promoMsg && <p className={`fade-in mt-4 ${msgCls(promoMsg.ok)}`}>{promoMsg.text}</p>}
              {promo && (
                <button onClick={() => { setPromo(null); setPromoInput(""); setPromoMsg({ ok: true, text: "Promo removed. You can now apply the other code." }); }}
                  className="mt-3 self-start text-sm font-extrabold text-[var(--ink-soft)] underline underline-offset-4 hover:text-[var(--navy)]">
                  Remove {promo} and try the other code
                </button>
              )}
              <div className="mt-auto pt-8">
                <div className="rounded-3xl bg-white p-5 ring-1 ring-[var(--line)]">
                  <p className="font-semibold leading-relaxed text-[var(--ink-soft)]"><b className="text-[var(--navy)]">Try before you pay.</b> The 30-minute trial is completely free. Pay ₹{price} only if you like the notes.</p>
                  {!trialActive && !purchased && (
                    <button onClick={startTrial} className={`${ghostBtn} mt-4 px-5 py-3 text-sm`}>Start 30-Minute Free Trial <ArrowRight className="arr h-4 w-4" /></button>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- launch plan ---------- */}
      <section className="mx-auto max-w-6xl px-4 pb-4 pt-12 sm:px-6 sm:pt-16">
        <Reveal>
          <p className="eyebrow">Launch Plan</p>
          <h2 className={`${sectionTitle} mt-2`}>How Tenth Vault goes live.</h2>
          <p className="mt-2 max-w-2xl font-semibold leading-relaxed text-[var(--ink-soft)]">Free hosting first, the UPI payment gateway connected next, and our own domain as students grow.</p>
        </Reveal>
        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Link2, tint: "#e3eeff", badge: "#2f7cf6", t: "Free subdomain", d: "We start with a free address like tenthvault.netlify.app or tenthvault.vercel.app, and share that link with students." },
            { icon: Server, tint: "#e2f6ec", badge: "#12a150", t: "Free hosting", d: "Tenth Vault runs on Netlify or Vercel at zero server cost, and loads fast on any mobile phone." },
            { icon: Wallet, tint: "#fff3d6", badge: "#e59a00", t: "Connect UPI gateway", d: "Our custom UPI gateway merges here: the admin saves its payment link in the Admin Panel, and checkout starts using it." },
            { icon: Globe, tint: "#ffe7f0", badge: "#e84a7f", t: "Own domain later", d: "When students grow, Tenth Vault moves to its own domain (like tenthvault.in) with PDF uploads and downloads enabled." },
          ].map((c, i) => (
            <Reveal key={c.t} delay={i * 60}>
              <div className="lift shine-box h-full rounded-[24px] p-6" style={{ background: c.tint }}>
                <p className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-full text-white" style={{ background: c.badge }}><c.icon className="h-6 w-6" strokeWidth={1.8} /></span>
                  <span className="font-display text-lg font-semibold text-[var(--navy)]/20">0{i + 1}</span>
                </p>
                <h3 className="font-display mt-4 text-lg font-semibold text-[var(--navy)]">{c.t}</h3>
                <p className="mt-1.5 font-semibold leading-relaxed text-[var(--ink-soft)]">{c.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section id="faq" className="mx-auto max-w-3xl px-4 pb-4 pt-12 sm:px-6 sm:pt-16">
        <Reveal>
          <p className="eyebrow">FAQ</p>
          <h2 className={`${sectionTitle} mt-2`}>Questions, answered straight.</h2>
        </Reveal>
        <Reveal delay={80}>
          <div className="mt-7 divide-y divide-[var(--line)] rounded-[24px] border border-[var(--line)] bg-white px-5 shadow-[0_16px_36px_-28px_rgba(10,37,64,.5)] sm:px-7">
            {FAQS.map((f, i) => (
              <div key={f.q}>
                <button onClick={() => setFaqOpen(faqOpen === i ? null : i)} aria-expanded={faqOpen === i}
                  className="flex w-full items-center gap-3 py-5 text-left">
                  <span className={`font-display min-w-0 flex-1 text-[17px] font-medium [overflow-wrap:anywhere] ${faqOpen === i ? "text-[var(--blue)]" : "text-[var(--navy)]"}`}>{f.q}</span>
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[var(--blue-soft)] text-[var(--blue)] transition-transform duration-300 ${faqOpen === i ? "rotate-180" : ""}`}>
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>
                <div className={`acc ${faqOpen === i ? "open" : ""}`}><div>
                  <p className="max-w-2xl pb-6 font-semibold leading-relaxed text-[var(--ink-soft)]">{f.a}</p>
                </div></div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ---------- bottom banner ---------- */}
      <section className="mx-auto max-w-6xl px-4 pb-12 pt-12 sm:px-6 sm:pt-16">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] bg-[var(--navy)] px-6 py-9 sm:px-10">
            <div className="dots pointer-events-none absolute -right-4 -top-6 h-32 w-32 opacity-30" aria-hidden="true" />
            <div className="relative flex flex-wrap items-center gap-6">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-[var(--yellow)] text-[var(--navy)] shadow-[0_14px_28px_-12px_rgba(34,211,238,.9)]">
                <Trophy className="h-8 w-8" strokeWidth={1.8} />
              </span>
              <div className="min-w-0 flex-1 basis-60">
                <h2 className="font-display text-[clamp(1.7rem,5.5vw,2.6rem)] font-semibold leading-tight text-white">
                  Be <span className="text-[var(--yellow)]">Board Ready!</span>
                </h2>
                <p className="mt-1 font-display text-lg font-medium text-white/70">Plan. Prepare. Perform.</p>
              </div>
              <button onClick={() => { setActiveNav("subjects"); scrollTo("notes"); }}
                className="btn-arrow inline-flex items-center gap-2 rounded-full bg-[var(--yellow)] px-7 py-4 font-display text-lg font-semibold text-[var(--navy)] shadow-[0_16px_30px_-14px_rgba(34,211,238,.9)] transition hover:bg-[#67e8f9]">
                Start Studying <ArrowRight className="arr h-5 w-5" />
              </button>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ---------- footer / contact ---------- */}
      <footer id="contact" className="border-t border-[var(--line)] bg-[#f7fbff]">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="flex flex-wrap items-start gap-8">
            <div className="min-w-0">
              <span className="inline-flex items-center justify-center overflow-hidden rounded-xl bg-black">
                <img src={logoUrl} alt="Tenth Vault" className="h-12 w-auto max-w-[260px] object-contain" />
              </span>
              <p className="mt-3 max-w-xs font-semibold leading-relaxed text-[var(--ink-soft)]">All Class 10 notes in one place. Unlock your Class 10 notes.</p>
            </div>
            <nav className="flex flex-wrap gap-x-12 gap-y-6 sm:ml-auto" aria-label="Footer">
              <div className="flex flex-col gap-2.5">
                <p className="eyebrow">Explore</p>
                <button onClick={() => goNav("subjects")} className="text-left font-bold text-[var(--ink-soft)] hover:text-[var(--blue)]">Subjects</button>
                <button onClick={() => scrollTo("notes")} className="text-left font-bold text-[var(--ink-soft)] hover:text-[var(--blue)]">Notes Library</button>
                <button onClick={() => goNav("tools")} className="text-left font-bold text-[var(--ink-soft)] hover:text-[var(--blue)]">Learning Tools</button>
                <button onClick={() => goNav("about")} className="text-left font-bold text-[var(--ink-soft)] hover:text-[var(--blue)]">How it works</button>
              </div>
              <div className="flex flex-col gap-2.5">
                <p className="eyebrow">Access</p>
                <button onClick={() => scrollTo("pricing")} className="text-left font-bold text-[var(--ink-soft)] hover:text-[var(--blue)]">Pricing ₹{price}</button>
                <button onClick={startTrial} className="text-left font-bold text-[var(--ink-soft)] hover:text-[var(--blue)]">Free Trial</button>
                <button onClick={openLogin} className="text-left font-bold text-[var(--ink-soft)] hover:text-[var(--blue)]">Login</button>
                <button onClick={openAdmin} className="text-left font-bold text-[var(--ink-soft)] hover:text-[var(--blue)]">Admin</button>
              </div>
            </nav>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-[var(--line)] pt-6 text-sm font-bold text-[#93a5b8]">
            <span>Tenth Vault by <span className="text-[var(--navy)]">Cormac Tech</span></span>
            <span className="sm:ml-auto">CBSE Class 10 · Science · Maths · Social Science · English · Hindi · Sanskrit</span>
          </div>
        </div>
      </footer>

      {/* ---------- floating mascot study buddy ---------- */}
      {!buddyHidden && (
        <div className="fixed bottom-[92px] right-3 z-40 flex flex-col items-end gap-1 lg:bottom-6 lg:right-6">
          <button onClick={() => setBuddyHidden(true)} aria-label="Hide study buddy"
            className="grid h-6 w-6 place-items-center bg-[var(--navy)] text-white shadow-md transition hover:bg-[var(--blue)]">
            <X className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => { setBuddyWiggle(true); setTimeout(() => setBuddyWiggle(false), 750); openTool("ai"); }}
            aria-label="Study buddy — open the AI Doubt Solver"
            title="Ask a doubt"
            className="mascot-tilt mascot-hero group block w-16 text-center sm:w-20">
            <img src={mascotUrl} alt="" aria-hidden="true" draggable={false}
              className={`mascot-float mx-auto block h-auto w-full select-none ${buddyWiggle ? "buddy-wiggle" : ""}`} />
            <span className="mt-0.5 inline-block bg-[var(--navy)] px-2 py-1 text-[11px] font-extrabold leading-none text-white shadow-md transition group-hover:bg-[var(--blue)]">Ask a doubt</span>
          </button>
        </div>
      )}

      {/* Mobile bottom navigation is the three-tab tool bar above (Notepad, Dictionary, AI Solver). */}

      {/* ---------- login overlay ---------- */}
      {loginOpen && (
        <div className="fade-in fixed inset-0 z-50 overflow-y-auto bg-[var(--navy)]/60 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))] backdrop-blur-sm">
          <div className="flex min-h-full items-center justify-center">
            <div className="panel-in relative w-full max-w-md rounded-[28px] bg-white p-6 shadow-2xl sm:p-7">
              <button onClick={() => setLoginOpen(false)} aria-label="Close login" className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-[#f2f7fd] text-[var(--ink-soft)] hover:text-[var(--navy)]"><X className="h-5 w-5" /></button>
              <LogoMark size="h-14 w-auto min-w-[180px] px-1" />
              <h2 className="font-display mt-4 pr-10 text-[clamp(1.6rem,6vw,2rem)] font-semibold leading-tight text-[var(--navy)]">Login to Tenth Vault <span className="ml-1 rounded-full bg-[#fff3d6] px-3 py-1 align-middle text-sm font-extrabold text-[#8a5d00]">Demo</span></h2>
              <p className="mt-2 font-semibold leading-relaxed text-[var(--ink-soft)]">Demo login with Email OTP — no password to remember. Enter your email to preview the 6-digit OTP step.</p>
              <p className="mt-4 rounded-2xl border-2 border-dashed border-[#bcd8ff] bg-[#f7fbff] px-4 py-3 font-bold leading-relaxed text-[var(--blue-dark)]">
                Demo login only: no real OTP is sent and no account is created. Do not enter a Supabase URL, publishable key, or secret key anywhere in this app — this preview does not need them. In the live setup, Supabase keys must never be pasted in the preview; they belong only in Vercel environment variables. No keys are hardcoded in this app.
              </p>
              {!otpStep ? (
                <>
                  <label className="mt-5 block font-display font-medium text-[var(--navy)]">Email Address
                    <input value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} type="email" inputMode="email" autoComplete="email" placeholder="Enter your email address" className={inputCls} />
                  </label>
                  <button onClick={sendOtpDemo} className={`${primaryBtn} mt-5 w-full py-4 text-lg`}>Send OTP <ArrowRight className="arr h-5 w-5" /></button>
                </>
              ) : (
                <>
                  <p className="mt-5 font-semibold leading-relaxed text-[var(--ink-soft)]">Enter the 6-digit OTP for <b className="text-[var(--navy)] [overflow-wrap:anywhere]">{loginEmail.trim()}</b></p>
                  <div className="mt-3 grid grid-cols-6 gap-2">
                    {otp.map((digit, i) => (
                      <input key={i} ref={(el) => { otpRefs.current[i] = el; }} value={digit}
                        onChange={(e) => handleOtpChange(i, e.target.value)}
                        onKeyDown={(e) => { if (e.key === "Backspace" && !otp[i] && i > 0) otpRefs.current[i - 1]?.focus(); }}
                        inputMode="numeric" autoComplete={i === 0 ? "one-time-code" : "off"} aria-label={`OTP digit ${i + 1}`}
                        className="h-14 min-w-0 rounded-2xl border border-[var(--line)] bg-[#f7fbff] text-center font-display text-2xl font-semibold text-[var(--navy)] focus:border-[var(--blue)] focus:bg-white focus:outline-none" />
                    ))}
                  </div>
                  <button onClick={verifyOtpDemo} className={`${primaryBtn} mt-5 w-full py-4 text-lg`}>Verify &amp; Login</button>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <button onClick={resendOtpDemo} disabled={resendIn > 0} className="font-display font-medium text-[var(--blue)] underline underline-offset-4 disabled:text-[#b6c4d4] disabled:no-underline">
                      {resendIn > 0 ? `Resend OTP in ${resendIn}s` : "Resend OTP"}
                    </button>
                    <button onClick={() => { setOtpStep(false); setOtp(["", "", "", "", "", ""]); setResendIn(0); setLoginMsg(null); }} className="font-display font-medium text-[var(--ink-soft)] underline underline-offset-4 hover:text-[var(--navy)]">Change Email</button>
                  </div>
                </>
              )}
              {loginMsg && <p className={`fade-in mt-4 ${msgCls(loginMsg.ok)}`}>{loginMsg.text}</p>}
              <div className="mt-6 rounded-3xl bg-[var(--blue-soft)] p-4">
                <p className="flex items-center gap-2 font-display text-lg font-semibold text-[var(--navy)]">
                  <MonitorSmartphone className="h-6 w-6 shrink-0 text-[var(--blue)]" strokeWidth={1.8} /> Single Device Login
                </p>
                <ul className="mt-2 space-y-1.5 font-semibold leading-relaxed text-[var(--ink-soft)]">
                  <li className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-[#12a150]" strokeWidth={2.5} /><span>One Tenth Vault account can be used on one device only.</span></li>
                  <li className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-[#12a150]" strokeWidth={2.5} /><span>If you login on a new device, you will be automatically logged out from the previous device.</span></li>
                  <li className="flex gap-2"><ShieldCheck className="mt-1 h-4 w-4 shrink-0 text-[#12a150]" /><span>This stops piracy and account sharing, so your paid access stays yours.</span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ---------- admin overlay ---------- */}
      {adminOpen && (
        <div className="fade-in fixed inset-0 z-50 overflow-y-auto bg-[var(--navy)]/60 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))] backdrop-blur-sm">
          <div className="flex min-h-full items-start justify-center">
            <div className="panel-in relative w-full max-w-3xl rounded-[28px] bg-white p-5 shadow-2xl sm:p-7">
              <button onClick={() => setAdminOpen(false)} aria-label="Close admin panel" className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-[#f2f7fd] text-[var(--ink-soft)] hover:text-[var(--navy)]"><X className="h-5 w-5" /></button>
              <p className="eyebrow">Admin</p>
              <h2 className="font-display mt-2 flex flex-wrap items-center gap-3 pr-10 text-[clamp(1.5rem,5vw,2rem)] font-semibold text-[var(--navy)]">
                <LogoMark size="h-11 w-auto min-w-[150px] px-1" /> Tenth Vault Admin Panel
              </h2>
              <p className="mt-2 font-semibold leading-relaxed text-[var(--ink-soft)]">Publish notes to the Tenth Vault library here — they appear on the website immediately for all visitors and stay saved after reload.</p>
              {adminMsg && <p className={`fade-in mt-4 ${msgCls(adminMsg.ok)}`}>{adminMsg.text}</p>}

              <div className="mt-6 rounded-3xl border border-[var(--line)] bg-[#fbfdff] p-5">
                <h3 className="font-display text-xl font-semibold text-[var(--navy)]">Publish a New Note</h3>
                <div className="mt-4 rounded-3xl border-2 border-dashed border-[#bcd8ff] bg-[#f7fbff] px-5 py-7 text-center">
                  <UploadCloud className="mx-auto h-9 w-9 text-[var(--blue)]" strokeWidth={1.6} />
                  <p className="font-display mt-2 font-semibold text-[var(--navy)]">PDF File</p>
                  <p className="mx-auto mt-1 max-w-md text-sm font-semibold leading-relaxed text-[var(--ink-soft)]">
                    PDF file upload is not available in this preview version. It will be connected when
                    Tenth Vault is deployed with your payment gateway. For now, publish note details and they will appear on the website.
                  </p>
                </div>
                <label className="mt-5 block font-display font-medium text-[var(--navy)]">Note Name *
                  <input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} placeholder="Enter the note name" className={inputCls} />
                </label>
                <label className="mt-4 block font-display font-medium text-[var(--navy)]">Description *
                  <textarea value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                    placeholder="What does this note cover? Which topics, diagrams and questions are included?" rows={3} className={`${inputCls} resize-y`} />
                </label>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <label className="block font-display font-medium text-[var(--navy)]">Subject
                    <select value={draft.subject} onChange={(e) => setDraft({ ...draft, subject: e.target.value })} className={inputCls}>
                      {SUBJECTS.map((s) => <option key={s.name} value={s.name}>{s.name}</option>)}
                    </select>
                  </label>
                  <label className="block font-display font-medium text-[var(--navy)]">Chapter Name
                    <input value={draft.chapter} onChange={(e) => setDraft({ ...draft, chapter: e.target.value })} placeholder="Enter the chapter name" className={inputCls} />
                  </label>
                  <div>
                    <p className="font-display font-medium text-[var(--navy)]">Type</p>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {(["Free", "Premium"] as const).map((t) => (
                        <button key={t} onClick={() => setDraft({ ...draft, type: t })}
                          className={`rounded-2xl border-2 py-3 font-display font-semibold transition ${draft.type === t ? "border-[var(--blue)] bg-[var(--blue-soft)] text-[var(--blue)]" : "border-[var(--line)] text-[var(--ink-soft)] hover:text-[var(--navy)]"}`}>{t}</button>
                      ))}
                    </div>
                  </div>
                  <label className="block font-display font-medium text-[var(--navy)]">Pages <span className="text-sm font-bold text-[#93a5b8]">(optional)</span>
                    <input value={draft.pages} onChange={(e) => setDraft({ ...draft, pages: e.target.value.replace(/\D/g, "").slice(0, 4) })} inputMode="numeric" placeholder="e.g. 12" className={inputCls} />
                  </label>
                </div>
                <button onClick={publishNote} disabled={publishing} className={`${primaryBtn} mt-5 w-full py-4 text-lg disabled:opacity-60`}>
                  {publishing ? "Publishing…" : <>Publish Note to Tenth Vault <ArrowRight className="arr h-5 w-5" /></>}
                </button>
              </div>

              <div className="mt-4 rounded-3xl border border-[var(--line)] bg-[#fbfdff] p-5">
                <h3 className="font-display flex items-center gap-2 text-xl font-semibold text-[var(--navy)]"><Settings className="h-6 w-6 text-[var(--blue)]" strokeWidth={1.8} /> Settings</h3>
                <p className="mt-2 font-semibold leading-relaxed text-[var(--ink-soft)]">
                  Connection status: Demo mode. Notes and enrollments are saved through this app&apos;s built-in shared records, so they stay visible after reload.
                </p>
                <p className="mt-2 rounded-2xl border-2 border-dashed border-[#bcd8ff] bg-[#f7fbff] px-4 py-3 font-bold leading-relaxed text-[var(--blue-dark)]">
                  Do not paste a Supabase URL, publishable key, or secret key here. Supabase keys must never be pasted in this preview — in the live setup they belong only in Vercel environment variables. This preview does not use Supabase, and a secret key must never be put in website code or in this browser. No keys are hardcoded in this app.
                </p>
              </div>

              <div className="mt-4 rounded-3xl border border-[var(--line)] bg-[#fbfdff] p-5">
                <h3 className="font-display flex items-center gap-2 text-xl font-semibold text-[var(--navy)]"><Wallet className="h-6 w-6 text-[var(--blue)]" strokeWidth={1.8} /> UPI Payment Gateway</h3>
                <p className="mt-2 font-semibold leading-relaxed text-[var(--ink-soft)]">
                  {upiLink ? "A payment link is connected. The Tenth Vault checkout Buy button opens this link for payment."
                    : "To be connected. Paste your custom UPI gateway payment link here and save — Tenth Vault checkout will start using it. Until then, checkout runs in demo mode."}
                </p>
                <label className="mt-4 block font-display font-medium text-[var(--navy)]">UPI Payment Link URL
                  <input value={upiInput} onChange={(e) => setUpiInput(e.target.value)} placeholder="https://your-gateway.example/pay/..." inputMode="url" className={inputCls} />
                </label>
                {linkMsg && <p className={`fade-in mt-3 ${msgCls(linkMsg.ok)}`}>{linkMsg.text}</p>}
                <div className="mt-4 flex flex-wrap gap-2">
                  <button onClick={saveUpiLink} disabled={savingLink} className={`${primaryBtn} px-5 py-3 disabled:opacity-60`}>{savingLink ? "Saving…" : "Save Payment Link"}</button>
                  {upiLink && <a href={upiLink} target="_blank" rel="noopener noreferrer" className={`${ghostBtn} px-5 py-3`}>Test Link <ExternalLink className="h-4 w-4" /></a>}
                </div>
              </div>

              <div className="mt-4 rounded-3xl border border-[var(--line)] bg-[#fbfdff] p-5">
                <h3 className="font-display text-xl font-semibold text-[var(--navy)]">Published in Tenth Vault ({notes.length})</h3>
                {notes.length === 0 ? (
                  <p className="mt-2 font-semibold text-[var(--ink-soft)]">No notes published yet. Use the form above to publish your first note.</p>
                ) : (
                  <ul className="mt-2 divide-y divide-[var(--line)]">
                    {notes.map((note) => (
                      <li key={note.id} className="flex flex-wrap items-center gap-3 py-3.5">
                        <div className="min-w-0 flex-1">
                          <p className="font-extrabold leading-snug text-[var(--navy)] [overflow-wrap:anywhere]">{note.value.name}</p>
                          <p className="text-sm font-bold text-[var(--ink-soft)] [overflow-wrap:anywhere]">{note.value.subject}{note.value.chapter ? ` · ${note.value.chapter}` : ""}{note.value.pages !== null ? ` · ${note.value.pages} pages` : ""}</p>
                        </div>
                        <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide ${note.value.type === "Free" ? "bg-[#e2f6ec] text-[#0d7a3e]" : "bg-[#fff3d6] text-[#8a5d00]"}`}>{note.value.type}</span>
                        {confirmDeleteId === note.id ? (
                          <span className="flex shrink-0 gap-1.5">
                            <button onClick={() => deleteNote(note)} disabled={deletingId === note.id} className="rounded-full bg-[#e0523d] px-3.5 py-2 text-sm font-extrabold text-white disabled:opacity-60">{deletingId === note.id ? "Deleting…" : "Yes, Unpublish"}</button>
                            <button onClick={() => setConfirmDeleteId(null)} className="rounded-full border-2 border-[var(--line)] px-3.5 py-2 text-sm font-extrabold text-[var(--navy)]">Cancel</button>
                          </span>
                        ) : (
                          <button onClick={() => setConfirmDeleteId(note.id)} className="inline-flex shrink-0 items-center gap-1.5 rounded-full border-2 border-[#ffc9c0] px-3.5 py-2 text-sm font-extrabold text-[#c2432e] hover:bg-[#fff1ee]"><Trash2 className="h-4 w-4" /> Delete</button>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <button onClick={() => { setAdminOpen(false); scrollTo("notes"); }} className={`${primaryBtn} mt-5 w-full py-3.5 text-lg`}>
                Done — View Tenth Vault <ArrowRight className="arr h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ---------- reader overlay ---------- */}
      {reader && (
        <div className="fade-in fixed inset-0 z-50 overflow-y-auto bg-[var(--navy)]/60 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))] backdrop-blur-sm">
          <div className="flex min-h-full items-start justify-center sm:items-center">
            <article className="panel-in ruled relative w-full max-w-2xl rounded-[28px] bg-white p-6 pl-9 shadow-2xl sm:p-8 sm:pl-11">
              <span className="absolute bottom-6 left-6 top-6 w-[3px] rounded-full bg-[#f6b8c8]" />
              <button onClick={() => setReader(null)} aria-label="Close note" className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-[#f2f7fd] text-[var(--ink-soft)] hover:text-[var(--navy)]"><X className="h-5 w-5" /></button>
              <p className="eyebrow">Tenth Vault · {reader.value.subject}{reader.value.chapter ? ` · ${reader.value.chapter}` : ""} · {reader.value.type === "Free" ? "Free Note" : purchased ? "Premium Note" : `Trial Note${trialActive ? ` · ${fmt(trialLeft!)} left` : ""}`}</p>
              <h2 className="font-display mt-3 pr-10 text-[clamp(1.5rem,5vw,2.1rem)] font-semibold leading-tight text-[var(--navy)] [overflow-wrap:anywhere]">{reader.value.name}</h2>
              {reader.value.pages !== null && <p className="mt-2 font-extrabold text-[#93a5b8]">{reader.value.pages} pages</p>}
              <p className="mt-3 font-semibold leading-8 text-[var(--ink-soft)] [overflow-wrap:anywhere]">{reader.value.description}</p>
              <div className="mt-6 rounded-3xl border-2 border-dashed border-[#bcd8ff] bg-[#f7fbff] px-5 py-6 text-center">
                <FileDown className="mx-auto h-8 w-8 text-[var(--blue)]" strokeWidth={1.6} />
                <p className="mx-auto mt-2 max-w-md text-sm font-semibold leading-relaxed text-[var(--ink-soft)]">The PDF for this note will open here once PDF upload is connected during deployment with the Tenth Vault payment gateway.</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <button onClick={() => setReader(null)} className={`${ghostBtn} px-5 py-3`}>Back to Your Notes Vault</button>
                {!purchased && <button onClick={() => { setReader(null); scrollTo("pricing"); }} className={`${primaryBtn} px-5 py-3`}>Unlock 2 Months — ₹{price} <ArrowRight className="arr h-4 w-4" /></button>}
              </div>
            </article>
          </div>
        </div>
      )}

      {/* ---------- trial end popup ---------- */}
      {trialEndPopup && !purchased && (
        <div className="fade-in fixed inset-0 z-50 overflow-y-auto bg-[var(--navy)]/60 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))] backdrop-blur-sm">
          <div className="flex min-h-full items-center justify-center">
            <div className="panel-in w-full max-w-md rounded-[28px] bg-white p-7 text-center shadow-2xl">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#fff3d6] text-[#e59a00]"><LockKeyhole className="h-8 w-8" strokeWidth={1.6} /></span>
              <h2 className="font-display mt-5 text-3xl font-semibold text-[var(--navy)]">Your free trial has ended.</h2>
              <p className="mt-2 font-semibold leading-relaxed text-[var(--ink-soft)]">The Premium notes are locked again. Unlock <b className="text-[var(--navy)]">2 months of full access for just ₹{price}</b>{promo ? ` (${promo} is applied)` : ", or ₹45 with a promo code"}.</p>
              <button onClick={() => { setTrialEndPopup(false); setCheckout(true); setPayDone(false); }} className={`${primaryBtn} mt-6 w-full py-4 text-lg`}>Unlock Tenth Vault for ₹{price} <ArrowRight className="arr h-5 w-5" /></button>
              <button onClick={() => { setTrialEndPopup(false); scrollTo("pricing"); }} className={`${ghostBtn} mt-3 w-full py-3.5`}>Apply a Promo Code First — 50% OFF</button>
              <button onClick={() => setTrialEndPopup(false)} className="mt-4 text-sm font-extrabold text-[var(--ink-soft)] underline underline-offset-4 hover:text-[var(--navy)]">Not now, I will read the Free notes</button>
            </div>
          </div>
        </div>
      )}

      {/* ---------- checkout overlay ---------- */}
      {checkout && (
        <div className="fade-in fixed inset-0 z-50 overflow-y-auto bg-[var(--navy)]/60 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))] backdrop-blur-sm">
          <div className="flex min-h-full items-center justify-center">
            <div className="panel-in relative w-full max-w-md rounded-[28px] bg-white p-6 shadow-2xl sm:p-7">
              <button onClick={() => setCheckout(false)} aria-label="Close checkout" className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-[#f2f7fd] text-[var(--ink-soft)] hover:text-[var(--navy)]"><X className="h-5 w-5" /></button>
              {payDone ? (
                <div className="py-4 text-center">
                  <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#e2f6ec] text-[#12a150]"><Unlock className="h-10 w-10" strokeWidth={1.6} /></span>
                  <h2 className="font-display mt-5 text-3xl font-semibold text-[var(--navy)]">Payment Successful</h2>
                  <p className="mt-2 font-semibold leading-relaxed text-[var(--ink-soft)]">
                    Congratulations{name.trim() ? `, ${name.trim().split(" ")[0]}` : ""}. Your <b className="text-[var(--navy)]">Tenth Vault 2-month access is now active</b>. Every Premium note in your vault is unlocked.
                  </p>
                  <button onClick={() => { setCheckout(false); scrollTo("notes"); }} className={`${primaryBtn} mt-6 w-full py-4 text-lg`}>Open Your Notes Vault <ArrowRight className="arr h-5 w-5" /></button>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-2.5 pr-10">
                    <LogoMark size="h-11 w-auto min-w-[150px] px-1" />
                    <h2 className="font-display text-2xl font-semibold text-[var(--navy)]">Tenth Vault Checkout</h2>
                  </div>
                  <div className="mt-5 space-y-1.5 rounded-3xl bg-[#f7fbff] p-4 font-bold text-[var(--ink-soft)] ring-1 ring-[var(--line)]">
                    <p className="flex justify-between gap-3"><span>Full Access — 2 months</span><span>₹90</span></p>
                    {promo && <p className="flex justify-between font-extrabold text-[#0d7a3e]"><span>Promo {promo} (50% OFF)</span><span>− ₹45</span></p>}
                    <p className="flex justify-between border-t border-[var(--line)] pt-2 font-display text-xl font-semibold text-[var(--navy)]"><span>Total to pay</span><span>₹{price}</span></p>
                  </div>
                  {upiLink ? (
                    <>
                      <div className="mt-5 rounded-3xl bg-[#eafaf0] p-4 ring-1 ring-[#b7e4c7]">
                        <p className="flex items-center gap-2 font-display font-semibold text-[#146c2e]"><Wallet className="h-5 w-5" /> UPI Payment Gateway: Connected</p>
                        <p className="mt-1 text-sm font-semibold leading-relaxed text-[var(--ink-soft)]">You will be taken to our secure UPI payment page to pay ₹{price} via UPI, PhonePe or Paytm.</p>
                      </div>
                      <a href={upiLink} target="_blank" rel="noopener noreferrer" className={`${primaryBtn} mt-5 w-full py-4 text-lg`}>
                        Pay ₹{price} via UPI Gateway <ExternalLink className="h-5 w-5" />
                      </a>
                      <p className="mt-3 text-center text-[13px] font-bold text-[#93a5b8]">The payment page opens in a new tab. Keep this page open.</p>
                    </>
                  ) : (
                    <>
                      <div className="mt-5 rounded-3xl border-2 border-dashed border-[#bcd8ff] bg-[#f7fbff] p-4">
                        <p className="flex items-center gap-2 font-display font-semibold text-[var(--navy)]"><Wallet className="h-5 w-5 text-[var(--blue)]" strokeWidth={1.8} /> UPI Payment Gateway: To be connected</p>
                        <p className="mt-1 text-sm font-semibold leading-relaxed text-[var(--ink-soft)]">The admin can add a payment link anytime from the Admin Panel — until then, this checkout runs in demo mode.</p>
                        <button onClick={() => { setCheckout(false); openAdmin(); }} className={`${ghostBtn} mt-3 px-4 py-2 text-sm`}><Settings className="h-4 w-4" /> Add Payment Link in Admin Panel</button>
                      </div>
                      <p className="mt-5 font-display font-medium text-[var(--navy)]">How would you like to pay?</p>
                      <div className="mt-2 grid grid-cols-3 gap-2">
                        {[{ n: "UPI", icon: QrCode }, { n: "PhonePe", icon: Smartphone }, { n: "Paytm", icon: Wallet }].map((m) => (
                          <button key={m.n} onClick={() => setMethod(m.n)}
                            className={`flex flex-col items-center gap-1.5 rounded-3xl border-2 py-3.5 font-extrabold transition ${method === m.n ? "border-[var(--blue)] bg-[var(--blue-soft)] text-[var(--blue)]" : "border-[var(--line)] text-[var(--ink-soft)] hover:text-[var(--navy)]"}`}>
                            <m.icon className="h-6 w-6" strokeWidth={1.8} />{m.n}
                          </button>
                        ))}
                      </div>
                      <label className="mt-5 block font-display font-medium text-[var(--navy)]">Your name
                        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your full name" className={inputCls} />
                      </label>
                      <label className="mt-4 block font-display font-medium text-[var(--navy)]">Mobile number
                        <input value={mobile} onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))} inputMode="numeric" placeholder="10-digit number" className={inputCls} />
                      </label>
                      {payError && <p className={`fade-in mt-4 ${msgCls(false)}`}>{payError}</p>}
                      <button onClick={pay} disabled={paying} className={`${primaryBtn} mt-5 w-full py-4 text-lg disabled:opacity-60`}>
                        {paying ? "Processing payment…" : <>Pay ₹{price} with {method} <ArrowRight className="arr h-5 w-5" /></>}
                      </button>
                      <p className="mt-3 text-center text-[13px] font-bold leading-relaxed text-[#93a5b8]">This is a demo checkout — no real money will be charged. Your name and number are saved only to activate your Tenth Vault access.</p>
                    </>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
