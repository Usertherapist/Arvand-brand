export type Lang = 'en' | 'fa';

export interface NavItem {
  id: string;
  num: string;
  label: Record<Lang, string>;
}

export interface ColorToken {
  name: Record<Lang, string>;
  cssVar: string;
  hex: string;
  role: Record<Lang, string>;
  lightText?: boolean;
  border?: boolean;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  category: 'set-a' | 'set-b' | 'craft';
  badge: string;
  title: Record<Lang, string>;
  caption: Record<Lang, string>;
  featured?: boolean;
  aspect?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'overview', num: '01', label: { en: 'Overview & Brief', fa: 'معرفی و بریف' } },
  { id: 'story', num: '02', label: { en: 'Logo Storytelling', fa: 'داستان‌سرایی لوگو' } },
  { id: 'geometry', num: '03', label: { en: 'Geometry & Motion', fa: 'هندسه و موشن' } },
  { id: 'colors', num: '04', label: { en: 'Color System', fa: 'سیستم رنگ' } },
  { id: 'typography', num: '05', label: { en: 'Typography', fa: 'تایپوگرافی' } },
  { id: 'kits', num: '06', label: { en: 'Match Kits', fa: 'کیت‌های مسابقه' } },
  { id: 'craftsmanship', num: '07', label: { en: 'Craftsmanship', fa: 'جزئیات تولید و دوخت' } },
  { id: 'assets', num: '08', label: { en: 'Brand Assets', fa: 'فایل‌ها و دانلودها' } },
];

export const PRIMARY_COLORS: ColorToken[] = [
  {
    name: { en: 'Deep Navy Blue', fa: 'سرمه‌ای عمیق اروند' },
    cssVar: '--arvand-navy',
    hex: '#1E1B4B',
    role: {
      en: 'Authority, competitive focus, primary emblem letterforms (Alef & Vav), and Set A base.',
      fa: 'اقتدار، تمرکز مسابقه‌ای، فرم‌های اصلی حروف (الف و واو) و رنگ پایه کیت اول.',
    },
    lightText: true,
  },
  {
    name: { en: 'Energetic Orange', fa: 'نارنجی پرانرژی' },
    cssVar: '--arvand-orange',
    hex: '#EA580C',
    role: {
      en: 'High-voltage evolution of vintage volleyball yellow—ignition, passion, and decisive triumph.',
      fa: 'تکامل پرانرژی زرد توپ‌های کلاسیک والیبال؛ نماد هیجان، اشتیاق و پیروزی قاطع.',
    },
    lightText: true,
  },
];

export const NEUTRAL_COLORS: ColorToken[] = [
  {
    name: { en: 'Matte Black', fa: 'مشکی مات' },
    cssVar: '--arvand-black',
    hex: '#0F1115',
    role: {
      en: 'Set B pinstripe jersey base, arena photography backdrop, and dark editorial sections.',
      fa: 'رنگ پایه کیت دوم راه‌راه، پس‌زمینه عکاسی سالن و بخش‌های ادیتوریال تیره.',
    },
    lightText: true,
  },
  {
    name: { en: 'Pure White', fa: 'سفید خالص' },
    cssVar: '--arvand-white',
    hex: '#FFFFFF',
    role: {
      en: 'Circular embroidered emblem canvas, Set A contrast panels, and clean documentation space.',
      fa: 'بوم پس‌زمینه نشان دایره‌ای گلدوزی‌شده، پنل‌های کنتراست کیت اول و فضای تمیز مستندات.',
    },
    lightText: false,
    border: true,
  },
  {
    name: { en: 'Neutral Grid Gray', fa: 'خاکستری گرید' },
    cssVar: '--arvand-gray-grid',
    hex: '#6B7280',
    role: {
      en: 'Concentric construction grid lines, technical annotations, and monochrome guides (50% opacity).',
      fa: 'خطوط گرید هندسی هم‌مرکز، راهنماهای فنی و نمایش مونوکروم با شفافیت ۵۰ درصد.',
    },
    lightText: true,
  },
];

