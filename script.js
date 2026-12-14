/* ==========================================================================
   তানিয়া পারভীন তামান্না — “আমাদের গল্পের বই” (script.js)
   Romantic Scrollytelling · Golden Thread · Love-Note Deck · Filter Gallery & Lightbox
   ==========================================================================

   ✏️  নিচের CONFIG অংশে চাইলে যেকোনো লেখা বা নাম সহজেই পরিবর্তন করতে পারবেন:
   ========================================================================== */

const CONFIG = {
  // ✏️ স্ত্রীর পুরো নাম
  herName: "তানিয়া পারভীন তামান্না",
  herFirstLine: "তানিয়া পারভীন",
  herSecondLine: "তামান্না",

  // ✏️ চিঠির নিচে আপনার নাম বা পরিচয়
  yourName: "তোমার জীবনসঙ্গী",

  // ✏️ আমাদের গল্পের দুটি বিশেষ তারিখ (YYYY-MM-DD)
  milestones: {
    firstMet: "2025-09-04", // ৪ সেপ্টেম্বর, ২০২৫ (প্রথম দেখা)
    married: "2026-07-03",  // ৩ জুলাই, ২০২৬ (শুভ পরিণয়)
  },

  // ✏️ ব্যাকগ্রাউন্ড মিউজিক (প্রজেক্ট ফোল্ডারে music.mp3 নামে ফাইল রাখুন)
  music: "music.mp3",
  musicVolume: 0.55,

  // ✏️ “তোমাকে এত ভালোবাসার কয়েকটি ছোট্ট কারণ” — ইন্টারেক্টিভ কার্ড ডেক
  loveNotes: [
    "তোমার ওই একটি মায়াবী হাসিতেই আমার সারাদিনের সমস্ত ক্লান্তি এক নিমেষে মিলিয়ে যায়।",
    "তোমার হাতের আলতো ছোঁয়ায় আমি পৃথিবীর সবচেয়ে নিরাপদ ও শান্ত আশ্রয়টি খুঁজে পাই।",
    "তুমি পাশে থাকলে খুব সাধারণ একটি বিকেলও আমার কাছে রূপকথার মতো সুন্দর হয়ে ওঠে।",
    "তোমার অসীম ধৈর্য, কোমল মন আর মমতা আমাকে প্রতিদিন আরও ভালো একজন মানুষ হতে শেখায়।",
    "হাজারো মানুষের ভিড়েও আমার দুচোখ শুধু তোমাকেই খোঁজে—কারণ তুমিই আমার হৃদয়ের একমাত্র ঠিকানা।",
    "৩ জুলাই ২০২৬-এ তোমাকে নিজের অর্ধাঙ্গিনী হিসেবে পাওয়া ছিল আমার জীবনের শ্রেষ্ঠতম আশীর্বাদ।",
    "শুধু আজকের জন্মদিনে নয়—আমার জীবনের প্রতিটি নিঃশ্বাসে আমি ঠিক এভাবেই তোমাকে ভালোবেসে যাব।",
  ],

  // ✏️ জন্মদিনের একান্ত চিঠি (প্রতিটি লাইন একেকটি অনুচ্ছেদ)
  letterGreeting: "আমার প্রাণের প্রিয় তানিয়া,",
  letter: [
    "শুভ জন্মদিন, আমার জীবনের সবচেয়ে সুন্দর কবিতা। আজকের এই বিশেষ দিনটিতে তোমাকে কী বলে শুভেচ্ছা জানাব ভেবে পাচ্ছিলাম না—কারণ তোমার প্রতি আমার হৃদয়ের গভীর অনুভূতির কাছে পৃথিবীর সব শব্দই বড্ড ছোট মনে হয়।",
    "৪ সেপ্টেম্বর ২০২৫—যেদিন প্রথম আমাদের দেখা হয়েছিল, সেদিন থেকেই আমার নীরব পৃথিবীতে এক অদ্ভুত স্নিগ্ধ আলো নেমে এসেছিল। আর ৩ জুলাই ২০২৬-এ যেদিন তুমি লাল বেনারসিতে সেজে আমার জীবনসঙ্গী হয়ে আমার হাত ধরলে, সেদিন আমি অনুভব করেছি আমার জীবনের সবচেয়ে সুন্দর দোয়াটি আল্লাহ কবুল করেছেন।",
    "তোমার ওই মায়াভরা হাসি, তোমার ধৈর্য, তোমার কোমল মমতা আর তোমার সান্নিধ্য আমার সমস্ত ক্লান্তির পর সবচেয়ে নিরাপদ আশ্রয়। তোমার পাশে বসে কাটানো একেকটি খুব সাধারণ মুহূর্তও আমার কাছে অমূল্য সম্পদ।",
    "তোমার জন্মদিনে আল্লাহর কাছে একটাই প্রার্থনা—তিনি যেন তোমাকে সবসময় সুস্থ ও হাসিখুশি রাখেন, তোমার চোখের প্রতিটি স্বপ্ন পূরণ করেন, আর ইহকাল থেকে অনন্তকাল পর্যন্ত আমাকে তোমার হাতটি শক্ত করে ধরে রাখার তৌফিক দেন। অনেক অনেক ভালোবাসি তোমায়, আমার প্রিয়তমা।",
  ],
  letterSignOff: "চিরদিন শুধুই তোমার,",

  // ✏️ স্মৃতির অ্যালবাম — asset/ ফোল্ডারের ১৭টি অপ্টিমাইজড WebP ছবি (< 230KB)
  //    category: "wedding" (বিয়ের দিন) | "dates" (আমাদের ঘোরাঘুরি)
  memories: [
    {
      image: "asset/ChatGPT-Image-Jul-10-2026-06_43_19-PM.webp",
      caption: "সোনালি রোদে প্রথম দৃষ্টি",
      date: "৩ জুলাই, ২০২৬",
      note: "বিকেলের নরম আলোয় তোমার ওই লাজুক হাসিটা আমার হৃদয়ে চিরদিনের মতো আঁকা হয়ে আছে।",
      focal: "50% 52%",
      category: "wedding",
      featured: true,
    },
    {
      image: "asset/IMG-20260703-WA0001.webp",
      caption: "লাল ঘোমটার আড়ালে তুমি",
      date: "৩ জুলাই, ২০২৬",
      note: "ঘোমটার আড়াল থেকে তোমাকে দেখার সেই নীরব মুহূর্তটিতে আমার পুরো পৃথিবী থমকে গিয়েছিল।",
      focal: "50% 38%",
      category: "wedding",
      featured: true,
    },
    {
      image: "asset/Screenshot_2026-07-14-20-38-33-832_com.miui.gallery.webp",
      caption: "আমার স্নিগ্ধ নববধূ",
      date: "৩ জুলাই, ২০২৬",
      note: "লাল বেনারসি আর সোনালি গয়নায় তোমাকে দেখে মনে হচ্ছিল আমার জীবনের সবচেয়ে সুন্দর স্বপ্নটি সত্যি হয়েছে।",
      focal: "50% 34%",
      category: "wedding",
      featured: true,
    },
    {
      image: "asset/IMG-20260703-WA0309.webp",
      caption: "হাতে হাত রেখে পথচলা",
      date: "৩ জুলাই, ২০২৬",
      note: "আমার হাতে তোমার মেহেদি রাঙা হাতের আলতো স্পর্শ—আমাদের নতুন জীবনের প্রথম কদম।",
      focal: "52% 38%",
      category: "wedding",
      featured: true,
    },
    {
      image: "asset/IMG-20260704-WA0001.webp",
      caption: "রোদ্দুর মাখা প্রিয় প্রহর",
      date: "৪ জুলাই, ২০২৬",
      note: "নতুন জীবনের প্রথম সোনালি বিকেল—যেখানে তুমি আর আমি মিলে হয়েছিলাম 'আমরা'।",
      focal: "52% 35%",
      category: "wedding",
      featured: true,
    },
    {
      image: "asset/IMG_20260801_164240.webp",
      caption: "খোলা আকাশের নিচে দুজন",
      date: "১ আগস্ট, ২০২৬",
      note: "তুমি পাশে থাকলে খুব সাধারণ কোনো দুপুরও আমার কাছে উৎসবের মতো রঙিন মনে হয়।",
      focal: "50% 38%",
      category: "dates",
      featured: true,
    },
    {
      image: "asset/IMG_20260926_150123.webp",
      caption: "ভালোবাসার নির্ভরতা",
      date: "২৬ সেপ্টেম্বর, ২০২৬",
      note: "এভাবেই সারাজীবন আমার হাতটি ধরে রেখো—তোমার এই স্পর্শেই আমার সমস্ত প্রশান্তি।",
      focal: "50% 46%",
      category: "dates",
      featured: true,
    },
    {
      image: "asset/IMG_20261024_171223.webp",
      caption: "নদীর তীরে গোধূলি বেলা",
      date: "২৪ অক্টোবর, ২০২৬",
      note: "শান্ত নদীর ঢেউ, মৃদু বাতাস আর পেছনে তোমার মায়াবী হাসি—এর চেয়ে সুন্দর বিকেল আর কী হতে পারে!",
      focal: "50% 58%",
      category: "dates",
      featured: true,
    },
    {
      image: "asset/IMG_20261024_171244.webp",
      caption: "সন্ধ্যার শান্ত সমীরণ",
      date: "২৪ অক্টোবর, ২০২৬",
      note: "ব্যস্ত পৃথিবী থেকে দূরে নদীর পাড়ে তোমার সাথে কাটানো এই নিরিবিলি সময়টুকু আমার ভীষণ প্রিয়।",
      focal: "50% 44%",
      category: "dates",
      featured: true,
    },
    {
      image: "asset/IMG-20260711-WA0002.webp",
      caption: "ভালোবাসার মুগ্ধ চাহনি",
      date: "৩ জুলাই, ২০২৬",
      note: "তোমার চোখের ওই নির্মল হাসির দিকে তাকিয়ে আমি অনায়াসে পুরো একটি জীবন কাটিয়ে দিতে পারি।",
      focal: "50% 52%",
      category: "wedding",
      featured: false,
    },
    {
      image: "asset/IMG-20260703-WA0305.webp",
      caption: "পাশাপাশি চিরদিন",
      date: "৩ জুলাই, ২০২৬",
      note: "জীবনের প্রতিটি বাঁকে ঠিক এভাবেই ছায়ার মতো একে অপরের পাশে দাঁড়িয়ে থাকব।",
      focal: "52% 38%",
      category: "wedding",
      featured: false,
    },
    {
      image: "asset/IMG-20260703-WA0307.webp",
      caption: "প্রাপ্তির অমলিন হাসি",
      date: "৩ জুলাই, ২০২৬",
      note: "তোমাকে নিজের করে পাওয়ার আনন্দ সেদিন আমার মুখের হাসিতেই উপচে পড়ছিল।",
      focal: "52% 38%",
      category: "wedding",
      featured: false,
    },
    {
      image: "asset/IMG-20260703-WA0311.webp",
      caption: "পরিণয়ের স্মৃতিচিহ্ন",
      date: "৩ জুলাই, ২০২৬",
      note: "দুটি মানুষ ও দুটি পরিবারের ভালোবাসায় গাঁথা আমাদের জীবনের শ্রেষ্ঠ দিনটির এক ফ্রেম।",
      focal: "52% 38%",
      category: "wedding",
      featured: false,
    },
    {
      image: "asset/IMG-20260703-WA0313.webp",
      caption: "নীরব কথোপকথন",
      date: "৩ জুলাই, ২০২৬",
      note: "মুখে কিছু না বললেও চোখের ভাষায় সেদিন আমরা হাজারো প্রতিশ্রুতি বিনিময় করেছিলাম।",
      focal: "52% 38%",
      category: "wedding",
      featured: false,
    },
    {
      image: "asset/IMG-20260703-WA0317.webp",
      caption: "আজীবনের অঙ্গীকার",
      date: "৩ জুলাই, ২০২৬",
      note: "সুখে-দুঃখে, রোদে-বৃষ্টিতে—এই হাত কখনোই ছেড়ে না যাওয়ার চিরন্তন ওয়াদা।",
      focal: "52% 38%",
      category: "wedding",
      featured: false,
    },
    {
      image: "asset/IMG_20260926_150139_1.webp",
      caption: "আমাদের গল্পমুখর দুপুর",
      date: "২৬ সেপ্টেম্বর, ২০২৬",
      note: "অফুরন্ত গল্প আর তোমার মিষ্টি উপস্থিতিতে সময় যে কখন পেরিয়ে যায় টেরই পাই না।",
      focal: "50% 42%",
      category: "dates",
      featured: false,
    },
    {
      image: "asset/IMG_20260926_150159.webp",
      caption: "হৃদয়ের সবচেয়ে কাছে",
      date: "২৬ সেপ্টেম্বর, ২০২৬",
      note: "পৃথিবীর যে প্রান্তেই থাকি না কেন, তোমার হাতের এই বন্ধনই আমার আসল ঠিকানা।",
      focal: "50% 46%",
      category: "dates",
      featured: false,
    },
  ],
};

