import type { BilingualString } from './schema';

export interface IndexMilestone {
  year: string;
  event: BilingualString;
}

export interface MarketIndexInfo {
  id: 'nifty50' | 'sensex' | 'banknifty';
  name: BilingualString;
  exchange: string;
  constituents: number;
  baseYear: string;
  baseValue: string;
  methodology: BilingualString;
  history: BilingualString;
  milestones: IndexMilestone[];
  calculationSteps: BilingualString[];
  keyTakeaway: BilingualString;
  rebalanceNote: BilingualString;
  officialUrl: string;
  officialLabel: string;
}

export const MARKET_INDICES_INTRO: {
  title: BilingualString;
  subtitle: BilingualString;
  formulaHeading: BilingualString;
  formulaText: string;
  formulaNote: BilingualString;
} = {
  title: {
    en: 'Indian Market Indices: Nifty 50, Sensex & Bank Nifty',
    kn: 'ಭಾರತೀಯ ಮಾರುಕಟ್ಟೆ ಸೂಚ್ಯಂಕಗಳು: ನಿಫ್ಟಿ 50, ಸೆನ್ಸೆಕ್ಸ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ನಿಫ್ಟಿ',
  },
  subtitle: {
    en: 'How India’s three most-watched benchmark indices started, what they measure, and how free-float market capitalization determines their daily value.',
    kn: 'ಭಾರತದ ಮೂರು ಪ್ರಮುಖ ಸೂಚ್ಯಂಕಗಳು ಹೇಗೆ ಆರಂಭವಾದವು, ಅವು ಏನನ್ನು ಅಳೆಯುತ್ತವೆ ಮತ್ತು ಮುಕ್ತ-ಹರಿವಿನ ಮಾರುಕಟ್ಟೆ ಮೌಲ್ಯ (Free-Float) ಅವುಗಳ ದೈನಂದಿನ ಮೌಲ್ಯವನ್ನು ಹೇಗೆ ನಿರ್ಧರಿಸುತ್ತದೆ.',
  },
  formulaHeading: {
    en: 'Free-Float Market Cap Formula',
    kn: 'ಮುಕ್ತ-ಹರಿವಿನ ಮಾರುಕಟ್ಟೆ ಮೌಲ್ಯ ಸೂತ್ರ',
  },
  formulaText: 'Index Value = (Current Free-Float Market Cap ÷ Base Market Cap) × Base Index Value',
  formulaNote: {
    en: 'Free-float counts only shares available for public trading on the exchange—excluding locked promoter, government, or strategic holdings.',
    kn: 'ಪ್ರವರ್ತಕರು, ಸರ್ಕಾರ ಅಥವಾ ಕಾರ್ಯತಂತ್ರದ ಪಾಲುದಾರರ ಬಳಿ ಇರುವ ಷೇರುಗಳನ್ನು ಬಿಟ್ಟು, ಸಾರ್ವಜನಿಕ ವಹಿವಾಟಿಗೆ ಮುಕ್ತವಾಗಿರುವ ಷೇರುಗಳನ್ನು ಮಾತ್ರ ಫ್ರೀ-ಫ್ಲೋಟ್ ಲೆಕ್ಕಕ್ಕೆ ತೆಗೆದುಕೊಳ್ಳಲಾಗುತ್ತದೆ.',
  },
};