export const KIT_ACCENT_COLORS: ColorToken[] = [
  {
    name: { en: 'Cyan Graphic Accent', fa: 'آبی روشن گرافیکی' },
    cssVar: '--arvand-cyan-accent',
    hex: '#7DD3FC',
    role: {
      en: 'Continuous linear-pattern graphic band wrapping across the lower front and back of Set B.',
      fa: 'نوار گرافیکی مستطیلی با پترن خطی در بخش پایینی جلو و پشت پیراهن کیت دوم.',
    },
    lightText: false,
  },
  {
    name: { en: 'Crimson Red Accent', fa: 'قرمز زرشکی' },
    cssVar: '--arvand-red-accent',
    hex: '#DC2626',
    role: {
      en: 'Collar V-trim, sleeve cuff details, player number outlines, and Academy wordmark accent.',
      fa: 'نوار یقه، سرآستین، حاشیه شماره بازیکنان و رنگ تاکیدی واژه Academy روی پیراهن.',
    },
    lightText: true,
  },
  {
    name: { en: 'Heritage Green Trim', fa: 'سبز حاشیه یقه' },
    cssVar: '--arvand-green-accent',
    hex: '#16A34A',
    role: {
      en: 'Subtle collar and sleeve-cuff accent completing the national athletic trim on Set B.',
      fa: 'جزئیات ظریف یقه و سرآستین تکمیل‌کننده هویت ورزشی در کیت دوم.',
    },
    lightText: true,
  },
];

export const SURFACE_TOKENS = [
  { token: 'Canvas Background', light: '#F8F9FB', dark: '#0B0D12' },
  { token: 'Card Surface', light: '#FFFFFF', dark: '#12151E' },
  { token: 'Elevated Surface', light: '#F3F4F6', dark: '#1A1E2B' },
  { token: 'Border Subtle', light: '#E2E5EC', dark: '#252A3A' },
  { token: 'Text Primary', light: '#0F1115', dark: '#F8FAFC' },
  { token: 'Text Secondary', light: '#4B5563', dark: '#94A3B8' },
  { token: 'Brand Accent', light: '#EA580C', dark: '#EA580C' },
  { token: 'Brand Anchor', light: '#1E1B4B', dark: '#7DD3FC' },
];

export const CONCEPT_LAYERS = [
  {
    num: '01',
    tag: { en: 'ORIGIN', fa: 'اصالت' },
    title: { en: 'Vintage Ball Paneling & Geometry', fa: 'پنل‌بندی و هندسه توپ کلاسیک' },
    inspiration: {
      en: 'Curved panel layouts and seam lines inspired by classic volleyballs (nostalgic general models).',
      fa: 'چیدمان منحنی پنل‌ها و خطوط دوخت برگرفته از توپ‌های کلاسیک و نوستالژیک والیبال.',
    },
    meaning: {
      en: 'Traditional yellow and blue panels evolve into Warm Energetic Orange (#EA580C) and Deep Navy Blue (#1E1B4B), creating an unmistakable brand signature.',
      fa: 'پنل‌های سنتی زرد و آبی به نارنجی گرم و پرانرژی (#EA580C) و سرمه‌ای عمیق (#1E1B4B) تکامل یافته‌اند تا امضایی متمایز و ماندگار بسازند.',
    },
  },
  {
    num: '02',
    tag: { en: 'EMOTION', fa: 'احساس' },
    title: { en: 'The Victory Scream Silhouette', fa: 'سیلوئت فریاد پیروزی' },
    inspiration: {
      en: 'Hidden within the emblem’s internal curves sits the side-profile silhouette of a volleyball player tilting their head upward in a celebratory roar.',
      fa: 'در میان قوس‌های داخلی نشان، سیلوئت نیم‌رخ والیبالیستی نهفته است که سر خود را در لحظه فریاد شادی به سمت بالا گرفته است.',
    },
    meaning: {
      en: 'Captures high-voltage energy, competitive drive, and pure emotional release at the decisive point of a match.',
      fa: 'تجسم انرژی پرتنش، انگیزه رقابتی و رهایی احساسی خالص در امتیاز سرنوشت‌ساز مسابقه.',
    },
  },
  {
    num: '03',
    tag: { en: 'SYMBOLISM', fa: 'نمادپردازی' },
    title: { en: 'Uppercut Victory Gesture — "Alef & Vav"', fa: 'حرکت مشت پیروزی (آپرکات) — «الف و واو»' },
    inspiration: {
      en: 'The deep navy Persian characters "Alef" (ا) and "Vav" (و) at the center form the dynamic arc of a clenched fist driving upward like a boxing uppercut.',
      fa: 'حروف فارسی سرمه‌ای «ا» و «و» در مرکز نشان، خط پویای یک مشت گره‌کرده را می‌سازند که مانند آپرکات بوکس به سمت بالا پرتاب می‌شود.',
    },
    meaning: {
      en: 'The signature triumph gesture athletes throw after a decisive block or kill—projecting strength, momentum, and unstoppable victory.',
      fa: 'حرکت نمادین پیروزی که ورزشکاران پس از یک امتیاز بزرگ اجرا می‌کنند؛ نمایانگر قدرت، شتاب و پیروزی قاطع.',
    },
  },
  {
    num: '04',
    tag: { en: 'IDENTITY', fa: 'هویت' },
    title: { en: 'Typography & Naming — "Arvand"', fa: 'تایپوگرافی و نام‌گذاری — «اروند»' },
    inspiration: {
      en: 'Natural integration of the Persian word Arvand (اروند) into the core circular geometry, framed by the uppercase English wordmark ARVAND ACADEMY.',
      fa: 'ادغام طبیعی واژه فارسی «اروند» در هندسه مرکزی نشان، همراه با تایپوگرافی دایره‌ای انگلیسی ARVAND ACADEMY.',
    },
    meaning: {
      en: 'Balances local roots and cultural pride with international professional sports presentation.',
      fa: 'تعادل میان ریشه‌های بومی و غرور فرهنگی با استانداردهای بین‌المللی ورزش حرفه‌ای.',
    },
  },
];

