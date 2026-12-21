export type TabId = 'intel' | 'notes' | 'audio' | 'bank' | 'mock' | 'cards' | 'tracker' | 'pdfs';

export interface RouteState {
  tab: TabId;
  param?: string;
}

const VALID_TABS: TabId[] = ['intel', 'notes', 'audio', 'bank', 'mock', 'cards', 'tracker', 'pdfs'];

export function getBasePath(): string {
  const raw = import.meta.env.BASE_URL || '/';
  if (raw === './' || raw === '.') {
    // Fallback detection for GitHub Pages repo subpaths
    const p = typeof window !== 'undefined' ? window.location.pathname : '/';
    if (p.startsWith('/tgt-24-socsc')) return '/tgt-24-socsc';
    if (p.startsWith('/tgt-24')) return '/tgt-24';
    return '';
  }
  return raw.endsWith('/') ? raw.slice(0, -1) : raw;
}

export function parseRoute(pathname: string): RouteState {
  const base = getBasePath();
  let rel = pathname;
  if (base && rel.startsWith(base)) {
    rel = rel.slice(base.length);
  }
  rel = rel.replace(/^\/+|\/+$/g, '');
  if (!rel) return { tab: 'intel' };

  const [first, ...rest] = rel.split('/');
  const param = rest.length > 0 ? decodeURIComponent(rest.join('/')) : undefined;

  if (first === 'strategy' || first === 'intel') return { tab: 'intel', param };
  if (first === 'audiobooks' || first === 'audio') return { tab: 'audio', param };
  if (first === 'flashcards' || first === 'cards') return { tab: 'cards', param };
  if (VALID_TABS.includes(first as TabId)) {
    return { tab: first as TabId, param };
  }
  return { tab: 'intel' };
}

export function buildUrl(tab: TabId, param?: string): string {
  const base = getBasePath();
  const segment =
    tab === 'intel' ? '' : tab === 'audio' ? 'audiobooks' : tab === 'cards' ? 'flashcards' : tab;
  if (!segment) return base ? `${base}/` : '/';
  const encodedParam = param ? `/${encodeURIComponent(param)}` : '';
  return `${base}/${segment}${encodedParam}`;
}

export interface MetaSpec {
  title: string;
  description: string;
}