export const MARKET_INDICES: MarketIndexInfo[] = [
  {
    id: 'nifty50',
    name: {
      en: 'Nifty 50',
      kn: 'ನಿಫ್ಟಿ 50',
    },
    exchange: 'NSE (National Stock Exchange)',
    constituents: 50,
    baseYear: 'November 3, 1995',
    baseValue: '1,000',
    methodology: {
      en: 'Free-Float Market Capitalization Weighted (shifted from full market cap in June 2009).',
      kn: 'ಮುಕ್ತ-ಹರಿವಿನ ಮಾರುಕಟ್ಟೆ ಮೌಲ್ಯ ಆಧಾರಿತ (ಜೂನ್ 2009 ರಿಂದ ಜಾರಿ).',
    },
    history: {
      en: 'Launched by NSE Indices (formerly IISL) in April 1996 with a base date of November 3, 1995 and a base value of 1,000. It tracks 50 large, liquid Indian companies across major economic sectors and is the most widely used benchmark for Indian index mutual funds and ETFs.',
      kn: 'ನವೆಂಬರ್ 3, 1995 ರ ಮೂಲ ದಿನಾಂಕ ಮತ್ತು 1,000 ಮೂಲ ಮೌಲ್ಯದೊಂದಿಗೆ ಏಪ್ರಿಲ್ 1996 ರಲ್ಲಿ NSE ನಿಫ್ಟಿ 50 ಅನ್ನು ಆರಂಭಿಸಿತು. ಇದು ಪ್ರಮುಖ ಆರ್ಥಿಕ ವಲಯಗಳ 50 ದೊಡ್ಡ ಮತ್ತು ದ್ರವ್ಯ ಭಾರತೀಯ ಕಂಪನಿಗಳನ್ನು ಒಳಗೊಂಡಿದ್ದು, ಇಂಡೆಕ್ಸ್ ಮ್ಯೂಚುವಲ್ ಫಂಡ್ ಮತ್ತು ETF ಗಳಿಗೆ ಪ್ರಮುಖ ಮಾನದಂಡವಾಗಿದೆ.',
    },
    milestones: [
      {
        year: 'Nov 1995',
        event: { en: 'Base date established with index value set to 1,000.', kn: 'ಸೂಚ್ಯಂಕದ ಮೂಲ ದಿನಾಂಕ ಮತ್ತು 1,000 ಮೂಲ ಮೌಲ್ಯ ನಿಗದಿ.' },
      },
      {
        year: 'Apr 1996',
        event: { en: 'Official launch of S&P CNX Nifty (later renamed Nifty 50).', kn: 'ನಿಫ್ಟಿ 50 ಅಧಿಕೃತವಾಗಿ ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ಆರಂಭ.' },
      },
      {
        year: 'Jun 2009',
        event: { en: 'Shifted from full market-cap to free-float market-cap weighting.', kn: 'ಪೂರ್ಣ ಮಾರುಕಟ್ಟೆ ಮೌಲ್ಯದಿಂದ ಫ್ರೀ-ಫ್ಲೋಟ್ ವಿಧಾನಕ್ಕೆ ಬದಲಾವಣೆ.' },
      },
    ],
    calculationSteps: [
      {
        en: 'For each of the 50 companies, multiply Share Price × Total Shares × Investible Weight Factor (IWF, the public free-float ratio).',
        kn: 'ಪ್ರತಿ 50 ಕಂಪನಿಗಳಿಗೆ ಷೇರು ಬೆಲೆ × ಒಟ್ಟು ಷೇರುಗಳು × ಮುಕ್ತ-ಹರಿವಿನ ಪಾಲು (IWF) ಗುಣಿಸಿ.',
      },
      {
        en: 'Sum the free-float market caps of all 50 constituent companies.',
        kn: 'ಎಲ್ಲಾ 50 ಕಂಪನಿಗಳ ಮುಕ್ತ-ಹರಿವಿನ ಮಾರುಕಟ್ಟೆ ಮೌಲ್ಯವನ್ನು ಒಟ್ಟುಗೂಡಿಸಿ.',
      },
      {
        en: 'Divide that sum by the adjusted Base Market Cap (divisor) and multiply by 1,000.',
        kn: 'ಆ ಮೊತ್ತವನ್ನು ಸರಿಹೊಂದಿಸಿದ ಮೂಲ ಮಾರುಕಟ್ಟೆ ಮೌಲ್ಯದಿಂದ ಭಾಗಿಸಿ 1,000 ರಿಂದ ಗುಣಿಸಿ.',
      },
    ],
    keyTakeaway: {
      en: 'Because it is weighted by free-float size, the top 10 companies carry a much larger influence on Nifty 50 movements than the smallest 10.',
      kn: 'ಇದು ಮಾರುಕಟ್ಟೆ ಮೌಲ್ಯದ ಆಧಾರದ ಮೇಲೆ ಇರುವುದರಿಂದ, ಅಗ್ರ 10 ಕಂಪನಿಗಳ ಏರಿಳಿತವು ಕೆಳಗಿನ 10 ಕಂಪನಿಗಳಿಗಿಂತ ನಿಫ್ಟಿ 50 ಮೇಲೆ ಹೆಚ್ಚು ಪರಿಣಾಮ ಬೀರುತ್ತದೆ.',
    },
    rebalanceNote: {
      en: 'Reviewed semi-annually (effective March and September).',
      kn: 'ವರ್ಷಕ್ಕೆ ಎರಡು ಬಾರಿ (ಮಾರ್ಚ್ ಮತ್ತು ಸೆಪ್ಟೆಂಬರ್) ಪರಿಷ್ಕರಣೆ.',
    },
    officialUrl: 'https://www.niftyindices.com',
    officialLabel: 'NSE Indices (Nifty 50)',
  },
  {
    id: 'sensex',
    name: {
      en: 'BSE Sensex',
      kn: 'BSE ಸೆನ್ಸೆಕ್ಸ್',
    },
    exchange: 'BSE (Bombay Stock Exchange)',
    constituents: 30,
    baseYear: 'FY 1978–79',
    baseValue: '100',
    methodology: {
      en: 'Free-Float Market Capitalization Weighted (adopted in September 2003).',
      kn: 'ಮುಕ್ತ-ಹರಿವಿನ ಮಾರುಕಟ್ಟೆ ಮೌಲ್ಯ ಆಧಾರಿತ (ಸೆಪ್ಟೆಂಬರ್ 2003 ರಿಂದ ಜಾರಿ).',
    },
    history: {
      en: 'Introduced on January 1, 1986 with a base year of 1978–79 and base value of 100, the Sensex (Sensitive Index) is India’s oldest equity benchmark. Its 30 established blue-chip companies span key sectors of the Indian economy.',
      kn: '1978–79 ಮೂಲ ವರ್ಷ ಮತ್ತು 100 ಮೂಲ ಮೌಲ್ಯದೊಂದಿಗೆ ಜನವರಿ 1, 1986 ರಂದು ಆರಂಭವಾದ ಸೆನ್ಸೆಕ್ಸ್ ಭಾರತದ ಅತ್ಯಂತ ಹಳೆಯ ಷೇರು ಸೂಚ್ಯಂಕವಾಗಿದೆ. ಇದು ಭಾರತೀಯ ಆರ್ಥಿಕತೆಯ ಪ್ರಮುಖ ವಲಯಗಳ 30 ಬ್ಲೂ-ಚಿಪ್ ಕಂಪನಿಗಳನ್ನು ಪ್ರತಿನಿಧಿಸುತ್ತದೆ.',
    },
    milestones: [
      {
        year: '1978–79',
        event: { en: 'Base fiscal year selected with base value equal to 100.', kn: '100 ಮೂಲ ಮೌಲ್ಯದೊಂದಿಗೆ 1978–79 ಮೂಲ ವರ್ಷ ಆಯ್ಕೆ.' },
      },
      {
        year: 'Jan 1986',
        event: { en: 'BSE officially launched the 30-stock Sensex benchmark.', kn: '30 ಕಂಪನಿಗಳ ಸೆನ್ಸೆಕ್ಸ್ ಸೂಚ್ಯಂಕವನ್ನು BSE ಆರಂಭಿಸಿತು.' },
      },
      {
        year: 'Sep 2003',
        event: { en: 'Adopted free-float market-capitalization methodology.', kn: 'ಮುಕ್ತ-ಹರಿವಿನ ಮಾರುಕಟ್ಟೆ ಮೌಲ್ಯ (Free-Float) ವಿಧಾನ ಜಾರಿ.' },
      },
    ],
    calculationSteps: [
      {
        en: 'Compute each company’s Free-Float Market Cap using BSE’s assigned free-float factor band.',
        kn: 'BSE ನಿಗದಿಪಡಿಸಿದ ಫ್ರೀ-ಫ್ಲೋಟ್ ಅಂಶದೊಂದಿಗೆ ಪ್ರತಿ ಕಂಪನಿಯ ಮುಕ್ತ-ಹರಿವಿನ ಮೌಲ್ಯ ಲೆಕ್ಕಹಾಕಿ.',
      },
      {
        en: 'Add the free-float values of all 30 Sensex companies together.',
        kn: 'ಎಲ್ಲಾ 30 ಸೆನ್ಸೆಕ್ಸ್ ಕಂಪನಿಗಳ ಮುಕ್ತ-ಹರಿವಿನ ಮೌಲ್ಯಗಳನ್ನು ಒಟ್ಟುಗೂಡಿಸಿ.',
      },
      {
        en: 'Divide by the Sensex Index Divisor (adjusted for bonuses, splits, and replacements) and multiply by 100.',
        kn: 'ಬೋನಸ್/ಸ್ಪ್ಲಿಟ್‌ಗಳಿಗೆ ಸರಿಹೊಂದಿಸಿದ ಡಿವೈಸರ್‌ನಿಂದ ಭಾಗಿಸಿ 100 ರಿಂದ ಗುಣಿಸಿ.',
      },
    ],
    keyTakeaway: {
      en: 'With only 30 stocks instead of 50, Sensex and Nifty 50 move closely together over long periods because their largest heavyweight companies overlap heavily.',
      kn: 'ಸೆನ್ಸೆಕ್ಸ್ 30 ಕಂಪನಿಗಳನ್ನು ಹೊಂದಿದ್ದರೂ, ಪ್ರಮುಖ ದೊಡ್ಡ ಕಂಪನಿಗಳು ಎರಡರಲ್ಲೂ ಇರುವುದರಿಂದ ದೀರ್ಘಕಾಲದಲ್ಲಿ ಸೆನ್ಸೆಕ್ಸ್ ಮತ್ತು ನಿಫ್ಟಿ 50 ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿ ಚಲಿಸುತ್ತವೆ.',
    },
    rebalanceNote: {
      en: 'Reconstituted semi-annually (June and December).',
      kn: 'ವರ್ಷಕ್ಕೆ ಎರಡು ಬಾರಿ (ಜೂನ್ ಮತ್ತು ಡಿಸೆಂಬರ್) ಪರಿಷ್ಕರಣೆ.',
    },
    officialUrl: 'https://www.bseindia.com/sensex/code/16/',
    officialLabel: 'BSE Sensex Official Page',
  },
  {
    id: 'banknifty',
    name: {
      en: 'Nifty Bank (Bank Nifty)',
      kn: 'ನಿಫ್ಟಿ ಬ್ಯಾಂಕ್ (ಬ್ಯಾಂಕ್ ನಿಫ್ಟಿ)',
    },
    exchange: 'NSE (National Stock Exchange)',
    constituents: 12,
    baseYear: 'January 1, 2000',
    baseValue: '1,000',
    methodology: {
      en: 'Free-Float Market Cap Weighted with single-stock cap limits.',
      kn: 'ಗರಿಷ್ಠ ಪಾಲಿನ ಮಿತಿಯೊಂದಿಗೆ ಮುಕ್ತ-ಹರಿವಿನ ಮಾರುಕಟ್ಟೆ ಮೌಲ್ಯ ಆಧಾರಿತ.',
    },
    history: {
      en: 'Launched in 2003 with a base date of January 1, 2000 (base value 1,000), Nifty Bank tracks the 12 most liquid and large capitalized Indian banking stocks listed on NSE—both private and public-sector banks.',
      kn: 'ಜನವರಿ 1, 2000 ರ ಮೂಲ ದಿನಾಂಕ (ಮೂಲ ಮೌಲ್ಯ 1,000) ದೊಂದಿಗೆ 2003 ರಲ್ಲಿ ಆರಂಭವಾದ ನಿಫ್ಟಿ ಬ್ಯಾಂಕ್, NSE ನಲ್ಲಿ ಪಟ್ಟಿಮಾಡಲ್ಪಟ್ಟ 12 ಪ್ರಮುಖ ಖಾಸಗಿ ಮತ್ತು ಸರ್ಕಾರಿ ಬ್ಯಾಂಕ್ ಷೇರುಗಳನ್ನು ಅಳೆಯುತ್ತದೆ.',
    },
    milestones: [
      {
        year: 'Jan 2000',
        event: { en: 'Base date established with index value set to 1,000.', kn: '1,000 ಮೂಲ ಮೌಲ್ಯದೊಂದಿಗೆ ಜನವರಿ 2000 ಮೂಲ ದಿನಾಂಕ.' },
      },
      {
        year: 'Sep 2003',
        event: { en: 'Launched to track 12 liquid private & public-sector banks.', kn: '12 ಪ್ರಮುಖ ಬ್ಯಾಂಕ್‌ಗಳಿಗಾಗಿ ನಿಫ್ಟಿ ಬ್ಯಾಂಕ್ ಆರಂಭ.' },
      },
      {
        year: 'Ongoing',
        event: { en: 'Single-stock weight caps prevent one bank from dominating.', kn: 'ಒಂದೇ ಬ್ಯಾಂಕ್ ಅತಿಯಾದ ಪ್ರಭಾವ ಬೀರದಂತೆ ಪಾಲಿನ ಮಿತಿ.' },
      },
    ],
    calculationSteps: [
      {
        en: 'Select the 12 largest, most liquid Indian banking stocks trading on NSE.',
        kn: 'NSE ನಲ್ಲಿ ಅತಿ ಹೆಚ್ಚು ದ್ರವ್ಯತೆ ಹೊಂದಿರುವ 12 ದೊಡ್ಡ ಬ್ಯಾಂಕ್ ಷೇರುಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡಲಾಗುತ್ತದೆ.',
      },
      {
        en: 'Calculate Free-Float Market Cap for each bank, respecting index weightage caps so no single bank dominates excessively.',
        kn: 'ಒಂದೇ ಬ್ಯಾಂಕ್ ಅತಿಯಾದ ಪ್ರಭಾವ ಬೀರದಂತೆ ಮಿತಿಯೊಂದಿಗೆ ಪ್ರತಿ ಬ್ಯಾಂಕಿನ ಮುಕ್ತ-ಹರಿವಿನ ಮೌಲ್ಯ ಲೆಕ್ಕಹಾಕಲಾಗುತ್ತದೆ.',
      },
      {
        en: 'Divide total capped free-float market cap by the base divisor and multiply by 1,000.',
        kn: 'ಒಟ್ಟು ಮೌಲ್ಯವನ್ನು ಮೂಲ ಡಿವೈಸರ್‌ನಿಂದ ಭಾಗಿಸಿ 1,000 ರಿಂದ ಗುಣಿಸಿ.',
      },
    ],
    keyTakeaway: {
      en: 'Because it concentrates strictly in 12 banks, Bank Nifty reacts sharply to RBI repo rate updates, credit growth, and NPA headlines—making it more volatile than broad Nifty 50.',
      kn: 'ಇದು ಕೇವಲ 12 ಬ್ಯಾಂಕುಗಳಿಗೆ ಸೀಮಿತವಾಗಿರುವುದರಿಂದ RBI ರೆಪೊ ದರ, ಸಾಲದ ಬೆಳವಣಿಗೆ ಮತ್ತು NPA ಸುದ್ದಿಗಳಿಗೆ ವೇಗವಾಗಿ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತದೆ—ನಿಫ್ಟಿ 50 ಗಿಂತ ಹೆಚ್ಚು ಏರಿಳಿತ ಹೊಂದಿದೆ.',
    },
    rebalanceNote: {
      en: 'Reviewed semi-annually; strictly capped weights.',
      kn: 'ವರ್ಷಕ್ಕೆ ಎರಡು ಬಾರಿ ಪರಿಷ್ಕರಣೆ; ಪಾಲಿನ ಮಿತಿ ಕಡ್ಡಾಯ.',
    },
    officialUrl: 'https://www.niftyindices.com/indices/equity/sectoral-indices/nifty-bank',
    officialLabel: 'NSE Indices (Nifty Bank)',
  },
];