/* ==========================================================================
   Core Helpers & Bengali Number / Date Utilities
   ========================================================================== */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasGSAP = typeof window.gsap !== "undefined";
const CONFETTI_COLORS = ["#BE123C", "#C59B27", "#F43F5E", "#FBCFE8", "#FFFFFF", "#E5C158"];

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
const BN_MONTHS = [
  "জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন",
  "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর",
];

function toBnDigits(input) {
  return String(input).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

function formatBnDate(date) {
  return `${toBnDigits(date.getDate())} ${BN_MONTHS[date.getMonth()]}, ${toBnDigits(date.getFullYear())}`;
}

if (hasGSAP && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
}

document.addEventListener("DOMContentLoaded", () => {
  applyPersonalDetails();
  prepareAllTextSplits();
  initDualCounters();
  initLoveDeck();
  renderGallery();
  initLightbox();
  initCake();
  initLetter();
  initPetals();
  initMusic();
  initChapterNav();
  initStoryTimeline();
  initScrollAnimations();
  initPreloader();

  const burstBtn = $("#love-burst");
  if (burstBtn) burstBtn.addEventListener("click", () => celebrate("hearts"));
});

/* --------------------------------------------------------------------------
   1. Personal Details
   -------------------------------------------------------------------------- */
function applyPersonalDetails() {
  $$("[data-her-name]").forEach((el) => (el.textContent = CONFIG.herName));
  $$("[data-your-name]").forEach((el) => (el.textContent = CONFIG.yourName));

  const firstEl = $(".hero-name-first");
  const lastEl = $(".hero-name-last");
  if (firstEl && CONFIG.herFirstLine) firstEl.textContent = CONFIG.herFirstLine;
  if (lastEl && CONFIG.herSecondLine) lastEl.textContent = CONFIG.herSecondLine;

  const heroHeading = $("#hero-name");
  if (heroHeading) heroHeading.setAttribute("aria-label", CONFIG.herName);
  document.title = `শুভ জন্মদিন, ${CONFIG.herName} 💝 — আমাদের গল্পের বই`;
}

/* --------------------------------------------------------------------------
   2. Lightweight Masked Word Splitter (Preserves nested <em> tags & Bangla Matra)
   -------------------------------------------------------------------------- */
function splitElementIntoWords(el) {
  if (!el || el.dataset.splitReady === "true") return;
  const plainText = el.textContent.replace(/\s+/g, " ").trim();
  if (!plainText) return;

  el.setAttribute("aria-label", plainText);
  el.dataset.splitReady = "true";

  const transformNode = (node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const frag = document.createDocumentFragment();
      const parts = node.textContent.split(/(\s+)/);
      parts.forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
        } else {
          const mask = document.createElement("span");
          mask.className = "word-mask";
          mask.setAttribute("aria-hidden", "true");
          const inner = document.createElement("span");
          inner.className = "word-inner";
          inner.textContent = part;
          mask.appendChild(inner);
          frag.appendChild(mask);
        }
      });
      return frag;
    }

    if (node.nodeType === Node.ELEMENT_NODE) {
      const clone = node.cloneNode(false);
      clone.setAttribute("aria-hidden", "true");
      Array.from(node.childNodes).forEach((child) => {
        clone.appendChild(transformNode(child));
      });
      return clone;
    }

    return node.cloneNode(true);
  };

  const nextChildren = Array.from(el.childNodes).map(transformNode);
  el.innerHTML = "";
  nextChildren.forEach((n) => el.appendChild(n));
}

function prepareAllTextSplits() {
  if (reduceMotion) return;
  $$("[data-hero-split]").forEach(splitElementIntoWords);
  $$('[data-split="words"]').forEach(splitElementIntoWords);
}

