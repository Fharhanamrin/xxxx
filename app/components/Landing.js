"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { uploadedBackgroundDoc } from "./uploadedBackgroundDoc";

const categoryData = {
  website: {
    sub: ["Landing Page", "SaaS Website", "SEO Content", "Product Page"],
    examples: [
      "Landing page SaaS konversi tinggi",
      "Website portfolio profesional",
      "Audit UX dan conversion",
    ],
    tools: ["ChatGPT", "Claude", "Gemini", "v0", "Framer"],
  },
  video: {
    sub: ["Image to Video", "Text to Video", "UGC Video", "Cinematic Ads"],
    examples: [
      "UGC video script 30 detik",
      "Cinematic product motion",
      "Storyboard video launch",
    ],
    tools: ["Sora", "Runway", "Veo", "Kling", "Pika"],
  },
  coding: {
    sub: ["Code Review", "Debugging", "Refactor", "API Design"],
    examples: [
      "Review kode Python",
      "Buat endpoint API",
      "Refactor component React",
    ],
    tools: ["ChatGPT", "Claude", "Cursor", "Copilot", "Code Llama"],
  },
  marketing: {
    sub: ["Ad Copy", "Campaign", "SEO Brief", "Email"],
    examples: [
      "Headline iklan yang menjual",
      "Campaign launch 14 hari",
      "Email follow-up pelanggan",
    ],
    tools: ["ChatGPT", "Claude", "Gemini", "Perplexity", "Notion AI"],
  },
};

const categories = [
  { key: "website", icon: "monitor", title: "Website", desc: "Landing page, SaaS, SEO." },
  { key: "video", icon: "video", title: "Video AI", desc: "Text to video, image to video." },
  { key: "coding", icon: "code-2", title: "Coding", desc: "Debug, review, refactor." },
  { key: "marketing", icon: "megaphone", title: "Marketing", desc: "Ads, content, campaign." },
];

const promptData = {
  "Landing Page Master Prompt": `Bertindak sebagai senior strategist dan UX writer.

Buat landing page untuk [NAMA PRODUK] dengan target audience [TARGET].

Fokus pada value proposition, conversion, dan CTA yang jelas.`,
  "UGC Video Script": `Bertindak sebagai creative strategist.

Buat script UGC 30 detik untuk [PRODUK] dengan hook kuat, problem singkat, solusi, proof, dan CTA.

Tone harus natural dan cocok untuk Reels/TikTok.`,
  "Agent Skill Template": `Buat skill prompt untuk AI agent.

Tujuan agent: [TUJUAN]
Input utama: [INPUT]
Workflow: [LANGKAH]
Output format: [FORMAT]
Guardrails: jangan mengarang data dan minta klarifikasi jika konteks kurang.`,
};

const promptCards = [
  {
    title: "Landing Page Master Prompt",
    badge: "Website",
    desc: "Bangun halaman konversi tinggi dengan struktur, copy, dan CTA yang jelas.",
    rating: "4.9 rating",
    copies: "12.4k copy",
  },
  {
    title: "UGC Video Script",
    badge: "Video",
    desc: "Script pendek natural untuk Reels, TikTok, Shorts, dan campaign produk.",
    rating: "4.8 rating",
    copies: "9.1k copy",
  },
  {
    title: "Agent Skill Template",
    badge: "Agent",
    desc: "Template instruksi agent untuk workflow, guardrail, dan output terstruktur.",
    rating: "4.9 rating",
    copies: "7.3k copy",
  },
];

const builderComponents = [
  { label: "Peran AI", value: "{peran_ai}" },
  { label: "Tujuan", value: "{tujuan}" },
  { label: "Konteks", value: "{konteks}" },
  { label: "Instruksi", value: "{instruksi}" },
  { label: "Format Output", value: "{format_output}" },
  { label: "Nada Bahasa", value: "{tone}" },
];