export const KIT_PHOTOS: GalleryPhoto[] = [
  {
    id: 'set-b-front-closeup',
    src: '/assets/images/set-b-front-closeup.jpg',
    category: 'set-b',
    badge: 'SET B · FRONT',
    title: { en: 'Alternate Kit — Front Architecture', fa: 'کیت دوم — معماری جلوی پیراهن' },
    caption: {
      en: 'Black pinstripe knit jersey with satin-stitched left-chest emblem, red-outlined #24, Arvand Academy wordmark, and continuous cyan linear graphic band.',
      fa: 'پیراهن بافت راه‌راه مشکی با نشان گلدوزی‌شده روی سینه چپ، شماره ۲۴ با کادر قرمز، نشان‌واره Arvand Academy و نوار گرافیکی آبی روشن.',
    },
    featured: true,
  },
  {
    id: 'set-b-back-closeup',
    src: '/assets/images/set-b-back-closeup.jpg',
    category: 'set-b',
    badge: 'SET B · BACK',
    title: { en: 'Alternate Kit — Back Typography & Hem', fa: 'کیت دوم — تایپوگرافی پشت پیراهن' },
    caption: {
      en: 'Player name above bold white-and-crimson numbering, continuous #7DD3FC graphic band, sleeve emblem, and IRAN typography at the lower hem.',
      fa: 'نام بازیکن بالای شماره سفید با حاشیه قرمز، ادامه نوار گرافیکی آبی روشن، نشان روی آستین و تایپوگرافی IRAN در پایین پیراهن.',
    },
  },
  {
    id: 'set-b-front-action',
    src: '/assets/images/set-b-front-action.jpg',
    category: 'set-b',
    badge: 'SET B · COURT',
    title: { en: 'Match Presence — Front Angle', fa: 'حضور در زمین — نمای جلو' },
    caption: {
      en: 'Green, white, and crimson collar and cuff trim paired with textured matte black pinstripe fabric under live arena lighting.',
      fa: 'نوار یقه و سرآستین سبز، سفید و قرمز در کنار بافت راه‌راه مشکی مات زیر نور سالن مسابقات.',
    },
  },
  {
    id: 'set-b-back-raised',
    src: '/assets/images/set-b-back-raised.jpg',
    category: 'set-b',
    badge: 'SET B · DETAIL',
    title: { en: 'Sleeve Patch & Back Continuity', fa: 'نشان آستین و پیوستگی پشت' },
    caption: {
      en: 'High-contrast circular emblem positioned cleanly on the sleeve beside tri-color cuff ribbing during celebratory reach.',
      fa: 'جای‌گذاری دقیق نشان دایره‌ای روی آستین در کنار کشباف سه‌رنگ سرآستین.',
    },
  },
  {
    id: 'set-b-back-net',
    src: '/assets/images/set-b-back-net.jpg',
    category: 'set-b',
    badge: 'SET B · NET PLAY',
    title: { en: 'At the Net — Live Match Visibility', fa: 'روی تور — خوانایی در جریان بازی' },
    caption: {
      en: 'High legibility of back numbering, cyan graphic band, and sleeve marks from court-side telephoto angles.',
      fa: 'خوانایی بالای شماره پشت، نوار آبی روشن و نشان‌های آستین در زوایای تله‌فوتو کنار زمین.',
    },
  },
  {
    id: 'set-a-spike-hossein',
    src: '/assets/images/set-a-spike-hossein.jpg',
    category: 'set-a',
    badge: 'SET A · PRIMARY',
    title: { en: 'Primary Kit — Navy & White Elevation', fa: 'کیت اول — سرمه‌ای و سفید در اوج پرش' },
    caption: {
      en: 'Classic Deep Navy (#1E1B4B) and Pure White official academy palette captured from a low angle against dark arena negative space.',
      fa: 'پالت رسمی و کلاسیک سرمه‌ای عمیق (#1E1B4B) و سفید خالص آکادمی، ثبت‌شده از زاویه پایین با فضای منفی سالن.',
    },
    featured: true,
  },
  {
    id: 'set-a-receive-closeup',
    src: '/assets/images/set-a-receive-closeup.jpg',
    category: 'set-a',
    badge: 'SET A · RECEIVE',
    title: { en: 'Sleeve Emblem & Ball Synergy', fa: 'هماهنگی نشان آستین و توپ مسابقه' },
    caption: {
      en: 'Close-up defensive reception highlighting the crisp circular Arvand Academy emblem on the sleeve in live focus.',
      fa: 'نمای نزدیک دریافت دفاعی با تاکید بر خوانایی نشان دایره‌ای آکادمی اروند روی آستین.',
    },
  },
  {
    id: 'set-a-dig-court',
    src: '/assets/images/set-a-dig-court.jpg',
    category: 'set-a',
    badge: 'SET A · FRONT',
    title: { en: 'Asymmetric Navy-White Front Split', fa: 'ترکیب نامتقارن سرمه‌ای و سفید' },
    caption: {
      en: 'Clean vertical ARVAND chest lettering, geometric volley motif, and official sleeve badge on court.',
      fa: 'تایپوگرافی عمودی ARVAND روی سینه، موتیف هندسی والیبال و نشان رسمی روی آستین.',
    },
  },
  {
    id: 'set-a-spike-seyyed',
    src: '/assets/images/set-a-spike-seyyed.jpg',
    category: 'set-a',
    badge: 'SET A · ATTACK',
    title: { en: 'Net Dominance — Set A Back', fa: 'تسلط روی تور — نمای پشت کیت اول' },
    caption: {
      en: 'Horizontal navy-and-white blocking ensures unmistakable team recognition across crowded arena broadcasts.',
      fa: 'بلوک‌بندی افقی سرمه‌ای و سفید که تشخیص سریع تیم را در سالن‌های پرتماشاگر تضمین می‌کند.',
    },
  },
  {
    id: 'set-a-spike-ali',
    src: '/assets/images/set-a-spike-ali.jpg',
    category: 'set-a',
    badge: 'SET A · ACTION',
    title: { en: 'Aerial Momentum — Official Academy Uniform', fa: 'شتاب پروازی — لباس رسمی آکادمی' },
    caption: {
      en: 'Balanced athletic cut with coordinated navy shorts and white trim stripes for full range of motion.',
      fa: 'برش ورزشی متوازن همراه با شورت سرمه‌ای هماهنگ و خطوط سفید برای آزادی کامل حرکت.',
    },
  },
];