/* --------------------------------------------------------------------------
   3. Pre-loader & Editorial Arch Hero Reveal
   -------------------------------------------------------------------------- */
function initPreloader() {
  const preloader = $("#preloader");
  const heart = $("#open-heart");
  let opened = false;

  if (hasGSAP && !reduceMotion) {
    gsap.set(".hero-arch-wrap", { opacity: 0, y: 24, scale: 0.95 });
    gsap.set("#hero-name .word-inner", { yPercent: 118, opacity: 0 });
    gsap.set(".hero-rule", { scaleX: 0, opacity: 0 });
    gsap.set([".hero-eyebrow", ".hero-prologue", ".hero-note", ".hero-dates", ".scroll-indicator"], {
      opacity: 0,
      y: 16,
    });
  }

  const open = () => {
    if (opened) return;
    opened = true;
    startMusic();

    if (!hasGSAP || reduceMotion) {
      preloader.remove();
      document.body.classList.remove("is-locked");
      document.documentElement.classList.add("snap-css-only");
      $("#chapter-nav").classList.add("is-visible");
      const snapDots = $("#snap-dots");
      if (snapDots) snapDots.classList.add("is-visible");
      showMusicToggle();
      return;
    }

    gsap.timeline()
      .to(heart, { scale: 1.12, duration: 0.24, ease: "power2.out" })
      .to(["#preloader .eyebrow", ".preloader-text"], {
        opacity: 0,
        y: 10,
        duration: 0.36,
        ease: "power2.in",
      }, "<")
      .to(heart, { scale: 8, opacity: 0, duration: 0.85, ease: "power3.in" })
      .to(preloader, { opacity: 0, duration: 0.65, ease: "power2.out" }, "-=0.35")
      .add(() => {
        document.body.classList.remove("is-locked");
        $("#chapter-nav").classList.add("is-visible");
        const snapDots = $("#snap-dots");
        if (snapDots) snapDots.classList.add("is-visible");
        ScrollTrigger.refresh();
        playHeroIntro();
        showMusicToggle();
      }, "-=0.5")
      .add(() => preloader.remove());
  };

  heart.addEventListener("click", open);
}

function playHeroIntro() {
  if (!hasGSAP || reduceMotion) return;

  gsap.timeline({ defaults: { ease: "power3.out" } })
    .to(".hero-arch-wrap", { opacity: 1, y: 0, scale: 1, duration: 1.05 })
    .to(".hero-eyebrow", { opacity: 1, y: 0, duration: 0.8 }, "-=0.75")
    .to(
      "#hero-name .word-inner",
      {
        yPercent: 0,
        opacity: 1,
        duration: 1.05,
        stagger: 0.14,
        ease: "power4.out",
      },
      "-=0.55"
    )
    .to(".hero-rule", { scaleX: 1, opacity: 1, duration: 0.85, ease: "power3.inOut" }, "-=0.65")
    .to(".hero-prologue", { opacity: 1, y: 0, duration: 0.85 }, "-=0.55")
    .to(".hero-note", { opacity: 1, y: 0, duration: 0.85 }, "-=0.6")
    .to(".hero-dates", { opacity: 1, y: 0, duration: 0.75 }, "-=0.6")
    .to(".scroll-indicator", { opacity: 1, y: 0, duration: 0.75 }, "-=0.45")
    .add(() => celebrate("soft"), 1.0);
}

/* --------------------------------------------------------------------------
   4. Floating Chapter Nav & Reading Progress Ribbon
   -------------------------------------------------------------------------- */
function initChapterNav() {
  const progressEl = $("#scroll-progress");
  const pills = $$(".chapter-pill");
  const dots = $$(".snap-dot");
  const sections = $$("[data-chapter-section]");

  const setActive = (key) => {
    pills.forEach((p) => {
      const match = p.dataset.chapter === key;
      p.classList.toggle("is-active", match);
    });
    dots.forEach((d) => {
      const match = d.dataset.chapter === key;
      d.classList.toggle("is-active", match);
    });
  };

  if (hasGSAP && window.ScrollTrigger) {
    gsap.to(progressEl, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.2,
      },
    });

    sections.forEach((sec) => {
      const key = sec.dataset.chapterSection;
      ScrollTrigger.create({
        trigger: sec,
        start: "top 48%",
        end: "bottom 48%",
        onEnter: () => setActive(key),
        onEnterBack: () => setActive(key),
      });
    });
  }
}

/* --------------------------------------------------------------------------
   5. Modern Scrollytelling Chapter 1 (#story) — Thread Orb, Scrubbed Cards & Word Illumination
   -------------------------------------------------------------------------- */
function splitScrollLitWords(el) {
  if (!el || el.dataset.litReady === "true") return [];
  const plain = el.textContent.replace(/\s+/g, " ").trim();
  if (!plain) return [];
  el.setAttribute("aria-label", plain);
  el.dataset.litReady = "true";

  const frag = document.createDocumentFragment();
  el.textContent.split(/(\s+)/).forEach((part) => {
    if (!part) return;
    if (/^\s+$/.test(part)) {
      frag.appendChild(document.createTextNode(part));
    } else {
      const span = document.createElement("span");
      span.className = "lit-word";
      span.setAttribute("aria-hidden", "true");
      span.textContent = part;
      frag.appendChild(span);
    }
  });
  el.innerHTML = "";
  el.appendChild(frag);
  return $$(".lit-word", el);
}