export const INDEX_ILLUSTRATIVE_EXAMPLE = {
  caption: {
    en: 'Illustrative mini-index calculation (2 fictional banks, Base Value = 1,000, Base Cap = ₹1,000 Cr)',
    kn: 'ವಿವರಣಾತ್ಮಕ ಚಿಕ್ಕ ಸೂಚ್ಯಂಕ ಲೆಕ್ಕಾಚಾರ (2 ಕಾಲ್ಪನಿಕ ಬ್ಯಾಂಕ್‌ಗಳು, ಮೂಲ ಮೌಲ್ಯ = 1,000, ಮೂಲ ಮೌಲ್ಯ = ₹1,000 ಕೋಟಿ)',
  },
  rows: [
    {
      name: { en: 'Fictional Bank A', kn: 'ಕಾಲ್ಪನಿಕ ಬ್ಯಾಂಕ್ A' },
      fullMcap: '₹1,200 Cr',
      freeFloatPct: '60%',
      freeFloatMcap: '₹720 Cr',
    },
    {
      name: { en: 'Fictional Bank B', kn: 'ಕಾಲ್ಪನಿಕ ಬ್ಯಾಂಕ್ B' },
      fullMcap: '₹800 Cr',
      freeFloatPct: '50%',
      freeFloatMcap: '₹400 Cr',
    },
  ],
  totalFreeFloat: '₹1,120 Cr',
  computedIndex: '1,120',
  note: {
    en: 'Illustrative example only: (₹1,120 Cr ÷ ₹1,000 Cr) × 1,000 = 1,120. Splits, bonuses, and constituent changes adjust the divisor so the index never jumps artificially.',
    kn: 'ವಿವರಣೆಗಾಗಿ ಮಾತ್ರ ನೀಡಲಾದ ಉದಾಹರಣೆ: (₹1,120 ಕೋಟಿ ÷ ₹1,000 ಕೋಟಿ) × 1,000 = 1,120. ಬೋನಸ್, ಸ್ಪ್ಲಿಟ್ ಅಥವಾ ಕಂಪನಿ ಬದಲಾವಣೆಗಳ ಸಮಯದಲ್ಲಿ ಡಿವೈಸರ್ ಸರಿಹೊಂದಿಸಲ್ಪಡುತ್ತದೆ.',
  },
};