export const CRAFT_PHOTOS: GalleryPhoto[] = [
  {
    id: 'craft-machine-wide',
    src: '/assets/images/craft-machine-wide.jpg',
    category: 'craft',
    badge: 'PRODUCTION · 35MM F/1.2',
    title: { en: 'Industrial Multi-Needle Embroidery', fa: 'گلدوزی صنعتی چندسوزنه' },
    caption: {
      en: 'High-density satin-stitch embroidery executed directly inside the industrial hoop onto Set B black pinstripe knit fabric.',
      fa: 'گلدوزی ساتن‌دوزی با تراکم بالا که به‌صورت مستقیم در کارگاه صنعتی روی پارچه بافت راه‌راه مشکی کیت دوم اجرا می‌شود.',
    },
    featured: true,
  },
  {
    id: 'craft-needle-macro',
    src: '/assets/images/craft-needle-macro.jpg',
    category: 'craft',
    badge: 'MACRO · 50MM F/1.2',
    title: { en: 'Needle & Hoop Precision', fa: 'دقت سوزن و کارگاه گلدوزی' },
    caption: {
      en: 'Tensioned white circular base receiving interlocking deep navy and energetic orange thread fills with zero edge bleed.',
      fa: 'اجرای دقیق نخ‌های سرمه‌ای عمیق و نارنجی پرانرژی روی پایه سفید دایره‌ای بدون کوچک‌ترین خطای لبه‌ای.',
    },
  },
  {
    id: 'emblem-macro',
    src: '/assets/images/emblem-macro.jpg',
    category: 'craft',
    badge: 'ULTRA-MACRO · 0.5CM',
    title: { en: 'Finished Satin-Stitch Emblem', fa: 'ماکرو نهایی نشان گلدوزی‌شده' },
    caption: {
      en: 'Directional stitch angles follow the emblem’s concentric arcs, elevating tactile sheen across both ARVAND ACADEMY lettering and central Alef-Vav curves.',
      fa: 'زاویه دوخت نخ‌ها هم‌راستا با قوس‌های هم‌مرکز نشان است تا درخشش لمسی روی حروف ARVAND ACADEMY و قوس‌های مرکزی «الف و واو» دوچندان شود.',
    },
  },
];