function initStoryTimeline() {
  // Interactive Lightbox triggers on Triptych, Vignette & Curated Memory cards inside Chapter 1
  $$("[data-open-memory]").forEach((el) => {
    const idx = Number(el.dataset.openMemory);
    if (Number.isNaN(idx)) return;
    el.addEventListener("click", () => openLightboxForMemory(idx));
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightboxForMemory(idx);
      }
    });
  });

  const openAllBtn = $("#open-all-memories");
  if (openAllBtn) {
    openAllBtn.addEventListener("click", () => {
      currentVisibleIndices = CONFIG.memories.map((_, idx) => idx);
      openLightboxForMemory(0);
    });
  }

  // Prepare scroll-illuminated quotes (fallback to full opacity if reduced motion / no GSAP)
  const litQuotes = $$("[data-scroll-lit]");
  if (!hasGSAP || !window.ScrollTrigger || reduceMotion) {
    litQuotes.forEach((q) => (q.style.opacity = "1"));
    return;
  }

  const timeline = $("#story-timeline");
  const track = $(".story-thread-track", timeline);
  const threadFill = $("#story-thread-fill");
  const threadOrb = $("#story-thread-orb");
  const nodes = $$(".story-node", timeline);
  const acts = $$("[data-story-act]", timeline);
  const chips = $$("[data-act-chip]");
  const cinema = {
    imageA: $("#story-cinema-image-a"),
    imageB: $("#story-cinema-image-b"),
    kicker: $("#story-cinema-kicker"),
    title: $("#story-cinema-title"),
    date: $("#story-cinema-date"),
    index: $(".story-cinema-index"),
  };
  const cinemaScenes = {
    "act-met": {
      image: "asset/ChatGPT-Image-Jul-10-2026-06_43_19-PM.webp",
      alt: "আমাদের গল্পের শুরুর স্মৃতি",
      kicker: "অধ্যায় ০১ · প্রথম দেখা",
      title: "একটি গল্পের শুরু",
      date: "৪ সেপ্টেম্বর, ২০২৫",
      index: "০১ — ০৩",
    },
    "act-married": {
      image: "asset/IMG-20260703-WA0001.webp",
      alt: "বিয়ের দিনে লাল ঘোমটার আড়ালে",
      kicker: "অধ্যায় ০২ · শুভ পরিণয়",
      title: "সেদিন থেকে আমরা",
      date: "৩ জুলাই, ২০২৬",
      index: "০২ — ০৩",
    },
    "act-moments": {
      image: "asset/IMG_20261024_171223.webp",
      alt: "নদীর তীরে একসাথে কাটানো বিকেল",
      kicker: "অধ্যায় ০৩ · প্রিয় প্রহর",
      title: "ছোট ছোট সুখের দিন",
      date: "২৪ অক্টোবর, ২০২৬",
      index: "০৩ — ০৩",
    },
  };

  let cinemaShowingA = true;
  let cinemaTimeline = null;
  const showCinemaScene = (key) => {
    const scene = cinemaScenes[key];
    if (!scene || !cinema.imageA || !cinema.imageB) return;
    const incoming = cinemaShowingA ? cinema.imageB : cinema.imageA;
    const outgoing = cinemaShowingA ? cinema.imageA : cinema.imageB;
    incoming.src = scene.image;
    incoming.alt = scene.alt;
    if (cinemaTimeline) cinemaTimeline.kill();
    if (hasGSAP) gsap.killTweensOf([incoming, outgoing]);
    [cinema.kicker, cinema.title, cinema.date, cinema.index].forEach((el) => {
      if (el) el.classList.add("is-changing");
    });

    if (hasGSAP && !reduceMotion) {
      gsap.set(incoming, { opacity: 0, scale: 1.07 });
      cinemaTimeline = gsap.timeline({
        onComplete: () => {
          outgoing.classList.remove("is-current");
          incoming.classList.add("is-current");
        },
      })
        .to(outgoing, { opacity: 0, scale: 0.99, duration: 0.55, ease: "power2.inOut" }, 0)
        .to(incoming, { opacity: 1, scale: 1, duration: 0.9, ease: "power3.out" }, 0.08);
      cinemaShowingA = !cinemaShowingA;
    } else {
      outgoing.classList.remove("is-current");
      incoming.classList.add("is-current");
      cinemaShowingA = !cinemaShowingA;
    }

    if (cinema.kicker) cinema.kicker.textContent = scene.kicker;
    if (cinema.title) cinema.title.textContent = scene.title;
    if (cinema.date) cinema.date.textContent = scene.date;
    if (cinema.index) cinema.index.textContent = scene.index;
    [cinema.kicker, cinema.title, cinema.date, cinema.index].forEach((el) => {
      if (el) requestAnimationFrame(() => el.classList.remove("is-changing"));
    });
  };

  // A. Golden Destiny Thread + Traveling Glowing Spark Orb (synchronized scrub)
  if (timeline && track && threadFill) {
    const threadTl = gsap.timeline({
      scrollTrigger: {
        trigger: timeline,
        start: "top 64%",
        end: "bottom 68%",
        scrub: 0.45,
        invalidateOnRefresh: true,
      },
    });
    threadTl.fromTo(threadFill, { scaleY: 0 }, { scaleY: 1, ease: "none" }, 0);
    if (threadOrb) {
      threadTl.fromTo(
        threadOrb,
        { y: 0 },
        { y: () => track.offsetHeight, ease: "none" },
        0
      );
    }
  }

  // B. Light up numbered milestone nodes (০১, ০২, ০৩) as the spark passes them
  nodes.forEach((node) => {
    ScrollTrigger.create({
      trigger: node,
      start: "top 66%",
      onEnter: () => node.classList.add("is-lit"),
      onLeaveBack: () => node.classList.remove("is-lit"),
    });
  });

  // C. Episode Switcher Chips + Active Bento Card Focus + Scrubbed 3D Depth Entrance
  const setActChip = (actKey) => {
    chips.forEach((c) => c.classList.toggle("is-current", c.dataset.actChip === actKey));
  };

  acts.forEach((act) => {
    const key = act.dataset.storyAct;
    ScrollTrigger.create({
      trigger: act,
      start: "top 62%",
      end: "bottom 42%",
      onEnter: () => {
        act.classList.add("is-in-focus");
        setActChip(key);
        showCinemaScene(key);
      },
      onEnterBack: () => {
        act.classList.add("is-in-focus");
        setActChip(key);
        showCinemaScene(key);
      },
      onLeave: () => act.classList.remove("is-in-focus"),
      onLeaveBack: () => act.classList.remove("is-in-focus"),
    });

    // Chapter one reads as one continuous scene: each story panel enters
    // from the right as the reader scrolls through the same section.
    const panels = $$(".story-card--modern, .story-side-quote--modern", act);
    panels.forEach((panel, idx) => {
      gsap.fromTo(
        panel,
        { opacity: 0, x: 110, y: 18 },
        {
          opacity: 1,
          x: 0,
          y: 0,
          ease: "power2.out",
          force3D: true,
          scrollTrigger: {
            trigger: act,
            start: idx === 0 ? "top 78%" : "top 55%",
            end: idx === 0 ? "top 38%" : "bottom 58%",
            scrub: 0.55,
          },
        }
      );
    });

    // The wedding triptych joins the same right-to-left chapter reveal.
    const photos = $(".triptych", act);
    if (photos) gsap.fromTo(photos, { opacity: 0, x: 110 }, {
      opacity: 1, x: 0, ease: "power2.out", force3D: true,
      scrollTrigger: {
        trigger: act,
        start: "top 62%",
        end: "bottom 58%",
        scrub: 0.55,
      },
    });
  });

  // D. Scroll-Illuminated Diary Quotes (Word-by-Word Progressive Ink Reveal)
  litQuotes.forEach((quoteEl) => {
    const words = splitScrollLitWords(quoteEl);
    if (!words.length) return;
    gsap.fromTo(
      words,
      { opacity: 0.2 },
      {
        opacity: 1,
        stagger: 0.08,
        ease: "none",
        scrollTrigger: {
          trigger: quoteEl,
          start: "top 86%",
          end: "top 44%",
          scrub: 0.45,
        },
      }
    );
  });

  // E. Rotating Celestial Destiny Rings in Act 1
  const rings = $(".destiny-rings");
  if (rings) {
    gsap.fromTo(
      rings,
      { rotation: 0 },
      {
        rotation: 140,
        ease: "none",
        scrollTrigger: {
          trigger: "#act-met",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      }
    );
  }

  // F. Scroll-Scrubbed 3D Bridal Photo Triptych Fan-Out in Act 2
  const triptych = $("#bridal-triptych");
  if (triptych) {
    const leftCard = $(".triptych-left", triptych);
    const centerCard = $(".triptych-center", triptych);
    const rightCard = $(".triptych-right", triptych);

    const spread = () => (window.innerWidth < 480 ? 58 : 84);

    gsap.timeline({
      scrollTrigger: {
        trigger: triptych,
        start: "top 90%",
        end: "top 38%",
        scrub: 0.65,
        invalidateOnRefresh: true,
      },
    })
      .fromTo(
        centerCard,
        { y: 26, scale: 0.92, opacity: 0.5 },
        { y: -10, scale: 1.05, opacity: 1, ease: "power2.out" },
        0
      )
      .fromTo(
        leftCard,
        { x: 0, y: 24, rotate: 0, scale: 0.9, opacity: 0.35 },
        { x: () => -spread(), y: 10, rotate: -12, scale: 1, opacity: 1, ease: "power2.out" },
        0.05
      )
      .fromTo(
        rightCard,
        { x: 0, y: 24, rotate: 0, scale: 0.9, opacity: 0.35 },
        { x: () => spread(), y: 10, rotate: 12, scale: 1, opacity: 1, ease: "power2.out" },
        0.08
      );
  }

  // G. Cinema Window-Parallax on Act 3 Newlywed Scene Photos
  $$(".vignette-parallax-img").forEach((img) => {
    gsap.fromTo(
      img,
      { yPercent: -8 },
      {
        yPercent: 8,
        ease: "none",
        force3D: true,
        scrollTrigger: {
          trigger: img.closest(".vignette-card") || img,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
        },
      }
    );
  });
}

/* --------------------------------------------------------------------------
   6. Dual Live Milestone Counters (Bangla Numerals)
   -------------------------------------------------------------------------- */
function parseLocalDate(isoStr) {
  const [y, m, d] = isoStr.split("-").map(Number);
  return new Date(y, m - 1, d, 0, 0, 0, 0);
}

function formatCalendarSpanBn(start, now, suffix) {
  if (now < start) return "";
  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();

  if (days < 0) {
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonth.getDate();
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }

  const parts = [];
  if (years > 0) parts.push(`${toBnDigits(years)} বছর`);
  if (months > 0) parts.push(`${toBnDigits(months)} মাস`);
  if (days > 0 || parts.length === 0) parts.push(`${toBnDigits(days)} দিন`);

  const joined =
    parts.length > 1
      ? `${parts.slice(0, -1).join(", ")} ও ${parts[parts.length - 1]}`
      : parts[0];
  return `${joined} ${suffix}`;
}

