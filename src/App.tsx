import { useEffect, useState } from 'react';
import {
  Sun,
  Moon,
  Menu,
  X,
  Check,
  Copy,
  Download,
  ArrowDown,
  Maximize2,
  Ban,
  Camera,
  Sparkles,
  FileCode2,
  Film,
  Image as ImageIcon,
} from 'lucide-react';
import {
  NAV_ITEMS,
  PRIMARY_COLORS,
  NEUTRAL_COLORS,
  KIT_ACCENT_COLORS,
  SURFACE_TOKENS,
  CONCEPT_LAYERS,
  KIT_PHOTOS,
  CRAFT_PHOTOS,
  type Lang,
  type ColorToken,
} from './data/brandData';
import {
  ArvandLogoBadge,
  ClearSpaceDiagram,
} from './components/BrandMark';
import { Lightbox, type LightboxItem } from './components/Lightbox';
import { MotionPlayer } from './components/MotionPlayer';

const CSS_TOKENS_SNIPPET = `:root {
  /* Primary Brand Colors */
  --arvand-navy: #1E1B4B;        /* Deep Navy Blue - Authority, focus, core letterforms */
  --arvand-orange: #EA580C;      /* Energetic Orange - Evolution of vintage yellow */

  /* Neutral & Surface Colors */
  --arvand-black: #0F1115;       /* Matte Black - Set B base & dark editorial sections */
  --arvand-white: #FFFFFF;       /* Pure White - Emblem background & light sections */
  --arvand-gray-grid: #6B7280;   /* Neutral Gray - Construction grid lines (50% opacity) */

  /* Kit Accent Colors (Set B) */
  --arvand-cyan-accent: #7DD3FC;  /* Light Blue/Cyan - Graphic band on front & back */
  --arvand-red-accent: #DC2626;   /* Crimson Red - Collar, sleeve trim & number outlines */
  --arvand-green-accent: #16A34A; /* Green Trim - Collar & cuff accent details */
}`;