const navLinks = [
  { href: "#categories", label: "Prompt", delay: 100 },
  { href: "#categories", label: "Categories", delay: 150 },
  { href: "#builder", label: "Builder", delay: 200 },
  { href: "#pricing", label: "Pricing", delay: 250 },
  { href: "#pricing", label: "Resources", delay: 300 },
];

const initialEditorValue = `Anda adalah {peran_ai} yang ahli dalam {konteks}.

Tujuan:
{tujuan}

Instruksi:
Berikan jawaban yang jelas, praktis, dan langsung bisa digunakan.

Format Output:
{format_output}

Nada:
{tone}`;

export default function Landing() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("website");
  const [activePromptTitle, setActivePromptTitle] = useState("Landing Page Master Prompt");
  const [editorValue, setEditorValue] = useState(initialEditorValue);
  const [outputState, setOutputState] = useState("idle");
  const [toastVisible, setToastVisible] = useState(false);

  const editorRef = useRef(null);
  const outputTimerRef = useRef(null);
  const toastTimerRef = useRef(null);

  const previewText = promptData[activePromptTitle] || promptData["Landing Page Master Prompt"];

  // Reveal-on-scroll for `.motion-reveal` blocks (mirrors the IntersectionObserver in the original inline script).
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.16 }
    );

    document.querySelectorAll(".motion-reveal").forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Reveal the whole flow-two-shell once it scrolls into view (mirrors the second inline script).
  useEffect(() => {
    const flowTwoShell = document.getElementById("flowTwoShell");
    if (!flowTwoShell) return;

    const reveal = () => flowTwoShell.classList.add("is-visible");

    if (!("IntersectionObserver" in window)) {
      reveal();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 22% 0px" }
    );

    observer.observe(flowTwoShell);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (outputTimerRef.current) clearTimeout(outputTimerRef.current);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  function handleBuilderComponentClick(value) {
    setEditorValue((prev) => `${prev}\n${value}`);
    editorRef.current?.focus();
  }

  function handleRunPrompt() {
    if (outputTimerRef.current) clearTimeout(outputTimerRef.current);
    setOutputState("loading");
    outputTimerRef.current = setTimeout(() => setOutputState("done"), 800);
  }

  async function handleCopyPrompt() {
    try {
      await navigator.clipboard.writeText(previewText);
    } catch (e) {}
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToastVisible(true);
    toastTimerRef.current = setTimeout(() => setToastVisible(false), 1800);
  }

  function toggleMobileMenu() {
    setMobileMenuOpen((open) => !open);
  }

  return (
    <section id="flowTwoShell" className="flow-two-shell" aria-label="Masterprompt landing content">
      {/* Uploaded background HTML as the landing background, no blur/filter applied */}
      <iframe
        className="uploaded-bg-iframe"
        title="Masterprompt uploaded motion background"
        srcDoc={uploadedBackgroundDoc}
        aria-hidden="true"
      ></iframe>

      <div className="bottom-blur-overlay"></div>

      <main className="relative z-10 min-h-screen">
        {/* NAVBAR */}
        <header className="fixed left-0 top-0 z-50 w-full px-4 py-4 sm:px-6 md:px-12 md:py-6">
          <nav className="mx-auto flex max-w-7xl items-center justify-between">
            <a
              href="#hero"
              className="animate-blur-fade-up flex items-center gap-3 rounded-full px-1 text-black"
              style={{ animationDelay: "0ms" }}
            >
              <span className="grid h-9 w-9 place-items-center rounded-2xl bg-white text-black">
                <Icon name="sparkles" className="h-5 w-5" />
              </span>
              <span className="text-lg font-semibold tracking-tight">Masterprompt</span>
            </a>

            <div className="hidden items-center gap-8 text-sm text-black/75 lg:flex">
              {navLinks.map((link) => (
                <a
                  key={`${link.label}-${link.delay}`}
                  href={link.href}
                  className="animate-blur-fade-up transition-colors hover:text-black"
                  style={{ animationDelay: `${link.delay}ms` }}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                className="liquid-glass animate-blur-fade-up hidden items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-black transition hover:text-gray-300 sm:flex md:px-6"
                style={{ animationDelay: "350ms" }}
              >
                <span>Search</span>
                <Icon name="search" className="h-[18px] w-[18px]" />
              </button>

              <button
                className="liquid-glass animate-blur-fade-up hidden h-10 w-10 place-items-center rounded-full text-black sm:grid"
                style={{ animationDelay: "400ms" }}
                aria-label="Profile"
              >
                <Icon name="user" className="h-[18px] w-[18px]" />
              </button>

              <a
                href="#pricing"
                className="animate-blur-fade-up hidden rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-gray-200 sm:inline-flex"
                style={{ animationDelay: "450ms" }}
              >
                Mulai Gratis
              </a>

              <button
                id="menuBtn"
                className="liquid-glass animate-blur-fade-up relative grid h-10 w-10 place-items-center rounded-full text-black lg:hidden"
                style={{ animationDelay: "350ms" }}
                aria-label="Open menu"
                onClick={toggleMobileMenu}
              >
                <Icon
                  name="menu"
                  className={`menu-icon absolute h-[18px] w-[18px] transition duration-500 ease-out ${
                    mobileMenuOpen ? "scale-50 rotate-180 opacity-0" : ""
                  }`}
                />
                <Icon
                  name="x"
                  className={`x-icon absolute h-[18px] w-[18px] transition duration-500 ease-out ${
                    mobileMenuOpen ? "" : "scale-50 rotate-180 opacity-0"
                  }`}
                />
              </button>
            </div>
          </nav>

          <div
            id="mobileMenu"
            className={`mobile-menu absolute left-0 top-[72px] z-40 w-full border-y border-gray-800 bg-gray-900/95 px-4 py-5 shadow-2xl backdrop-blur-lg lg:hidden ${
              mobileMenuOpen ? "open" : ""
            }`}
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-2 text-black">
              <a href="#categories" className="rounded-lg px-3 py-3 text-sm hover:bg-gray-800/50">Prompt</a>
              <a href="#categories" className="rounded-lg px-3 py-3 text-sm hover:bg-gray-800/50">Categories</a>
              <a href="#builder" className="rounded-lg px-3 py-3 text-sm hover:bg-gray-800/50">Builder</a>
              <a href="#pricing" className="rounded-lg px-3 py-3 text-sm hover:bg-gray-800/50">Pricing</a>
              <a href="#pricing" className="rounded-lg px-3 py-3 text-sm hover:bg-gray-800/50">Resources</a>
              <div className="mt-3 grid grid-cols-2 gap-3 border-t border-white/10 pt-4 sm:hidden">
                <button className="liquid-glass rounded-full px-4 py-3 text-sm">Search</button>
                <button className="liquid-glass rounded-full px-4 py-3 text-sm">Profile</button>
              </div>
            </div>
          </div>
        </header>

        <div className="relative flex min-h-screen flex-col overflow-hidden bg-black/20">
           <div className="section-scrim"></div>
      
        {/* SECTION 1: HERO */}
        <section id="hero" className="relative flex min-h-screen flex-col overflow-hidden bg-black/20">
         

          <div className="relative z-10 flex flex-1 flex-col justify-end px-4 pb-8 pt-28 sm:px-6 md:px-12 md:pb-16">
            <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
              <div className="max-w-4xl">
                <div
                  className="animate-blur-fade-up mb-6 flex flex-wrap items-center gap-3 text-xs text-black/80 sm:gap-6 sm:text-sm md:mb-8"
                  style={{ animationDelay: "300ms" }}
                >
                  <span className="flex items-center gap-2">
                    <Icon name="star" className="h-4 w-4 fill-white sm:h-5 sm:w-5" />
                    10.000+ Prompt
                  </span>
                  <span className="flex items-center gap-2">
                    <Icon name="layers-3" className="h-4 w-4 sm:h-5 sm:w-5" />
                    30+ Kategori
                  </span>
                  <span className="flex items-center gap-2">
                    <Icon name="globe-2" className="h-4 w-4 sm:h-5 sm:w-5" />
                    Multi-language
                  </span>
                  <span className="flex items-center gap-2">
                    <Icon name="copy" className="h-4 w-4 sm:h-5 sm:w-5" />
                    Copy sekali klik
                  </span>
                </div>

                <h1
                  className="animate-blur-fade-up mb-4 max-w-5xl text-4xl font-normal leading-[0.92] tracking-[-0.06em] text-black sm:text-6xl md:mb-6 md:text-7xl lg:text-8xl"
                  style={{ animationDelay: "400ms" }}
                >
                  Jalur tercepat
                  <br />
                  untuk prompt AI Anda
                </h1>

                <p
                  className="animate-blur-fade-up mb-7 max-w-2xl text-base leading-7 text-gray-400 sm:text-lg md:mb-12 md:text-xl"
                  style={{ animationDelay: "500ms" }}
                >
                  Temukan, salin, dan kustomisasi master prompt untuk website, video, coding, marketing, riset, dan AI
                  agents dalam satu workflow yang cepat.
                </p>

                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  <a
                    href="#categories"
                    className="animate-blur-fade-up inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-gray-200 sm:px-8"
                    style={{ animationDelay: "600ms" }}
                  >
                    <Icon name="play" className="h-[18px] w-[18px] fill-black" />
                    Mulai Gratis
                  </a>
                  <a
                    href="#builder"
                    className="liquid-glass animate-blur-fade-up inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-black sm:px-8"
                    style={{ animationDelay: "700ms" }}
                  >
                    Lihat Demo
                  </a>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  className="liquid-glass animate-blur-fade-up inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-black sm:px-6 sm:py-3"
                  style={{ animationDelay: "800ms" }}
                >
                  <Icon name="chevron-left" className="h-5 w-5" />
                  Previous
                </button>
                <button
                  className="liquid-glass animate-blur-fade-up inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-black sm:px-6 sm:py-3"
                  style={{ animationDelay: "900ms" }}
                >
                  Next
                  <Icon name="chevron-right" className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: CATEGORY + FEATURED PROMPTS */}
        <section id="categories" className="relative z-10 overflow-hidden px-4 py-24 sm:px-6 md:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="motion-reveal mb-12 max-w-3xl">
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.28em] text-gray-400">Explorer</p>
              <h2 className="text-4xl font-normal tracking-[-0.045em] sm:text-5xl md:text-6xl">
                Temukan prompt berdasarkan kebutuhan Anda
              </h2>
              <p className="mt-5 text-lg leading-8 text-gray-400">
                Pilih kategori, buka isi prompt, lalu gunakan template yang paling sesuai dengan workflow Anda.
              </p>
            </div>

            <div className="grid gap-4 lg:grid-cols-4">
              {categories.map((cat) => {
                const isActive = activeCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    className={`category-card liquid-glass rounded-3xl p-5 text-left text-black transition duration-300 hover:scale-[1.02] ${
                      isActive ? "active-category" : ""
                    }`}
                    data-category={cat.key}
                    onMouseEnter={() => setActiveCategory(cat.key)}
                    onClick={() => setActiveCategory(cat.key)}
                  >
                    <div className="mb-6 flex items-center justify-between">
                      <Icon name={cat.icon} className="h-6 w-6" />
                      <Icon name={isActive ? "minus" : "plus"} className="h-5 w-5 category-icon" />
                    </div>
                    <h3 className="text-xl font-semibold">{cat.title}</h3>
                    <p className="mt-2 text-sm text-gray-400">{cat.desc}</p>
                  </button>
                );
              })}
            </div>

            <div id="categoryPanel" className="category-panel open mt-5">
              <div>
                <div className="liquid-glass rounded-[2rem] p-6 sm:p-8">
                  <div className="grid gap-8 md:grid-cols-3">
                    <div>
                      <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-gray-400">Subkategori</h4>
                      <ul id="catSub" className="space-y-3 text-sm text-black/80">
                        {categoryData[activeCategory].sub.map((item) => (
                          <li key={item} className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-white"></span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-gray-400">
                        Contoh Prompt Populer
                      </h4>
                      <ul id="catExamples" className="space-y-3 text-sm text-black/80">
                        {categoryData[activeCategory].examples.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white"></span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-gray-400">Tools Didukung</h4>
                      <div id="catTools" className="mb-6 flex flex-wrap gap-2">
                        {categoryData[activeCategory].tools.map((item) => (
                          <span key={item} className="rounded-full bg-white/10 px-3 py-1.5 text-xs text-black/80">
                            {item}
                          </span>
                        ))}
                      </div>
                      <a
                        href="#builder"
                        className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black hover:bg-gray-200"
                      >
                        Jelajahi Kategori
                        <Icon name="arrow-right" className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="motion-reveal mt-20 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {promptCards.map((card) => {
                const isActive = activePromptTitle === card.title;
                return (
                  <article
                    key={card.title}
                    className={`prompt-card liquid-glass rounded-[2rem] p-6 ${isActive ? "ring-1 ring-white/40" : ""}`}
                    data-title={card.title}
                    onMouseEnter={() => setActivePromptTitle(card.title)}
                  >
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-black">{card.badge}</span>
                    <h3 className="mt-8 text-2xl font-semibold tracking-tight">{card.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-gray-400">{card.desc}</p>
                    <div className="mt-7 flex items-center justify-between text-sm text-gray-400">
                      <span>{card.rating}</span>
                      <span>{card.copies}</span>
                    </div>
                  </article>
                );
              })}

              <div className="liquid-glass rounded-[2rem] p-6">
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="text-xl font-semibold">Live Preview</h3>
                  <button
                    id="copyPromptBtn"
                    className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-black"
                    onClick={handleCopyPrompt}
                  >
                    Copy
                  </button>
                </div>
                <pre
                  id="previewText"
                  className="min-h-[220px] whitespace-pre-wrap rounded-3xl bg-black/35 p-5 text-sm leading-7 text-black/80"
                >
                  {previewText}
                  <span className="code-caret">|</span>
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: BUILDER */}
        <section id="builder" className="relative z-10 overflow-hidden px-4 py-24 sm:px-6 md:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="motion-reveal mx-auto mb-12 max-w-3xl text-center">
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.28em] text-gray-400">Builder</p>
              <h2 className="text-4xl font-normal tracking-[-0.045em] sm:text-5xl md:text-6xl">
                Bangun prompt sesuai kebutuhan Anda
              </h2>
              <p className="mt-5 text-lg leading-8 text-gray-400">
                Susun prompt dengan komponen terstruktur, variabel dinamis, dan preview hasil sebelum digunakan.
              </p>
            </div>

            <div className="motion-reveal grid gap-5 lg:grid-cols-[260px_1fr_360px]">
              <aside className="liquid-glass rounded-[2rem] p-5">
                <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-gray-400">Komponen</h3>
                <div className="space-y-2">
                  {builderComponents.map((item) => (
                    <button
                      key={item.value}
                      className="builder-component w-full rounded-2xl px-4 py-3 text-left text-sm text-black/80 transition hover:translate-x-1 hover:bg-white/10"
                      data-var={item.value}
                      onClick={() => handleBuilderComponentClick(item.value)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </aside>

              <section className="liquid-glass rounded-[2rem] p-5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-xl font-semibold">Editor Prompt</h3>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-gray-400">
                    Gunakan variabel {"{ }"} untuk input dinamis
                  </span>
                </div>
                <textarea
                  id="promptEditor"
                  ref={editorRef}
                  className="min-h-[440px] w-full resize-none rounded-3xl border border-white/10 bg-black/35 p-5 text-sm leading-7 text-black/80 outline-none focus:border-white/30"
                  value={editorValue}
                  onChange={(e) => setEditorValue(e.target.value)}
                ></textarea>

                <div className="mt-4 flex flex-wrap gap-3">
                  <button className="liquid-glass rounded-full px-5 py-3 text-sm font-semibold">Simpan Template</button>
                  <button
                    id="runPromptBtn"
                    className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-black"
                    onClick={handleRunPrompt}
                  >
                    Jalankan Prompt
                  </button>
                </div>
              </section>

              <aside className="liquid-glass rounded-[2rem] p-5">
                <h3 className="mb-5 text-xl font-semibold">Output Preview</h3>
                <div id="outputPreview" className="rounded-3xl bg-black/35 p-5 text-sm leading-7 text-gray-400">
                  {outputState === "idle" && "Hasil output akan muncul di sini setelah Anda menjalankan prompt."}
                  {outputState === "loading" && (
                    <div className="space-y-3">
                      <div className="h-3 w-3/4 rounded bg-white/20"></div>
                      <div className="h-3 w-full rounded bg-white/20"></div>
                      <div className="h-3 w-5/6 rounded bg-white/20"></div>
                      <div className="mt-5 space-y-2">
                        <div className="h-3 w-2/3 rounded bg-white/20"></div>
                        <div className="h-3 w-4/5 rounded bg-white/20"></div>
                        <div className="h-3 w-1/2 rounded bg-white/20"></div>
                      </div>
                    </div>
                  )}
                  {outputState === "done" && (
                    <>
                      <strong className="text-black">Output siap digunakan.</strong>
                      <br />
                      <br />
                      Prompt Anda sudah tersusun dengan peran, tujuan, konteks, instruksi, format output, dan tone yang
                      jelas.
                    </>
                  )}
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* SECTION 4: PRICING + CTA */}
        <section id="pricing" className="relative z-10 overflow-hidden px-4 py-24 sm:px-6 md:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="motion-reveal mb-12 max-w-3xl">
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.28em] text-gray-400">Start</p>
              <h2 className="text-4xl font-normal tracking-[-0.045em] sm:text-5xl md:text-6xl">
                Mulai workflow prompt yang lebih cepat
              </h2>
              <p className="mt-5 text-lg leading-8 text-gray-400">
                Pantau performa, pilih paket yang tepat, dan mulai perjalanan AI workflow Anda.
              </p>
            </div>

            <div className="motion-reveal mb-6 grid gap-5 md:grid-cols-3">
              <div className="liquid-glass rounded-[2rem] p-6">
                <Icon name="chart-no-axes-combined" className="mb-6 h-7 w-7" />
                <p className="text-sm text-gray-400">Prompt siap pakai</p>
                <p className="mt-2 text-4xl font-semibold">10.000+</p>
              </div>
              <div className="liquid-glass rounded-[2rem] p-6">
                <Icon name="layout-grid" className="mb-6 h-7 w-7" />
                <p className="text-sm text-gray-400">Kategori produktivitas AI</p>
                <p className="mt-2 text-4xl font-semibold">30+</p>
              </div>
              <div className="liquid-glass rounded-[2rem] p-6">
                <Icon name="target" className="mb-6 h-7 w-7" />
                <p className="text-sm text-gray-400">User merasa lebih cepat</p>
                <p className="mt-2 text-4xl font-semibold">92%</p>
              </div>
            </div>

            <div className="motion-reveal grid gap-5 lg:grid-cols-3">
              <article className="liquid-glass rounded-[2rem] p-7">
                <h3 className="text-2xl font-semibold">Free</h3>
                <p className="mt-2 text-gray-400">Untuk mulai menjelajahi prompt AI.</p>
                <p className="my-8 text-5xl font-semibold tracking-tight">Rp0</p>
                <ul className="space-y-4 text-sm text-black/80">
                  <li className="flex gap-3"><Icon name="check" className="h-5 w-5" />Akses prompt gratis</li>
                  <li className="flex gap-3"><Icon name="check" className="h-5 w-5" />Copy prompt terbatas</li>
                  <li className="flex gap-3"><Icon name="check" className="h-5 w-5" />Simpan hingga 10 prompt</li>
                  <li className="flex gap-3"><Icon name="check" className="h-5 w-5" />Komunitas</li>
                </ul>
                <a href="#hero" className="mt-8 inline-flex w-full justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-black">
                  Mulai Gratis
                </a>
              </article>

              <article className="relative rounded-[2rem] bg-white p-7 text-black shadow-soft">
                <span className="absolute right-6 top-6 rounded-full bg-black px-3 py-1 text-xs font-semibold text-black">
                  Paling populer
                </span>
                <h3 className="text-2xl font-semibold">Pro</h3>
                <p className="mt-2 text-black/60">Untuk power user dan profesional.</p>
                <p className="my-8 text-5xl font-semibold tracking-tight">Rp129K</p>
                <ul className="space-y-4 text-sm text-black/78">
                  <li className="flex gap-3"><Icon name="check" className="h-5 w-5" />Prompt tanpa batas</li>
                  <li className="flex gap-3"><Icon name="check" className="h-5 w-5" />Premium prompt packs</li>
                  <li className="flex gap-3"><Icon name="check" className="h-5 w-5" />Builder prompt lanjutan</li>
                  <li className="flex gap-3"><Icon name="check" className="h-5 w-5" />AI agents & integrasi</li>
                </ul>
                <a href="#hero" className="mt-8 inline-flex w-full justify-center rounded-full bg-black px-5 py-3 text-sm font-semibold text-black">
                  Daftar Pro
                </a>
              </article>

              <article className="liquid-glass rounded-[2rem] p-7">
                <div className="mb-10 grid h-14 w-14 place-items-center rounded-full bg-white text-black">
                  <Icon name="rocket" className="h-6 w-6" />
                </div>
                <h3 className="max-w-sm text-3xl font-semibold tracking-tight">
                  Siap membangun sistem prompt yang lebih cepat?
                </h3>
                <p className="mt-5 text-sm leading-7 text-gray-400">
                  Gabungkan prompt siap pakai, builder, dan AI workflow dalam satu platform.
                </p>
                <a href="#hero" className="mt-8 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-black">
                  Daftar Gratis
                </a>
              </article>
            </div>
          </div>
        </section>
          </div>

        <footer className="relative z-10 border-t border-white/10 px-4 py-8 sm:px-6 md:px-12">
          <div className="mx-auto flex max-w-7xl flex-col gap-5 text-sm text-gray-400 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3 text-black">
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-white text-black">
                <Icon name="sparkles" className="h-4 w-4" />
              </span>
              <span className="font-semibold">Masterprompt</span>
            </div>
            <div className="flex flex-wrap gap-5">
              <a href="#categories" className="hover:text-black">Prompt</a>
              <a href="#builder" className="hover:text-black">Builder</a>
              <a href="#pricing" className="hover:text-black">Pricing</a>
              <a href="#pricing" className="hover:text-black">Resources</a>
            </div>
            <p>© 2024 Masterprompt. All rights reserved.</p>
          </div>
        </footer>

        <div
          id="toast"
          className={`fixed bottom-6 right-6 z-[80] rounded-full bg-white px-5 py-3 text-sm font-semibold text-black shadow-2xl transition duration-300 ${
            toastVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          Prompt berhasil disalin
        </div>
      </main>
    </section>
  );
}