function initDualCounters() {
  const metStart = parseLocalDate(CONFIG.milestones.firstMet);
  const marriedStart = parseLocalDate(CONFIG.milestones.married);

  const metLabel = $("#met-date-label");
  const marriedLabel = $("#married-date-label");
  if (metLabel) metLabel.textContent = formatBnDate(metStart);
  if (marriedLabel) marriedLabel.textContent = formatBnDate(marriedStart);

  const bindings = [
    {
      start: metStart,
      suffix: "ধরে তোমাকে চেনা ও ভালোবাসার প্রহর",
      summaryEl: $("#met-summary"),
      daysEl: $("#met-days"),
      hoursEl: $("#met-hours"),
      minsEl: $("#met-minutes"),
      secsEl: $("#met-seconds"),
    },
    {
      start: marriedStart,
      suffix: "ধরে স্বামী-স্ত্রী হিসেবে একসাথে পথচলা",
      summaryEl: $("#married-summary"),
      daysEl: $("#married-days"),
      hoursEl: $("#married-hours"),
      minsEl: $("#married-minutes"),
      secsEl: $("#married-seconds"),
    },
  ];

  const padBn = (n) => toBnDigits(String(n).padStart(2, "0"));
  const setTxt = (el, val) => {
    if (el && el.textContent !== val) el.textContent = val;
  };

  const tick = () => {
    const now = new Date();
    for (const b of bindings) {
      const diff = Math.max(0, now - b.start);
      const totalDays = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);

      setTxt(b.daysEl, toBnDigits(totalDays.toLocaleString("en-IN")));
      setTxt(b.hoursEl, padBn(hours));
      setTxt(b.minsEl, padBn(mins));
      setTxt(b.secsEl, padBn(secs));
      setTxt(b.summaryEl, formatCalendarSpanBn(b.start, now, b.suffix));
    }
  };

  tick();
  setTimeout(() => {
    tick();
    setInterval(tick, 1000);
  }, 1000 - (Date.now() % 1000));
}

/* --------------------------------------------------------------------------
   7. Interactive Stacked Love-Note Deck (“তুমি আমার কাছে কী?”)
   -------------------------------------------------------------------------- */
function initLoveDeck() {
  const stage = $("#love-deck");
  const nextBtn = $("#next-note-btn");
  if (!stage || !CONFIG.loveNotes || !CONFIG.loveNotes.length) return;

  const notes = CONFIG.loveNotes;
  const totalBn = toBnDigits(notes.length);
  let activeIndex = 0;
  let animating = false;

  const cards = notes.map((text, idx) => {
    const card = document.createElement("article");
    card.className = "love-note-card";
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", idx === 0 ? "0" : "-1");
    card.innerHTML = `
      <span class="love-note-num">✦ মনের কথা ${toBnDigits(idx + 1)} / ${totalBn} ✦</span>
      <p class="love-note-text">“${text}”</p>
      <span class="love-note-hint">পরের কথাটি দেখতে ছুঁয়ে দাও ↻</span>
    `;
    stage.appendChild(card);
    return card;
  });

  const layoutStack = (animate = false) => {
    const count = cards.length;
    cards.forEach((card, i) => {
      const offset = (i - activeIndex + count) % count;
      card.setAttribute("tabindex", offset === 0 ? "0" : "-1");

      if (offset <= 2) {
        const props = {
          zIndex: 10 - offset,
          y: offset * 11,
          scale: 1 - offset * 0.045,
          rotation: offset === 1 ? -1.4 : offset === 2 ? 1.4 : 0,
          opacity: 1 - offset * 0.16,
          x: 0,
          pointerEvents: offset === 0 ? "auto" : "none",
        };
        if (animate && hasGSAP && !reduceMotion) {
          gsap.to(card, { ...props, duration: 0.55, ease: "power3.out" });
        } else if (hasGSAP) {
          gsap.set(card, props);
        } else {
          Object.assign(card.style, {
            zIndex: String(props.zIndex),
            opacity: String(props.opacity),
            transform: `translateY(${props.y}px) scale(${props.scale})`,
          });
        }
      } else {
        const hiddenProps = {
          zIndex: 1,
          y: 26,
          scale: 0.88,
          rotation: 0,
          opacity: 0,
          x: 0,
          pointerEvents: "none",
        };
        if (hasGSAP) gsap.set(card, hiddenProps);
        else card.style.opacity = "0";
      }
    });
  };

  const advance = () => {
    if (animating) return;
    const currentCard = cards[activeIndex];
    activeIndex = (activeIndex + 1) % cards.length;

    if (!hasGSAP || reduceMotion) {
      layoutStack(false);
      return;
    }

    animating = true;
    gsap.to(currentCard, {
      x: 110,
      y: -14,
      rotation: 9,
      opacity: 0,
      duration: 0.42,
      ease: "power2.in",
      onComplete: () => {
        animating = false;
        layoutStack(true);
      },
    });
    // Promote underlying cards immediately for tactile responsiveness
    cards.forEach((c, idx) => {
      if (c === currentCard) return;
      const offset = (idx - activeIndex + cards.length) % cards.length;
      if (offset <= 2) {
        gsap.to(c, {
          zIndex: 10 - offset,
          y: offset * 11,
          scale: 1 - offset * 0.045,
          rotation: offset === 1 ? -1.4 : offset === 2 ? 1.4 : 0,
          opacity: 1 - offset * 0.16,
          pointerEvents: offset === 0 ? "auto" : "none",
          duration: 0.52,
          ease: "power3.out",
        });
      }
    });
  };

  cards.forEach((card) => {
    card.addEventListener("click", advance);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        advance();
      }
    });
  });

  if (nextBtn) nextBtn.addEventListener("click", advance);
  layoutStack(false);
}

/* --------------------------------------------------------------------------
   8. Polaroid Gallery + Category Filters + Fullscreen Lightbox
   -------------------------------------------------------------------------- */
let currentVisibleIndices = [];
let activeLightboxPos = 0;

function placeholderImage(i) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500">
    <rect width="400" height="500" fill="#FDF0F3"/>
    <text x="200" y="255" text-anchor="middle" font-family="serif" font-size="18" fill="#BE123C" opacity=".6">স্মৃতি #${toBnDigits(i + 1)}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function createPolaroidCard(m, i, tilts) {
  const wrap = document.createElement("div");
  wrap.className = `polaroid-wrap${m.featured === false ? " hidden" : ""}`;
  wrap.dataset.index = String(i);
  wrap.dataset.category = m.category || "all";
  wrap.dataset.featured = String(m.featured !== false);

  wrap.innerHTML = `
    <div class="polaroid" role="button" tabindex="0" aria-pressed="false"
         aria-label="${m.caption} (${m.date}) — উল্টে দেখতে ছুঁয়ে দাও" style="--tilt:${tilts[i % tilts.length]}">
      <div class="flip-inner">
        <div class="flip-face flip-front">
          <div class="photo">
            <img alt="${m.caption} — ${m.date}" width="800" height="1000" loading="lazy" decoding="async"
                 style="object-position:${m.focal || "50% 42%"}" />
            <button type="button" class="zoom-btn" aria-label="পুরো ছবিটি বড় করে দেখো" title="পূর্ণ ছবি দেখো">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="15 3 21 3 21 9"></polyline>
                <polyline points="9 21 3 21 3 15"></polyline>
                <line x1="21" y1="3" x2="14" y2="10"></line>
                <line x1="3" y1="21" x2="10" y2="14"></line>
              </svg>
            </button>
          </div>
          <div class="meta">
            <p class="caption">${m.caption}</p>
            <p class="subdate">${m.date}</p>
          </div>
        </div>
        <div class="flip-face flip-back">
          <span class="back-ornament" aria-hidden="true">✦</span>
          <p class="back-date">${m.date}</p>
          <p class="back-title">${m.caption}</p>
          <p class="back-note">“${m.note}”</p>
          <span class="back-hint">ছবিতে ফিরতে আবার ছুঁয়ে দাও</span>
        </div>
      </div>
    </div>`;

  const img = $("img", wrap);
  img.addEventListener("error", () => (img.src = placeholderImage(i)), { once: true });
  img.src = m.image;

  const card = $(".polaroid", wrap);
  const flip = () => {
    const flipped = card.classList.toggle("is-flipped");
    card.setAttribute("aria-pressed", String(flipped));
  };
  card.addEventListener("click", flip);
  card.addEventListener("keydown", (e) => {
    if (e.target.closest(".zoom-btn")) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      flip();
    }
  });

  const zoomBtn = $(".zoom-btn", wrap);
  zoomBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openLightboxForMemory(i);
  });

  return wrap;
}