export default function App() {
  const [dark, setDark] = useState(false);
  const [lang, setLang] = useState<Lang>('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('overview');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [kitFilter, setKitFilter] = useState<'all' | 'set-a' | 'set-b'>('all');
  const [logoSurface, setLogoSurface] = useState<'white' | 'dark' | 'navy'>('white');
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);
  const [sampleText, setSampleText] = useState('');

  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [dark]);

  useEffect(() => {
    const root = document.documentElement;
    root.dir = lang === 'fa' ? 'rtl' : 'ltr';
    root.lang = lang;
  }, [lang]);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0.1, 0.25, 0.5] }
    );
    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const copyText = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1600);
    } catch {
      // Fallback ignored
    }
  };

  const defaultTesterText =
    lang === 'en'
      ? 'Arvand Academy — Built for the Decisive Point.'
      : 'آکادمی والیبال اروند — ساخته شده برای امتیاز سرنوشت‌ساز.';
  const activeTesterText = sampleText.trim() ? sampleText : defaultTesterText;

  const filteredKits = KIT_PHOTOS.filter((photo) =>
    kitFilter === 'all' ? true : photo.category === kitFilter
  );

  const renderColorCard = (color: ColorToken) => {
    const isCopied = copiedKey === color.cssVar;
    return (
      <button
        key={color.cssVar}
        type="button"
        onClick={() => copyText(color.hex, color.cssVar)}
        className="surface-card overflow-hidden text-start group cursor-pointer flex flex-col"
      >
        <div
          className={`h-28 w-full p-3.5 flex flex-col justify-between relative ${
            color.border ? 'border-b border-[var(--surface-border)]' : ''
          }`}
          style={{ backgroundColor: color.hex }}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className={`font-mono text-[11px] px-2 py-0.5 rounded-md backdrop-blur-sm ${
                color.lightText
                  ? 'bg-black/25 text-white/95'
                  : 'bg-black/10 text-[#0F1115]'
              }`}
            >
              {color.cssVar}
            </span>
            <span
              className={`font-mono text-[11px] px-2 py-0.5 rounded-md inline-flex items-center gap-1 transition-opacity ${
                isCopied
                  ? 'opacity-100 bg-emerald-600 text-white'
                  : color.lightText
                    ? 'opacity-0 group-hover:opacity-100 bg-black/35 text-white'
                    : 'opacity-0 group-hover:opacity-100 bg-black/15 text-[#0F1115]'
              }`}
            >
              {isCopied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              {isCopied ? (lang === 'en' ? 'Copied' : 'کپی شد') : 'Copy HEX'}
            </span>
          </div>
          <span
            className={`font-mono text-xs font-semibold tracking-wider ${
              color.lightText ? 'text-white' : 'text-[#0F1115]'
            }`}
          >
            {color.hex}
          </span>
        </div>
        <div className="p-4 flex-1 flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-sm font-semibold">{color.name[lang]}</h4>
            <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-[var(--surface-elevated)] text-[var(--text-secondary)]">
              {color.hex}
            </span>
          </div>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{color.role[lang]}</p>
        </div>
      </button>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-canvas)] text-[var(--text-primary)]">
      {/* Top Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-[var(--surface-border)] bg-[var(--surface-card)]/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Left: Mobile Menu + Brand Mark */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2 rounded-lg border border-[var(--surface-border)] hover:bg-[var(--surface-elevated)] transition cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
            <a href="#overview" className="flex items-center gap-2.5 min-w-0">
              <ArvandLogoBadge className="w-8 h-8 shrink-0" />
              <span className="font-bold tracking-tight text-sm sm:text-base uppercase truncate">
                {lang === 'en' ? 'Arvand Academy' : 'آکادمی اروند'}
              </span>
            </a>
            <span className="hidden sm:inline-flex items-center font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-[var(--surface-elevated)] text-[var(--text-secondary)] border border-[var(--surface-border)]">
              Brand Book v1.0
            </span>
          </div>

          {/* Right: Language Switcher + Theme Toggle + CTA */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="inline-flex items-center p-0.5 rounded-full border border-[var(--surface-border)] bg-[var(--surface-elevated)] text-xs font-mono">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 rounded-full transition cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[var(--surface-card)] text-[var(--text-primary)] font-semibold shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('fa')}
                className={`px-2.5 py-1 rounded-full transition cursor-pointer ${
                  lang === 'fa'
                    ? 'bg-[var(--surface-card)] text-[var(--text-primary)] font-semibold shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                FA
              </button>
            </div>

            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              aria-label="Toggle theme"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition cursor-pointer ${
                dark
                  ? 'border-orange-500/40 bg-orange-500/10 text-orange-300 hover:bg-orange-500/20'
                  : 'border-[var(--surface-border)] bg-[var(--surface-elevated)] text-[var(--text-primary)] hover:bg-[var(--surface-border)]/40'
              }`}
            >
              {dark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{dark ? (lang === 'en' ? 'Light' : 'روشن') : (lang === 'en' ? 'Dark' : 'تیره')}</span>
            </button>

            <a
              href="#assets"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#EA580C] hover:bg-[#DC4E07] text-white transition shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              {lang === 'en' ? 'Brand Assets' : 'دانلود فایل‌ها'}
            </a>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[var(--surface-border)] bg-[var(--surface-card)] px-4 py-4">
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs transition ${
                      isActive
                        ? 'bg-orange-500/10 text-[#EA580C] font-semibold'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--surface-elevated)]'
                    }`}
                  >
                    <span className="font-mono text-[11px] opacity-70">{item.num}</span>
                    <span className="truncate">{item.label[lang]}</span>
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Main Layout Shell */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex gap-12">
        {/* Left Sticky Sidebar */}
        <aside className="hidden lg:block w-56 shrink-0 py-12">
          <div className="sticky top-24 space-y-6">
            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--text-tertiary)] px-3 mb-3">
                BRAND IDENTITY · V1.0
              </p>
              <nav className="space-y-1" aria-label="Brand Book Chapters">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs transition ${
                        isActive
                          ? 'bg-[#EA580C]/10 text-[#EA580C] font-semibold'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--surface-elevated)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <span className="font-mono text-[11px] opacity-75">{item.num}</span>
                      <span>{item.label[lang]}</span>
                    </a>
                  );
                })}
              </nav>
            </div>

            {/* Sidebar Quick-Reference Card */}
            <div className="surface-card p-3.5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#1E1B4B] ring-1 ring-black/10" />
                  <span className="w-3 h-3 rounded-full bg-[#EA580C]" />
                  <span className="w-3 h-3 rounded-full bg-[#7DD3FC]" />
                </div>
                <span className="font-mono text-[10px] text-[var(--text-tertiary)]">v1.0</span>
              </div>
              <div className="space-y-0.5 font-mono text-[11px]" dir="ltr">
                <div className="flex justify-between text-[var(--text-secondary)]">
                  <span>Navy</span>
                  <span>#1E1B4B</span>
                </div>
                <div className="flex justify-between text-[var(--text-secondary)]">
                  <span>Orange</span>
                  <span>#EA580C</span>
                </div>
              </div>
              <div className="pt-2.5 border-t border-[var(--surface-border)]">
                <p className="text-[10px] uppercase tracking-wider font-mono text-[var(--text-tertiary)]">
                  {lang === 'en' ? 'Identity & Direction' : 'هویت و کارگردانی هنری'}
                </p>
                <p className="text-xs font-medium mt-0.5">Mohammad Hossein Ahmadi</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Editorial Content */}
        <main className="flex-1 min-w-0 py-10 sm:py-14 space-y-24 sm:space-y-28">
          {/* ==============================================================
              01 / OVERVIEW & BRIEF
          ============================================================== */}
          <section id="overview" className="scroll-mt-24 space-y-10">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] font-mono text-[11px] text-[var(--text-secondary)]">
                <span className="w-2 h-2 rounded-full bg-[#EA580C]" />
                {lang === 'en'
                  ? 'Professional Volleyball · Competitive Team & Training Academy'
                  : 'والیبال حرفه‌ای · تیم مسابقه‌ای و آکادمی تخصصی آموزش'}
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] max-w-3xl">
                {lang === 'en'
                  ? 'Volleyball heritage forged in motion. Built for the decisive point.'
                  : 'اصالت والیبال در اوج حرکت. ساخته شده برای امتیاز سرنوشت‌ساز.'}
              </h1>

              <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                {lang === 'en'
                  ? 'Arvand Academy unites classic volleyball nostalgia, raw competitive triumph, and high-density athletic apparel craftsmanship into one unmistakable visual identity.'
                  : 'آکادمی والیبال اروند، نوستالژی والیبال کلاسیک، هیجان پیروزی مسابقه‌ای و کیفیت ممتاز پوشاک ورزشی را در یک هویت بصری منحصربه‌فرد پیوند می‌دهد.'}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#story"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-[#1E1B4B] hover:bg-[#2a2666] dark:bg-[#EA580C] dark:hover:bg-[#dc4e07] text-white transition shadow-sm"
                >
                  {lang === 'en' ? 'Explore Brand Book' : 'مشاهده برند بوک'}
                  <ArrowDown className="w-4 h-4" />
                </a>
                <a
                  href="#geometry"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border border-[var(--surface-border)] bg-[var(--surface-card)] hover:border-orange-500/50 transition"
                >
                  <Film className="w-4 h-4 text-[#EA580C]" />
                  {lang === 'en' ? 'Logo Motion Reveal' : 'موشن لوگو'}
                </a>
              </div>

              {/* 4-Column Metadata Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-y border-[var(--surface-border)]">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-tertiary)]">
                    {lang === 'en' ? 'BRAND' : 'برند'}
                  </p>
                  <p className="text-sm font-semibold mt-1">
                    {lang === 'en' ? 'Arvand Academy' : 'آکادمی والیبال اروند'}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-tertiary)]">
                    {lang === 'en' ? 'INDUSTRY' : 'حوزه فعالیت'}
                  </p>
                  <p className="text-sm font-semibold mt-1">
                    {lang === 'en' ? 'Pro Volleyball' : 'والیبال حرفه‌ای'}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-tertiary)]">
                    {lang === 'en' ? 'DELIVERABLES' : 'خروجی‌ها'}
                  </p>
                  <p className="text-sm font-semibold mt-1">
                    {lang === 'en' ? 'Emblem, Kits, Motion' : 'نشان، کیت‌ها، موشن'}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-tertiary)]">
                    {lang === 'en' ? 'IDENTITY & DIRECTION' : 'هویت و کارگردانی'}
                  </p>
                  <p className="text-sm font-semibold mt-1">Mohammad Hossein Ahmadi</p>
                </div>
              </div>
            </div>

            {/* Hero Visual Banner — Low-Angle Epic Left-Fist Uppercut */}
            <div className="relative rounded-2xl overflow-hidden border border-[var(--surface-border)] bg-[#0F1115] group">
              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden">
                <img
                  src="/assets/images/hero-uppercut.jpg"
                  alt="Arvand Academy athlete celebrating with raised left-fist uppercut under arena lights"
                  className="w-full h-full object-cover object-[center_30%] group-hover:scale-[1.02] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1115] via-[#0F1115]/25 to-transparent" />
                <button
                  type="button"
                  onClick={() =>
                    setLightboxItem({
                      title: 'Arvand Academy — Hero Arena Action',
                      subtitle: 'Low-Angle Telephoto · Set B Match Kit · Left-Fist Uppercut Celebration',
                      src: '/assets/images/hero-uppercut.jpg',
                    })
                  }
                  aria-label="Expand hero image"
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/50 hover:bg-black/75 text-white backdrop-blur-md border border-white/15 transition cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
                <div className="absolute bottom-0 inset-x-0 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="max-w-xl">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-orange-400">
                      01 / HERO DIRECTION · SET B ALTERNATE KIT
                    </p>
                    <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
                      {lang === 'en'
                        ? 'The Victory Scream & Uppercut in Real Court Motion'
                        : 'فریاد پیروزی و مشت آپرکات در لحظه واقعی مسابقه'}
                    </h2>
                  </div>
                  <span className="font-mono text-[11px] text-slate-300 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 self-start sm:self-auto">
                    Telephoto · Low-Angle Arena Framing
                  </span>
                </div>
              </div>
            </div>

            {/* 2-Column Editorial Brief */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="surface-card p-6 space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#EA580C]">
                  {lang === 'en' ? 'THE BRIEF & OBJECTIVE' : 'بریف و هدف پروژه'}
                </p>
                <h3 className="text-lg font-bold">
                  {lang === 'en' ? 'Beyond a Standard Sports Badge' : 'فراتر از یک نشان ورزشی معمولی'}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {lang === 'en'
                    ? 'Designed for athletes, fans, sponsors, and sports organizations, the Arvand Academy identity captures the emotional peak of professional volleyball—pairing nostalgic court geometry with contemporary high-craft textile execution.'
                    : 'هویت بصری آکادمی اروند برای ورزشکاران، هواداران، اسپانسرها و نهادهای ورزشی طراحی شده تا اوج هیجان والیبال حرفه‌ای را با هندسه کلاسیک و اجرای پارچه‌ای ممتاز ترکیب کند.'}
                </p>
              </div>
              <div className="surface-card p-6 space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#EA580C]">
                  {lang === 'en' ? 'SYSTEM SCOPE' : 'دامنه سیستم هویت'}
                </p>
                <h3 className="text-lg font-bold">
                  {lang === 'en' ? 'Unified Print, Embroidery & Digital' : 'یکپارچگی چاپ، گلدوزی و دیجیتال'}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {lang === 'en'
                    ? 'Every mark, curve, and color token is engineered to perform seamlessly across satin-stitch jersey embroidery, match uniforms (Set A & Set B), arena broadcast graphics, and digital motion reveals.'
                    : 'تمام خطوط، قوس‌ها و کدهای رنگی به‌گونه‌ای مهندسی شده‌اند که در گلدوزی ساتن‌دوزی پیراهن، کیت‌های مسابقه (ست اول و دوم)، گرافیک سالن و موشن دیجیتال بی‌نقص عمل کنند.'}
                </p>
              </div>
            </div>

            {/* Core Pillars 2x2 Grid */}
            <div className="space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-tertiary)]">
                {lang === 'en' ? 'CORE IDENTITY PILLARS' : 'ارکان اصلی هویت برند'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    num: '01',
                    title: { en: 'Volleyball Nostalgia', fa: 'نوستالژی والیبال' },
                    desc: {
                      en: 'Rooted in the iconic curved paneling of classic match volleyballs, reimagined in Deep Navy and Energetic Orange.',
                      fa: 'ریشه‌دار در پنل‌بندی منحنی توپ‌های کلاسیک والیبال با بازآفرینی در سرمه‌ای عمیق و نارنجی پرانرژی.',
                    },
                  },
                  {
                    num: '02',
                    title: { en: 'Competitive Triumph', fa: 'پیروزی مسابقه‌ای' },
                    desc: {
                      en: 'Encodes the upward roar silhouette and boxing-style uppercut gesture athletes unleash after decisive points.',
                      fa: 'بازتاب‌دهنده سیلوئت فریاد رو به بالا و مشت پیروزی ورزشکاران در لحظات تعیین‌کننده مسابقه.',
                    },
                  },
                  {
                    num: '03',
                    title: { en: 'Material Craftsmanship', fa: 'کیفیت تولید و بافت' },
                    desc: {
                      en: 'High-density satin embroidery and custom pinstripe performance knit built for real athletic grit.',
                      fa: 'گلدوزی ساتن‌دوزی پرتراکم و پارچه ورزشی راه‌راه اختصاصی برای عملکرد واقعی در زمین.',
                    },
                  },
                  {
                    num: '04',
                    title: { en: 'Local Roots, Global Stage', fa: 'اصالت بومی، تراز جهانی' },
                    desc: {
                      en: 'Integrates Persian calligraphy ("اروند") inside the emblem core alongside crisp international typography.',
                      fa: 'ادغام حروف فارسی «اروند» در قلب نشان هم‌زمان با تایپوگرافی استاندارد و بین‌المللی.',
                    },
                  },
                ].map((pillar) => (
                  <div key={pillar.num} className="surface-card p-5 space-y-2">
                    <span className="font-mono text-xs font-semibold text-[#EA580C]">
                      {pillar.num}
                    </span>
                    <h4 className="text-sm font-bold">{pillar.title[lang]}</h4>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      {pillar.desc[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ==============================================================
              02 / LOGO PHILOSOPHY & STORYTELLING (4 CORE LAYERS)
          ============================================================== */}
          <section id="story" className="scroll-mt-24 space-y-10">
            <div className="space-y-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#EA580C]">
                02 / {lang === 'en' ? 'LOGO PHILOSOPHY & STORYTELLING' : 'فلسفه و داستان‌سرایی لوگو'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {lang === 'en'
                  ? 'Four Conceptual Layers Inside One Emblem'
                  : 'چهار لایه مفهومی در دل یک نشان'}
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl leading-relaxed">
                {lang === 'en'
                  ? 'The circular Arvand Academy emblem is constructed from four interconnected visual layers—moving from sport origin and raw emotion to Persian typographic symbolism.'
                  : 'نشان دایره‌ای آکادمی اروند از چهار لایه مفهومی به‌هم‌پیوسته ساخته شده است؛ از اصالت توپ والیبال و هیجان پیروزی تا نمادپردازی حروف فارسی.'}
              </p>
            </div>

            {/* Concept 01: 3x4 Horizontal Split-Screen Comparison */}
            <div className="surface-card overflow-hidden">
              <div className="px-5 py-3.5 border-b border-[var(--surface-border)] flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded bg-[#EA580C]/10 text-[#EA580C]">
                    CONCEPT 01 · ORIGIN
                  </span>
                  <h3 className="text-sm font-bold">
                    {lang === 'en'
                      ? 'Vintage Ball Paneling → Embroidered Emblem'
                      : 'پنل‌بندی توپ کلاسیک ← نشان گلدوزی‌شده'}
                  </h3>
                </div>
                <span className="font-mono text-[11px] text-[var(--text-tertiary)]">
                  Split-Screen Geometry Comparison
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[var(--surface-border)]">
                {/* Left Half: Official Flat Vector Emblem */}
                <button
                  type="button"
                  onClick={() =>
                    setLightboxItem({
                      title: 'Arvand Academy — Official Vector Emblem',
                      subtitle: 'Master Flat Vector (Arvand - Final.svg)',
                      src: '/assets/brand/arvand-logo.svg',
                    })
                  }
                  className="p-8 bg-white flex flex-col items-center justify-center gap-4 cursor-pointer group"
                >
                  <div className="w-60 h-60 sm:w-64 sm:h-64 flex items-center justify-center">
                    <img
                      src="/assets/brand/arvand-logo.svg"
                      alt="Arvand Academy Official Vector Emblem"
                      className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <div className="text-center space-y-1">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#EA580C]">
                      {lang === 'en' ? 'MASTER VECTOR EMBLEM' : 'نسخه وکتور رسمی نشان'}
                    </p>
                    <p className="text-xs text-[#4B5563] max-w-xs">
                      {lang === 'en'
                        ? 'Vintage volleyball panel arcs evolved into Deep Navy (#1E1B4B) & Energetic Orange (#EA580C).'
                        : 'قوس‌های پنل توپ کلاسیک والیبال تکامل‌یافته در سرمه‌ای عمیق (#1E1B4B) و نارنجی پرانرژی (#EA580C).'}
                    </p>
                  </div>
                </button>

                {/* Right Half: Finished Embroidered Emblem */}
                <button
                  type="button"
                  onClick={() =>
                    setLightboxItem({
                      title: 'Arvand Academy — Embroidered Circular Emblem',
                      subtitle: 'Satin-Stitch Execution on Set B Black Pinstripe Knit',
                      src: '/assets/images/emblem-macro.jpg',
                    })
                  }
                  className="relative group bg-[#0F1115] overflow-hidden cursor-pointer text-start min-h-[300px]"
                >
                  <img
                    src="/assets/images/emblem-macro.jpg"
                    alt="Macro view of embroidered Arvand Academy circular emblem on black pinstripe knit"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/85 via-black/40 to-transparent">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-orange-400">
                      {lang === 'en' ? 'ARVAND ACADEMY EMBLEM' : 'نشان نهایی آکادمی اروند'}
                    </p>
                    <p className="text-xs text-slate-200 mt-0.5">
                      {lang === 'en'
                        ? 'Direct geometric translation into high-density satin-stitch embroidery.'
                        : 'ترجمه مستقیم هندسی به گلدوزی ساتن‌دوزی با تراکم بالا.'}
                    </p>
                  </div>
                </button>
              </div>
            </div>

            {/* Concepts 02 & 03: Victory Scream & Uppercut Asymmetric Editorial Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-7 surface-card overflow-hidden flex flex-col">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxItem({
                      title: 'Concepts 02 & 03 — Victory Scream & Left-Fist Uppercut',
                      subtitle: '45° Angled Celebration Echoing the Persian "Alef & Vav" Core',
                      src: '/assets/images/hero-uppercut.jpg',
                    })
                  }
                  className="relative flex-1 min-h-[300px] overflow-hidden bg-[#0F1115] cursor-pointer group"
                >
                  <img
                    src="/assets/images/hero-uppercut.jpg"
                    alt="Player raising left fist in uppercut victory roar"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/65 text-orange-400 backdrop-blur-md border border-white/10">
                    CONCEPTS 02 & 03 · EMOTION + SYMBOLISM
                  </span>
                </button>
                <div className="p-5 border-t border-[var(--surface-border)] space-y-1.5">
                  <h3 className="text-sm font-bold">
                    {lang === 'en'
                      ? 'The Victory Roar & "Alef + Vav" (ا و) Uppercut'
                      : 'فریاد پیروزی و حرکت آپرکات «الف و واو»'}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {lang === 'en'
                      ? 'The left-fist upward thrust mirrors the sweeping navy curve of Persian "Alef" (ا) and "Vav" (و), while the orange negative curves frame the tilted-head silhouette of a celebratory scream.'
                      : 'حرکت رو به بالای مشت چپ بازتاب‌دهنده قوس سرمه‌ای حروف «ا» و «و» است و منحنی‌های نارنجی سیلوئت نیم‌رخ سر برافراشته در لحظه فریاد شادی را ترسیم می‌کنند.'}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-6">
                <div className="surface-card overflow-hidden flex-1 flex flex-col">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxItem({
                        title: 'Aerial Power & Court Momentum',
                        subtitle: 'Low-Angle Telephoto · Set A Primary Kit',
                        src: '/assets/images/set-a-spike-hossein.jpg',
                      })
                    }
                    className="relative h-52 overflow-hidden bg-[#0F1115] cursor-pointer group"
                  >
                    <img
                      src="/assets/images/set-a-spike-hossein.jpg"
                      alt="Volleyball player leaping in dark arena"
                      className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </button>
                  <div className="p-4 border-t border-[var(--surface-border)]">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#EA580C]">
                      NEGATIVE SPACE & MOMENTUM
                    </p>
                    <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
                      {lang === 'en'
                        ? 'Generous dark arena headroom amplifies the athlete’s vertical lift and mirrors the emblem’s upward trajectory.'
                        : 'فضای منفی گسترده در بالای کادر، ارتفاع پرش ورزشکار را برجسته کرده و حرکت رو به بالای نشان را تداعی می‌کند.'}
                    </p>
                  </div>
                </div>

                <div className="surface-card p-5 space-y-2.5 bg-gradient-to-br from-[#1E1B4B] to-[#0F1115] text-white border-[#1E1B4B]">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-orange-400">
                      CONCEPT 04 · IDENTITY
                    </span>
                    <span className="text-lg font-bold tracking-wide text-white">اروند</span>
                  </div>
                  <h4 className="text-sm font-bold">
                    {lang === 'en'
                      ? 'Persian Root + International Wordmark'
                      : 'ریشه فارسی در کنار تایپوگرافی بین‌المللی'}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {lang === 'en'
                      ? 'The word Arvand (اروند) anchors the inner symbol while ARVAND ACADEMY orbits the outer ring—ready for both domestic leagues and international tournaments.'
                      : 'واژه «اروند» در هسته مرکزی نشان جای گرفته و عبارت ARVAND ACADEMY حلقه بیرونی را می‌سازد تا برای لیگ‌های داخلی و رقابت‌های بین‌المللی آماده باشد.'}
                  </p>
                </div>
              </div>
            </div>

            {/* 4 Conceptual Layers Breakdown Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {CONCEPT_LAYERS.map((layer) => (
                <div key={layer.num} className="surface-card p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#EA580C]">
                      {layer.num} · {layer.tag[lang]}
                    </span>
                  </div>
                  <h3 className="text-base font-bold">{layer.title[lang]}</h3>
                  <div className="space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    <p>
                      <strong className="text-[var(--text-primary)]">
                        {lang === 'en' ? 'Inspiration: ' : 'الهام: '}
                      </strong>
                      {layer.inspiration[lang]}
                    </p>
                    <p>
                      <strong className="text-[var(--text-primary)]">
                        {lang === 'en' ? 'Meaning: ' : 'معنا: '}
                      </strong>
                      {layer.meaning[lang]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ==============================================================
              03 / LOGO GEOMETRY, CONSTRUCTION GRID & MOTION
          ============================================================== */}
          <section id="geometry" className="scroll-mt-24 space-y-10">
            <div className="space-y-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#EA580C]">
                03 / {lang === 'en' ? 'LOGO GEOMETRY & MOTION' : 'هندسه لوگو و موشن'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {lang === 'en'
                  ? 'Minimal Concentric Arcs & Tangents'
                  : 'سیستم گرید قوس‌های هم‌مرکز و مماس‌ها'}
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl leading-relaxed">
                {lang === 'en'
                  ? 'Constructed on uncluttered concentric circles and aligned radial tangents—rendered in monochrome gray (50% opacity) on pure white before resolving into the official emblem.'
                  : 'ساخته‌شده بر پایه دوایر هم‌مرکز و قوس‌های مماس بدون شلوغی بصری؛ ارائه‌شده با رنگ خاکستری مونوکروم (شفافیت ۵۰ درصد) روی بوم سفید.'}
              </p>
            </div>

            {/* Official Monochrome Construction Grid Card */}
            <div className="surface-card overflow-hidden">
              <button
                type="button"
                onClick={() =>
                  setLightboxItem({
                    title: 'Arvand Academy — Official Logo Geometry & Grid System',
                    subtitle: 'Concentric Arcs & Radial Tangents (Arvand - LOGO GEOMETRY & GRID SYSTEM.PNG)',
                    src: '/assets/brand/arvand-logo-grid.png',
                  })
                }
                className="w-full bg-white p-4 sm:p-8 relative group cursor-pointer block"
              >
                <img
                  src="/assets/brand/arvand-logo-grid.png"
                  alt="Arvand Academy Official Logo Geometry & Grid System"
                  className="w-full max-w-3xl mx-auto h-auto rounded-lg object-contain"
                />
                <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-mono bg-[#0F1115]/80 text-white opacity-0 group-hover:opacity-100 transition">
                  <Maximize2 className="w-3.5 h-3.5" />
                  Inspect Grid
                </span>
              </button>
              <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--surface-border)] border-t border-[var(--surface-border)]">
                <div className="p-4 space-y-1">
                  <p className="font-mono text-[11px] text-[#EA580C]">01 · OUTER RING</p>
                  <h4 className="text-xs font-bold">
                    {lang === 'en' ? 'Embroidered Badge Border' : 'حاشیه دایره‌ای نشان گلدوزی'}
                  </h4>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {lang === 'en'
                      ? 'Defines the outer satin-stitch perimeter and circular silhouette.'
                      : 'تعیین‌کننده محیط بیرونی دوخت ساتن و قاب دایره‌ای نشان.'}
                  </p>
                </div>
                <div className="p-4 space-y-1">
                  <p className="font-mono text-[11px] text-[#EA580C]">02 · MIDDLE RING</p>
                  <h4 className="text-xs font-bold">
                    {lang === 'en' ? 'ARVAND / ACADEMY Track' : 'مدار تایپوگرافی ARVAND / ACADEMY'}
                  </h4>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {lang === 'en'
                      ? 'Anchors ARVAND along the top arc and ACADEMY along the lower arc.'
                      : 'تثبیت‌کننده محل دقیق ARVAND در قوس بالا و ACADEMY در قوس پایین.'}
                  </p>
                </div>
                <div className="p-4 space-y-1">
                  <p className="font-mono text-[11px] text-[#EA580C]">03 · RADIAL ARCS (R1–R4)</p>
                  <h4 className="text-xs font-bold">
                    {lang === 'en' ? 'Parallel Internal Curves' : 'قوس‌های موازی داخلی'}
                  </h4>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {lang === 'en'
                      ? 'Lower orange panel edge and upper navy "Vav" arc share aligned radial tangents.'
                      : 'لبه پایینی بخش نارنجی و قوس بالایی حرف «و» سرمه‌ای هم‌راستای قوس‌های شعاعی هستند.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Official Emblem Interactive Surface Preview */}
            <div className="surface-card overflow-hidden">
              <div
                className={`h-60 sm:h-64 flex items-center justify-center p-8 transition-colors duration-300 ${
                  logoSurface === 'white'
                    ? 'bg-white'
                    : logoSurface === 'dark'
                      ? 'bg-[#0F1115]'
                      : 'bg-[#1E1B4B]'
                }`}
              >
                <div className="w-40 h-40 sm:w-44 sm:h-44 rounded-full bg-white p-3 shadow-md flex items-center justify-center">
                  <img
                    src="/assets/brand/arvand-logo.svg"
                    alt="Arvand Academy Master Emblem Preview"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
              <div className="px-5 py-4 border-t border-[var(--surface-border)] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-bold">
                    {lang === 'en' ? 'Official Master Emblem' : 'نشان اصلی و رسمی آکادمی'}
                  </h4>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {lang === 'en'
                      ? 'Test circular badge contrast on Light, Matte Black, and Deep Navy backgrounds.'
                      : 'بررسی کنتراست نشان روی پس‌زمینه‌های سفید، مشکی مات و سرمه‌ای عمیق.'}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5" role="group" aria-label="Surface preview">
                    <button
                      type="button"
                      onClick={() => setLogoSurface('white')}
                      title="White surface"
                      className={`w-5 h-5 rounded-full bg-white border border-black/20 cursor-pointer transition ${
                        logoSurface === 'white' ? 'ring-2 ring-[#EA580C] ring-offset-2' : ''
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setLogoSurface('dark')}
                      title="Matte Black surface"
                      className={`w-5 h-5 rounded-full bg-[#0F1115] border border-white/25 cursor-pointer transition ${
                        logoSurface === 'dark' ? 'ring-2 ring-[#EA580C] ring-offset-2' : ''
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setLogoSurface('navy')}
                      title="Deep Navy surface"
                      className={`w-5 h-5 rounded-full bg-[#1E1B4B] border border-white/25 cursor-pointer transition ${
                        logoSurface === 'navy' ? 'ring-2 ring-[#EA580C] ring-offset-2' : ''
                      }`}
                    />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <a
                      href="/assets/brand/arvand-logo.svg"
                      download="Arvand_Academy_Logo.svg"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-mono border border-[var(--surface-border)] hover:border-[#EA580C] hover:text-[#EA580C] transition"
                    >
                      <Download className="w-3 h-3" />
                      SVG
                    </a>
                    <a
                      href="/assets/brand/arvand-logo.png"
                      download="Arvand_Academy_Logo.png"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-mono border border-[var(--surface-border)] hover:border-[#EA580C] hover:text-[#EA580C] transition"
                    >
                      <Download className="w-3 h-3" />
                      PNG
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Official Logo Reveal Animation */}
            <MotionPlayer
              title={
                lang === 'en'
                  ? 'Official Logo Formation & Reveal Animation'
                  : 'انیمیشن رسمی شکل‌گیری و نمایش لوگو'
              }
              caption={
                lang === 'en'
                  ? 'Step-by-step minimal grid lines assembling seamlessly into the finished Arvand Academy emblem.'
                  : 'شکل‌گیری گام‌به‌گام خطوط مینیمال گرید و تبدیل نرم آن به نشان نهایی آکادمی اروند.'
              }
              cleanCanvas
            />

            {/* Clear Space & Usage Don'ts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="surface-card p-6 space-y-5">
                <div className="space-y-1">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#EA580C]">
                    {lang === 'en' ? 'CLEAR SPACE & MINIMUM SIZES' : 'حریم امن و حداقل اندازه'}
                  </p>
                  <h3 className="text-base font-bold">
                    {lang === 'en' ? 'Protecting Emblem Legibility' : 'حفظ خوانایی نشان'}
                  </h3>
                </div>
                <div className="rounded-xl bg-[var(--surface-elevated)] p-3 border border-[var(--surface-border)]">
                  <ClearSpaceDiagram />
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[var(--surface-border)]">
                  {[
                    { label: 'Digital Icon', value: '32 px' },
                    { label: 'Web Header', value: '48 px' },
                    { label: 'Print Minimum', value: '24 mm' },
                    { label: 'Jersey Embroidery', value: '55 mm' },
                  ].map((spec) => (
                    <div
                      key={spec.label}
                      className="rounded-lg bg-[var(--surface-elevated)] px-3 py-2 flex items-center justify-between"
                    >
                      <span className="text-xs text-[var(--text-secondary)]">{spec.label}</span>
                      <span className="font-mono text-xs font-semibold">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="surface-card p-6 space-y-5">
                <div className="flex items-center gap-2.5">
                  <span className="p-2 rounded-lg bg-red-500/10 text-red-500">
                    <Ban className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-red-500">
                      {lang === 'en' ? 'USAGE DON’TS' : 'موارد غیرمجاز'}
                    </p>
                    <h3 className="text-base font-bold">
                      {lang === 'en' ? 'Preserve Structural Integrity' : 'حفظ یکپارچگی ساختاری'}
                    </h3>
                  </div>
                </div>
                <ul className="space-y-3 text-xs sm:text-sm text-[var(--text-secondary)]">
                  {(lang === 'en'
                    ? [
                        'Do not stretch, skew, or compress the circular proportions of the emblem.',
                        'Do not substitute Energetic Orange (#EA580C) or Deep Navy (#1E1B4B) with unapproved hues.',
                        'Do not place the emblem on busy photography without its white circular backing.',
                        'Do not alter the kerning or curved arc alignment of ARVAND and ACADEMY.',
                        'Do not add drop shadows, bevels, or heavy neon glows over the flat emblem.',
                        'Do not crowd external sponsor marks inside the 0.25× diameter clear-space zone.',
                      ]
                    : [
                        'تناسب دایره‌ای نشان را نکشید، کج نکنید یا فشرده نسازید.',
                        'رنگ‌های نارنجی پرانرژی (#EA580C) و سرمه‌ای عمیق (#1E1B4B) را با رنگ‌های تاییدنشده جایگزین نکنید.',
                        'نشان را بدون پایه سفید دایره‌ای روی تصاویر شلوغ قرار ندهید.',
                        'فاصله حروف یا قوس نوشتاری ARVAND و ACADEMY را تغییر ندهید.',
                        'از اعمال سایه‌های سنگین، افکت برجسته یا درخشش نئونی روی نشان خودداری کنید.',
                        'لوگوی اسپانسرها را وارد حریم امن ۰.۲۵ برابر قطر نشان نکنید.',
                      ]
                  ).map((rule, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* ==============================================================
              04 / COLOR SYSTEM & CSS DESIGN TOKENS
          ============================================================== */}
          <section id="colors" className="scroll-mt-24 space-y-10">
            <div className="space-y-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#EA580C]">
                04 / {lang === 'en' ? 'COLOR SYSTEM & DESIGN TOKENS' : 'سیستم رنگ و توکن‌های طراحی'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {lang === 'en'
                  ? 'High-Contrast Athletic Palette'
                  : 'پالت رنگی ورزشی با کنتراست بالا'}
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl leading-relaxed">
                {lang === 'en'
                  ? 'Click any swatch or token below to copy its exact HEX value. Built around Deep Navy authority, Energetic Orange velocity, Matte Black apparel grounds, and Set B match accents.'
                  : 'روی هر کارت رنگ کلیک کنید تا کد HEX آن کپی شود. این پالت بر محور اقتدار سرمه‌ای عمیق، انرژی نارنجی، بستر مشکی مات و رنگ‌های تاکیدی کیت دوم شکل گرفته است.'}
              </p>
            </div>

            {/* Primary Brand Colors */}
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-tertiary)]">
                {lang === 'en' ? 'PRIMARY BRAND COLORS' : 'رنگ‌های اصلی برند'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {PRIMARY_COLORS.map(renderColorCard)}
              </div>
            </div>

            {/* Deep Navy → Matte Black Spectrum Banner */}
            <div
              className="rounded-2xl p-6 sm:p-7 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-white/10"
              style={{ background: 'linear-gradient(115deg, #1E1B4B 0%, #14142B 48%, #0F1115 100%)' }}
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-orange-400">
                  ARENA SPECTRUM
                </p>
                <h3 className="text-lg font-bold mt-0.5">
                  {lang === 'en' ? 'Deep Navy to Matte Black' : 'طیف سرمه‌ای عمیق تا مشکی مات'}
                </h3>
                <p className="text-xs text-slate-300 mt-1">
                  {lang === 'en'
                    ? 'Primary dark backdrop pairing for hero banners, broadcast graphics, and Set B knitwear.'
                    : 'ترکیب پس‌زمینه تیره اصلی برای بنرهای هیرو، گرافیک پخش زنده و کیت دوم.'}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {['#1E1B4B', '#0F1115'].map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => copyText(hex, `spectrum-${hex}`)}
                    className="font-mono text-xs px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 inline-flex items-center gap-1.5 transition cursor-pointer"
                  >
                    {copiedKey === `spectrum-${hex}` ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 opacity-75" />
                    )}
                    {hex}
                  </button>
                ))}
              </div>
            </div>

            {/* Neutral & Surface Colors */}
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-tertiary)]">
                {lang === 'en' ? 'NEUTRAL & SURFACE COLORS' : 'رنگ‌های خنثی و سطوح'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {NEUTRAL_COLORS.map(renderColorCard)}
              </div>
            </div>

            {/* Kit Accent Colors (Set B) */}
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-tertiary)]">
                {lang === 'en' ? 'KIT ACCENT COLORS (SET B)' : 'رنگ‌های تاکیدی کیت دوم (Set B)'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {KIT_ACCENT_COLORS.map(renderColorCard)}
              </div>
            </div>

            {/* Light & Dark Surface Tokens Table */}
            <div className="surface-card overflow-hidden">
              <div className="px-5 py-4 border-b border-[var(--surface-border)] flex items-center justify-between">
                <h3 className="text-sm font-bold">
                  {lang === 'en' ? 'Light & Dark UI Surface Tokens' : 'توکن‌های سطوح حالت روشن و تیره'}
                </h3>
                <span className="font-mono text-[11px] text-[var(--text-tertiary)]">
                  Click any HEX to copy
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-start text-xs">
                  <thead>
                    <tr className="border-b border-[var(--surface-border)] bg-[var(--surface-elevated)] font-mono text-[10px] uppercase tracking-wider text-[var(--text-tertiary)]">
                      <th className="py-3 px-5 text-start">Token</th>
                      <th className="py-3 px-5 text-start">Light Mode</th>
                      <th className="py-3 px-5 text-start">Dark Mode</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--surface-border)]">
                    {SURFACE_TOKENS.map((row) => (
                      <tr key={row.token} className="hover:bg-[var(--surface-elevated)]/50 transition">
                        <td className="py-3 px-5 font-medium">{row.token}</td>
                        <td className="py-3 px-5">
                          <button
                            type="button"
                            onClick={() => copyText(row.light, `tbl-l-${row.token}`)}
                            className="inline-flex items-center gap-2 font-mono px-2.5 py-1 rounded-md border border-[var(--surface-border)] bg-[var(--surface-card)] hover:border-orange-500/50 transition cursor-pointer"
                          >
                            <span
                              className="w-3 h-3 rounded-full border border-black/15"
                              style={{ backgroundColor: row.light }}
                            />
                            {copiedKey === `tbl-l-${row.token}` ? 'Copied' : row.light}
                          </button>
                        </td>
                        <td className="py-3 px-5">
                          <button
                            type="button"
                            onClick={() => copyText(row.dark, `tbl-d-${row.token}`)}
                            className="inline-flex items-center gap-2 font-mono px-2.5 py-1 rounded-md border border-[var(--surface-border)] bg-[var(--surface-card)] hover:border-orange-500/50 transition cursor-pointer"
                          >
                            <span
                              className="w-3 h-3 rounded-full border border-white/20"
                              style={{ backgroundColor: row.dark }}
                            />
                            {copiedKey === `tbl-d-${row.token}` ? 'Copied' : row.dark}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* CSS Variables Code Block */}
            <div className="surface-card overflow-hidden">
              <div className="px-5 py-3.5 border-b border-[var(--surface-border)] flex items-center justify-between gap-2 bg-[var(--surface-elevated)]">
                <span className="font-mono text-xs font-semibold">arvand-tokens.css</span>
                <button
                  type="button"
                  onClick={() => copyText(CSS_TOKENS_SNIPPET, 'css-snippet')}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono bg-[var(--surface-card)] border border-[var(--surface-border)] hover:border-orange-500/50 transition cursor-pointer"
                >
                  {copiedKey === 'css-snippet' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      Copied CSS
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy :root Tokens
                    </>
                  )}
                </button>
              </div>
              <pre
                dir="ltr"
                className="p-5 text-xs font-mono leading-relaxed overflow-x-auto bg-[#0F1115] text-slate-200"
              >
                <code>{CSS_TOKENS_SNIPPET}</code>
              </pre>
            </div>
          </section>

          {/* ==============================================================
              05 / TYPOGRAPHY
          ============================================================== */}
          <section id="typography" className="scroll-mt-24 space-y-10">
            <div className="space-y-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#EA580C]">
                05 / {lang === 'en' ? 'TYPOGRAPHY' : 'تایپوگرافی'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {lang === 'en'
                  ? 'Athletic Clarity Across English & Persian'
                  : 'خوانایی ورزشی در زبان انگلیسی و فارسی'}
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl leading-relaxed">
                {lang === 'en'
                  ? 'Pairing geometric sans-serif authority (Inter) with precision technical monospace (JetBrains Mono) and balanced Persian companion typography (Vazirmatn).'
                  : 'ترکیب فونت هندسی مدرن (Inter) برای عناوین انگلیسی، فونت فنی (JetBrains Mono) برای کدها و توکن‌ها و فونت متوازن (Vazirmatn) برای متون فارسی.'}
              </p>
            </div>

            {/* Typeface Specimen Card */}
            <div className="surface-card p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[var(--surface-border)]">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#EA580C]">
                    PRIMARY TYPE SYSTEM
                  </p>
                  <h3 className="text-xl font-bold mt-0.5">Inter · JetBrains Mono · Vazirmatn</h3>
                </div>
                <div className="flex flex-wrap gap-2 font-mono text-[11px]">
                  <span className="px-2.5 py-1 rounded-full bg-[var(--surface-elevated)] border border-[var(--surface-border)]">
                    Display & UI: Inter
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[var(--surface-elevated)] border border-[var(--surface-border)]">
                    Tokens: JetBrains Mono
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[var(--surface-elevated)] border border-[var(--surface-border)]">
                    Persian: Vazirmatn
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { weight: '400', name: 'Regular', role: 'Editorial Body' },
                  { weight: '500', name: 'Medium', role: 'UI Labels' },
                  { weight: '700', name: 'Bold', role: 'Section Headings' },
                  { weight: '800', name: 'ExtraBold', role: 'Hero Display' },
                ].map((item) => (
                  <div
                    key={item.weight}
                    className="rounded-xl p-4 bg-[var(--surface-elevated)] border border-[var(--surface-border)] space-y-2"
                  >
                    <p className="text-4xl tracking-tight" style={{ fontWeight: Number(item.weight) }}>
                      {lang === 'en' ? 'Aa' : 'اب'}
                    </p>
                    <div>
                      <p className="text-xs font-semibold">
                        {item.name} ({item.weight})
                      </p>
                      <p className="font-mono text-[10px] text-[var(--text-tertiary)] mt-0.5">
                        {item.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Type Tester */}
            <div className="surface-card p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#EA580C]">
                  {lang === 'en' ? 'INTERACTIVE LIVE TYPE TESTER' : 'تست زنده تایپوگرافی'}
                </p>
                <span className="font-mono text-[11px] text-[var(--text-tertiary)]">
                  {lang === 'en' ? 'Inter · EN' : 'Vazirmatn · FA'}
                </span>
              </div>

              <input
                type="text"
                value={sampleText}
                onChange={(e) => setSampleText(e.target.value)}
                placeholder={defaultTesterText}
                className="w-full px-4 py-2.5 rounded-xl text-sm border border-[var(--surface-border)] bg-[var(--surface-elevated)] focus:outline-none focus:border-[#EA580C] transition"
              />

              <div className="divide-y divide-[var(--surface-border)]">
                {[
                  { label: 'Display / 36px ExtraBold (800)', cls: 'text-2xl sm:text-4xl font-extrabold tracking-tight' },
                  { label: 'Heading / 24px Bold (700)', cls: 'text-xl sm:text-2xl font-bold tracking-tight' },
                  { label: 'Body / 16px Regular (400)', cls: 'text-base font-normal text-[var(--text-secondary)]' },
                  { label: 'Mono Token / 13px Medium (500)', cls: 'text-[13px] font-mono font-medium uppercase tracking-wider text-[#EA580C]' },
                ].map((row) => (
                  <div key={row.label} className="py-4 space-y-1.5">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-tertiary)]">
                      {row.label}
                    </p>
                    <p className={row.cls}>{activeTesterText}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ==============================================================
              06 / MATCH KITS & UNIFORM DETAILS (SET A & SET B)
          ============================================================== */}
          <section id="kits" className="scroll-mt-24 space-y-10">
            <div className="space-y-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#EA580C]">
                06 / {lang === 'en' ? 'MATCH KITS & UNIFORM DETAILS' : 'کیت‌های مسابقه و جزئیات پیراهن'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {lang === 'en'
                  ? 'Set A (Primary) & Set B (Alternate) Jerseys'
                  : 'کیت اول (سرمه‌ای و سفید) و کیت دوم (راه‌راه مشکی)'}
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl leading-relaxed">
                {lang === 'en'
                  ? 'Engineered for high broadcast legibility and on-court durability—from the official Navy & White Set A uniform to the textured Black Pinstripe Set B alternate kit.'
                  : 'طراحی‌شده برای خوانایی بالا در پخش زنده و دوام در زمین مسابقه؛ از کیت رسمی سرمه‌ای و سفید تا کیت دوم بافت راه‌راه مشکی.'}
              </p>
            </div>

            {/* Kit Specs Comparison Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="surface-card p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#1E1B4B] text-white">
                    SET A · PRIMARY KIT
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="w-3.5 h-3.5 rounded-full bg-[#1E1B4B]" />
                    <span className="w-3.5 h-3.5 rounded-full bg-white border border-black/15" />
                  </div>
                </div>
                <h3 className="text-base font-bold">
                  {lang === 'en' ? 'Classic Navy & White Academy Identity' : 'هویت رسمی سرمه‌ای و سفید آکادمی'}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {lang === 'en'
                    ? 'Clean horizontal navy-and-white color blocking with bold back numbering, vertical ARVAND chest typography, and the circular embroidered sleeve emblem.'
                    : 'بلوک‌بندی کلاسیک سرمه‌ای و سفید همراه با شماره‌گذاری پرقدرت، تایپوگرافی عمودی ARVAND و نشان دایره‌ای روی آستین.'}
                </p>
              </div>

              <div className="surface-card p-5 space-y-3 pinstripe-bg text-white border-white/10">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#EA580C] text-white">
                    SET B · ALTERNATE KIT
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="w-3.5 h-3.5 rounded-full bg-[#0F1115] border border-white/30" />
                    <span className="w-3.5 h-3.5 rounded-full bg-[#7DD3FC]" />
                    <span className="w-3.5 h-3.5 rounded-full bg-[#DC2626]" />
                    <span className="w-3.5 h-3.5 rounded-full bg-[#16A34A]" />
                  </div>
                </div>
                <h3 className="text-base font-bold">
                  {lang === 'en' ? 'Black Striped Knit (Pinstripe Texture)' : 'بافت راه‌راه مشکی (Pinstripe Texture)'}
                </h3>
                <p className="text-xs leading-relaxed text-slate-300">
                  {lang === 'en'
                    ? 'Embroidered circular emblem on the left chest, red-outlined #24, continuous #7DD3FC cyan graphic band across front and back, tri-color collar/cuff trim, and IRAN lower hem typography.'
                    : 'نشان دایره‌ای گلدوزی‌شده روی سینه چپ، شماره ۲۴ با حاشیه قرمز، نوار گرافیکی آبی روشن پیوسته در جلو و پشت، کشباف سه‌رنگ یقه و سرآستین و تایپوگرافی IRAN در پایین پشت پیراهن.'}
                </p>
              </div>
            </div>

            {/* Filter Toolbar */}
            <div className="flex flex-wrap items-center gap-2">
              {[
                { key: 'all' as const, label: lang === 'en' ? 'All Kits (10)' : 'همه کیت‌ها (۱۰)' },
                { key: 'set-b' as const, label: lang === 'en' ? 'Set B · Black Pinstripe (5)' : 'کیت دوم · مشکی راه‌راه (۵)' },
                { key: 'set-a' as const, label: lang === 'en' ? 'Set A · Navy & White (5)' : 'کیت اول · سرمه‌ای و سفید (۵)' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setKitFilter(tab.key)}
                  className={`px-4 py-1.5 rounded-full text-xs font-mono transition cursor-pointer border ${
                    kitFilter === tab.key
                      ? 'bg-[#EA580C] text-white border-[#EA580C] font-semibold'
                      : 'bg-[var(--surface-card)] text-[var(--text-secondary)] border-[var(--surface-border)] hover:border-orange-500/40'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Match Kits Gallery Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredKits.map((photo) => (
                <div
                  key={photo.id}
                  className={`surface-card overflow-hidden flex flex-col group ${
                    photo.featured && kitFilter === 'all' ? 'md:col-span-2' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxItem({
                        title: photo.title[lang],
                        subtitle: photo.badge,
                        src: photo.src,
                      })
                    }
                    className={`relative w-full overflow-hidden bg-[#0F1115] cursor-pointer ${
                      photo.featured && kitFilter === 'all' ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.title[lang]}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 font-mono text-[10px] px-2.5 py-1 rounded-full bg-black/65 text-white backdrop-blur-md border border-white/10">
                      {photo.badge}
                    </span>
                    <span className="absolute top-3 right-3 p-2 rounded-full bg-black/55 text-white opacity-0 group-hover:opacity-100 transition backdrop-blur-md">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </button>
                  <div className="p-4 flex items-start justify-between gap-4 border-t border-[var(--surface-border)]">
                    <div className="space-y-1 min-w-0">
                      <h4 className="text-sm font-bold">{photo.title[lang]}</h4>
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                        {photo.caption[lang]}
                      </p>
                    </div>
                    <a
                      href={photo.src}
                      download
                      aria-label={`Download ${photo.title.en}`}
                      className="p-2 rounded-lg border border-[var(--surface-border)] hover:border-orange-500/50 hover:text-[#EA580C] transition shrink-0"
                    >
                      <Download className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ==============================================================
              07 / CRAFTSMANSHIP & MACRO ART DIRECTION
          ============================================================== */}
          <section id="craftsmanship" className="scroll-mt-24 space-y-10">
            <div className="space-y-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#EA580C]">
                07 / {lang === 'en' ? 'CRAFTSMANSHIP & ART DIRECTION' : 'جزئیات تولید، دوخت و کارگردانی عکاسی'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {lang === 'en'
                  ? 'Thread Density, Knit Texture & Optical Standards'
                  : 'تراکم دوخت، بافت پارچه و استانداردهای عکاسی'}
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl leading-relaxed">
                {lang === 'en'
                  ? 'High-density satin-stitch embroidery sewn directly onto pinstripe performance knit—documented with wide-aperture macro optics so every thread directional angle stands clear.'
                  : 'گلدوزی ساتن‌دوزی پرتراکم که به‌طور مستقیم روی بافت راه‌راه اجرا شده و با لنزهای ماکرو با دیافراگم باز ثبت شده تا کوچک‌ترین جزئیات نخ و بافت نمایان باشد.'}
              </p>
            </div>

            {/* Photography Art Direction Banner */}
            <div className="surface-card p-5 flex flex-col md:flex-row md:items-center gap-5 bg-[var(--surface-elevated)]/60">
              <div className="p-3 rounded-xl bg-[#EA580C]/10 text-[#EA580C] self-start shrink-0">
                <Camera className="w-5 h-5" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1 text-xs">
                <div className="space-y-1">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#EA580C]">
                    ACTION & HERO OPTICS
                  </p>
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    {lang === 'en'
                      ? 'Telephoto focal lengths from a low angle with generous dark arena negative space above the athlete.'
                      : 'لنز تله‌فوتو از زاویه پایین با فضای منفی گسترده و تیره در بالای سر ورزشکار.'}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#EA580C]">
                    MACRO CRAFT OPTICS
                  </p>
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    {lang === 'en'
                      ? 'Leica 35mm & 50mm at f/1.2 plus 0.5 cm close macro framing focused on satin embroidery and knit grain.'
                      : 'لنزهای لایکا ۳۵ و ۵۰ میلی‌متری در دیافراگم f/1.2 همراه با ماکرو ۰.۵ سانتی‌متری روی دوخت و بافت.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Asymmetric Bento Gallery */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CRAFT_PHOTOS.map((photo) => (
                <div
                  key={photo.id}
                  className={`surface-card overflow-hidden flex flex-col group ${
                    photo.featured ? 'md:col-span-2' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxItem({
                        title: photo.title[lang],
                        subtitle: photo.badge,
                        src: photo.src,
                      })
                    }
                    className={`relative w-full overflow-hidden bg-[#0F1115] cursor-pointer ${
                      photo.featured ? 'aspect-[16/9]' : 'aspect-square'
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.title[lang]}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 font-mono text-[10px] px-2.5 py-1 rounded-full bg-black/70 text-orange-400 backdrop-blur-md border border-white/10">
                      {photo.badge}
                    </span>
                    <span className="absolute top-3 right-3 p-2 rounded-full bg-black/55 text-white opacity-0 group-hover:opacity-100 transition backdrop-blur-md">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </button>
                  <div className="p-4 flex items-start justify-between gap-4 border-t border-[var(--surface-border)]">
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold">{photo.title[lang]}</h4>
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                        {photo.caption[lang]}
                      </p>
                    </div>
                    <a
                      href={photo.src}
                      download
                      aria-label={`Download ${photo.title.en}`}
                      className="p-2 rounded-lg border border-[var(--surface-border)] hover:border-orange-500/50 hover:text-[#EA580C] transition shrink-0"
                    >
                      <Download className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ==============================================================
              08 / BRAND ASSETS & DOWNLOADS
          ============================================================== */}
          <section id="assets" className="scroll-mt-24 space-y-8">
            <div className="space-y-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#EA580C]">
                08 / {lang === 'en' ? 'BRAND ASSETS & DOWNLOADS' : 'فایل‌های رسمی و دانلودها'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {lang === 'en' ? 'Production-Ready Brand Kit' : 'پکیج آماده تولید برند'}
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
                {lang === 'en'
                  ? 'Direct access to official motion files, CSS design tokens, and high-resolution emblem & campaign photography.'
                  : 'دسترسی مستقیم به فایل موشن رسمی، توکن‌های طراحی CSS و تصاویر باکیفیت نشان و کمپین.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  icon: Sparkles,
                  tag: 'SVG · MASTER VECTOR',
                  title: { en: 'Official Arvand Logo (SVG)', fa: 'لوگوی رسمی اروند (SVG)' },
                  desc: {
                    en: 'Scalable master vector file for digital, print, and large-format arena signage.',
                    fa: 'فایل وکتور رسمی و بی‌نهایت مقیاس‌پذیر برای وب، چاپ و تابلوهای سالن.',
                  },
                  href: '/assets/brand/arvand-logo.svg',
                  filename: 'Arvand_Academy_Logo.svg',
                },
                {
                  icon: ImageIcon,
                  tag: 'PNG · HIGH-RES',
                  title: { en: 'Official Arvand Logo (PNG)', fa: 'لوگوی رسمی اروند (PNG)' },
                  desc: {
                    en: 'High-resolution transparent PNG ready for presentations, overlays, and social.',
                    fa: 'فایل PNG باکیفیت آماده برای ارائه‌ها، شبکه‌های اجتماعی و گرافیک.',
                  },
                  href: '/assets/brand/arvand-logo.png',
                  filename: 'Arvand_Academy_Logo.png',
                },
                {
                  icon: Maximize2,
                  tag: 'PNG · CONSTRUCTION GRID',
                  title: { en: 'Logo Geometry & Grid System', fa: 'گرید هندسی و ساختاری لوگو' },
                  desc: {
                    en: 'Official concentric arcs and radial tangents (R1–R4) construction blueprint.',
                    fa: 'نقشه رسمی قوس‌های هم‌مرکز و شعاع‌های ساختاری (R1–R4) لوگو.',
                  },
                  href: '/assets/brand/arvand-logo-grid.png',
                  filename: 'Arvand_Logo_Geometry_Grid.png',
                },
                {
                  icon: Film,
                  tag: 'MP4 · 1080P',
                  title: { en: 'Logo Formation Motion', fa: 'ویدیوی موشن لوگو' },
                  desc: {
                    en: 'Clean grid-to-emblem reveal animation for broadcast & digital intros.',
                    fa: 'انیمیشن رسمی تبدیل گرید به نشان برای ویدیوها و پخش دیجیتال.',
                  },
                  href: '/assets/video/arvand-logo-motion.mp4',
                  filename: 'Arvand_Academy_Logo_Motion.mp4',
                },
                {
                  icon: FileCode2,
                  tag: 'CSS · :ROOT',
                  title: { en: 'Brand CSS Design Tokens', fa: 'فایل توکن‌های رنگی CSS' },
                  desc: {
                    en: 'Exact :root variables for primary, neutral, and Set B accent colors.',
                    fa: 'متغیرهای دقیق :root برای رنگ‌های اصلی، خنثی و کیت دوم.',
                  },
                  href: '/assets/arvand-tokens.css',
                  filename: 'arvand-tokens.css',
                },
                {
                  icon: ImageIcon,
                  tag: 'JPG · MACRO',
                  title: { en: 'Embroidered Emblem Reference', fa: 'مرجع ماکرو نشان گلدوزی‌شده' },
                  desc: {
                    en: 'High-resolution straight-on reference for embroidery & apparel vendors.',
                    fa: 'تصویر مرجع باکیفیت مستقیم برای تولیدکنندگان پوشاک و گلدوزی.',
                  },
                  href: '/assets/images/emblem-macro.jpg',
                  filename: 'Arvand_Emblem_Embroidery_Macro.jpg',
                },
              ].map((asset) => {
                const Icon = asset.icon;
                return (
                  <a
                    key={asset.filename}
                    href={asset.href}
                    download={asset.filename}
                    className="surface-card p-5 flex items-start justify-between gap-4 group"
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div className="p-2.5 rounded-xl bg-[var(--surface-elevated)] text-[#EA580C] shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="space-y-1 min-w-0">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-tertiary)]">
                          {asset.tag}
                        </span>
                        <h3 className="text-sm font-bold group-hover:text-[#EA580C] transition">
                          {asset.title[lang]}
                        </h3>
                        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                          {asset.desc[lang]}
                        </p>
                      </div>
                    </div>
                    <Download className="w-4 h-4 text-[var(--text-tertiary)] group-hover:text-[#EA580C] shrink-0 mt-1 transition" />
                  </a>
                );
              })}
            </div>
          </section>

          {/* Footer */}
          <footer className="pt-10 pb-8 border-t border-[var(--surface-border)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[var(--text-secondary)]">
            <div className="flex items-center gap-3">
              <ArvandLogoBadge className="w-7 h-7 shrink-0" />
              <div>
                <p className="font-semibold text-[var(--text-primary)]">
                  {lang === 'en' ? 'Arvand Academy' : 'آکادمی والیبال اروند'}
                </p>
                <p className="text-[11px] text-[var(--text-tertiary)]">
                  Brand Identity, Emblem & Art Direction by Mohammad Hossein Ahmadi
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 font-mono text-[11px]">
              <span className="px-2.5 py-1 rounded-full bg-[var(--surface-elevated)] border border-[var(--surface-border)]">
                Brand Book v1.0
              </span>
              <a href="#overview" className="hover:text-[#EA580C] transition">
                Back to top ↑
              </a>
            </div>
          </footer>
        </main>
      </div>

      {/* Lightbox Modal */}
      <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}