export function getRouteMeta(
  route: RouteState,
  lang: 'hi' | 'en',
  subjectKey: 'math' | 'socsc',
  extraTitle?: string
): MetaSpec {
  const isMath = subjectKey === 'math';
  const subjHi = isMath ? 'UP TGT गणित 2026' : 'UP TGT सामाजिक विज्ञान 2026';
  const subjEn = isMath ? 'UP TGT Maths 2026' : 'UP TGT Social Science 2026';
  const brand = lang === 'hi' ? `${subjHi} (24 Dec)` : `${subjEn} (24 Dec)`;

  const map: Record<TabId, { hi: [string, string]; en: [string, string] }> = {
    intel: {
      hi: [
        `समिति विश्लेषण व रणनीति — ${brand}`,
        `UPESSC Advt. 07/2026 ${subjHi} परीक्षा पैटर्न, वेटेज मैट्रिक्स, समिति हाइपोथीसिस व नेगेटिव मार्किंग रणनीति।`
      ],
      en: [
        `Committee Strategy & Weightage — ${brand}`,
        `UPESSC Advt. 07/2026 ${subjEn} exam pattern, unit-wise weightage matrix, committee hypotheses, and negative marking strategy.`
      ]
    },
    notes: {
      hi: [
        `${extraTitle ? `${extraTitle} — ` : ''}अध्ययन नोट्स — ${brand}`,
        `${subjHi} के सभी उच्च-भार अध्यायों के विस्तृत नोट्स, सूत्र, ट्रैप अलर्ट व हल उदाहरण।`
      ],
      en: [
        `${extraTitle ? `${extraTitle} — ` : ''}Study Notes — ${brand}`,
        `Detailed chapter-wise study notes, formulas, trap alerts, and solved examples for ${subjEn}.`
      ]
    },
    audio: {
      hi: [
        `${extraTitle ? `${extraTitle} — ` : ''}द्विभाषी ऑडियोबुक्स — ${brand}`,
        `${subjHi} एवं GS के सभी 15 महत्वपूर्ण अध्यायों की हिन्दी व English ऑडियोबुक सुनें।`
      ],
      en: [
        `${extraTitle ? `${extraTitle} — ` : ''}Bilingual Audiobooks — ${brand}`,
        `Listen to 15 bilingual Hindi & English audiobook chapters covering all high-weightage ${subjEn} & GS units.`
      ]
    },
    bank: {
      hi: [
        `180 संभावित व PYQ प्रश्न बैंक — ${brand}`,
        `UPESSC ${subjHi} (90 विषय + 30 GS + 60 PYQ) हल सहित संभावित प्रश्न बैंक व शॉर्ट ट्रिक्स।`
      ],
      en: [
        `180 Probable & PYQ Question Bank — ${brand}`,
        `180 solved UPESSC ${subjEn} probable questions and previous year archive with detailed explanations and tricks.`
      ]
    },
    mock: {
      hi: [
        `${extraTitle ? `${extraTitle} — ` : ''}OMR मॉक टेस्ट — ${brand}`,
        `UPESSC +3 / -1 नेगेटिव मार्किंग के साथ लाइव टाइमर OMR मॉक टेस्ट और सेक्शनल स्कोर विश्लेषण।`
      ],
      en: [
        `${extraTitle ? `${extraTitle} — ` : ''}OMR Mock Test — ${brand}`,
        `Timed OMR mock test simulator with +3 / -1 negative marking and detailed sectional accuracy analysis for ${subjEn}.`
      ]
    },
    cards: {
      hi: [
        `सूत्र व GK फ्लैशकार्ड्स — ${brand}`,
        `${subjHi} एवं 2026 करेंट अफेयर्स के तेज़ दोहराव हेतु इंटरैक्टिव फ्लैशकार्ड्स।`
      ],
      en: [
        `Formula & GK Flashcards — ${brand}`,
        `Interactive flashcards for rapid last-minute revision of ${subjEn} formulas, concepts, and 2026 GK.`
      ]
    },
    tracker: {
      hi: [
        `रिवीज़न ट्रैकर व क्लाउड सिंक — ${brand}`,
        `24 दिसंबर परीक्षा के लिए दैनिक रिवीज़न चेकलिस्ट और क्रॉस-डिवाइस क्लाउड प्रगति सिंक।`
      ],
      en: [
        `Revision Tracker & Cloud Sync — ${brand}`,
        `Daily exam countdown checklist and device-agnostic cloud progress sync for ${subjEn}.`
      ]
    },
    pdfs: {
      hi: [
        `ऑफलाइन PDF डाउनलोड — ${brand}`,
        `${subjHi} के संपूर्ण नोट्स, 120 प्रश्न बैंक, 30 GS व सूत्र शीट के प्रिंट-रेडी A4 PDF डाउनलोड करें।`
      ],
      en: [
        `Offline A4 PDF Downloads — ${brand}`,
        `Download print-ready A4 PDFs for ${subjEn} complete notes, 120 question bank, 30 GS current affairs, and formula tracker.`
      ]
    }
  };

  const [title, description] = lang === 'hi' ? map[route.tab].hi : map[route.tab].en;
  return { title, description };
}

export function applyDocumentMeta(meta: MetaSpec) {
  if (typeof document === 'undefined') return;
  document.title = meta.title;
  const setMeta = (selector: string, attr: string, key: string, content: string) => {
    let el = document.querySelector(selector) as HTMLMetaElement | null;
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.content = content;
  };
  setMeta('meta[name="description"]', 'name', 'description', meta.description);
  setMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
}