function updateVisibleIndices() {
  currentVisibleIndices = $$("#gallery .polaroid-wrap:not(.hidden)").map((el) =>
    Number(el.dataset.index)
  );
}

function renderGallery() {
  const gallery = $("#gallery");
  if (!gallery) {
    currentVisibleIndices = CONFIG.memories.map((_, idx) => idx);
    return;
  }
  const filterTabs = $$("#gallery-filters .filter-tab");
  const tilts = ["-1.4deg", "1.1deg", "-0.8deg", "1.3deg", "-1.1deg", "0.9deg"];

  CONFIG.memories.forEach((m, i) => {
    gallery.appendChild(createPolaroidCard(m, i, tilts));
  });

  // Set exact Bengali counts on filter tabs
  const counts = {
    featured: CONFIG.memories.filter((m) => m.featured !== false).length,
    all: CONFIG.memories.length,
    wedding: CONFIG.memories.filter((m) => m.category === "wedding").length,
    dates: CONFIG.memories.filter((m) => m.category === "dates").length,
  };
  const labels = {
    featured: `সেরা মুহূর্ত (${toBnDigits(counts.featured)})`,
    all: `সব স্মৃতি (${toBnDigits(counts.all)})`,
    wedding: `বিয়ের দিন (${toBnDigits(counts.wedding)})`,
    dates: `আমাদের ঘোরাঘুরি (${toBnDigits(counts.dates)})`,
  };
  filterTabs.forEach((tab) => {
    const key = tab.dataset.filter;
    if (labels[key]) tab.textContent = labels[key];
  });

  updateVisibleIndices();

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.filter;
      filterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });

      const cards = $$(".polaroid-wrap", gallery);
      const shown = [];
      cards.forEach((wrap) => {
        $(".polaroid", wrap).classList.remove("is-flipped");
        const match =
          filter === "all" ||
          (filter === "featured" && wrap.dataset.featured === "true") ||
          wrap.dataset.category === filter;
        wrap.classList.toggle("hidden", !match);
        if (match) shown.push(wrap);
      });

      updateVisibleIndices();

      if (hasGSAP && !reduceMotion) {
        gsap.fromTo(
          shown,
          { opacity: 0, y: 26 },
          { opacity: 1, y: 0, duration: 0.65, stagger: 0.06, ease: "power3.out", overwrite: "auto" }
        );
        ScrollTrigger.refresh();
      }
    });
  });
}

function openLightboxForMemory(memIdx) {
  const modal = $("#lightbox");
  if (!modal) return;
  if (!currentVisibleIndices.includes(memIdx)) {
    currentVisibleIndices = CONFIG.memories.map((_, idx) => idx);
  }
  activeLightboxPos = Math.max(0, currentVisibleIndices.indexOf(memIdx));
  renderLightboxSlide();
  modal.classList.remove("hidden");
  document.body.classList.add("lightbox-open");

  if (hasGSAP && !reduceMotion) {
    gsap.fromTo(".lightbox-panel", { opacity: 0, scale: 0.94, y: 14 }, { opacity: 1, scale: 1, y: 0, duration: 0.35, ease: "power3.out" });
  }
}

function renderLightboxSlide() {
  const memIdx = currentVisibleIndices[activeLightboxPos] ?? 0;
  const m = CONFIG.memories[memIdx];
  if (!m) return;

  const img = $("#lightbox-img");
  img.src = m.image;
  img.alt = `${m.caption} — ${m.date}`;
  $("#lightbox-date").textContent = m.date;
  $("#lightbox-title").textContent = m.caption;
  $("#lightbox-note").textContent = `“${m.note}”`;
  $("#lightbox-counter").textContent = `${toBnDigits(activeLightboxPos + 1)} / ${toBnDigits(currentVisibleIndices.length)}`;
}

function initLightbox() {
  const modal = $("#lightbox");
  const closeBtn = $("#lightbox-close");
  const prevBtn = $("#lightbox-prev");
  const nextBtn = $("#lightbox-next");
  if (!modal) return;

  const close = () => {
    modal.classList.add("hidden");
    document.body.classList.remove("lightbox-open");
  };

  const step = (dir) => {
    if (!currentVisibleIndices.length) return;
    activeLightboxPos =
      (activeLightboxPos + dir + currentVisibleIndices.length) % currentVisibleIndices.length;
    renderLightboxSlide();
  };

  closeBtn.addEventListener("click", close);
  prevBtn.addEventListener("click", () => step(-1));
  nextBtn.addEventListener("click", () => step(1));

  modal.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });

  document.addEventListener("keydown", (e) => {
    if (modal.classList.contains("hidden")) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "ArrowRight") step(1);
  });
}

/* --------------------------------------------------------------------------
   9. Background Music & Floating Toggle
   -------------------------------------------------------------------------- */
const audio = () => $("#bg-music");
let resumeOnVisible = false;

function initMusic() {
  const a = audio();
  const btn = $("#music-toggle");
  a.src = CONFIG.music;

  a.addEventListener("error", () => {
    btn.title = `ব্যাকগ্রাউন্ড মিউজিকের জন্য প্রজেক্ট ফোল্ডারে "${CONFIG.music}" রাখুন`;
  });

  btn.addEventListener("click", () => {
    if (a.paused) startMusic(1);
    else {
      a.pause();
      setPlaying(false);
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && !a.paused) {
      a.pause();
      resumeOnVisible = true;
    } else if (!document.hidden && resumeOnVisible) {
      resumeOnVisible = false;
      a.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  });
}

function startMusic(fade = 2.8) {
  const a = audio();
  a.volume = 0;
  const p = a.play();
  if (!p) return;
  p.then(() => {
    setPlaying(true);
    if (hasGSAP) gsap.to(a, { volume: CONFIG.musicVolume, duration: fade, ease: "sine.out" });
    else a.volume = CONFIG.musicVolume;
  }).catch(() => setPlaying(false));
}

function setPlaying(isPlaying) {
  const btn = $("#music-toggle");
  btn.classList.toggle("is-playing", isPlaying);
  btn.setAttribute("aria-pressed", String(isPlaying));
  btn.setAttribute("aria-label", isPlaying ? "মিউজিক বন্ধ করো" : "মিউজিক চালু করো");
}

function showMusicToggle() {
  const btn = $("#music-toggle");
  if (hasGSAP && !reduceMotion) {
    gsap.fromTo(
      btn,
      { autoAlpha: 0, y: 18, scale: 0.85 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 0.65, delay: 0.5, ease: "back.out(1.7)", clearProps: "transform" }
    );
  } else {
    btn.style.opacity = "1";
    btn.style.visibility = "visible";
  }
}

/* --------------------------------------------------------------------------
   10. Confetti Celebration Effects
   -------------------------------------------------------------------------- */
let heartShape = null;
function getHeartShape() {
  if (heartShape !== null) return heartShape;
  try {
    heartShape = confetti.shapeFromPath({
      path: "M167 72c19,-38 37,-56 75,-56 42,0 76,33 76,75 0,76 -76,151 -151,227 -76,-76 -151,-151 -151,-227 0,-42 33,-75 75,-75 38,0 57,18 76,56z",
    });
  } catch {
    heartShape = false;
  }
  return heartShape;
}

function celebrate(type = "big") {
  if (typeof window.confetti !== "function" || reduceMotion) return;
  const base = { colors: CONFETTI_COLORS, disableForReducedMotion: true, zIndex: 60 };
  const heart = getHeartShape();

  if (type === "soft") {
    confetti({ ...base, particleCount: 36, spread: 68, startVelocity: 26, scalar: 0.88, origin: { y: 0.45 }, ticks: 160 });
    return;
  }

  if (type === "hearts") {
    confetti({
      ...base,
      particleCount: 44,
      spread: 88,
      startVelocity: 36,
      scalar: heart ? 1.55 : 1,
      shapes: heart ? [heart] : ["circle"],
      colors: ["#BE123C", "#E11D48", "#F9A8D4"],
      origin: { y: 0.82 },
    });
    return;
  }

  confetti({ ...base, particleCount: 140, spread: 108, startVelocity: 46, origin: { y: 0.6 } });
  const end = Date.now() + 1800;
  (function frame() {
    confetti({ ...base, particleCount: 3, angle: 60, spread: 55, origin: { x: 0, y: 0.72 } });
    confetti({ ...base, particleCount: 3, angle: 120, spread: 55, origin: { x: 1, y: 0.72 } });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
  if (heart) {
    setTimeout(() => {
      confetti({
        ...base,
        particleCount: 28,
        spread: 115,
        startVelocity: 34,
        scalar: 1.7,
        shapes: [heart],
        colors: ["#BE123C", "#FB7185"],
        origin: { y: 0.55 },
      });
    }, 450);
  }
}

/* --------------------------------------------------------------------------
   11. Warm Candlelight Birthday Cake Climax
   -------------------------------------------------------------------------- */
function initCake() {
  const section = $("#cake");
  const cake = $("#cake-btn");
  const prompt = $("#cake-prompt");
  const wish = $("#wish-message");
  const flames = $$(".flame-wrap", cake);
  const defaultPrompt = prompt.textContent;
  let blown = false;

  $$(".flame", cake).forEach((f, i) => {
    f.style.animationDelay = `${-(i * 0.37) % 1.3}s`;
  });

  cake.addEventListener("click", () => {
    if (blown) return;
    blown = true;
    cake.classList.add("is-out");
    section.classList.add("is-wish-granted");
    cake.setAttribute("aria-label", "মোমবাতি নেভানো হয়েছে");
    if (navigator.vibrate) navigator.vibrate(40);

    if (!hasGSAP || reduceMotion) {
      flames.forEach((f) => (f.style.opacity = "0"));
      celebrate("big");
      wish.classList.remove("hidden");
      return;
    }

    const tl = gsap.timeline();
    tl.to(flames, {
      scaleY: 0,
      scaleX: 0.4,
      opacity: 0,
      transformOrigin: "50% 100%",
      duration: 0.35,
      stagger: 0.12,
      ease: "power2.in",
    });

    $$(".smoke", cake).forEach((group, i) => {
      tl.fromTo(
        group.children,
        { opacity: 0.72, x: 0, y: 0, scale: 0.6, transformOrigin: "50% 50%" },
        {
          opacity: 0,
          y: () => gsap.utils.random(-58, -36),
          x: () => gsap.utils.random(-14, 14),
          scale: () => gsap.utils.random(2, 3.1),
          duration: 1.75,
          stagger: 0.14,
          ease: "power1.out",
        },
        0.15 + i * 0.12
      );
    });

    tl.add(() => celebrate("big"), 0.42);
    tl.to(prompt, { opacity: 0, duration: 0.28 }, 0.38)
      .add(() => (prompt.textContent = "তোমার মনের প্রার্থনা আকাশে ডানা মেলেছে ✨"))
      .to(prompt, { opacity: 1, duration: 0.48 });

    tl.add(() => {
      wish.classList.remove("hidden");
      gsap.fromTo(wish, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" });
      ScrollTrigger.refresh();
    }, 0.95);
  });

  $("#relight-btn").addEventListener("click", () => {
    section.classList.remove("is-wish-granted");
    if (!hasGSAP || reduceMotion) {
      wish.classList.add("hidden");
      flames.forEach((f) => (f.style.opacity = "1"));
      prompt.textContent = defaultPrompt;
      cake.classList.remove("is-out");
      blown = false;
      return;
    }

    gsap.to(wish, {
      opacity: 0,
      y: 10,
      duration: 0.36,
      onComplete: () => {
        wish.classList.add("hidden");
        ScrollTrigger.refresh();
      },
    });
    gsap.to(flames, {
      scaleY: 1,
      scaleX: 1,
      opacity: 1,
      duration: 0.55,
      stagger: 0.12,
      ease: "back.out(2)",
      delay: 0.18,
    });
    prompt.textContent = defaultPrompt;
    cake.classList.remove("is-out");
    cake.setAttribute("aria-label", "মোমবাতিগুলো নিভিয়ে জন্মদিনের ইচ্ছে পূরণ করো");
    blown = false;
  });
}

/* --------------------------------------------------------------------------
   12. Interactive Love Letter (Digital Envelope + Bangla Typewriter)
   -------------------------------------------------------------------------- */
function initLetter() {
  const scene = $("#envelope-scene");
  const envelope = $("#envelope");
  const paper = $("#letter-paper");
  const typed = $("#letter-typed");
  const caret = $(".caret", paper);
  const sign = $("#letter-sign");
  const replay = $("#letter-replay");
  const hint = $("#letter-skip-hint");
  const fullText = CONFIG.letter.join("\n\n");
  let typer = null;
  let opening = false;

  $("#letter-greeting").textContent = CONFIG.letterGreeting || `প্রিয়তমা ${CONFIG.herName},`;
  $("#letter-signoff").textContent = CONFIG.letterSignOff;

  const finish = () => {
    caret.classList.add("is-done");
    hint.classList.add("hidden");
    replay.classList.remove("hidden");
    if (hasGSAP && !reduceMotion) {
      gsap.fromTo(sign, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" });
    } else {
      sign.style.opacity = "1";
    }
    if (hasGSAP) ScrollTrigger.refresh();
  };

  const showPaper = () => {
    scene.classList.add("hidden");
    paper.classList.remove("hidden");
    typed.textContent = "";
    caret.classList.remove("is-done");
    hint.classList.remove("hidden");
    replay.classList.add("hidden");
    sign.style.opacity = "0";

    if (hasGSAP && !reduceMotion) {
      ScrollTrigger.refresh();
      gsap.fromTo(
        paper,
        { opacity: 0, y: 34, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.85,
          ease: "power3.out",
          onComplete: () => (typer = typeWriter(typed, fullText, finish)),
        }
      );
    } else {
      typer = typeWriter(typed, fullText, finish);
    }
  };

  envelope.addEventListener("click", () => {
    if (opening) return;
    opening = true;
    if (!hasGSAP || reduceMotion) return showPaper();

    gsap.timeline({ onComplete: showPaper })
      .to(".env-seal", { scale: 0, opacity: 0, duration: 0.28, ease: "back.in(2)" })
      .to(".env-flap", { rotateX: 180, duration: 0.78, ease: "power2.inOut" })
      .set(".env-flap", { zIndex: 1 }, "-=0.38")
      .to(".env-letter", { yPercent: -62, duration: 0.88, ease: "power3.out" }, "-=0.1")
      .to(scene, { opacity: 0, y: -14, scale: 0.97, duration: 0.46, ease: "power2.in" }, "+=0.5");
  });

  paper.addEventListener("click", (e) => {
    if (e.target === replay) return;
    if (typer && !typer.done) typer.skip();
  });

  replay.addEventListener("click", () => {
    if (typer) typer.cancel();
    paper.classList.add("hidden");
    scene.classList.remove("hidden");
    opening = false;

    if (hasGSAP && !reduceMotion) {
      gsap.set(".env-flap", { rotateX: 0, zIndex: 4 });
      gsap.set(".env-seal", { scale: 1, opacity: 1, clearProps: "transform" });
      gsap.set(".env-letter", { yPercent: 0 });
      gsap.fromTo(scene, { opacity: 0, y: 18, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "power3.out" });
      ScrollTrigger.refresh();
      scene.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });
}

function typeWriter(el, text, onDone) {
  let i = 0;
  let timer = null;
  const state = {
    done: false,
    skip() {
      clearTimeout(timer);
      el.textContent = text;
      complete();
    },
    cancel() {
      clearTimeout(timer);
      state.done = true;
    },
  };
  const complete = () => {
    if (state.done) return;
    state.done = true;
    if (onDone) onDone();
  };
  if (reduceMotion) {
    state.skip();
    return state;
  }
  const step = () => {
    i++;
    el.textContent = text.slice(0, i);
    if (i >= text.length) return complete();
    const ch = text[i - 1];
    let delay = 20 + Math.random() * 18;
    if ("।.!?".includes(ch)) delay = 330;
    else if (",;—".includes(ch)) delay = 145;
    else if (ch === "\n") delay = 210;
    timer = setTimeout(step, delay);
  };
  step();
  return state;
}

/* --------------------------------------------------------------------------
   13. Subtle Falling Rose Petals (Pre-rendered Offscreen Sprites, 60fps)
   -------------------------------------------------------------------------- */
function initPetals() {
  const canvas = $("#petals");
  if (!canvas || reduceMotion) return;
  const ctx = canvas.getContext("2d");
  const DPR = Math.min(window.devicePixelRatio || 1, 2);
  let W = 0;
  let H = 0;
  let raf = null;
  let last = 0;
  const petals = [];

  const palettes = [
    ["#FFE8EE", "#F6B0C2"],
    ["#FDE2E9", "#EE8DA6"],
    ["#FFF2F5", "#F8C2D0"],
    ["#FCE7EE", "#F4A3B8"],
  ];

  const sprites = palettes.map(([a, b]) => {
    const s = 64;
    const c = document.createElement("canvas");
    c.width = c.height = s;
    const g = c.getContext("2d");
    const grad = g.createLinearGradient(0, 0, s, s);
    grad.addColorStop(0, a);
    grad.addColorStop(1, b);
    g.fillStyle = grad;
    g.beginPath();
    g.moveTo(s * 0.5, s * 0.96);
    g.bezierCurveTo(s * 0.08, s * 0.75, s * 0.08, s * 0.18, s * 0.38, s * 0.06);
    g.quadraticCurveTo(s * 0.5, s * 0.16, s * 0.62, s * 0.06);
    g.bezierCurveTo(s * 0.92, s * 0.18, s * 0.92, s * 0.75, s * 0.5, s * 0.96);
    g.fill();
    return c;
  });

  const rand = (a, b) => a + Math.random() * (b - a);
  const reset = (p, initial) => {
    p.x = rand(0, W);
    p.y = initial ? rand(-H, H) : rand(-60, -20);
    p.size = rand(9, 19);
    p.vy = rand(16, 36);
    p.amp = rand(14, 34);
    p.freq = rand(0.4, 1.0);
    p.phase = rand(0, Math.PI * 2);
    p.rot = rand(0, Math.PI * 2);
    p.vr = rand(-0.8, 0.8);
    p.flip = rand(0, Math.PI * 2);
    p.vf = rand(0.7, 2.0);
    p.alpha = rand(0.35, 0.72);
    p.sprite = sprites[(Math.random() * sprites.length) | 0];
    return p;
  };

  const resize = () => {
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    const target = W < 640 ? 11 : W < 1024 ? 16 : 22;
    while (petals.length < target) petals.push(reset({}, true));
    petals.length = target;
  };

  const frame = (t) => {
    const dt = Math.min((t - last) / 1000, 0.05) || 0.016;
    last = t;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of petals) {
      p.y += p.vy * dt;
      p.phase += p.freq * dt;
      p.rot += p.vr * dt;
      p.flip += p.vf * dt;
      if (p.y > H + 40) reset(p, false);
      const x = p.x + Math.sin(p.phase) * p.amp;
      const sy = 0.35 + 0.65 * Math.abs(Math.cos(p.flip));
      const cos = Math.cos(p.rot);
      const sin = Math.sin(p.rot);
      ctx.globalAlpha = p.alpha;
      ctx.setTransform(cos * DPR, sin * DPR, -sin * sy * DPR, cos * sy * DPR, x * DPR, p.y * DPR);
      ctx.drawImage(p.sprite, -p.size / 2, -p.size / 2, p.size, p.size);
    }
    raf = requestAnimationFrame(frame);
  };

  const start = () => {
    if (!raf) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = null;
  };

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 150);
  });
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));

  resize();
  start();
}

/* --------------------------------------------------------------------------
   14. GSAP + ScrollTrigger — Word-by-Word Text Splits, Staggered Reveals & Parallax
   -------------------------------------------------------------------------- */
function initScrollAnimations() {
  if (!hasGSAP || !window.ScrollTrigger || reduceMotion) return;

  // A. Directional Full-Screen Snap & Cinematic Section Arrival / Handoff
  const heroShell = $("#hero .hero-shell");
  if (heroShell) {
    gsap.fromTo(
      heroShell,
      { y: 0, scale: 1, opacity: 1 },
      {
        y: -46,
        scale: 0.968,
        opacity: 0.28,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: 0.45,
        },
      }
    );
  }

  // Smooth directional boundary snapping between the 4 full-screen chapters
  // (#hero <-> #story, #story end <-> #cake, #cake <-> #letter) without trapping inner reading.
  ["#story", "#cake", "#letter"].forEach((sel) => {
    const sec = $(sel);
    if (!sec) return;
    ScrollTrigger.create({
      trigger: sec,
      start: "top bottom",
      end: "top top",
      snap: {
        snapTo: [0, 1],
        duration: { min: 0.3, max: 0.65 },
        delay: 0.05,
        ease: "power2.inOut",
        directional: true,
      },
    });
  });

  // Full-screen stage fade + slide-in + gentle depth settle on #cake and #letter
  $$(".snap-stage").forEach((stage) => {
    const parentSec = stage.closest(".snap-section");
    gsap.fromTo(
      stage,
      { opacity: 0, y: 54, scale: 0.972 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: parentSec || stage,
          start: "top 86%",
          end: "top 24%",
          scrub: 0.5,
        },
      }
    );
  });

  // Give each chapter heading a cinematic arrival
  $$('[data-chapter-section]').forEach((section) => {
    const head = $('.section-head', section);
    if (head && section.id !== 'hero') {
      gsap.fromTo(head,
        { y: 34, opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out', scrollTrigger: {
          trigger: head, start: 'top 88%', end: 'top 56%', scrub: 0.5,
        } }
      );
    }
  });

  // Curated Memory Strip staggered entrance inside Chapter 1 (#story)
  const curatedThumbs = $$(".curated-thumb");
  if (curatedThumbs.length) {
    gsap.fromTo(
      curatedThumbs,
      { opacity: 0, y: 28, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.75,
        stagger: 0.09,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".curated-memories",
          start: "top 86%",
          once: true,
        },
      }
    );
  }

  // The merged promise card settles into view inside the closing chapter.
  const promise = $('.promise-card');
  if (promise) gsap.fromTo(promise,
    { y: 44, scale: 0.97, opacity: 0 },
    { y: 0, scale: 1, opacity: 1, ease: 'power2.out', scrollTrigger: {
      trigger: promise, start: 'top 94%', end: 'top 62%', scrub: 0.55,
    } }
  );

  // B. Masked Word-by-Word Reveal on Headings & Story Act Titles
  $$('[data-split="words"]').forEach((el) => {
    const words = $$(".word-inner", el);
    if (!words.length) return;
    gsap.fromTo(
      words,
      { yPercent: 115, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.04,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 89%",
          once: true,
        },
      }
    );
  });

  // C. Eyebrows, Descriptions & Filter Tabs
  $$(".reveal-fade").forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
          once: true,
        },
      }
    );
  });

  // D. Story Cards, Love Deck, Cake Card, Cake Ambience & Envelope
  ScrollTrigger.batch(".reveal-card:not(.promise-card)", {
    start: "top 88%",
    once: true,
    onEnter: (batch) => {
      gsap.fromTo(
        batch,
        { opacity: 0, y: 38 },
        {
          opacity: 1,
          y: 0,
          duration: 0.95,
          stagger: 0.14,
          ease: "power3.out",
          overwrite: "auto",
        }
      );
    },
  });

  $$('.vignette-card').forEach((card, index) => {
    gsap.fromTo(card, { y: 38, opacity: 0 }, {
      y: 0, opacity: 1, ease: 'power2.out',
      scrollTrigger: {
        trigger: card,
        start: 'top 88%',
        end: 'top 58%',
        scrub: 0.5,
      },
      delay: index * 0.04,
    });
  });

  // Birthday climax: warm light grows as the cake reaches the reading focus.
  const candleGlow = $('#candle-ambience');
  if (candleGlow) gsap.fromTo(candleGlow, { scale: 0.72, opacity: 0.25 }, {
    scale: 1.08, opacity: 0.9, ease: 'none', scrollTrigger: {
      trigger: '#cake', start: 'top 82%', end: 'center center', scrub: 0.7,
    }
  });

  // E. Polaroid Gallery Cards — Staggered Gentle Fade-Up (if gallery exists)
  const visiblePolaroids = $$(".polaroid-wrap:not(.hidden)");
  if (visiblePolaroids.length) {
    gsap.set(visiblePolaroids, { opacity: 0, y: 44 });
    ScrollTrigger.batch(visiblePolaroids, {
      start: "top 91%",
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          overwrite: "auto",
        });
      },
    });
  }

  // F. Subtle GPU-only Parallax Motion
  $$("[data-parallax]").forEach((el) => {
    const amount = Number(el.dataset.parallax) || -14;
    gsap.fromTo(
      el,
      { y: -amount },
      {
        y: amount,
        ease: "none",
        force3D: true,
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      }
    );
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
  window.addEventListener("load", () => ScrollTrigger.refresh());
}
