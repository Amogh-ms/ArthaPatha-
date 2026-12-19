import type { Lesson } from './schema';

/**
 * Flagship Complete 10-Block Lessons (Modules A, B, and C).
 * Written carefully in clear English and natural, everyday Kannada.
 * Review Note: Have a native Kannada reader review before public launch.
 */
export const COMPLETE_LESSONS: Lesson[] = [
  {
    letter: 'A',
    slug: 'account-demat-trading',
    status: 'complete',
    readMinutes: 12,
    level: 'beginner',
    title: {
      en: 'Account, Demat & Trading Setup',
      kn: 'ಖಾತೆ, ಡಿಮ್ಯಾಟ್ ಮತ್ತು ಟ್ರೇಡಿಂಗ್ ವ್ಯವಸ್ಥೆ',
    },
    subtitle: {
      en: 'How the 3-in-1 bridge between your Bank, Broker, and Depository (CDSL/NSDL) works safely in India.',
      kn: 'ನಿಮ್ಮ ಬ್ಯಾಂಕ್, ಬ್ರೋಕರ್ ಮತ್ತು ಡಿಪಾಸಿಟರಿ (CDSL/NSDL) ನಡುವಿನ 3-ಭಾಗಗಳ ವ್ಯವಸ್ಥೆ ಭಾರತದಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ.',
    },
    syllabusPoints: [
      { en: 'Difference between Bank, Trading, and Demat accounts', kn: 'ಬ್ಯಾಂಕ್, ಟ್ರೇಡಿಂಗ್ ಮತ್ತು ಡಿಮ್ಯಾಟ್ ಖಾತೆಗಳ ನಡುವಿನ ವ್ಯತ್ಯಾಸ' },
      { en: 'Role of SEBI-regulated depositories: CDSL and NSDL', kn: 'SEBI-ನಿಯಂತ್ರಿತ ಡಿಪಾಸಿಟರಿಗಳಾದ CDSL ಮತ್ತು NSDL ಪಾತ್ರ' },
      { en: 'KYC checklist (PAN, Aadhaar, bank proof, nominee)', kn: 'KYC ದಾಖಲೆಗಳ ಪಟ್ಟಿ (PAN, ಆಧಾರ್, ಬ್ಯಾಂಕ್ ಪುರಾವೆ, ನಾಮಿನಿ)' },
      { en: 'DDPI / e-DIS (TPIN) safety vs legacy broad Power of Attorney', kn: 'ಹಳೆಯ POA ಗಿಂತ DDPI / e-DIS (TPIN) ಸುರಕ್ಷತೆ' },
      { en: 'Reading your first Contract Note and CAS statement', kn: 'ಮೊದಲ ಕಾಂಟ್ರಾಕ್ಟ್ ನೋಟ್ ಮತ್ತು CAS ವರದಿಯನ್ನು ಓದುವ ವಿಧಾನ' },
    ],
    concept: {
      summary: {
        en: 'Before buying a single share in India, you need three separate accounts linked together—just like a wallet, a checkout counter, and a safe locker.',
        kn: 'ಭಾರತದಲ್ಲಿ ಒಂದೇ ಒಂದು ಷೇರು ಖರೀದಿಸುವ ಮೊದಲು, ನಿಮಗೆ ಮೂರು ಪ್ರತ್ಯೇಕ ಖಾತೆಗಳು ಪರಸ್ಪರ ಸಂಪರ್ಕದಲ್ಲಿರಬೇಕು—ಇದು ಪರ್ಸ್, ಖರೀದಿ ಕೌಂಟರ್ ಮತ್ತು ಸುರಕ್ಷಿತ ಲಾಕರ್ ಇದ್ದಂತೆ.',
      },
      paragraphs: [
        {
          en: 'Your Bank Account is your wallet: it holds your Indian Rupees (₹). When you decide to buy shares, money moves from your bank to your broker’s pool via UPI or net banking. When you receive dividends or sell shares, money returns to this same bank account.',
          kn: 'ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಯು ನಿಮ್ಮ ಪರ್ಸ್ ಇದ್ದಂತೆ: ಇದು ನಿಮ್ಮ ಹಣವನ್ನು (₹) ಇಟ್ಟುಕೊಳ್ಳುತ್ತದೆ. ಷೇರು ಖರೀದಿಸುವಾಗ UPI ಅಥವಾ ನೆಟ್ ಬ್ಯಾಂಕಿಂಗ್ ಮೂಲಕ ಹಣ ಬ್ರೋಕರ್‌ಗೆ ಹೋಗುತ್ತದೆ. ಲಾಭಾಂಶ ಬಂದಾಗ ಅಥವಾ ಷೇರು ಮಾರಾಟ ಮಾಡಿದಾಗ ಹಣ ಇದೇ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಮರಳುತ್ತದೆ.',
        },
        {
          en: 'Your Trading Account is the checkout counter provided by a SEBI-registered broker. It connects you to the NSE and BSE exchanges so you can place buy or sell orders. Notice that the trading account itself does NOT permanently hold your shares or cash.',
          kn: 'ನಿಮ್ಮ ಟ್ರೇಡಿಂಗ್ ಖಾತೆಯು SEBI-ನೋಂದಾಯಿತ ಬ್ರೋಕರ್ ನೀಡುವ ಖರೀದಿ ಕೌಂಟರ್ ಇದ್ದಂತೆ. ಇದು ನಿಮ್ಮನ್ನು NSE ಮತ್ತು BSE ವಿನಿಮಯ ಕೇಂದ್ರಗಳಿಗೆ ಸಂಪರ್ಕಿಸಿ ಖರೀದಿ ಅಥವಾ ಮಾರಾಟ ಆದೇಶಗಳನ್ನು ಸಲ್ಲಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ. ಆದರೆ ಈ ಖಾತೆಯು ನಿಮ್ಮ ಷೇರುಗಳನ್ನು ಶಾಶ್ವತವಾಗಿ ತನ್ನಲ್ಲಿ ಇಟ್ಟುಕೊಳ್ಳುವುದಿಲ್ಲ.',
        },
        {
          en: 'Your Demat (Dematerialized) Account is the digital locker held inside one of India’s two central depositories—CDSL or NSDL—NOT inside your broker’s private database. Even if your broker shuts down, your settled shares stay safe under your PAN at the depository.',
          kn: 'ನಿಮ್ಮ ಡಿಮ್ಯಾಟ್ (Dematerialized) ಖಾತೆಯು ಡಿಜಿಟಲ್ ಲಾಕರ್ ಇದ್ದಂತೆ. ಇದು ನಿಮ್ಮ ಬ್ರೋಕರ್‌ನ ಖಾಸಗಿ ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿ ಅಲ್ಲದೆ, ಭಾರತದ ಎರಡು ಕೇಂದ್ರ ಡಿಪಾಸಿಟರಿಗಳಾದ CDSL ಅಥವಾ NSDL ನಲ್ಲಿ ಇರುತ್ತದೆ. ಬ್ರೋಕರ್ ಸಂಸ್ಥೆ ಮುಚ್ಚಿದರೂ ಸಹ, ನಿಮ್ಮ ಇತ್ಯರ್ಥಗೊಂಡ ಷೇರುಗಳು ನಿಮ್ಮ PAN ಅಡಿಯಲ್ಲಿ ಡಿಪಾಸಿಟರಿಯಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿರುತ್ತವೆ.',
        },
      ],
      keyTakeaway: {
        en: 'Bank holds your cash. Trading account executes your orders. Demat holds your shares at CDSL/NSDL under your own PAN.',
        kn: 'ಬ್ಯಾಂಕ್ ನಿಮ್ಮ ಹಣ ಇಡುತ್ತದೆ. ಟ್ರೇಡಿಂಗ್ ಖಾತೆ ಆದೇಶ ನೆರವೇರಿಸುತ್ತದೆ. ಡಿಮ್ಯಾಟ್ ಖಾತೆ ನಿಮ್ಮ ಷೇರುಗಳನ್ನು CDSL/NSDL ನಲ್ಲಿ ನಿಮ್ಮ PAN ಅಡಿಯಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿಡುತ್ತದೆ.',
      },
    },
    indianMechanics: {
      summary: {
        en: 'India operates one of the world’s fastest, most transparent digital settlement architectures supervised by SEBI.',
        kn: 'SEBI ಮೇಲ್ವಿಚಾರಣೆಯಲ್ಲಿ ಭಾರತವು ವಿಶ್ವದ ಅತ್ಯಂತ ವೇಗವಾದ ಮತ್ತು ಪಾರದರ್ಶಕ ಡಿಜಿಟಲ್ ಇತ್ಯರ್ಥ ವ್ಯವಸ್ಥೆಯನ್ನು ಹೊಂದಿದೆ.',
      },
      points: [
        {
          en: 'Depositories vs DPs: CDSL and NSDL are the vaults. Your broker is a Depository Participant (DP)—the authorized window connecting you to the vault.',
          kn: 'ಡಿಪಾಸಿಟರಿ ಮತ್ತು DP: CDSL ಮತ್ತು NSDL ಸುರಕ್ಷಿತ ತಿಜೋರಿಗಳು. ನಿಮ್ಮ ಬ್ರೋಕರ್ ಕೇವಲ DP (ಭಾಗೀದಾರ)—ನಿಮ್ಮನ್ನು ಆ ತಿಜೋರಿಗೆ ಸಂಪರ್ಕಿಸುವ ಕಿಟಕಿ.',
        },
        {
          en: 'T+1 Settlement: If you buy a share on Monday (T), the Clearing Corporation settles the trade on Tuesday (T+1), crediting the share into your Demat locker.',
          kn: 'T+1 ಇತ್ಯರ್ಥ: ನೀವು ಸೋಮವಾರ (T) ಷೇರು ಖರೀದಿಸಿದರೆ, ಮಂಗಳವಾರ (T+1) ಕ್ಲಿಯರಿಂಗ್ ಕಾರ್ಪೊರೇಷನ್ ಮೂಲಕ ಷೇರು ನಿಮ್ಮ ಡಿಮ್ಯಾಟ್ ಖಾತೆಗೆ ಜಮೆಯಾಗುತ್ತದೆ.',
        },
        {
          en: 'e-DIS / TPIN & DDPI: To sell shares from your Demat, you authorize each sale using a daily OTP-verified CDSL/NSDL TPIN (e-DIS) or limited DDPI—never sign a blank broad Power of Attorney.',
          kn: 'e-DIS / TPIN ಮತ್ತು DDPI: ಡಿಮ್ಯಾಟ್‌ನಿಂದ ಷೇರು ಮಾರಲು ಪ್ರತಿ ಬಾರಿ OTP ಆಧಾರಿತ TPIN ಅಥವಾ ಸೀಮಿತ DDPI ಅನುಮತಿ ನೀಡಬೇಕು. ಎಂದಿಗೂ ಅನಿಯಂತ್ರಿತ ಹಳೆಯ POA ಗೆ ಸಹಿ ಹಾಕಬೇಡಿ.',
        },
        {
          en: 'Quarterly Fund Settlement: By SEBI rule, unused cash lying in your broker trading ledger must be returned to your bank account periodically.',
          kn: 'ತ್ರೈಮಾಸಿಕ ನಗದು ಮರುಪಾವತಿ: SEBI ನಿಯಮದಂತೆ, ಬ್ರೋಕರ್ ಖಾತೆಯಲ್ಲಿ ಬಳಸದೆ ಉಳಿದ ಹಣವನ್ನು ಕಾಲಕಾಲಕ್ಕೆ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಮರಳಿಸಲಾಗುತ್ತದೆ.',
        },
        {
          en: 'Direct SMS & Email Audits: Exchanges (NSE/BSE) and depositories (CDSL/NSDL) send independent trade and holding alerts directly to your registered mobile and email.',
          kn: 'ನೇರ SMS ಮತ್ತು ಇಮೇಲ್ ಎಚ್ಚರಿಕೆ: ನಿಮ್ಮ ಪ್ರತಿಯೊಂದು ವಹಿವಾಟಿನ ಮಾಹಿತಿಯನ್ನು NSE/BSE ಮತ್ತು CDSL/NSDL ನೇರವಾಗಿ ನಿಮ್ಮ ಮೊಬೈಲ್ ಮತ್ತು ಇಮೇಲ್‌ಗೆ ಕಳುಹಿಸುತ್ತವೆ.',
        },
      ],
    },
    workedExample: {
      caption: {
        en: 'Illustrative 3-account flow when buying 10 shares of fictional KAVERYTECH at ₹1,200 each',
        kn: 'ಕಾಲ್ಪನಿಕ KAVERYTECH ಕಂಪನಿಯ 10 ಷೇರುಗಳನ್ನು ತಲಾ ₹1,200 ದರದಲ್ಲಿ ಖರೀದಿಸುವಾಗ 3 ಖಾತೆಗಳ ಚಲನೆಯ ಉದಾಹರಣೆ',
      },
      headers: [
        { en: 'Step / Day', kn: 'ಹಂತ / ದಿನ' },
        { en: 'Bank Account', kn: 'ಬ್ಯಾಂಕ್ ಖಾತೆ' },
        { en: 'Trading Account (Broker)', kn: 'ಟ್ರೇಡಿಂಗ್ ಖಾತೆ (ಬ್ರೋಕರ್)' },
        { en: 'Demat Locker (CDSL/NSDL)', kn: 'ಡಿಮ್ಯಾಟ್ ಖಾತೆ (CDSL/NSDL)' },
      ],
      rows: [
        [
          { en: 'Day T — 10:00 AM', kn: 'ದಿನ T — ಬೆಳಿಗ್ಗೆ 10:00' },
          { en: 'Transfers ₹12,500 via UPI', kn: 'UPI ಮೂಲಕ ₹12,500 ವರ್ಗಾವಣೆ' },
          { en: 'Shows ₹12,500 available margin', kn: '₹12,500 ಲಭ್ಯವಿರುವ ಹಣ ತೋರಿಸುತ್ತದೆ' },
          { en: '0 shares', kn: '0 ಷೇರುಗಳು' },
        ],
        [
          { en: 'Day T — 10:15 AM', kn: 'ದಿನ T — ಬೆಳಿಗ್ಗೆ 10:15' },
          { en: 'Unchanged', kn: 'ಬದಲಾವಣೆ ಇಲ್ಲ' },
          { en: 'Buys 10 shares (₹12,000 + ~₹15 charges)', kn: '10 ಷೇರು ಖರೀದಿ (₹12,000 + ~₹15 ಶುಲ್ಕ)' },
          { en: '0 shares (still settling)', kn: '0 ಷೇರು (ಇತ್ಯರ್ಥ ಹಂತದಲ್ಲಿ)' },
        ],
        [
          { en: 'Day T — Evening', kn: 'ದಿನ T — ಸಂಜೆ' },
          { en: 'Unchanged', kn: 'ಬದಲಾವಣೆ ಇಲ್ಲ' },
          { en: 'Emails official Contract Note', kn: 'ಅಧಿಕೃತ ಕಾಂಟ್ರಾಕ್ಟ್ ನೋಟ್ ಇಮೇಲ್' },
          { en: 'SMS from NSE/BSE confirms trade', kn: 'NSE/BSE ನಿಂದ ದೃಢೀಕರಣ SMS' },
        ],
        [
          { en: 'Day T+1 — Credit', kn: 'ದಿನ T+1 — ಜಮೆ' },
          { en: 'Holds ₹485 surplus (after refund)', kn: 'ಉಳಿದ ₹485 ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ ಸುರಕ್ಷಿತ' },
          { en: 'Trade settled & ledger closed', kn: 'ವಹಿವಾಟು ಇತ್ಯರ್ಥಗೊಂಡಿದೆ' },
          { en: '10 shares credited under your PAN', kn: 'ನಿಮ್ಮ PAN ಅಡಿಯಲ್ಲಿ 10 ಷೇರು ಜಮೆ' },
        ],
      ],
      note: {
        en: 'Illustrative example only. Exact taxes (STT, GST, stamp duty) and broker AMC depend on current statutory rates and your broker tariff.',
        kn: 'ಇದು ವಿವರಣೆಗಾಗಿ ಮಾತ್ರ ನೀಡಲಾದ ಉದಾಹರಣೆ. ನಿಜವಾದ ತೆರಿಗೆಗಳು (STT, GST, ಸ್ಟ್ಯಾಂಪ್ ಶುಲ್ಕ) ಮತ್ತು AMC ದರಗಳು ಪ್ರಸ್ತುತ ನಿಯಮಗಳಿಗೆ ಅನುಗುಣವಾಗಿರುತ್ತವೆ.',
      },
    },
    stepByStep: [
      {
        step: 1,
        title: { en: 'Build your safety buffer first', kn: 'ಮೊದಲು ಸುರಕ್ಷತಾ ತುರ್ತು ನಿಧಿ ನಿರ್ಮಿಸಿ' },
        detail: {
          en: 'Before opening an investing account, keep 6 months of living expenses in a bank savings account or FD, plus adequate health insurance.',
          kn: 'ಹೂಡಿಕೆ ಖಾತೆ ತೆರೆಯುವ ಮೊದಲು 6 ತಿಂಗಳ ಮನೆ ಖರ್ಚಿಗೆ ಆಗುವಷ್ಟು ಹಣವನ್ನು ಬ್ಯಾಂಕ್/FD ಯಲ್ಲಿ ಹಾಗೂ ಆರೋಗ್ಯ ವಿಮೆಯನ್ನು ಸಿದ್ಧವಿಟ್ಟುಕೊಳ್ಳಿ.',
        },
      },
      {
        step: 2,
        title: { en: 'Verify the broker on SEBI’s website', kn: 'SEBI ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಬ್ರೋಕರ್ ನೋಂದಣಿ ಪರಿಶೀಲಿಸಿ' },
        detail: {
          en: 'Choose a transparent, SEBI-registered broker. Confirm its SEBI registration number, annual Demat AMC (or BSDA eligibility), and delivery/order fee schedule.',
          kn: 'ಪಾರದರ್ಶಕ, SEBI-ನೋಂದಾಯಿತ ಬ್ರೋಕರ್ ಆಯ್ಕೆ ಮಾಡಿ. ಅವರ ನೋಂದಣಿ ಸಂಖ್ಯೆ, ವಾರ್ಷಿಕ AMC ಶುಲ್ಕ (ಅಥವಾ BSDA ಅರ್ಹತೆ) ಮತ್ತು ವಹಿವಾಟು ಶುಲ್ಕ ಪಟ್ಟಿಯನ್ನು ಓದಿ.',
        },
      },
      {
        step: 3,
        title: { en: 'Complete digital KYC with your own details', kn: 'ನಿಮ್ಮದೇ ವಿವರಗಳೊಂದಿಗೆ ಡಿಜಿಟಲ್ KYC ಪೂರ್ಣಗೊಳಿಸಿ' },
        detail: {
          en: 'Use only your personal PAN, Aadhaar (linked to your mobile), bank account, and email ID. Never let an agent enter their own phone number or email.',
          kn: 'ನಿಮ್ಮ ಸ್ವಂತ PAN, ಆಧಾರ್, ಬ್ಯಾಂಕ್ ಖಾತೆ, ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಮತ್ತು ಇಮೇಲ್ ಮಾತ್ರ ಬಳಸಿ. ಏಜೆಂಟರ ಮೊಬೈಲ್ ಅಥವಾ ಇಮೇಲ್ ನೀಡಬೇಡಿ.',
        },
      },
      {
        step: 4,
        title: { en: 'Add a nominee and keep e-DIS active', kn: 'ನಾಮಿನಿ ಹೆಸರಿಸಿ ಮತ್ತು e-DIS ಸಕ್ರಿಯವಾಗಿರಿಸಿ' },
        detail: {
          en: 'Nominate a trusted family member immediately during onboarding so holdings transfer smoothly if ever needed. Keep F&O (derivatives) disabled initially.',
          kn: 'ಖಾತೆ ತೆರೆಯುವಾಗಲೇ ಕುಟುಂಬದ ನಂಬಿಕಸ್ತ ವ್ಯಕ್ತಿಯನ್ನು ನಾಮಿನಿ ಮಾಡಿ. ಆರಂಭದಲ್ಲಿ F&O (ಡೆರಿವೇಟಿವ್ಸ್) ವಿಭಾಗವನ್ನು ಆಫ್ ಮಾಡಿಟ್ಟಿರಿ.',
        },
      },
      {
        step: 5,
        title: { en: 'Do a tiny test check and read your first Contract Note', kn: 'ಚಿಕ್ಕ ಪರೀಕ್ಷಾ ವಹಿವಾಟು ಮಾಡಿ ಕಾಂಟ್ರಾಕ್ಟ್ ನೋಟ್ ಓದಿ' },
        detail: {
          en: 'Before committing larger savings, inspect how money transfers in, verify exchange SMS alerts, and reconcile every charge line on the emailed Contract Note.',
          kn: 'ದೊಡ್ಡ ಮೊತ್ತ ಹೂಡಿಕೆ ಮಾಡುವ ಮೊದಲು, ಹಣ ವರ್ಗಾವಣೆ, NSE/BSE SMS ಎಚ್ಚರಿಕೆ ಮತ್ತು ಇಮೇಲ್‌ನಲ್ಲಿ ಬರುವ ಕಾಂಟ್ರಾಕ್ಟ್ ನೋಟ್‌ನ ಪ್ರತಿಯೊಂದು ಶುಲ್ಕವನ್ನೂ ಪರಿಶೀಲಿಸಿ.',
        },
      },
    ],
    commonMistakes: [
      {
        mistake: { en: 'Enabling F&O and intraday leverage on day one', kn: 'ಮೊದಲ ದಿನವೇ F&O ಮತ್ತು ಮಾರ್ಜಿನ್ ಸೌಲಭ್ಯ ಸಕ್ರಿಯಗೊಳಿಸುವುದು' },
        cost: {
          en: 'Illustrative cost: 1–2 emotional leveraged bets can erase 25%–50% of a ₹50,000 beginner account in weeks.',
          kn: 'ಉದಾಹರಣೆ ವೆಚ್ಚ: 1–2 ಭಾವನಾತ್ಮಕ ಲಿವರೇಜ್ ವಹಿವಾಟುಗಳು ₹50,000 ಆರಂಭಿಕ ಬಂಡವಾಳದ 25%–50% ಅನ್ನು ಕೆಲವೇ ವಾರಗಳಲ್ಲಿ ಅಳಿಸಬಹುದು.',
        },
        fix: { en: 'Start strictly in CNC (delivery) equity or low-cost index funds for your first 12 months.', kn: 'ಮೊದಲ 12 ತಿಂಗಳು ಕೇವಲ CNC (ಡೆಲಿವರಿ) ಷೇರು ಅಥವಾ ಕಡಿಮೆ ಶುಲ್ಕದ ಸೂಚ್ಯಂಕ ನಿಧಿಗಳಿಗೆ ಸೀಮಿತವಾಗಿರಿ.' },
      },
      {
        mistake: { en: 'Using a friend’s or agent’s email/mobile for alerts', kn: 'ಸ್ನೇಹಿತರ ಅಥವಾ ಏಜೆಂಟರ ಮೊಬೈಲ್/ಇಮೇಲ್ ನೀಡುವುದು' },
        cost: {
          en: 'Illustrative cost: Unauthorized trades or hidden pledging can go unnoticed until lakhs are lost.',
          kn: 'ಉದಾಹರಣೆ ವೆಚ್ಚ: ನಿಮ್ಮ ಗಮನಕ್ಕೆ ಬಾರದೆ ಅನಧಿಕೃತ ವಹಿವಾಟುಗಳು ನಡೆದು ಲಕ್ಷಾಂತರ ರೂಪಾಯಿ ನಷ್ಟವಾಗಬಹುದು.',
        },
        fix: { en: 'Register only your personal SIM and personal email; check CDSL/NSDL monthly CAS statements.', kn: 'ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಸಂಖ್ಯೆ ಮತ್ತು ಇಮೇಲ್ ಮಾತ್ರ ಬಳಸಿ; ಮಾಸಿಕ CAS ವರದಿ ಪರಿಶೀಲಿಸಿ.' },
      },
      {
        mistake: { en: 'Ignoring flat DP charges on tiny ₹100 sales', kn: 'ಚಿಕ್ಕ ₹100 ಮಾರಾಟದ ಮೇಲೆ DP ಶುಲ್ಕ ನಿರ್ಲಕ್ಷಿಸುವುದು' },
        cost: {
          en: 'Illustrative cost: A ~₹15.93 flat DP charge on a ₹100 sale immediately burns ~16% of that sale.',
          kn: 'ಉದಾಹರಣೆ ವೆಚ್ಚ: ₹100 ಷೇರು ಮಾರಿದಾಗ ~₹15.93 DP ಶುಲ್ಕ ಕಡಿತವಾದರೆ ತಕ್ಷಣವೇ ~16% ನಷ್ಟವಾಗುತ್ತದೆ.',
        },
        fix: { en: 'Understand total round-trip charges in the Charges Calculator before placing micro orders.', kn: 'ಚಿಕ್ಕ ಆದೇಶ ನೀಡುವ ಮೊದಲು ಶುಲ್ಕ ಲೆಕ್ಕಾಚಾರ ಉಪಕರಣದಲ್ಲಿ ಒಟ್ಟು ವೆಚ್ಚ ನೋಡಿ.' },
      },
    ],
    riskFirst: {
      headline: {
        en: 'Never share your login password, OTP, or CDSL TPIN with anyone—even someone claiming to be your broker or a SEBI officer.',
        kn: 'ನಿಮ್ಮ ಲಾಗಿನ್ ಪಾಸ್‌ವರ್ಡ್, OTP ಅಥವಾ CDSL TPIN ಅನ್ನು ಯಾರಿಗೂ ನೀಡಬೇಡಿ—ಅವರು ಬ್ರೋಕರ್ ಅಥವಾ SEBI ಅಧಿಕಾರಿ ಎಂದರೂ ಸಹ.',
      },
      warnings: [
        { en: 'SEBI and exchanges never call asking for remote screen-sharing apps (AnyDesk, TeamViewer) or UPI approvals.', kn: 'SEBI ಅಥವಾ ವಿನಿಮಯ ಕೇಂದ್ರಗಳು ಎಂದಿಗೂ AnyDesk ನಂತಹ ಆ್ಯಪ್‌ಗಳನ್ನು ಅಥವಾ UPI ಅನುಮತಿಯನ್ನು ಕೇಳುವುದಿಲ್ಲ.' },
        { en: 'Ignore Telegram/WhatsApp groups promising “guaranteed 5% weekly returns” or “VIP Demat handling”.', kn: '“ವಾರಕ್ಕೆ 5% ಖಚಿತ ಲಾಭ” ಅಥವಾ “VIP ಖಾತೆ ನಿರ್ವಹಣೆ” ಎಂದು ಭರವಸೆ ನೀಡುವ ಟೆಲಿಗ್ರಾಮ್/ವಾಟ್ಸಾಪ್ ಗುಂಪುಗಳನ್ನು ನಿರ್ಲಕ್ಷಿಸಿ.' },
        { en: 'Do not open multiple unused Demat accounts—each inactive account can still accrue yearly AMC fees.', kn: 'ಬಳಸದ ಹಲವಾರು ಡಿಮ್ಯಾಟ್ ಖಾತೆಗಳನ್ನು ತೆರೆಯಬೇಡಿ—ನಿಷ್ಕ್ರಿಯ ಖಾತೆಗಳಿಗೂ ವಾರ್ಷಿಕ AMC ಶುಲ್ಕ ಬೀಳಬಹುದು.' },
      ],
    },
    checklist: [
      { en: 'I have an emergency fund separate from stock market money.', kn: 'ಷೇರು ಮಾರುಕಟ್ಟೆ ಹಣಕ್ಕಿಂತ ಪ್ರತ್ಯೇಕವಾದ ತುರ್ತು ನಿಧಿ ನನ್ನಲ್ಲಿದೆ.' },
      { en: 'I know the difference between Bank, Trading, and Demat accounts.', kn: 'ಬ್ಯಾಂಕ್, ಟ್ರೇಡಿಂಗ್ ಮತ್ತು ಡಿಮ್ಯಾಟ್ ಖಾತೆಗಳ ವ್ಯತ್ಯಾಸ ನನಗೆ ತಿಳಿದಿದೆ.' },
      { en: 'I verified my broker’s SEBI registration and total AMC/tariff card.', kn: 'ಬ್ರೋಕರ್‌ನ SEBI ನೋಂದಣಿ ಮತ್ತು AMC ಶುಲ್ಕ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿದ್ದೇನೆ.' },
      { en: 'My personal mobile, personal email, and nominee are updated.', kn: 'ನನ್ನ ವೈಯಕ್ತಿಕ ಮೊಬೈಲ್, ಇಮೇಲ್ ಮತ್ತು ನಾಮಿನಿ ವಿವರಗಳು ನವೀಕರಿಸಲ್ಪಟ್ಟಿವೆ.' },
      { en: 'I know how to access my monthly CDSL/NSDL CAS statement.', kn: 'ಮಾಸಿಕ CDSL/NSDL CAS ವರದಿಯನ್ನು ನೋಡುವ ವಿಧಾನ ನನಗೆ ತಿಳಿದಿದೆ.' },
    ],
    glossaryTermIds: ['account-demat', 'trading-account', 'cdsl', 'nsdl', 'kyc', 'nominee', 'settlement-t1', 'contract-note'],
    quiz: [
      {
        id: 'a-q1',
        question: { en: 'Where are your fully settled equity shares actually stored in India?', kn: 'ಭಾರತದಲ್ಲಿ ನಿಮ್ಮ ಇತ್ಯರ್ಥಗೊಂಡ ಷೇರುಗಳು ವಾಸ್ತವವಾಗಿ ಎಲ್ಲಿ ಸಂಗ್ರಹವಾಗಿರುತ್ತವೆ?' },
        options: [
          { en: 'Inside your broker’s private laptop database', kn: 'ಬ್ರೋಕರ್‌ನ ಖಾಸಗಿ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ' },
          { en: 'In your Demat account at CDSL or NSDL under your PAN', kn: 'CDSL ಅಥವಾ NSDL ನಲ್ಲಿರುವ ನಿಮ್ಮ PAN ಆಧಾರಿತ ಡಿಮ್ಯಾಟ್ ಖಾತೆಯಲ್ಲಿ' },
          { en: 'Inside your savings bank passbook', kn: 'ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್‌ನಲ್ಲಿ' },
          { en: 'On NSE’s public homepage', kn: 'NSE ನ ಸಾರ್ವಜನಿಕ ಮುಖಪುಟದಲ್ಲಿ' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Your broker is only a Depository Participant (DP). Settled shares are legally held in electronic form at CDSL or NSDL under your PAN.',
          kn: 'ಬ್ರೋಕರ್ ಕೇವಲ ಮಧ್ಯವರ್ತಿ (DP). ಇತ್ಯರ್ಥಗೊಂಡ ಷೇರುಗಳು ಕಾನೂನುಬದ್ಧವಾಗಿ CDSL ಅಥವಾ NSDL ನಲ್ಲಿ ನಿಮ್ಮ PAN ಅಡಿಯಲ್ಲಿರುತ್ತವೆ.',
        },
      },
      {
        id: 'a-q2',
        question: { en: 'Under standard T+1 settlement, if you buy shares on Monday, when do they usually credit to Demat?', kn: 'ಸಾಮಾನ್ಯ T+1 ಇತ್ಯರ್ಥ ನಿಯಮದ ಪ್ರಕಾರ, ಸೋಮವಾರ ಖರೀದಿಸಿದ ಷೇರುಗಳು ಸಾಮಾನ್ಯವಾಗಿ ಯಾವಾಗ ಡಿಮ್ಯಾಟ್‌ಗೆ ಜಮೆಯಾಗುತ್ತವೆ?' },
        options: [
          { en: 'The next business day (Tuesday)', kn: 'ಮುಂದಿನ ಕೆಲಸದ ದಿನ (ಮಂಗಳವಾರ)' },
          { en: 'After 30 calendar days', kn: '30 ದಿನಗಳ ನಂತರ' },
          { en: 'At the end of the financial year', kn: 'ಹಣಕಾಸು ವರ್ಷದ ಕೊನೆಯಲ್ಲಿ' },
          { en: 'Only after sending a physical cheque', kn: 'ಭೌತಿಕ ಚೆಕ್ ಕಳುಹಿಸಿದ ನಂತರ ಮಾತ್ರ' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'T+1 stands for Trade Date plus one business day for cash and securities settlement.',
          kn: 'T+1 ಎಂದರೆ ವಹಿವಾಟು ದಿನದ ಮರುದಿನ ಹಣ ಮತ್ತು ಷೇರು ಇತ್ಯರ್ಥವಾಗುವ ವ್ಯವಸ್ಥೆ.',
        },
      },
      {
        id: 'a-q3',
        question: { en: 'Which document sent by your broker lets you verify exact price, brokerage, STT, and GST?', kn: 'ಖರೀದಿ ಬೆಲೆ, ಬ್ರೋಕರೇಜ್, STT ಮತ್ತು GST ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಲು ಬ್ರೋಕರ್ ಕಳುಹಿಸುವ ಅಧಿಕೃತ ದಾಖಲೆ ಯಾವುದು?' },
        options: [
          { en: 'A WhatsApp screenshot', kn: 'ವಾಟ್ಸಾಪ್ ಸ್ಕ್ರೀನ್‌ಶಾಟ್' },
          { en: 'A Telegram tip sheet', kn: 'ಟೆಲಿಗ್ರಾಮ್ ಟಿಪ್ ಪಟ್ಟಿ' },
          { en: 'The official daily Contract Note', kn: 'ಅಧಿಕೃತ ದೈನಂದಿನ ಕಾಂಟ್ರಾಕ್ಟ್ ನೋಟ್' },
          { en: 'A social media post', kn: 'ಸಾಮಾಜಿಕ ಜಾಲತಾಣದ ಪೋಸ್ಟ್' },
        ],
        correctIndex: 2,
        explanation: {
          en: 'The emailed Contract Note is the legal trade receipt itemizing execution price and every statutory charge.',
          kn: 'ಇಮೇಲ್ ಮೂಲಕ ಬರುವ ಕಾಂಟ್ರಾಕ್ಟ್ ನೋಟ್ ಪ್ರತಿಯೊಂದು ಬೆಲೆ ಮತ್ತು ತೆರಿಗೆಯನ್ನು ತೋರಿಸುವ ಕಾನೂನುಬದ್ಧ ರಸೀದಿಯಾಗಿದೆ.',
        },
      },
    ],
    sources: [
      { label: { en: 'SEBI Investor Education Portal', kn: 'SEBI ಹೂಡಿಕೆದಾರರ ಶಿಕ್ಷಣ ವೇದಿಕೆ' }, url: 'https://investor.sebi.gov.in', publisher: 'SEBI' },
      { label: { en: 'CDSL — Depository Basics & e-DIS', kn: 'CDSL — ಡಿಪಾಸಿಟರಿ ಮತ್ತು e-DIS ಮಾಹಿತಿ' }, url: 'https://www.cdslindia.com', publisher: 'CDSL' },
      { label: { en: 'NSDL — Investor Information', kn: 'NSDL — ಹೂಡಿಕೆದಾರರ ಮಾಹಿತಿ' }, url: 'https://nsdl.co.in', publisher: 'NSDL' },
      { label: { en: 'SEBI SCORES Grievance Portal', kn: 'SEBI SCORES ದೂರು ವೇದಿಕೆ' }, url: 'https://scores.sebi.gov.in', publisher: 'SEBI' },
    ],
  },
  {
    letter: 'B',
    slug: 'bull-bear-business-cycles',
    status: 'complete',
    readMinutes: 10,
    level: 'beginner',
    title: {
      en: 'Bull, Bear & Business Cycles',
      kn: 'ಬುಲ್, ಬೇರ್ ಮತ್ತು ವ್ಯಾಪಾರ ಚಕ್ರಗಳು',
    },
    subtitle: {
      en: 'Understanding why stock markets rise in long waves, drop suddenly, and test investor emotions.',
      kn: 'ಷೇರು ಮಾರುಕಟ್ಟೆ ಏಕೆ ದೀರ್ಘ ಅಲೆಗಳಲ್ಲಿ ಏರುತ್ತದೆ, ಹಠಾತ್ ಕುಸಿಯುತ್ತದೆ ಮತ್ತು ಹೂಡಿಕೆದಾರರ ತಾಳ್ಮೆ ಪರೀಕ್ಷಿಸುತ್ತದೆ.',
    },
    syllabusPoints: [
      { en: 'Bull markets vs Bear markets vs Sideways consolidation', kn: 'ಬುಲ್, ಬೇರ್ ಮತ್ತು ಸ್ಥಿರ ಮಾರುಕಟ್ಟೆಗಳ ನಡುವಿನ ವ್ಯತ್ಯಾಸ' },
      { en: 'How interest rates, inflation, and earnings drive cycles', kn: 'ಬಡ್ಡಿದರ, ಹಣದುಬ್ಬರ ಮತ್ತು ಲಾಭಗಳು ಮಾರುಕಟ್ಟೆ ಚಕ್ರವನ್ನು ಹೇಗೆ ನಡೆಸುತ್ತವೆ' },
      { en: 'Why market drops of 10%–20% happen even in healthy decades', kn: 'ಉತ್ತಮ ದಶಕಗಳಲ್ಲೂ 10%–20% ಕುಸಿತ ಏಕೆ ಸಾಮಾನ್ಯ' },
      { en: 'Managing panic selling and FOMO buying', kn: 'ಗಾಬರಿಯ ಮಾರಾಟ ಮತ್ತು FOMO ಖರೀದಿಯನ್ನು ನಿಯಂತ್ರಿಸುವುದು' },
    ],
    concept: {
      summary: {
        en: 'Markets never move in a smooth straight line. They breathe between optimism (bull markets) and fear (bear markets), while long-term value follows company earnings.',
        kn: 'ಮಾರುಕಟ್ಟೆಗಳು ಎಂದಿಗೂ ನೇರ ರೇಖೆಯಲ್ಲಿ ಸಾಗುವುದಿಲ್ಲ. ಅವು ಆಶಾವಾದ (ಬುಲ್) ಮತ್ತು ಭಯ (ಬೇರ್) ನಡುವೆ ಚಲಿಸುತ್ತವೆ; ದೀರ್ಘಕಾಲದಲ್ಲಿ ಕಂಪನಿಗಳ ಲಾಭವನ್ನು ಅನುಸರಿಸುತ್ತವೆ.',
      },
      paragraphs: [
        {
          en: 'A Bull Market is a sustained rise in prices fueled by growing company profits, rising confidence, and comfortable credit conditions. A Bear Market is typically described as a drop of 20% or more from recent highs, often driven by slowing earnings, tight RBI interest rates, or global shocks.',
          kn: 'ಕಂಪನಿಗಳ ಲಾಭ ಹೆಚ್ಚಳ, ವಿಶ್ವಾಸ ಮತ್ತು ಅನುಕೂಲಕರ ಸಾಲ ಪರಿಸ್ಥಿತಿಯಿಂದ ಬೆಲೆಗಳು ನಿರಂತರವಾಗಿ ಏರುವುದನ್ನು ಬುಲ್ ಮಾರುಕಟ್ಟೆ (ಏರುಪೇಟೆ) ಎನ್ನುತ್ತಾರೆ. ಗರಿಷ್ಠ ಮಟ್ಟದಿಂದ 20% ಅಥವಾ ಹೆಚ್ಚು ಕುಸಿತವಾದರೆ ಅದನ್ನು ಬೇರ್ ಮಾರುಕಟ್ಟೆ (ಇಳಿಪೇಟೆ) ಎನ್ನುತ್ತಾರೆ.',
        },
        {
          en: 'The biggest trap for new investors is believing the current mood will last forever. In roaring bull phases, even weak businesses jump quickly—making risky speculation look easy. When the cycle turns, weak debt-heavy companies suffer deepest losses.',
          kn: 'ಈಗಿನ ವಾತಾವರಣವೇ ಶಾಶ್ವತ ಎಂದು ಭಾವಿಸುವುದೇ ಹೊಸಬರ ದೊಡ್ಡ ತಪ್ಪು. ಏರುಪೇಟೆಯಲ್ಲಿ ದುರ್ಬಲ ಕಂಪನಿಗಳೂ ಏರುತ್ತವೆ; ಆದರೆ ಚಕ್ರ ತಿರುಗಿದಾಗ ಸಾಲ ಹೆಚ್ಚಿರುವ ಕಂಪನಿಗಳೇ ಹೆಚ್ಚು ಕುಸಿಯುತ್ತವೆ.',
        },
      ],
      keyTakeaway: {
        en: 'Prepare for bear markets while prices are high: keep debt zero, emergency cash full, and asset allocation balanced.',
        kn: 'ಬೆಲೆ ಹೆಚ್ಚಿರುವಾಗಲೇ ಇಳಿಪೇಟೆಗೆ ಸಿದ್ಧರಾಗಿರಿ: ಸಾಲ ರಹಿತರಾಗಿರಿ, ತುರ್ತು ನಿಧಿ ತುಂಬಿಸಿಡಿ ಮತ್ತು ಆಸ್ತಿ ಹಂಚಿಕೆಯನ್ನು ಸಮತೋಲನದಲ್ಲಿಡಿ.',
      },
    },
    indianMechanics: {
      summary: {
        en: 'Indian market cycles are closely influenced by RBI policy, monsoon trends, domestic SIP inflows, and foreign FII capital flows.',
        kn: 'ಭಾರತೀಯ ಮಾರುಕಟ್ಟೆ ಚಕ್ರಗಳು RBI ನೀತಿ, ಮುಂಗಾರು ಮಳೆ, ದೇಶೀಯ SIP ಹರಿವು ಮತ್ತು ವಿದೇಶಿ FII ಬಂಡವಾಳದಿಂದ ಪ್ರಭಾವಿತವಾಗುತ್ತವೆ.',
      },
      points: [
        { en: 'RBI Repo Rate: Higher rates cool inflation but raise borrowing costs for banks, autos, and real estate.', kn: 'RBI ರೆಪೊ ದರ: ಹೆಚ್ಚಿನ ಬಡ್ಡಿದರಗಳು ಹಣದುಬ್ಬರ ತಗ್ಗಿಸಿದರೂ ವಾಹನ ಮತ್ತು ರಿಯಲ್ ಎಸ್ಟೇಟ್ ಸಾಲದ ವೆಚ್ಚ ಹೆಚ್ಚಿಸುತ್ತವೆ.' },
        { en: 'Domestic DII Cushion: Regular monthly Indian mutual fund SIPs now act as a steady stabilizing force during foreign sell-offs.', kn: 'ದೇಶೀಯ DII ಶಕ್ತಿ: ನಿಯಮಿತ ಮಾಸಿಕ SIP ಹೂಡಿಕೆಗಳು ವಿದೇಶಿ ಮಾರಾಟದ ಸಮಯದಲ್ಲಿ ಮಾರುಕಟ್ಟೆಗೆ ಸ್ಥಿರತೆ ನೀಡುತ್ತವೆ.' },
        { en: 'Circuit Breakers: Market-wide circuit pauses at 10%, 15%, and 20% index moves protect against chaotic flash crashes.', kn: 'ಸರ್ಕ್ಯೂಟ್ ಬ್ರೇಕರ್‌ಗಳು: 10%, 15% ಮತ್ತು 20% ಸೂಚ್ಯಂಕ ಚಲನೆಗಳಲ್ಲಿ ತಾತ್ಕಾಲಿಕ ವಿರಾಮ ನೀಡಿ ಗಾಬರಿ ತಡೆಯುತ್ತವೆ.' },
      ],
    },
    workedExample: {
      caption: { en: 'Illustrative math of losses and recovery needed across a cycle', kn: 'ಮಾರುಕಟ್ಟೆ ಕುಸಿತದ ನಂತರ ಮೂಲ ಮಟ್ಟಕ್ಕೆ ಮರಳಲು ಬೇಕಾದ ಲಾಭದ ಲೆಕ್ಕ (ಉದಾಹರಣೆ)' },
      headers: [
        { en: 'Portfolio Drop (%)', kn: 'ಬಂಡವಾಳ ಕುಸಿತ (%)' },
        { en: 'Value of ₹1,00,000', kn: '₹1,00,000 ಉಳಿಯುವ ಮೌಲ್ಯ' },
        { en: 'Gain Needed to Recover', kn: 'ಮರಳಲು ಬೇಕಾದ ಲಾಭ (%)' },
      ],
      rows: [
        [{ en: '-10%', kn: '-10%' }, { en: '₹90,000', kn: '₹90,000' }, { en: '+11.1%', kn: '+11.1%' }],
        [{ en: '-20%', kn: '-20%' }, { en: '₹80,000', kn: '₹80,000' }, { en: '+25.0%', kn: '+25.0%' }],
        [{ en: '-50%', kn: '-50%' }, { en: '₹50,000', kn: '₹50,000' }, { en: '+100.0%', kn: '+100.0%' }],
        [{ en: '-80%', kn: '-80%' }, { en: '₹20,000', kn: '₹20,000' }, { en: '+400.0%', kn: '+400.0%' }],
      ],
      note: { en: 'Illustrative mathematical example only. Shows why avoiding catastrophic permanent loss matters more than chasing giant gains.', kn: 'ಗಣಿತದ ಉದಾಹರಣೆ ಮಾತ್ರ. ದೊಡ್ಡ ಲಾಭ ಬೆನ್ನಟ್ಟುವುದಕ್ಕಿಂತ ದೊಡ್ಡ ನಷ್ಟ ತಪ್ಪಿಸುವುದು ಏಕೆ ಮುಖ್ಯ ಎಂಬುದನ್ನು ಇದು ತೋರಿಸುತ್ತದೆ.' },
    },
    stepByStep: [
      { step: 1, title: { en: 'Write your horizon down', kn: 'ನಿಮ್ಮ ಹೂಡಿಕೆ ಅವಧಿ ಬರೆದಿಡಿ' }, detail: { en: 'Money needed within 3 years belongs in FDs, T-Bills, or liquid funds—never in equity cycles.', kn: '3 ವರ್ಷದೊಳಗೆ ಬೇಕಾಗುವ ಹಣವನ್ನು FD ಅಥವಾ ಲಿಕ್ವಿಡ್ ಫಂಡ್‌ನಲ್ಲಿಡಿ—ಈಕ್ವಿಟಿಯಲ್ಲಿ ಅಲ್ಲ.' } },
      { step: 2, title: { en: 'Expect 10%–15% dips as normal weather', kn: '10%–15% ಕುಸಿತವನ್ನು ಸಹಜ ಹವಾಮಾನವೆಂದು ಸ್ವೀಕರಿಸಿ' }, detail: { en: 'Just as monsoons come every year, temporary equity drawdowns are the normal price of long-term equity participation.', kn: 'ಪ್ರತಿ ವರ್ಷ ಮಳೆಗಾಲ ಬರುವಂತೆ, ತಾತ್ಕಾಲಿಕ ಕುಸಿತವು ದೀರ್ಘಕಾಲೀನ ಹೂಡಿಕೆಯ ಸಹಜ ಭಾಗ.' } },
      { step: 3, title: { en: 'Rebalance calmly once a year', kn: 'ವರ್ಷಕ್ಕೊಮ್ಮೆ ಶಾಂತವಾಗಿ ಮರುಸಮತೋಲನ ಮಾಡಿ' }, detail: { en: 'If equity surges above your planned share, trim slightly into safe debt; if it drops sharply, stick to scheduled SIPs.', kn: 'ಈಕ್ವಿಟಿ ಪಾಲು ಮಿತಿಯಿಂದ ಹೆಚ್ಚಾದರೆ ಸ್ವಲ್ಪ ಸುರಕ್ಷಿತ ಬಾಂಡ್‌ಗೆ ವರ್ಗಾಯಿಸಿ; ಕುಸಿದಾಗ SIP ಮುಂದುವರಿಸಿ.' } },
    ],
    commonMistakes: [
      { mistake: { en: 'Stopping SIPs right in the middle of a bear market', kn: 'ಇಳಿಪೇಟೆಯ ಮಧ್ಯದಲ್ಲಿ SIP ನಿಲ್ಲಿಸುವುದು' }, cost: { en: 'Illustrative cost: Missing discounted units during a 20% dip meaningfully lowers 10-year compounding.', kn: 'ಉದಾಹರಣೆ ವೆಚ್ಚ: 20% ಕುಸಿತದ ಸಮಯದಲ್ಲಿ ಕಡಿಮೆ ಬೆಲೆಯ ಘಟಕಗಳನ್ನು ಕಳೆದುಕೊಳ್ಳುವುದರಿಂದ ದೀರ್ಘಕಾಲೀನ ಲಾಭ ಕಡಿಮೆಯಾಗುತ್ತದೆ.' }, fix: { en: 'Continue scheduled SIPs only with money you do not need for 5+ years.', kn: '5+ ವರ್ಷಗಳವರೆಗೆ ಅಗತ್ಯವಿಲ್ಲದ ಹಣದಿಂದ ಮಾತ್ರ SIP ಮುಂದುವರಿಸಿ.' } },
      { mistake: { en: 'Borrowing money to buy stocks during euphoria', kn: 'ಮಾರುಕಟ್ಟೆ ಉತ್ತುಂಗದಲ್ಲಿ ಸಾಲ ಮಾಡಿ ಷೇರು ಖರೀದಿಸುವುದು' }, cost: { en: 'Illustrative cost: Interest cost plus forced margin liquidation can wipe out savings.', kn: 'ಉದಾಹರಣೆ ವೆಚ್ಚ: ಬಡ್ಡಿ ವೆಚ್ಚ ಮತ್ತು ಬಲವಂತದ ಮಾರಾಟ ಉಳಿತಾಯವನ್ನೇ ಅಳಿಸಬಹುದು.' }, fix: { en: 'Never invest borrowed cash in equity markets.', kn: 'ಸಾಲದ ಹಣವನ್ನು ಎಂದಿಗೂ ಷೇರು ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ಹೂಡಬೇಡಿ.' } },
    ],
    riskFirst: {
      headline: { en: 'Nobody—not experts, not TV anchors, not apps—can predict exact market tops or bottoms consistently.', kn: 'ಯಾರಿಂದಲೂ ಮಾರುಕಟ್ಟೆಯ ನಿಖರ ಗರಿಷ್ಠ ಅಥವಾ ಕನಿಷ್ಠ ಮಟ್ಟವನ್ನು ಸತತವಾಗಿ ಊಹಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.' },
      warnings: [
        { en: 'A 50% loss needs a 100% gain just to get back to zero.', kn: '50% ನಷ್ಟವನ್ನು ತುಂಬಲು 100% ಲಾಭ ಬೇಕಾಗುತ್ತದೆ.' },
        { en: 'Past index returns do not guarantee identical returns in the next decade.', kn: 'ಹಿಂದಿನ ಸೂಚ್ಯಂಕದ ಲಾಭಗಳು ಮುಂದಿನ ದಶಕದಲ್ಲೂ ಖಚಿತವಲ್ಲ.' },
      ],
    },
    checklist: [
      { en: 'I understand the difference between a bull market and a bear market.', kn: 'ಬುಲ್ ಮತ್ತು ಬೇರ್ ಮಾರುಕಟ್ಟೆಯ ವ್ಯತ್ಯಾಸ ನನಗೆ ಅರ್ಥವಾಗಿದೆ.' },
      { en: 'I have separated short-term (<3 yr) goals from equity money.', kn: 'ಅಲ್ಪಾವಧಿ ಗುರಿಗಳ ಹಣವನ್ನು ಈಕ್ವಿಟಿಯಿಂದ ಪ್ರತ್ಯೇಕಿಸಿದ್ದೇನೆ.' },
      { en: 'I will not panic-sell solely because headlines turn red.', kn: 'ಸುದ್ದಿಗಳು ಭಯಪಡಿಸಿದ ಮಾತ್ರಕ್ಕೆ ಗಾಬರಿಯಿಂದ ಮಾರಾಟ ಮಾಡುವುದಿಲ್ಲ.' },
    ],
    glossaryTermIds: ['bull-market', 'bear-market', 'drawdown', 'fomo', 'rebalancing', 'rbi'],
    quiz: [
      {
        id: 'b-q1',
        question: { en: 'If a ₹1,00,000 portfolio drops 50% to ₹50,000, what percentage gain is needed to return to ₹1,00,000?', kn: '₹1,00,000 ಹೂಡಿಕೆ 50% ಕುಸಿದು ₹50,000 ಆದರೆ, ಮತ್ತೆ ₹1,00,000 ತಲುಪಲು ಎಷ್ಟು ಶೇಕಡಾ ಲಾಭ ಬೇಕು?' },
        options: [
          { en: '50%', kn: '50%' },
          { en: '75%', kn: '75%' },
          { en: '100%', kn: '100%' },
          { en: '25%', kn: '25%' },
        ],
        correctIndex: 2,
        explanation: { en: 'Growing ₹50,000 back to ₹1,00,000 requires adding ₹50,000—which is 100% of ₹50,000.', kn: '₹50,000 ಮೊತ್ತವು ₹1,00,000 ಆಗಲು ಮತ್ತೆ ₹50,000 (100%) ಬೆಳೆಯಬೇಕು.' },
      },
      {
        id: 'b-q2',
        question: { en: 'What is generally considered a Bear Market threshold?', kn: 'ಸಾಮಾನ್ಯವಾಗಿ ಬೇರ್ ಮಾರುಕಟ್ಟೆ (ಇಳಿಪೇಟೆ) ಎಂದು ಯಾವ ಕುಸಿತವನ್ನು ಕರೆಯುತ್ತಾರೆ?' },
        options: [
          { en: 'A 2% daily dip', kn: 'ದಿನಕ್ಕೆ 2% ಕುಸಿತ' },
          { en: 'A sustained drop of 20% or more from highs', kn: 'ಗರಿಷ್ಠ ಮಟ್ಟದಿಂದ 20% ಅಥವಾ ಹೆಚ್ಚು ನಿರಂತರ ಕುಸಿತ' },
          { en: 'A flat week', kn: 'ಒಂದು ಸ್ಥಿರ ವಾರ' },
          { en: 'A dividend ex-date drop', kn: 'ಲಾಭಾಂಶದ ದಿನದ ಚಿಕ್ಕ ಇಳಿಕೆ' },
        ],
        correctIndex: 1,
        explanation: { en: 'A decline of 20% or more from recent highs is the common benchmark definition of a bear market.', kn: 'ಗರಿಷ್ಠ ಮಟ್ಟದಿಂದ 20% ಅಥವಾ ಹೆಚ್ಚು ಕುಸಿತವನ್ನು ಸಾಮಾನ್ಯವಾಗಿ ಬೇರ್ ಮಾರುಕಟ್ಟೆ ಎನ್ನುತ್ತಾರೆ.' },
      },
    ],
    sources: [
      { label: { en: 'NSE India — Market Structure & Circuit Rules', kn: 'NSE — ಮಾರುಕಟ್ಟೆ ವ್ಯವಸ್ಥೆ ಮತ್ತು ಸರ್ಕ್ಯೂಟ್ ನಿಯಮಗಳು' }, url: 'https://www.nseindia.com', publisher: 'NSE' },
      { label: { en: 'RBI — Monetary Policy Updates', kn: 'RBI — ಹಣಕಾಸು ನೀತಿ ಮಾಹಿತಿ' }, url: 'https://www.rbi.org.in', publisher: 'RBI' },
    ],
  },
  {
    letter: 'C',
    slug: 'candles-charts-corporate-actions',
    status: 'complete',
    readMinutes: 11,
    level: 'beginner',
    title: {
      en: 'Candles, Charts & Corporate Actions',
      kn: 'ಕ್ಯಾಂಡಲ್ಸ್, ನಕ್ಷೆಗಳು ಮತ್ತು ಕಾರ್ಪೊರೇಟ್ ಕ್ರಮಗಳು',
    },
    subtitle: {
      en: 'Read basic OHLC price candles clearly and see why splits, bonuses, and dividends adjust stock prices.',
      kn: 'OHLC ಬೆಲೆ ಕ್ಯಾಂಡಲ್‌ಗಳನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಓದಿ ಮತ್ತು ಸ್ಪ್ಲಿಟ್, ಬೋನಸ್ ಹಾಗೂ ಲಾಭಾಂಶಗಳು ಬೆಲೆಯನ್ನು ಹೇಗೆ ಬದಲಿಸುತ್ತವೆ ಎಂದು ತಿಳಿಯಿರಿ.',
    },
    syllabusPoints: [
      { en: 'Reading Open, High, Low, Close (OHLC) candlesticks', kn: 'ಆರಂಭ, ಗರಿಷ್ಠ, ಕನಿಷ್ಠ, ಮುಕ್ತಾಯ (OHLC) ಕ್ಯಾಂಡಲ್‌ಸ್ಟಿಕ್ ಓದುವುದು' },
      { en: 'Stock Split vs Bonus Issue vs Cash Dividend', kn: 'ಷೇರು ವಿಭಜನೆ, ಬೋನಸ್ ಮತ್ತು ನಗದು ಲಾಭಾಂಶಗಳ ವ್ಯತ್ಯಾಸ' },
      { en: 'Why ex-date prices adjust automatically', kn: 'ಎಕ್ಸ್-ಡೇಟ್ ದಿನ ಬೆಲೆ ಏಕೆ ತಾನಾಗಿಯೇ ಸರಿಹೊಂದುತ್ತದೆ' },
      { en: 'Checking volume alongside price swings', kn: 'ಬೆಲೆ ಚಲನೆಯೊಂದಿಗೆ ವಹಿವಾಟು ಪ್ರಮಾಣ (ವಾಲ್ಯೂಮ್) ಪರಿಶೀಲನೆ' },
    ],
    concept: {
      summary: {
        en: 'A single candlestick compresses four essential facts—Open, High, Low, and Close—while corporate actions change share counts or distribute cash without creating instant “free magic wealth.”',
        kn: 'ಒಂದು ಕ್ಯಾಂಡಲ್‌ಸ್ಟಿಕ್ 4 ಪ್ರಮುಖ ಮಾಹಿತಿಗಳನ್ನು (ಆರಂಭ, ಗರಿಷ್ಠ, ಕನಿಷ್ಠ, ಮುಕ್ತಾಯ) ತೋರಿಸುತ್ತದೆ. ಕಾರ್ಪೊರೇಟ್ ಕ್ರಮಗಳು ಷೇರು ಸಂಖ್ಯೆಯನ್ನು ಬದಲಿಸುತ್ತವೆಯೇ ಹೊರತು ತಕ್ಷಣದ “ಉಚಿತ ಸಂಪತ್ತನ್ನು” ಸೃಷ್ಟಿಸುವುದಿಲ್ಲ.',
      },
      paragraphs: [
        {
          en: 'When Close is higher than Open, the candle body is green (buyers finished stronger). When Close is lower than Open, it is red (sellers finished stronger). The thin lines (wicks) show the extremes tested during that timeframe.',
          kn: 'ಮುಕ್ತಾಯ ಬೆಲೆ ಆರಂಭ ಬೆಲೆಗಿಂತ ಹೆಚ್ಚಿದ್ದರೆ ಕ್ಯಾಂಡಲ್ ಹಸಿರಾಗಿರುತ್ತದೆ. ಕಡಿಮೆಯಿದ್ದರೆ ಕೆಂಪಾಗಿರುತ್ತದೆ. ಮೇಲಿನ ಮತ್ತು ಕೆಳಗಿನ ತೆಳುವಾದ ಗೆರೆಗಳು (ಬತ್ತಿಗಳು) ಆ ಅವಧಿಯ ಗರಿಷ್ಠ ಮತ್ತು ಕನಿಷ್ಠ ಬೆಲೆಯನ್ನು ತೋರಿಸುತ್ತವೆ.',
        },
        {
          en: 'Think of a Stock Split or Bonus Issue like slicing one ₹800 pizza into two ₹400 slices. You hold more slices, but the total pizza size stays identical until the business itself grows earnings.',
          kn: 'ಷೇರು ವಿಭಜನೆ ಅಥವಾ ಬೋನಸ್ ಎಂದರೆ ₹800 ಬೆಲೆಯ ಒಂದು ಪಿಜ್ಜಾವನ್ನು ಎರಡು ₹400 ತುಂಡುಗಳಾಗಿ ಕತ್ತರಿಸಿದಂತೆ. ತುಂಡುಗಳು ಹೆಚ್ಚಾದರೂ ಒಟ್ಟು ಮೌಲ್ಯ ಬದಲಾಗುವುದಿಲ್ಲ.',
        },
      ],
      keyTakeaway: {
        en: 'Do not panic if a bonus or split makes a stock price suddenly appear halved—check corporate action notices first.',
        kn: 'ಬೋನಸ್ ಅಥವಾ ಸ್ಪ್ಲಿಟ್‌ನಿಂದ ಷೇರು ಬೆಲೆ ಹಠಾತ್ ಅರ್ಧವಾದಂತೆ ಕಂಡರೆ ಗಾಬರಿಯಾಗಬೇಡಿ—ಮೊದಲು ಕಾರ್ಪೊರೇಟ್ ಕ್ರಮದ ಸೂಚನೆ ನೋಡಿ.',
      },
    },
    indianMechanics: {
      summary: { en: 'Exchanges automatically adjust open orders and historical charts for splits and bonus issues.', kn: 'ಸ್ಪ್ಲಿಟ್ ಮತ್ತು ಬೋನಸ್‌ಗಳಿಗೆ ವಿನಿಮಯ ಕೇಂದ್ರಗಳು ಬೆಲೆ ಮತ್ತು ನಕ್ಷೆಗಳನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಸರಿಪಡಿಸುತ್ತವೆ.' },
      points: [
        { en: 'Ex-Date Rule: Buy before the ex-date to qualify for dividends, bonuses, or splits.', kn: 'ಎಕ್ಸ್-ಡೇಟ್ ನಿಯಮ: ಲಾಭಾಂಶ ಅಥವಾ ಬೋನಸ್ ಪಡೆಯಲು ಎಕ್ಸ್-ಡೇಟ್‌ಗಿಂತ ಮೊದಲೇ ಷೇರು ಖರೀದಿಸಿರಬೇಕು.' },
        { en: 'Dividend Credit: Cash dividends go straight into your bank account linked to your Demat—not your broker wallet.', kn: 'ಲಾಭಾಂಶ ಜಮೆ: ನಗದು ಲಾಭಾಂಶ ನೇರವಾಗಿ ನಿಮ್ಮ ಡಿಮ್ಯಾಟ್‌ಗೆ ಜೋಡಿಸಿದ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಬರುತ್ತದೆ.' },
        { en: 'Price Adjustment: A 1:1 bonus halves the reference price so total portfolio value remains fair.', kn: 'ಬೆಲೆ ಸರಿಹೊಂದಿಕೆ: 1:1 ಬೋನಸ್‌ನಲ್ಲಿ ಉಲ್ಲೇಖ ಬೆಲೆ ಅರ್ಧವಾಗಿ ಒಟ್ಟು ಮೌಲ್ಯ ಸಮಾನವಾಗಿರುತ್ತದೆ.' },
      ],
    },
    workedExample: {
      caption: { en: 'Illustrative impact on 10 shares priced at ₹1,000 each', kn: 'ತಲಾ ₹1,000 ಬೆಲೆಯ 10 ಷೇರುಗಳ ಮೇಲೆ ಕಾರ್ಪೊರೇಟ್ ಕ್ರಮಗಳ ಉದಾಹರಣೆ ಪರಿಣಾಮ' },
      headers: [
        { en: 'Event', kn: 'ಕಾರ್ಪೊರೇಟ್ ಕ್ರಮ' },
        { en: 'Shares Held', kn: 'ಒಟ್ಟು ಷೇರುಗಳು' },
        { en: 'Adjusted Price', kn: 'ಸರಿಹೊಂದಿಸಿದ ಬೆಲೆ' },
        { en: 'Total Value', kn: 'ಒಟ್ಟು ಮೌಲ್ಯ' },
      ],
      rows: [
        [{ en: 'Before Event', kn: 'ಕ್ರಮಕ್ಕೂ ಮುನ್ನ' }, { en: '10', kn: '10' }, { en: '₹1,000', kn: '₹1,000' }, { en: '₹10,000', kn: '₹10,000' }],
        [{ en: '1:1 Bonus Issue', kn: '1:1 ಬೋನಸ್ ಷೇರು' }, { en: '20', kn: '20' }, { en: '₹500', kn: '₹500' }, { en: '₹10,000', kn: '₹10,000' }],
        [{ en: '1:5 Stock Split (₹10 → ₹2)', kn: '1:5 ವಿಭಜನೆ (₹10 → ₹2)' }, { en: '50', kn: '50' }, { en: '₹200', kn: '₹200' }, { en: '₹10,000', kn: '₹10,000' }],
        [{ en: '₹20/share Cash Dividend', kn: 'ಪ್ರತಿ ಷೇರಿಗೆ ₹20 ಲಾಭಾಂಶ' }, { en: '10', kn: '10' }, { en: '~₹980', kn: '~₹980' }, { en: '₹9,800 + ₹200 cash', kn: '₹9,800 + ₹200 ನಗದು' }],
      ],
      note: { en: 'Illustrative example only. Actual market open prices move freely based on buyer/seller demand and taxes apply to dividends.', kn: 'ವಿವರಣೆಗಾಗಿ ಮಾತ್ರ. ನಿಜವಾದ ಮಾರುಕಟ್ಟೆ ಬೆಲೆ ಬೇಡಿಕೆಗೆ ಅನುಗುಣವಾಗಿ ಬದಲಾಗುತ್ತದೆ ಮತ್ತು ಲಾಭಾಂಶಕ್ಕೆ ತೆರಿಗೆ ಅನ್ವಯಿಸುತ್ತದೆ.' },
    },
    stepByStep: [
      { step: 1, title: { en: 'Read daily or weekly candles first', kn: 'ಮೊದಲು ದೈನಂದಿನ ಅಥವಾ ವಾರದ ಕ್ಯಾಂಡಲ್ ನೋಡಿ' }, detail: { en: '1-minute candles create exhausting noise; higher timeframes clarify real trends.', kn: '1-ನಿಮಿಷದ ನಕ್ಷೆಗಳು ಗೊಂದಲ ಉಂಟುಮಾಡುತ್ತವೆ; ದೊಡ್ಡ ಅವಧಿಗಳು ಸ್ಪಷ್ಟ ದಿಕ್ಕು ತೋರಿಸುತ್ತವೆ.' } },
      { step: 2, title: { en: 'Compare body size with volume', kn: 'ಕ್ಯಾಂಡಲ್ ಗಾತ್ರವನ್ನು ವಾಲ್ಯೂಮ್‌ನೊಂದಿಗೆ ಹೋಲಿಸಿ' }, detail: { en: 'A big move on tiny volume lacks conviction compared to strong volume.', kn: 'ಕಡಿಮೆ ವಾಲ್ಯೂಮ್‌ನ ದೊಡ್ಡ ಚಲನೆಗಿಂತ ಹೆಚ್ಚಿನ ವಾಲ್ಯೂಮ್ ಚಲನೆ ಹೆಚ್ಚು ವಿಶ್ವಾಸಾರ್ಹ.' } },
      { step: 3, title: { en: 'Inspect corporate action notices before panicking', kn: 'ಗಾಬರಿಯಾಗುವ ಮೊದಲು ಕಾರ್ಪೊರೇಟ್ ಕ್ರಮ ಪರಿಶೀಲಿಸಿ' }, detail: { en: 'Verify split, bonus, or dividend ex-dates on NSE/BSE announcements.', kn: 'NSE/BSE ಪ್ರಕಟಣೆಗಳಲ್ಲಿ ಸ್ಪ್ಲಿಟ್, ಬೋನಸ್ ಅಥವಾ ಲಾಭಾಂಶ ದಿನಾಂಕ ನೋಡಿ.' } },
    ],
    commonMistakes: [
      { mistake: { en: 'Buying a stock solely to “capture free bonus shares”', kn: '“ಉಚಿತ ಬೋನಸ್ ಷೇರು” ಸಿಗುತ್ತದೆ ಎಂದು ಖರೀದಿಸುವುದು' }, cost: { en: 'Illustrative cost: Post-bonus price adjusts down proportionally; overpaying on hype can lock in immediate losses.', kn: 'ಉದಾಹರಣೆ ವೆಚ್ಚ: ಬೋನಸ್ ನಂತರ ಬೆಲೆ ಇಳಿಯುತ್ತದೆ; ಆತುರದಲ್ಲಿ ಹೆಚ್ಚು ಬೆಲೆ ನೀಡಿದರೆ ತಕ್ಷಣ ನಷ್ಟವಾಗಬಹುದು.' }, fix: { en: 'Focus on business growth, valuation, and cash flows—not bonus headlines.', kn: 'ಬೋನಸ್ ಸುದ್ದಿಗಿಂತ ಕಂಪನಿಯ ಬೆಳವಣಿಗೆ ಮತ್ತು ಲಾಭವನ್ನು ಗಮನಿಸಿ.' } },
      { mistake: { en: 'Treating a single candlestick pattern as a guarantee', kn: 'ಒಂದೇ ಕ್ಯಾಂಡಲ್ ಆಕಾರವನ್ನು ಖಚಿತ ಸಂಕೇತವೆಂದು ನಂಬುವುದು' }, cost: { en: 'Illustrative cost: Blind pattern trades frequently hit stop-losses during choppy sessions.', kn: 'ಉದಾಹರಣೆ ವೆಚ್ಚ: ಕುರುಡಾಗಿ ನಕ್ಷೆ ನಂಬಿ ವ್ಯಾಪಾರ ಮಾಡಿದರೆ ಪದೇ ಪದೇ ಸ್ಟಾಪ್ ಲಾಸ್ ತಾಗುತ್ತದೆ.' }, fix: { en: 'Always pair chart study with strict risk sizing.', kn: 'ನಕ್ಷೆ ಅಧ್ಯಯನದ ಜೊತೆಗೆ ಕಡ್ಡಾಯವಾಗಿ ನಷ್ಟದ ಮಿತಿ ಬಳಸಿ.' } },
    ],
    riskFirst: {
      headline: { en: 'No chart pattern predicts the future with 100% accuracy.', kn: 'ಯಾವುದೇ ನಕ್ಷೆ ಅಥವಾ ಕ್ಯಾಂಡಲ್ ಭವಿಷ್ಯವನ್ನು 100% ನಿಖರವಾಗಿ ಹೇಳುವುದಿಲ್ಲ.' },
      warnings: [
        { en: 'Unadjusted charts can mislead beginners into thinking a split stock “crashed 80%”.', kn: 'ಸರಿಹೊಂದಿಸದ ನಕ್ಷೆಗಳು ಷೇರು “80% ಕುಸಿದಿದೆ” ಎಂಬ ತಪ್ಪು ಭಾವನೆ ಮೂಡಿಸಬಹುದು.' },
        { en: 'Cash dividends are taxable at your applicable slab rate in India.', kn: 'ಭಾರತದಲ್ಲಿ ನಗದು ಲಾಭಾಂಶವು ನಿಮ್ಮ ಆದಾಯ ತೆರಿಗೆ ಸ್ಲ್ಯಾಬ್ ಪ್ರಕಾರ ತೆರಿಗೆಗೆ ಒಳಪಡುತ್ತದೆ.' },
      ],
    },
    checklist: [
      { en: 'I can identify Open, High, Low, and Close on a candle.', kn: 'ಕ್ಯಾಂಡಲ್‌ನಲ್ಲಿ ಆರಂಭ, ಗರಿಷ್ಠ, ಕನಿಷ್ಠ ಮತ್ತು ಮುಕ್ತಾಯವನ್ನು ಗುರುತಿಸಬಲ್ಲೆ.' },
      { en: 'I understand why a 1:1 bonus does not double my wealth instantly.', kn: '1:1 ಬೋನಸ್ ತಕ್ಷಣ ಸಂಪತ್ತನ್ನು ದ್ವಿಗುಣಗೊಳಿಸುವುದಿಲ್ಲ ಎಂದು ತಿಳಿದಿದೆ.' },
      { en: 'I know dividends are credited directly to my linked bank account.', kn: 'ಲಾಭಾಂಶ ನೇರವಾಗಿ ನನ್ನ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಜಮೆಯಾಗುತ್ತದೆ ಎಂದು ತಿಳಿದಿದೆ.' },
    ],
    glossaryTermIds: ['candlestick', 'bonus-issue', 'stock-split', 'dividend', 'ex-date', 'volume'],
    quiz: [
      {
        id: 'c-q1',
        question: { en: 'You hold 10 shares at ₹1,000 (value ₹10,000). After a 1:1 bonus, roughly what happens?', kn: '₹1,000 ದರದ 10 ಷೇರುಗಳು (₹10,000 ಮೌಲ್ಯ) ಇವೆ. 1:1 ಬೋನಸ್ ನಂತರ ಏನಾಗುತ್ತದೆ?' },
        options: [
          { en: '20 shares around ₹500 each (total ~₹10,000)', kn: 'ತಲಾ ~₹500 ರ 20 ಷೇರುಗಳು (ಒಟ್ಟು ~₹10,000)' },
          { en: '20 shares fixed at ₹1,000 each (free ₹20,000)', kn: 'ತಲಾ ₹1,000 ರ 20 ಷೇರುಗಳು (ಉಚಿತ ₹20,000)' },
          { en: '5 shares at ₹1,000', kn: '₹1,000 ರ 5 ಷೇರುಗಳು' },
          { en: 'Your shares expire', kn: 'ಷೇರುಗಳು ರದ್ದಾಗುತ್ತವೆ' },
        ],
        correctIndex: 0,
        explanation: { en: 'Bonus issues increase share count while adjusting the reference price down proportionally.', kn: 'ಬೋನಸ್ ಷೇರುಗಳ ಸಂಖ್ಯೆಯನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ ಮತ್ತು ಅದೇ ಅನುಪಾತದಲ್ಲಿ ಬೆಲೆಯನ್ನು ಸರಿಹೊಂದಿಸುತ್ತದೆ.' },
      },
      {
        id: 'c-q2',
        question: { en: 'What does a green candlestick typically represent?', kn: 'ಹಸಿರು ಬಣ್ಣದ ಕ್ಯಾಂಡಲ್‌ಸ್ಟಿಕ್ ಸಾಮಾನ್ಯವಾಗಿ ಏನನ್ನು ಸೂಚಿಸುತ್ತದೆ?' },
        options: [
          { en: 'Close price finished lower than Open price', kn: 'ಮುಕ್ತಾಯ ಬೆಲೆ ಆರಂಭ ಬೆಲೆಗಿಂತ ಕಡಿಮೆಯಿತ್ತು' },
          { en: 'Close price finished higher than Open price', kn: 'ಮುಕ್ತಾಯ ಬೆಲೆ ಆರಂಭ ಬೆಲೆಗಿಂತ ಹೆಚ್ಚಿತ್ತು' },
          { en: 'Company declared a dividend', kn: 'ಕಂಪನಿ ಲಾಭಾಂಶ ಘೋಷಿಸಿದೆ' },
          { en: 'Zero trades occurred', kn: 'ಯಾವುದೇ ವಹಿವಾಟು ನಡೆದಿಲ್ಲ' },
        ],
        correctIndex: 1,
        explanation: { en: 'Green indicates the period closed above where it opened.', kn: 'ಹಸಿರು ಬಣ್ಣವು ಆರಂಭಿಕ ಬೆಲೆಗಿಂತ ಹೆಚ್ಚಿನ ಬೆಲೆಯಲ್ಲಿ ಮುಕ್ತಾಯವಾದುದನ್ನು ತೋರಿಸುತ್ತದೆ.' },
      },
    ],
    sources: [
      { label: { en: 'BSE India — Corporate Actions', kn: 'BSE — ಕಾರ್ಪೊರೇಟ್ ಕ್ರಮಗಳ ಮಾಹಿತಿ' }, url: 'https://www.bseindia.com', publisher: 'BSE' },
      { label: { en: 'SEBI Investor Education', kn: 'SEBI ಹೂಡಿಕೆದಾರರ ಶಿಕ್ಷಣ' }, url: 'https://investor.sebi.gov.in', publisher: 'SEBI' },
    ],
  },
  {
    letter: 'D',
    slug: 'diversification-dividends-drawdowns',
    status: 'complete',
    readMinutes: 9,
    level: 'beginner',
    title: {
      en: 'Diversification, Dividends & Drawdowns',
      kn: 'ವೈವಿಧ್ಯೀಕರಣ, ಲಾಭಾಂಶ ಮತ್ತು ಕುಸಿತ',
    },
    subtitle: {
      en: 'Spreading risk across sectors, understanding cash dividends, and recovering calmly from portfolio drawdowns.',
      kn: 'ವಿವಿಧ ವಲಯಗಳಲ್ಲಿ ಅಪಾಯ ಹಂಚುವುದು, ನಗದು ಲಾಭಾಂಶ ಮತ್ತು ಪೋರ್ಟ್‌ಫೋಲಿಯೊ ಕುಸಿತದಿಂದ ಶಾಂತವಾಗಿ ಚೇತರಿಸಿಕೊಳ್ಳುವುದು.',
    },
    syllabusPoints: [
      { en: 'Why single-stock concentration creates catastrophic risk', kn: 'ಒಂದೇ ಷೇರಿನಲ್ಲಿ ಹಣ ಹಾಕುವುದರಿಂದ ಉಂಟಾಗುವ ದೊಡ್ಡ ಅಪಾಯ' },
      { en: 'Cash dividend payout vs dividend yield math', kn: 'ನಗದು ಲಾಭಾಂಶ ಮತ್ತು ಲಾಭಾಂಶ ಇಳುವರಿ ಲೆಕ್ಕಾಚಾರ' },
      { en: 'Asymmetric drawdown recovery math (50% drop needs +100% gain)', kn: 'ಕುಸಿತದಿಂದ ಚೇತರಿಕೆಯ ಗಣಿತ (50% ಕುಸಿತಕ್ಕೆ +100% ಏರಿಕೆ ಬೇಕು)' },
    ],
    concept: {
      summary: {
        en: 'Diversification protects you from permanent loss; dividends provide steady cash flow; drawdown math teaches why limiting losses matters more than chasing gains.',
        kn: 'ವೈವಿಧ್ಯೀಕರಣವು ಶಾಶ್ವತ ನಷ್ಟದಿಂದ ರಕ್ಷಿಸುತ್ತದೆ; ಲಾಭಾಂಶವು ನಿರಂತರ ನಗದು ನೀಡುತ್ತದೆ; ಕುಸಿತದ ಗಣಿತವು ನಷ್ಟವನ್ನು ನಿಯಂತ್ರಿಸುವುದರ ಮಹತ್ವವನ್ನು ಕಲಿಸುತ್ತದೆ.',
      },
      paragraphs: [
        {
          en: 'Putting 80% of your savings into one company—even a famous Indian blue-chip—exposes you to business surprises, regulation changes, or leadership mistakes. Holding 12 to 20 well-understood companies across unrelated sectors (or owning a Nifty 50 index fund) cushions individual setbacks without wiping out your plan.',
          kn: 'ನಿಮ್ಮ 80% ಉಳಿತಾಯವನ್ನು ಒಂದೇ ಪ್ರಸಿದ್ಧ ಕಂಪನಿಯಲ್ಲಿ ಹೂಡಿದರೂ, ವ್ಯಾಪಾರದ ಅಚ್ಚರಿಗಳು ಅಥವಾ ನಿಯಮಾವಳಿ ಬದಲಾವಣೆಗಳ ಅಪಾಯವಿರುತ್ತದೆ. ವಿಭಿನ್ನ ವಲಯಗಳ 12 ರಿಂದ 20 ಕಂಪನಿಗಳಲ್ಲಿ (ಅಥವಾ ನಿಫ್ಟಿ 50 ಇಂಡೆಕ್ಸ್ ಫಂಡ್‌ನಲ್ಲಿ) ಹೂಡಿಕೆ ಹಂಚುವುದರಿಂದ ಒಂದು ಕಂಪನಿಯ ಹಿನ್ನಡೆ ಇಡೀ ಯೋಜನೆಯನ್ನು ಹಾಳುಮಾಡುವುದಿಲ್ಲ.',
        },
        {
          en: 'Dividends are portions of after-tax profit shared with shareholders in cash. Remember that dividend yield fluctuates daily as the share price moves: a ₹10 dividend on a ₹250 share is a 4% yield, while on a ₹500 share it is only 2%.',
          kn: 'ಲಾಭಾಂಶವೆಂದರೆ ಕಂಪನಿಯು ತೆರಿಗೆಯ ನಂತರದ ಲಾಭದ ಒಂದು ಭಾಗವನ್ನು ಷೇರುದಾರರಿಗೆ ನಗದು ರೂಪದಲ್ಲಿ ಹಂಚುವುದು. ಷೇರು ಬೆಲೆ ಬದಲಾದಂತೆ ಲಾಭಾಂಶ ಇಳುವರಿಯೂ ಬದಲಾಗುತ್ತದೆ: ₹250 ಷೇರಿಗೆ ₹10 ಲಾಭಾಂಶವು 4% ಇಳುವರಿಯಾದರೆ, ₹500 ಷೇರಿಗೆ ಅದು ಕೇವಲ 2% ಆಗುತ್ತದೆ.',
        },
      ],
      keyTakeaway: {
        en: 'A 50% drawdown requires a 100% gain just to get back to breakeven—protecting your downside always comes first.',
        kn: '50% ಕುಸಿತದಿಂದ ಮರಳಿ ಮೂಲ ಬೆಲೆಗೆ ಬರಲು 100% ಏರಿಕೆ ಬೇಕಾಗುತ್ತದೆ—ಆದ್ದರಿಂದ ಮೊದಲು ನಷ್ಟವನ್ನು ತಡೆಯುವುದೇ ಮುಖ್ಯ.',
      },
    },
    indianMechanics: {
      summary: {
        en: 'Indian companies announce dividends with a Record Date / Ex-Date; payouts hit your linked bank account directly.',
        kn: 'ಭಾರತೀಯ ಕಂಪನಿಗಳು ರೆಕಾರ್ಡ್ ಡೇಟ್ / ಎಕ್ಸ್-ಡೇಟ್‌ನೊಂದಿಗೆ ಲಾಭಾಂಶ ಘೋಷಿಸುತ್ತವೆ; ಹಣ ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಬರುತ್ತದೆ.',
      },
      points: [
        { en: 'Bank Credit & TDS: Cash dividends go straight to your Demat-linked bank. Companies deduct 10% TDS if yearly dividend from one company exceeds ₹5,000.', kn: 'ಬ್ಯಾಂಕ್ ಜಮೆ ಮತ್ತು TDS: ಲಾಭಾಂಶ ನೇರವಾಗಿ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಜಮೆಯಾಗುತ್ತದೆ. ಒಂದೇ ಕಂಪನಿಯಿಂದ ವಾರ್ಷಿಕ ₹5,000 ಮೀರಿದರೆ 10% TDS ಕಡಿತವಾಗುತ್ತದೆ.' },
        { en: 'Slab-Rate Taxation: In India, dividends are added to your annual income and taxed at your income tax slab rate.', kn: 'ತೆರಿಗೆ ಸ್ಲ್ಯಾಬ್: ಭಾರತದಲ್ಲಿ ಲಾಭಾಂಶವು ನಿಮ್ಮ ವಾರ್ಷಿಕ ಆದಾಯಕ್ಕೆ ಸೇರಿ ನಿಮ್ಮ ಆದಾಯ ತೆರಿಗೆ ಸ್ಲ್ಯಾಬ್ ಪ್ರಕಾರ ತೆರಿಗೆಗೆ ಒಳಪಡುತ್ತದೆ.' },
        { en: 'True Diversification: Owning 5 different Indian private banks is sector concentration, not diversification.', kn: 'ನಿಜವಾದ ವೈವಿಧ್ಯೀಕರಣ: 5 ಬೇರೆ ಬೇರೆ ಖಾಸಗಿ ಬ್ಯಾಂಕ್ ಷೇರುಗಳನ್ನು ಹೊಂದುವುದು ವೈವಿಧ್ಯೀಕರಣವಲ್ಲ—ಅದು ಒಂದೇ ವಲಯದ ಕೇಂದ್ರೀಕರಣ.' },
      ],
    },
    workedExample: {
      caption: {
        en: 'Illustrative drawdown recovery math (no stock recommendations)',
        kn: 'ವಿವರಣಾತ್ಮಕ ಕುಸಿತ ಮತ್ತು ಚೇತರಿಕೆ ಗಣಿತ',
      },
      headers: [
        { en: 'Starting Value', kn: 'ಆರಂಭಿಕ ಮೌಲ್ಯ' },
        { en: 'Drawdown %', kn: 'ಕುಸಿತ %' },
        { en: 'Value After Drop', kn: 'ಕುಸಿತದ ನಂತರದ ಮೌಲ್ಯ' },
        { en: 'Gain Needed to Recover', kn: 'ಚೇತರಿಸಿಕೊಳ್ಳಲು ಬೇಕಾದ ಏರಿಕೆ' },
      ],
      rows: [
        [{ en: '₹1,00,000', kn: '₹1,00,000' }, { en: '−10%', kn: '−10%' }, { en: '₹90,000', kn: '₹90,000' }, { en: '+11.1%', kn: '+11.1%' }],
        [{ en: '₹1,00,000', kn: '₹1,00,000' }, { en: '−25%', kn: '−25%' }, { en: '₹75,000', kn: '₹75,000' }, { en: '+33.3%', kn: '+33.3%' }],
        [{ en: '₹1,00,000', kn: '₹1,00,000' }, { en: '−50%', kn: '−50%' }, { en: '₹50,000', kn: '₹50,000' }, { en: '+100.0%', kn: '+100.0%' }],
        [{ en: '₹1,00,000', kn: '₹1,00,000' }, { en: '−80%', kn: '−80%' }, { en: '₹20,000', kn: '₹20,000' }, { en: '+400.0%', kn: '+400.0%' }],
      ],
      note: {
        en: 'Pure arithmetic example: avoiding deep 50–80% single-stock crashes saves years of compounding.',
        kn: 'ಶುದ್ಧ ಗಣಿತದ ಉದಾಹರಣೆ: ಒಂದೇ ಷೇರಿನ 50–80% ದೊಡ್ಡ ಕುಸಿತವನ್ನು ತಪ್ಪಿಸುವುದು ಹಲವು ವರ್ಷಗಳ ಚಕ್ರಬಡ್ಡಿಯನ್ನು ಉಳಿಸುತ್ತದೆ.',
      },
    },
    stepByStep: [
      { step: 1, title: { en: 'Audit sector weights quarterly', kn: 'ಪ್ರತಿ 3 ತಿಂಗಳಿಗೊಮ್ಮೆ ವಲಯದ ಪಾಲು ಪರಿಶೀಲಿಸಿ' }, detail: { en: 'Check whether banks, IT, pharma, or any single sector exceeds 30–35% of your equity holdings.', kn: 'ಬ್ಯಾಂಕಿಂಗ್, IT ಅಥವಾ ಯಾವುದೇ ಒಂದೇ ವಲಯವು ನಿಮ್ಮ ಒಟ್ಟು ಹೂಡಿಕೆಯ 30–35% ಮೀರುತ್ತಿದೆಯೇ ಎಂದು ನೋಡಿ.' } },
      { step: 2, title: { en: 'Calculate yield using current price', kn: 'ಪ್ರಸ್ತುತ ಬೆಲೆಯಲ್ಲಿ ಇಳುವರಿ ಲೆಕ್ಕಹಾಕಿ' }, detail: { en: 'Divide annual dividend per share by today’s share price to compare against FD/debt yields.', kn: 'ವಾರ್ಷಿಕ ಪ್ರತಿ ಷೇರು ಲಾಭಾಂಶವನ್ನು ಇಂದಿನ ಬೆಲೆಯಿಂದ ಭಾಗಿಸಿ FD ದರದೊಂದಿಗೆ ಹೋಲಿಸಿ.' } },
      { step: 3, title: { en: 'Check dividend sustainability', kn: 'ಲಾಭಾಂಶದ ನಿರಂತರತೆ ಪರಿಶೀಲಿಸಿ' }, detail: { en: 'Ensure dividends are paid from real operating cash flow rather than debt or one-time asset sales.', kn: 'ಕಂಪನಿಯು ಸಾಲದಿಂದಲ್ಲದೆ ನಿಜವಾದ ನಗದು ಲಾಭದಿಂದ ಲಾಭಾಂಶ ನೀಡುತ್ತಿದೆಯೇ ಎಂದು ದೃಢಪಡಿಸಿ.' } },
    ],
    commonMistakes: [
      { mistake: { en: 'Chasing a 12% “value-trap” dividend yield blindly', kn: '12% ಅಧಿಕ ಲಾಭಾಂಶ ಇಳುವರಿ ನೋಡಿ ಕುರುಡಾಗಿ ಖರೀದಿಸುವುದು' }, cost: { en: 'Illustrative cost: Yield often looks huge simply because the stock crashed on failing profits and cuts the dividend next year.', kn: 'ಉದಾಹರಣೆ ವೆಚ್ಚ: ಲಾಭ ಕುಸಿದು ಷೇರು ಬೆಲೆ ಬಿದ್ದಿರುವುದರಿಂದ ಇಳುವರಿ ಹೆಚ್ಚಾಗಿ ಕಾಣಬಹುದು; ಮುಂದಿನ ವರ್ಷ ಲಾಭಾಂಶ ಕಡಿತವಾಗಬಹುದು.' }, fix: { en: 'Always check multi-year profit trends and payout ratio before buying.', kn: 'ಖರೀದಿಸುವ ಮೊದಲು ಕಳೆದ ಹಲವು ವರ್ಷಗಳ ಲಾಭ ಮತ್ತು ಪೇಔಟ್ ಅನುಪಾತ ಪರಿಶೀಲಿಸಿ.' } },
      { mistake: { en: 'Over-diversifying across 60+ tiny stocks you cannot track', kn: 'ನಿಯಂತ್ರಿಸಲಾಗದ 60+ ಸಣ್ಣ ಷೇರುಗಳಲ್ಲಿ ಹಣ ಚದುರಿಸುವುದು' }, cost: { en: 'Illustrative cost: Heavy monitoring stress and tracking error with no real advantage over one low-cost index fund.', kn: 'ಉದಾಹರಣೆ ವೆಚ್ಚ: ಗಮನಹರಿಸಲು ಕಷ್ಟವಾಗುತ್ತದೆ ಮತ್ತು ಕಡಿಮೆ ಶುಲ್ಕದ ಇಂಡೆಕ್ಸ್ ಫಂಡ್‌ಗಿಂತ ಉತ್ತಮ ಫಲಿತಾಂಶ ಸಿಗುವುದಿಲ್ಲ.' }, fix: { en: 'Keep core money in broad index funds or a focused 12–20 stock basket.', kn: 'ಮುಖ್ಯ ಹಣವನ್ನು ಇಂಡೆಕ್ಸ್ ಫಂಡ್‌ನಲ್ಲಿ ಅಥವಾ ಅರ್ಥವಾಗುವ 12–20 ಷೇರುಗಳಲ್ಲಿ ಇಡಿ.' } },
    ],
    riskFirst: {
      headline: { en: 'Dividends are never guaranteed—boards can reduce or pause them anytime.', kn: 'ಲಾಭಾಂಶ ಎಂದಿಗೂ ಖಚಿತವಲ್ಲ—ಕಂಪನಿ ಅದನ್ನು ಯಾವಾಗ ಬೇಕಾದರೂ ಕಡಿಮೆ ಮಾಡಬಹುದು.' },
      warnings: [
        { en: 'Unlike bank FDs, equity dividends stop during weak economic cycles.', kn: 'ಬ್ಯಾಂಕ್ FD ಯಂತೆ ಅಲ್ಲದೆ, ಆರ್ಥಿಕ ಹಿಂಜರಿತದಲ್ಲಿ ಲಾಭಾಂಶ ನಿಲ್ಲಬಹುದು.' },
        { en: 'Selling out of panic at a −40% drawdown permanently locks in paper losses.', kn: '−40% ಕುಸಿತದಲ್ಲಿ ಗಾಬರಿಯಿಂದ ಮಾರಾಟ ಮಾಡಿದರೆ ತಾತ್ಕಾಲಿಕ ನಷ್ಟ ಶಾಶ್ವತವಾಗುತ್ತದೆ.' },
      ],
    },
    checklist: [
      { en: 'No single stock takes more than 10–15% of my planned equity portfolio.', kn: 'ಯಾವುದೇ ಒಂದೇ ಷೇರು ನನ್ನ ಪೋರ್ಟ್‌ಫೋಲಿಯೊದ 10–15% ಮೀರುವುದಿಲ್ಲ.' },
      { en: 'I know dividends are taxed at my slab rate in India.', kn: 'ಭಾರತದಲ್ಲಿ ಲಾಭಾಂಶಕ್ಕೆ ನನ್ನ ತೆರಿಗೆ ಸ್ಲ್ಯಾಬ್ ಪ್ರಕಾರ ತೆರಿಗೆ ಬೀಳುತ್ತದೆ ಎಂದು ತಿಳಿದಿದೆ.' },
      { en: 'I understand why a 50% fall requires a 100% recovery gain.', kn: '50% ಕುಸಿತದಿಂದ ಚೇತರಿಸಿಕೊಳ್ಳಲು 100% ಏರಿಕೆ ಬೇಕು ಎಂದು ತಿಳಿದಿದೆ.' },
    ],
    glossaryTermIds: ['diversification', 'dividend', 'dividend-yield', 'drawdown'],
    quiz: [
      {
        id: 'd-q1',
        question: { en: 'If a ₹1,00,000 portfolio drops 50% to ₹50,000, what percentage gain is needed to return to ₹1,00,000?', kn: '₹1,00,000 ಹೂಡಿಕೆಯು 50% ಕುಸಿದು ₹50,000 ಆದರೆ, ಮರಳಿ ₹1,00,000 ಆಗಲು ಎಷ್ಟು % ಏರಿಕೆ ಬೇಕು?' },
        options: [
          { en: '50%', kn: '50%' },
          { en: '75%', kn: '75%' },
          { en: '100%', kn: '100%' },
          { en: '150%', kn: '150%' },
        ],
        correctIndex: 2,
        explanation: { en: '₹50,000 must double (+₹50,000, or +100%) to get back to ₹1,00,000.', kn: '₹50,000 ದ್ವಿಗುಣಗೊಂಡಾಗಲೇ (+100%) ಮರಳಿ ₹1,00,000 ತಲುಪುತ್ತದೆ.' },
      },
      {
        id: 'd-q2',
        question: { en: 'A stock trades at ₹250 and pays ₹10 annual dividend per share. What is its dividend yield?', kn: '₹250 ಬೆಲೆಯ ಷೇರು ವಾರ್ಷಿಕ ₹10 ಲಾಭಾಂಶ ನೀಡಿದರೆ ಲಾಭಾಂಶ ಇಳುವರಿ ಎಷ್ಟು?' },
        options: [
          { en: '2.5%', kn: '2.5%' },
          { en: '4.0%', kn: '4.0%' },
          { en: '10.0%', kn: '10.0%' },
          { en: '25.0%', kn: '25.0%' },
        ],
        correctIndex: 1,
        explanation: { en: 'Dividend Yield = (₹10 ÷ ₹250) × 100 = 4.0%.', kn: 'ಲಾಭಾಂಶ ಇಳುವರಿ = (₹10 ÷ ₹250) × 100 = 4.0%.' },
      },
      {
        id: 'd-q3',
        question: { en: 'Which of the following represents true diversification?', kn: 'ಕೆಳಗಿನವುಗಳಲ್ಲಿ ಯಾವುದು ನಿಜವಾದ ವೈವಿಧ್ಯೀಕರಣ?' },
        options: [
          { en: 'Owning 5 different Indian private-sector bank stocks', kn: '5 ಬೇರೆ ಬೇರೆ ಖಾಸಗಿ ಬ್ಯಾಂಕ್ ಷೇರುಗಳನ್ನು ಹೊಂದುವುದು' },
          { en: 'Splitting across IT, healthcare, banking, consumer goods, and debt', kn: 'IT, ಆರೋಗ್ಯ, ಬ್ಯಾಂಕಿಂಗ್, ಗ್ರಾಹಕ ವಸ್ತು ಮತ್ತು ಬಾಂಡ್‌ಗಳಲ್ಲಿ ಹಂಚುವುದು' },
          { en: 'Putting 100% into one friend’s favorite stock', kn: 'ಸ್ನೇಹಿತರು ಹೇಳಿದ ಒಂದೇ ಷೇರಿನಲ್ಲಿ 100% ಹೂಡುವುದು' },
          { en: 'Holding cash inside 4 different savings accounts only', kn: '4 ಬ್ಯಾಂಕ್ ಖಾತೆಗಳಲ್ಲಿ ಕೇವಲ ನಗದು ಇಡುವುದು' },
        ],
        correctIndex: 1,
        explanation: { en: 'True diversification spreads money across sectors and asset classes that react differently to economic news.', kn: 'ವಿಭಿನ್ನ ವಲಯಗಳು ಮತ್ತು ಆಸ್ತಿ ವರ್ಗಗಳಲ್ಲಿ ಹಣ ಹಂಚುವುದೇ ನಿಜವಾದ ವೈವಿಧ್ಯೀಕರಣ.' },
      },
    ],
    sources: [
      { label: { en: 'SEBI Investor Education — Risk & Diversification', kn: 'SEBI ಹೂಡಿಕೆದಾರರ ಶಿಕ್ಷಣ — ಅಪಾಯ ನಿರ್ವಹಣೆ' }, url: 'https://investor.sebi.gov.in', publisher: 'SEBI' },
      { label: { en: 'NSE India — Investor Guides', kn: 'NSE — ಹೂಡಿಕೆದಾರರ ಮಾರ್ಗದರ್ಶಿ' }, url: 'https://www.nseindia.com/learn', publisher: 'NSE' },
    ],
  },
  {
    letter: 'E',
    slug: 'equity-earnings-etfs',
    status: 'complete',
    readMinutes: 9,
    level: 'beginner',
    title: {
      en: 'Equity, Earnings & ETFs',
      kn: 'ಈಕ್ವಿಟಿ, ಗಳಿಕೆ ಮತ್ತು ETF ಗಳು',
    },
    subtitle: {
      en: 'How fractional business ownership, EPS growth, and low-cost index ETFs power long-term wealth creation.',
      kn: 'ವ್ಯಾಪಾರದ ಪಾಲುದಾರಿಕೆ, EPS ಬೆಳವಣಿಗೆ ಮತ್ತು ಕಡಿಮೆ ವೆಚ್ಚದ ಇಂಡೆಕ್ಸ್ ETF ಗಳು ದೀರ್ಘಕಾಲೀನ ಸಂಪತ್ತನ್ನು ಹೇಗೆ ನಿರ್ಮಿಸುತ್ತವೆ.',
    },
    syllabusPoints: [
      { en: 'What equity ownership legally represents on NSE/BSE', kn: 'NSE/BSE ನಲ್ಲಿ ಈಕ್ವಿಟಿ ಮಾಲೀಕತ್ವದ ನಿಜವಾದ ಅರ್ಥ' },
      { en: 'Earnings Per Share (EPS) and why price follows profit', kn: 'ಪ್ರತಿ ಷೇರು ಗಳಿಕೆ (EPS) ಮತ್ತು ಬೆಲೆ-ಲಾಭದ ಸಂಬಂಧ' },
      { en: 'ETFs vs Index Mutual Funds vs picking individual stocks', kn: 'ETF vs ಇಂಡೆಕ್ಸ್ ಮ್ಯೂಚುವಲ್ ಫಂಡ್ vs ವೈಯಕ್ತಿಕ ಷೇರುಗಳು' },
    ],
    concept: {
      summary: {
        en: 'Buying equity makes you a part-owner of a real business. Over years, share prices track Earnings Per Share (EPS). ETFs let you buy an entire index cleanly in one trade.',
        kn: 'ಈಕ್ವಿಟಿ ಖರೀದಿಸಿದರೆ ನೀವು ನಿಜವಾದ ವ್ಯಾಪಾರದ ಪಾಲುದಾರರಾಗುತ್ತೀರಿ. ವರ್ಷಗಳು ಕಳೆದಂತೆ ಷೇರು ಬೆಲೆಗಳು EPS ಅನ್ನು ಅನುಸರಿಸುತ್ತವೆ. ETF ಮೂಲಕ ಇಡೀ ಸೂಚ್ಯಂಕವನ್ನು ಒಂದೇ ಬಾರಿ ಖರೀದಿಸಬಹುದು.',
      },
      paragraphs: [
        {
          en: 'Forget flickering ticker colors for a moment: a share represents legal residual ownership of a company after lenders and suppliers are paid. If the company earns more profit per share every year (higher EPS), its intrinsic value rises over time.',
          kn: 'ಪರದೆಯ ಮೇಲೆ ಮಿನುಗುವ ಬಣ್ಣಗಳನ್ನು ಮರೆತು ನೋಡಿ: ಷೇರು ಎಂದರೆ ಸಾಲಗಾರರಿಗೆ ಪಾವತಿಸಿದ ನಂತರ ಉಳಿಯುವ ಕಂಪನಿಯ ನಿಜವಾದ ಮಾಲೀಕತ್ವ. ಪ್ರತಿ ವರ್ಷ ಕಂಪನಿಯ ಪ್ರತಿ ಷೇರು ಗಳಿಕೆ (EPS) ಬೆಳೆದಂತೆ ಅದರ ಮೌಲ್ಯವೂ ಹೆಚ್ಚುತ್ತದೆ.',
        },
        {
          en: 'An Exchange Traded Fund (ETF) tracks a basket like Nifty 50 or Gold and trades on NSE/BSE just like a stock. Compared with active funds charging 1.0–1.5% annual expense ratios, broad index ETFs often charge 0.05–0.20%, letting compounding keep more of your return.',
          kn: 'ಎಕ್ಸ್‌ಚೇಂಜ್ ಟ್ರೇಡೆಡ್ ಫಂಡ್ (ETF) ನಿಫ್ಟಿ 50 ಅಥವಾ ಚಿನ್ನದಂತಹ ಗುಂಪನ್ನು ಅನುಸರಿಸಿ ಷೇರಿನಂತೆಯೇ NSE/BSE ನಲ್ಲಿ ವಹಿವಾಟಾಗುತ್ತದೆ. ಸಕ್ರಿಯ ನಿಧಿಗಳಿಗಿಂತ ETF ಗಳ ವಾರ್ಷಿಕ ವೆಚ್ಚ ಅನುಪಾತ (Expense Ratio) ತುಂಬಾ ಕಡಿಮೆ ಇರುತ್ತದೆ.',
        },
      ],
      keyTakeaway: {
        en: 'If you lack time to study annual reports, a low-cost Nifty 50 index fund or liquid ETF captures India’s top 50 businesses automatically.',
        kn: 'ವಾರ್ಷಿಕ ವರದಿಗಳನ್ನು ಓದಲು ಸಮಯವಿಲ್ಲದಿದ್ದರೆ, ಕಡಿಮೆ ಶುಲ್ಕದ ನಿಫ್ಟಿ 50 ಇಂಡೆಕ್ಸ್ ಫಂಡ್ ಅಥವಾ ETF ಭಾರತದ ಅಗ್ರ 50 ಕಂಪನಿಗಳಲ್ಲಿ ಸುಲಭವಾಗಿ ಹೂಡಿಕೆ ಮಾಡುತ್ತದೆ.',
      },
    },
    indianMechanics: {
      summary: {
        en: 'ETFs require a Demat account and trade during live market hours (9:15 AM–3:30 PM); watch iNAV and liquidity closely.',
        kn: 'ETF ಖರೀದಿಗೆ ಡಿಮ್ಯಾಟ್ ಖಾತೆ ಅಗತ್ಯ ಮತ್ತು ಬೆಳಿಗ್ಗೆ 9:15–3:30 ರವರೆಗೆ ವಹಿವಾಟಾಗುತ್ತದೆ; iNAV ಮತ್ತು ದ್ರವ್ಯತೆ ಗಮನಿಸಿ.',
      },
      points: [
        { en: 'Use Limit Orders on ETFs: Market orders on thinly traded ETFs can fill 1–3% above the true iNAV (indicative Net Asset Value).', kn: 'ETF ಗೆ ಲಿಮಿಟ್ ಆದೇಶ ಬಳಸಿ: ಕಡಿಮೆ ವಹಿವಾಟು ಇರುವ ETF ಗಳಲ್ಲಿ ಮಾರುಕಟ್ಟೆ ಆದೇಶ ನೀಡಿದರೆ ನಿಜವಾದ iNAV ಗಿಂತ 1–3% ಹೆಚ್ಚು ಬೆಲೆ ಬೀಳಬಹುದು.' },
        { en: 'Tracking Error: Even identical Nifty 50 ETFs differ slightly from the index due to cash drag and expense ratios.', kn: 'ಟ್ರ್ಯಾಕಿಂಗ್ ಎರರ್: ವೆಚ್ಚ ಅನುಪಾತ ಮತ್ತು ನಗದು ಮೀಸಲಿನಿಂದಾಗಿ ETF ರಿಟರ್ನ್ ಸೂಚ್ಯಂಕಕ್ಕಿಂತ ಸ್ವಲ್ಪ ಭಿನ್ನವಾಗಿರಬಹುದು.' },
        { en: 'Index Fund vs ETF: For automated monthly SIPs without checking bid-ask spreads, Direct Index Mutual Funds are often simpler for beginners.', kn: 'ಇಂಡೆಕ್ಸ್ ಫಂಡ್ vs ETF: ಪ್ರತಿ ತಿಂಗಳು SIP ಮಾಡುವ ಹೊಸಬರಿಗೆ ಬಿಡ್-ಆಸ್ಕ್ ಚಿಂತೆ ಇಲ್ಲದ ಡೈರೆಕ್ಟ್ ಇಂಡೆಕ್ಸ್ ಮ್ಯೂಚುವಲ್ ಫಂಡ್ ಹೆಚ್ಚು ಸರಳ.' },
      ],
    },
    workedExample: {
      caption: {
        en: 'Illustrative EPS growth and 10-year fee drag comparison',
        kn: 'ವಿವರಣಾತ್ಮಕ EPS ಮತ್ತು ವೆಚ್ಚ ಅನುಪಾತದ (Expense Ratio) ಹೋಲಿಕೆ',
      },
      headers: [
        { en: 'Metric', kn: 'ಅಂಶ' },
        { en: 'Formula / Assumption', kn: 'ಸೂತ್ರ / ಊಹೆ' },
        { en: 'Result (Illustrative)', kn: 'ಫಲಿತಾಂಶ (ಉದಾಹರಣೆ)' },
        { en: 'Why It Matters', kn: 'ಏಕೆ ಮುಖ್ಯ?' },
      ],
      rows: [
        [{ en: 'Company EPS', kn: 'ಕಂಪನಿಯ EPS' }, { en: '₹100 Cr profit ÷ 5 Cr shares', kn: '₹100 ಕೋಟಿ ಲಾಭ ÷ 5 ಕೋಟಿ ಷೇರು' }, { en: '₹20 / share', kn: '₹20 / ಷೇರು' }, { en: 'Measures profit earned per share', kn: 'ಪ್ರತಿ ಷೇರಿನ ಲಾಭ ತೋರಿಸುತ್ತದೆ' }],
        [{ en: '0.10% Index Fund Fee', kn: '0.10% ಇಂಡೆಕ್ಸ್ ಶುಲ್ಕ' }, { en: '₹5,000/mo SIP · 20 yr · 12% gross', kn: '₹5,000/ತಿಂ · 20 ವರ್ಷ · 12%' }, { en: '~₹45.4 Lakh', kn: '~₹45.4 ಲಕ್ಷ' }, { en: 'Keeps compounding intact', kn: 'ಚಕ್ರಬಡ್ಡಿ ಶಕ್ತಿ ಉಳಿಯುತ್ತದೆ' }],
        [{ en: '1.50% High-Fee Fund', kn: '1.50% ಅಧಿಕ ಶುಲ್ಕ ನಿಧಿ' }, { en: '₹5,000/mo SIP · 20 yr · 12% gross', kn: '₹5,000/ತಿಂ · 20 ವರ್ಷ · 12%' }, { en: '~₹38.0 Lakh', kn: '~₹38.0 ಲಕ್ಷ' }, { en: '~₹7.4 Lakh lost solely to fees', kn: '~₹7.4 ಲಕ್ಷ ಕೇವಲ ಶುಲ್ಕದಲ್ಲಿ ನಷ್ಟ' }],
      ],
      note: {
        en: 'Illustrative math only—gross returns are not guaranteed and actual tax rules apply.',
        kn: 'ಕೇವಲ ಗಣಿತದ ಉದಾಹರಣೆ—ಖಚಿತ ಲಾಭದ ಭರವಸೆ ಇಲ್ಲ.',
      },
    },
    stepByStep: [
      { step: 1, title: { en: 'Track diluted EPS over 5 years', kn: '5 ವರ್ಷಗಳ EPS ಬೆಳವಣಿಗೆ ಗಮನಿಸಿ' }, detail: { en: 'One strong quarter can be luck; rising EPS across 5 years reflects real business strength.', kn: 'ಒಂದು ತ್ರೈಮಾಸಿಕದ ಲಾಭ ಅದೃಷ್ಟವಿರಬಹುದು; 5 ವರ್ಷಗಳ ನಿರಂತರ EPS ಬೆಳವಣಿಗೆ ವ್ಯಾಪಾರದ ಶಕ್ತಿಯನ್ನು ತೋರಿಸುತ್ತದೆ.' } },
      { step: 2, title: { en: 'Check ETF volume and iNAV before ordering', kn: 'ಆದೇಶದ ಮೊದಲು ETF ವಾಲ್ಯೂಮ್ ಮತ್ತು iNAV ನೋಡಿ' }, detail: { en: 'Always verify the live iNAV published by the AMC on NSE/BSE or its website.', kn: 'NSE/BSE ಅಥವಾ AMC ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಲೈವ್ iNAV ಬೆಲೆಯನ್ನು ದೃಢೀಕರಿಸಿ.' } },
      { step: 3, title: { en: 'Compare expense ratio & tracking difference', kn: 'ವೆಚ್ಚ ಅನುಪಾತ ಮತ್ತು ಟ್ರ್ಯಾಕಿಂಗ್ ವ್ಯತ್ಯಾಸ ಹೋಲಿಸಿ' }, detail: { en: 'Lower ongoing costs compound silently in your favor every single year.', kn: 'ಕಡಿಮೆ ವಾರ್ಷಿಕ ವೆಚ್ಚ ಪ್ರತಿ ವರ್ಷ ನಿಮ್ಮ ಲಾಭವನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ.' } },
    ],
    commonMistakes: [
      { mistake: { en: 'Placing market orders on illiquid ETFs at 9:15 AM open', kn: '9:15ಕ್ಕೆ ಕಡಿಮೆ ವಹಿವಾಟಿನ ETF ಮೇಲೆ ಮಾರುಕಟ್ಟೆ ಆದೇಶ ನೀಡುವುದು' }, cost: { en: 'Illustrative cost: Paying ₹215 for units worth ₹205 iNAV locks in an instant 5% loss.', kn: 'ಉದಾಹರಣೆ ವೆಚ್ಚ: ₹205 ಮೌಲ್ಯದ ಘಟಕಕ್ಕೆ ₹215 ನೀಡಿದರೆ ತಕ್ಷಣ 5% ನಷ್ಟ.' }, fix: { en: 'Wait until 9:30 AM+ and always place a Limit order near iNAV.', kn: '9:30ರ ನಂತರವೇ iNAV ಹತ್ತಿರ ಲಿಮಿಟ್ ಆದೇಶ ನೀಡಿ.' } },
      { mistake: { en: 'Ignoring share dilution when reading net profit', kn: 'ಒಟ್ಟು ಲಾಭ ನೋಡುವಾಗ ಹೊಸ ಷೇರು ವಿತರಣೆಯನ್ನು (Dilution) ಮರೆಯುವುದು' }, cost: { en: 'Illustrative cost: Total profit may rise 20%, but if share count jumps 30%, EPS actually falls.', kn: 'ಉದಾಹರಣೆ ವೆಚ್ಚ: ಲಾಭ 20% ಏರಿದರೂ, ಷೇರು ಸಂಖ್ಯೆ 30% ಹೆಚ್ಚಾದರೆ EPS ಕುಸಿಯುತ್ತದೆ.' }, fix: { en: 'Track Earnings Per Share (EPS), not headline net profit alone.', kn: 'ಕೇವಲ ಒಟ್ಟು ಲಾಭವಲ್ಲ, ಪ್ರತಿ ಷೇರು ಗಳಿಕೆ (EPS) ನೋಡಿ.' } },
    ],
    riskFirst: {
      headline: { en: 'ETFs still carry full equity market risk—they eliminate single-stock risk, not market crashes.', kn: 'ETF ಗಳಿಗೂ ಮಾರುಕಟ್ಟೆ ಕುಸಿತದ ಅಪಾಯವಿರುತ್ತದೆ—ಅವು ಒಂದೇ ಕಂಪನಿಯ ಅಪಾಯವನ್ನು ಮಾತ್ರ ತಗ್ಗಿಸುತ್ತವೆ.' },
      warnings: [
        { en: 'A Nifty 50 ETF can fall 30–40% during severe economic downturns.', kn: 'ತೀವ್ರ ಆರ್ಥಿಕ ಕುಸಿತದಲ್ಲಿ ನಿಫ್ಟಿ 50 ETF ಸಹ 30–40% ಇಳಿಯಬಹುದು.' },
        { en: 'Thematic or sectoral ETFs (e.g., PSU Bank, Smallcap) swing far harder than broad index ETFs.', kn: 'ವಲಯ ಆಧಾರಿತ ETF ಗಳು ವಿಶಾಲ ಸೂಚ್ಯಂಕ ETF ಗಿಂತ ಹೆಚ್ಚು ಏರಿಳಿತ ಹೊಂದಿರುತ್ತವೆ.' },
      ],
    },
    checklist: [
      { en: 'I can calculate EPS from Net Profit and share count.', kn: 'ನಿವ್ವಳ ಲಾಭ ಮತ್ತು ಷೇರು ಸಂಖ್ಯೆಯಿಂದ EPS ಲೆಕ್ಕಹಾಕಬಲ್ಲೆ.' },
      { en: 'I check iNAV and use Limit orders when buying ETFs.', kn: 'ETF ಖರೀದಿಸುವಾಗ iNAV ಪರಿಶೀಲಿಸಿ ಲಿಮಿಟ್ ಆದೇಶ ಬಳಸುತ್ತೇನೆ.' },
      { en: 'I understand how lower expense ratios save lakhs over 20 years.', kn: 'ಕಡಿಮೆ ವೆಚ್ಚ ಅನುಪಾತ ದೀರ್ಘಾವಧಿಯಲ್ಲಿ ಲಕ್ಷಾಂತರ ಉಳಿಸುತ್ತದೆ ಎಂದು ತಿಳಿದಿದೆ.' },
    ],
    glossaryTermIds: ['equity', 'eps', 'etf', 'expense-ratio'],
    quiz: [
      {
        id: 'e-q1',
        question: { en: 'A company earns ₹100 Cr net profit with 5 Cr outstanding shares. What is its EPS?', kn: 'ಒಂದು ಕಂಪನಿಗೆ ₹100 ಕೋಟಿ ನಿವ್ವಳ ಲಾಭ ಮತ್ತು 5 ಕೋಟಿ ಷೇರುಗಳಿದ್ದರೆ EPS ಎಷ್ಟು?' },
        options: [
          { en: '₹5', kn: '₹5' },
          { en: '₹20', kn: '₹20' },
          { en: '₹50', kn: '₹50' },
          { en: '₹200', kn: '₹200' },
        ],
        correctIndex: 1,
        explanation: { en: 'EPS = Net Profit ÷ Total Shares = ₹100 Cr ÷ 5 Cr = ₹20 per share.', kn: 'EPS = ನಿವ್ವಳ ಲಾಭ ÷ ಒಟ್ಟು ಷೇರುಗಳು = ₹100 ÷ 5 = ₹20.' },
      },
      {
        id: 'e-q2',
        question: { en: 'Why should beginners place Limit orders when buying ETFs on NSE/BSE?', kn: 'NSE/BSE ನಲ್ಲಿ ETF ಖರೀದಿಸುವಾಗ ಲಿಮಿಟ್ ಆದೇಶ ಏಕೆ ಬಳಸಬೇಕು?' },
        options: [
          { en: 'To avoid paying far above the live iNAV due to wide bid-ask spreads', kn: 'ಬಿಡ್-ಆಸ್ಕ್ ಅಂತರದಿಂದ ಲೈವ್ iNAV ಗಿಂತ ಹೆಚ್ಚು ಬೆಲೆ ಪಾವತಿಸುವುದನ್ನು ತಡೆಯಲು' },
          { en: 'To skip paying STT', kn: 'STT ತೆರಿಗೆ ತಪ್ಪಿಸಲು' },
          { en: 'To guarantee daily dividends', kn: 'ದೈನಂದಿನ ಲಾಭಾಂಶ ಪಡೆಯಲು' },
          { en: 'Market orders are banned on NSE', kn: 'ಮಾರುಕಟ್ಟೆ ಆದೇಶ ನಿಷೇಧಿಸಿರುವುದರಿಂದ' },
        ],
        correctIndex: 0,
        explanation: { en: 'Limit orders protect you from poor fills when an ETF is thinly traded.', kn: 'ಕಡಿಮೆ ದ್ರವ್ಯತೆಯ ಸಮಯದಲ್ಲಿ ಹೆಚ್ಚಿನ ಬೆಲೆಗೆ ಖರೀದಿಯಾಗದಂತೆ ಲಿಮಿಟ್ ಆದೇಶ ರಕ್ಷಿಸುತ್ತದೆ.' },
      },
      {
        id: 'e-q3',
        question: { en: 'Which order of costs is generally lowest for long-term index investing?', kn: 'ದೀರ್ಘಕಾಲೀನ ಇಂಡೆಕ್ಸ್ ಹೂಡಿಕೆಗೆ ಯಾವುದು ಸಾಮಾನ್ಯವಾಗಿ ಕಡಿಮೆ ವೆಚ್ಚದ್ದಾಗಿದೆ?' },
        options: [
          { en: 'Direct Index Funds / broad Index ETFs', kn: 'ಡೈರೆಕ್ಟ್ ಇಂಡೆಕ್ಸ್ ಫಂಡ್ / ETF' },
          { en: 'Regular high-commission active funds', kn: 'ಹೆಚ್ಚಿನ ಕಮಿಷನ್ ರೆಗ್ಯುಲರ್ ಫಂಡ್' },
          { en: 'Daily intraday churning', kn: 'ದೈನಂದಿನ ಇಂಟ್ರಾಡೇ ವ್ಯಾಪಾರ' },
          { en: 'Paid tip subscription plans', kn: 'ಪಾವತಿಸಿದ ಟಿಪ್ಸ್ ಯೋಜನೆಗಳು' },
        ],
        correctIndex: 0,
        explanation: { en: 'Passive direct index funds and broad ETFs keep expense ratios minimal.', kn: 'ಡೈರೆಕ್ಟ್ ಇಂಡೆಕ್ಸ್ ಫಂಡ್ ಮತ್ತು ETF ಗಳ ವೆಚ್ಚ ಅನುಪಾತ ಕನಿಷ್ಠವಾಗಿರುತ್ತದೆ.' },
      },
    ],
    sources: [
      { label: { en: 'NSE India — ETFs Overview', kn: 'NSE — ETF ಮಾರ್ಗದರ್ಶಿ' }, url: 'https://www.nseindia.com/market-data/exchange-traded-funds-etf', publisher: 'NSE' },
      { label: { en: 'SEBI Investor Education — Mutual Funds & ETFs', kn: 'SEBI ಹೂಡಿಕೆದಾರರ ಶಿಕ್ಷಣ' }, url: 'https://investor.sebi.gov.in', publisher: 'SEBI' },
    ],
  },
  {
    letter: 'F',
    slug: 'fundamentals-financial-statements',
    status: 'complete',
    readMinutes: 10,
    level: 'intermediate',
    title: {
      en: 'Fundamentals & Financial Statements',
      kn: 'ಮೂಲಭೂತ ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ಹಣಕಾಸು ವರದಿಗಳು',
    },
    subtitle: {
      en: 'Reading India’s three mandatory company reports: Profit & Loss, Balance Sheet, and Cash Flow Statement.',
      kn: 'ಭಾರತೀಯ ಕಂಪನಿಗಳ ಮೂರು ಮುಖ್ಯ ವರದಿಗಳಾದ ಲಾಭ-ನಷ್ಟ ಪಟ್ಟಿ, ಬ್ಯಾಲೆನ್ಸ್ ಶೀಟ್ ಮತ್ತು ನಗದು ಹರಿವಿನ ಓದು.',
    },
    syllabusPoints: [
      { en: 'Profit & Loss: Revenue, Operating Margin & Net Profit (PAT)', kn: 'ಲಾಭ-ನಷ್ಟ ಪಟ್ಟಿ: ಆದಾಯ, ಕಾರ್ಯಾಚರಣಾ ಮಾರ್ಜಿನ್ ಮತ್ತು ನಿವ್ವಳ ಲಾಭ' },
      { en: 'Balance Sheet: Assets, Debt-to-Equity & Equity Reserves', kn: 'ಬ್ಯಾಲೆನ್ಸ್ ಶೀಟ್: ಆಸ್ತಿಗಳು, ಸಾಲ-ಈಕ್ವಿಟಿ ಅನುಪಾತ ಮತ್ತು ಮೀಸಲು' },
      { en: 'Cash Flow Statement: Why Operating Cash Flow (OCF) validates profit', kn: 'ನಗದು ಹರಿವು: ಕಾರ್ಯಾಚರಣಾ ನಗದು (OCF) ಲಾಭವನ್ನು ಏಕೆ ದೃಢೀಕರಿಸುತ್ತದೆ' },
    ],
    concept: {
      summary: {
        en: 'Accounting profit is an estimate; cash flow is reality. Cross-checking all three statements exposes weak businesses disguised by flashy headlines.',
        kn: 'ಲೆಕ್ಕಪತ್ರದ ಲಾಭ ಕೇವಲ ಅಂದಾಜು; ನಗದು ಹರಿವು ನಿಜವಾದ ಚಿತ್ರಣ. ಮೂರು ವರದಿಗಳನ್ನು ಒಟ್ಟಾಗಿ ಪರಿಶೀಲಿಸಿದರೆ ದುರ್ಬಲ ಕಂಪನಿಗಳನ್ನು ಪತ್ತೆಹಚ್ಚಬಹುದು.',
      },
      paragraphs: [
        {
          en: 'The Profit & Loss (Income) statement covers a period (quarter or year) and tracks sales minus expenses. However, credit sales appear as “profit” even if customers have not paid cash yet.',
          kn: 'ಲಾಭ-ನಷ್ಟ ಪಟ್ಟಿಯು ಒಂದು ತ್ರೈಮಾಸಿಕ ಅಥವಾ ವರ್ಷದ ಮಾರಾಟ ಮತ್ತು ವೆಚ್ಚಗಳನ್ನು ತೋರಿಸುತ್ತದೆ. ಆದರೆ ಗ್ರಾಹಕರು ಇನ್ನೂ ನಗದು ಪಾವತಿಸದಿದ್ದರೂ ಸಾಲದ ಮಾರಾಟವನ್ನು ಲಾಭವಾಗಿ ತೋರಿಸಲಾಗುತ್ತದೆ.',
        },
        {
          en: 'The Balance Sheet is a single-date snapshot showing what the company owns (Assets) versus owes (Debt & Liabilities). Finally, the Cash Flow Statement confirms actual rupees entering and leaving the bank account via Operations (OCF), Investing (CapEx), and Financing (Debt/Dividends).',
          kn: 'ಬ್ಯಾಲೆನ್ಸ್ ಶೀಟ್ ಒಂದು ನಿರ್ದಿಷ್ಟ ದಿನಾಂಕದಂದು ಕಂಪನಿಯ ಆಸ್ತಿ ಮತ್ತು ಸಾಲಗಳ ಚಿತ್ರಣ ನೀಡುತ್ತದೆ. ನಗದು ಹರಿವಿನ ಪಟ್ಟಿಯು ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ನಿಜವಾಗಿ ಬಂದ ಮತ್ತು ಹೊರಹೋದ ಹಣವನ್ನು ತೋರಿಸುತ್ತದೆ.',
        },
      ],
      keyTakeaway: {
        en: 'Healthy companies convert most of their Net Profit (PAT) into real Operating Cash Flow (OCF) over 3–5 years without piling up excessive debt.',
        kn: 'ಆರೋಗ್ಯಕರ ಕಂಪನಿಗಳು ಹೆಚ್ಚಿನ ಸಾಲ ಮಾಡದೆ 3–5 ವರ್ಷಗಳಲ್ಲಿ ತಮ್ಮ ನಿವ್ವಳ ಲಾಭವನ್ನು ನಿಜವಾದ ಕಾರ್ಯಾಚರಣಾ ನಗದು ಹರಿವನ್ನಾಗಿ (OCF) ಪರಿವರ್ತಿಸುತ್ತವೆ.',
      },
    },
    indianMechanics: {
      summary: {
        en: 'SEBI LODR rules require Indian listed companies to publish verified quarterly results and full annual reports publicly.',
        kn: 'SEBI ನಿಯಮಗಳಂತೆ ಭಾರತೀಯ ನೋಂದಾಯಿತ ಕಂಪನಿಗಳು ತ್ರೈಮಾಸಿಕ ಫಲಿತಾಂಶ ಮತ್ತು ವಾರ್ಷಿಕ ವರದಿಗಳನ್ನು ಸಾರ್ವಜನಿಕವಾಗಿ ಪ್ರಕಟಿಸಬೇಕು.',
      },
      points: [
        { en: 'Quarterly Deadlines: Listed firms file quarterly results within 45 days of quarter-end (60 days for Q4 audited annual results) on NSE/BSE.', kn: 'ತ್ರೈಮಾಸಿಕ ಗಡುವು: ತ್ರೈಮಾಸಿಕ ಅಂತ್ಯವಾದ 45 ದಿನಗಳಲ್ಲಿ ಫಲಿತಾಂಶಗಳನ್ನು (Q4 ವಾರ್ಷಿಕ ವರದಿ 60 ದಿನಗಳಲ್ಲಿ) NSE/BSE ನಲ್ಲಿ ಸಲ್ಲಿಸಬೇಕು.' },
        { en: 'Consolidated vs Standalone: Always inspect Consolidated statements to capture all subsidiaries’ debt and earnings.', kn: 'ಕನ್ಸಾಲಿಡೇಟೆಡ್ vs ಸ್ಟ್ಯಾಂಡ್‌ಅಲೋನ್: ಎಲ್ಲಾ ಅಂಗಸಂಸ್ಥೆಗಳ ಸಾಲ ಮತ್ತು ಲಾಭ ನೋಡಲು ಕನ್ಸಾಲಿಡೇಟೆಡ್ ವರದಿಯನ್ನೇ ಓದಿ.' },
        { en: 'Auditor Report: Read “Emphasis of Matter” and “Qualified Opinion” notes in the Annual Report before trusting profit numbers.', kn: 'ಲೆಕ್ಕಪರಿಶೋಧಕರ ವರದಿ: ಲಾಭ ನಂಬುವ ಮೊದಲು ವಾರ್ಷಿಕ ವರದಿಯಲ್ಲಿನ ಆಡಿಟರ್ ಟಿಪ್ಪಣಿಗಳನ್ನು ಓದಿ.' },
      ],
    },
    workedExample: {
      caption: {
        en: 'Comparing two fictional Indian manufacturers (illustrative 3-year totals)',
        kn: 'ಎರಡು ಕಾಲ್ಪನಿಕ ಕಂಪನಿಗಳ 3 ವರ್ಷಗಳ ಹಣಕಾಸು ಹೋಲಿಕೆ (ಉದಾಹರಣೆ)',
      },
      headers: [
        { en: 'Metric', kn: 'ಅಂಶ' },
        { en: 'Fictional Firm A', kn: 'ಕಾಲ್ಪನಿಕ ಕಂಪನಿ A' },
        { en: 'Fictional Firm B', kn: 'ಕಾಲ್ಪನಿಕ ಕಂಪನಿ B' },
        { en: 'Quality Signal', kn: 'ಗುಣಮಟ್ಟದ ಸಂಕೇತ' },
      ],
      rows: [
        [{ en: '3-Yr Net Profit (PAT)', kn: '3 ವರ್ಷದ ನಿವ್ವಳ ಲಾಭ' }, { en: '₹150 Cr', kn: '₹150 ಕೋಟಿ' }, { en: '₹150 Cr', kn: '₹150 ಕೋಟಿ' }, { en: 'Both look identical on P&L', kn: 'ಲಾಭ-ನಷ್ಟ ಪಟ್ಟಿಯಲ್ಲಿ ಒಂದೇ ರೀತಿ ಕಾಣುತ್ತವೆ' }],
        [{ en: '3-Yr Operating Cash Flow', kn: '3 ವರ್ಷದ ನಗದು ಹರಿವು (OCF)' }, { en: '₹162 Cr', kn: '₹162 ಕೋಟಿ' }, { en: '₹38 Cr', kn: '₹38 ಕೋಟಿ' }, { en: 'Firm A collects cash; B has receivables risk', kn: 'A ನಗದು ಸಂಗ್ರಹಿಸುತ್ತದೆ; B ಯಲ್ಲಿ ವಸೂಲಾತಿ ಅಪಾಯ' }],
        [{ en: 'Debt-to-Equity Ratio', kn: 'ಸಾಲ-ಈಕ್ವಿಟಿ ಅನುಪಾತ' }, { en: '0.2x', kn: '0.2x' }, { en: '2.4x', kn: '2.4x' }, { en: 'Firm A has strong cushion; B carries heavy interest burden', kn: 'A ಸುರಕ್ಷಿತ; B ಮೇಲೆ ಹೆಚ್ಚಿನ ಬಡ್ಡಿ ಹೊರೆ' }],
      ],
      note: {
        en: 'Purely fictional comparison illustrating why P&L alone can hide weak cash conversion.',
        kn: 'ಕೇವಲ ಲಾಭ-ನಷ್ಟ ಪಟ್ಟಿ ಮಾತ್ರ ನೋಡಿದರೆ ನಗದು ಹರಿವಿನ ದೌರ್ಬಲ್ಯ ಹೇಗೆ ಮರೆಯಾಗುತ್ತದೆ ಎಂಬುದರ ಕಾಲ್ಪನಿಕ ಉದಾಹರಣೆ.',
      },
    },
    stepByStep: [
      { step: 1, title: { en: 'Start with 5-year revenue & margin trend', kn: '5 ವರ್ಷದ ಆದಾಯ ಮತ್ತು ಮಾರ್ಜಿನ್ ನೋಡಿ' }, detail: { en: 'Steady operating margins indicate pricing power better than one-time spikes.', kn: 'ಸ್ಥಿರವಾದ ಮಾರ್ಜಿನ್ ಕಂಪನಿಯ ಬೆಲೆ ನಿಗದಿ ಶಕ್ತಿಯನ್ನು ತೋರಿಸುತ್ತದೆ.' } },
      { step: 2, title: { en: 'Check Debt-to-Equity on the Balance Sheet', kn: 'ಬ್ಯಾಲೆನ್ಸ್ ಶೀಟ್‌ನಲ್ಲಿ ಸಾಲ-ಈಕ್ವಿಟಿ ನೋಡಿ' }, detail: { en: 'For non-financial companies, lower debt gives freedom during slowdowns.', kn: 'ಬ್ಯಾಂಕ್ ಹೊರತುಪಡಿಸಿ ಇತರ ಕಂಪನಿಗಳಲ್ಲಿ ಕಡಿಮೆ ಸಾಲವಿದ್ದರೆ ಕುಸಿತದಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿರುತ್ತವೆ.' } },
      { step: 3, title: { en: 'Compare cumulative PAT vs OCF', kn: 'ಒಟ್ಟು ಲಾಭ ಮತ್ತು ನಗದು ಹರಿವು (OCF) ಹೋಲಿಸಿ' }, detail: { en: 'If profit climbs every year while OCF stays weak or negative, investigate receivables immediately.', kn: 'ಲಾಭ ಏರುತ್ತಿದ್ದು ನಗದು ಹರಿವು ದುರ್ಬಲವಾಗಿದ್ದರೆ ಬಾಕಿ ವಸೂಲಾತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.' } },
    ],
    commonMistakes: [
      { mistake: { en: 'Judging a stock solely by one strong quarter’s PAT jump', kn: 'ಒಂದೇ ತ್ರೈಮಾಸಿಕದ ಲಾಭ ಏರಿಕೆಯನ್ನು ನೋಡಿ ಖರೀದಿಸುವುದು' }, cost: { en: 'Illustrative cost: One-off land sales or tax credits inflate profit without repeating next year.', kn: 'ಉದಾಹರಣೆ ವೆಚ್ಚ: ಒಂದು ಬಾರಿಯ ಆಸ್ತಿ ಮಾರಾಟದ ಲಾಭ ಮುಂದಿನ ವರ್ಷ ಪುನರಾವರ್ತನೆಯಾಗುವುದಿಲ್ಲ.' }, fix: { en: 'Strip out “Other Income” and examine multi-year core operating profit.', kn: '“ಇತರೆ ಆದಾಯ”ವನ್ನು ಹೊರತುಪಡಿಸಿ ಮೂಲ ವ್ಯಾಪಾರದ ಲಾಭ ನೋಡಿ.' } },
      { mistake: { en: 'Reading Standalone numbers for a holding company', kn: 'ಹೋಲ್ಡಿಂಗ್ ಕಂಪನಿಯ ಸ್ಟ್ಯಾಂಡ್‌ಅಲೋನ್ ವರದಿ ಮಾತ್ರ ಓದುವುದು' }, cost: { en: 'Illustrative cost: Hidden debt inside subsidiaries stays invisible on standalone sheets.', kn: 'ಉದಾಹರಣೆ ವೆಚ್ಚ: ಅಂಗಸಂಸ್ಥೆಗಳ ಸಾಲ ಕಣ್ಣಿಗೆ ಕಾಣದೆ ಮರೆಯಾಗುತ್ತದೆ.' }, fix: { en: 'Always switch to Consolidated financials.', kn: 'ಯಾವಾಗಲೂ ಕನ್ಸಾಲಿಡೇಟೆಡ್ ಹಣಕಾಸು ವರದಿಗಳನ್ನೇ ಪರಿಶೀಲಿಸಿ.' } },
    ],
    riskFirst: {
      headline: { en: 'High debt turns ordinary slowdowns into existential crises.', kn: 'ಅತಿಯಾದ ಸಾಲವು ಸಾಮಾನ್ಯ ಆರ್ಥಿಕ ಹಿಂಜರಿತವನ್ನು ದೊಡ್ಡ ಬಿಕ್ಕಟ್ಟಾಗಿ ಬದಲಿಸುತ್ತದೆ.' },
      warnings: [
        { en: 'Interest payments must be paid even when factory sales drop sharply.', kn: 'ಮಾರಾಟ ಕುಸಿದರೂ ಬ್ಯಾಂಕ್ ಸಾಲದ ಬಡ್ಡಿಯನ್ನು ತಪ್ಪದೇ ಪಾವತಿಸಬೇಕು.' },
        { en: 'Watch promoter share pledging—high pledges trigger forced selling during market falls.', kn: 'ಪ್ರವರ್ತಕರ ಷೇರು ಅಡಮಾನ (Pledge) ಹೆಚ್ಚಿದ್ದರೆ ಕುಸಿತದ ವೇಳೆ ಒತ್ತಾಯದ ಮಾರಾಟವಾಗಬಹುದು.' },
      ],
    },
    checklist: [
      { en: 'I review Consolidated financial statements, not just Standalone.', kn: 'ಸ್ಟ್ಯಾಂಡ್‌ಅಲೋನ್ ಬದಲು ಕನ್ಸಾಲಿಡೇಟೆಡ್ ವರದಿಗಳನ್ನೇ ನೋಡುತ್ತೇನೆ.' },
      { en: 'I compare cumulative Net Profit against Operating Cash Flow.', kn: 'ನಿವ್ವಳ ಲಾಭವನ್ನು ಕಾರ್ಯಾಚರಣಾ ನಗದು ಹರಿವಿನೊಂದಿಗೆ (OCF) ಹೋಲಿಸುತ್ತೇನೆ.' },
      { en: 'I check Debt-to-Equity and promoter pledging before investing.', kn: 'ಹೂಡಿಕೆಗೂ ಮುನ್ನ ಸಾಲ-ಈಕ್ವಿಟಿ ಮತ್ತು ಪ್ರವರ್ತಕರ ಅಡಮಾನ ಪರಿಶೀಲಿಸುತ್ತೇನೆ.' },
    ],
    glossaryTermIds: ['fundamental-analysis', 'balance-sheet', 'cash-flow', 'profit-loss', 'debt-to-equity', 'free-cash-flow'],
    quiz: [
      {
        id: 'f-q1',
        question: { en: 'Which financial statement verifies that reported profits actually turned into real bank cash?', kn: 'ವರದಿಯಾದ ಲಾಭ ನಿಜವಾಗಿಯೂ ಬ್ಯಾಂಕ್ ನಗದಾಗಿ ಪರಿವರ್ತನೆಯಾಗಿದೆಯೇ ಎಂದು ಯಾವ ವರದಿ ದೃಢೀಕರಿಸುತ್ತದೆ?' },
        options: [
          { en: 'Cash Flow Statement', kn: 'ನಗದು ಹರಿವಿನ ಪಟ್ಟಿ' },
          { en: 'Company marketing slide', kn: 'ಮಾರ್ಕೆಟಿಂಗ್ ಪ್ರಸ್ತುತಿ' },
          { en: 'Stock split notice', kn: 'ಸ್ಪ್ಲಿಟ್ ಸೂಚನೆ' },
          { en: 'Brokerage contract note', kn: 'ಬ್ರೋಕರೇಜ್ ಕಾಂಟ್ರಾಕ್ಟ್ ನೋಟ್' },
        ],
        correctIndex: 0,
        explanation: { en: 'The Cash Flow Statement tracks real rupees entering and exiting from operations, investing, and financing.', kn: 'ನಗದು ಹರಿವಿನ ಪಟ್ಟಿಯು ನಿಜವಾಗಿ ಬಂದ ಮತ್ತು ಹೊರಹೋದ ನಗದನ್ನು ತೋರಿಸುತ್ತದೆ.' },
      },
      {
        id: 'f-q2',
        question: { en: 'Why should investors prefer Consolidated statements over Standalone statements?', kn: 'ಹೂಡಿಕೆದಾರರು ಸ್ಟ್ಯಾಂಡ್‌ಅಲೋನ್ ಬದಲು ಕನ್ಸಾಲಿಡೇಟೆಡ್ ವರದಿಗಳನ್ನು ಏಕೆ ನೋಡಬೇಕು?' },
        options: [
          { en: 'They combine the parent company and all subsidiaries for the full debt/profit picture', kn: 'ಅವು ಪೋಷಕ ಕಂಪನಿ ಮತ್ತು ಎಲ್ಲಾ ಅಂಗಸಂಸ್ಥೆಗಳ ಸಂಪೂರ್ಣ ಸಾಲ-ಲಾಭದ ಚಿತ್ರಣ ನೀಡುತ್ತವೆ' },
          { en: 'They have smaller font sizes', kn: 'ಅವು ಚಿಕ್ಕದಾಗಿರುತ್ತವೆ' },
          { en: 'They exclude all taxes', kn: 'ಅವು ತೆರಿಗೆಗಳನ್ನು ಬಿಡುತ್ತವೆ' },
          { en: 'They guarantee higher share prices', kn: 'ಅವು ಹೆಚ್ಚಿನ ಬೆಲೆಯನ್ನು ಖಚಿತಪಡಿಸುತ್ತವೆ' },
        ],
        correctIndex: 0,
        explanation: { en: 'Consolidated results prevent subsidiary losses or borrowings from staying hidden.', kn: 'ಕನ್ಸಾಲಿಡೇಟೆಡ್ ವರದಿಯಿಂದ ಅಂಗಸಂಸ್ಥೆಗಳ ಸಾಲ ಮತ್ತು ನಷ್ಟ ಮರೆಯಾಗುವುದಿಲ್ಲ.' },
      },
      {
        id: 'f-q3',
        question: { en: 'Two firms report ₹150 Cr profit over 3 years. Firm A collected ₹162 Cr OCF; Firm B collected ₹38 Cr OCF. Which shows stronger cash quality?', kn: 'ಎರಡು ಕಂಪನಿಗಳು ₹150 ಕೋಟಿ ಲಾಭ ತೋರಿಸಿವೆ. A ಯ OCF ₹162 ಕೋಟಿ, B ಯ OCF ₹38 ಕೋಟಿ. ಯಾವುದು ಉತ್ತಮ ನಗದು ಗುಣಮಟ್ಟ ತೋರಿಸುತ್ತದೆ?' },
        options: [
          { en: 'Firm B', kn: 'ಕಂಪನಿ B' },
          { en: 'Firm A', kn: 'ಕಂಪನಿ A' },
          { en: 'Both are equal', kn: 'ಎರಡೂ ಒಂದೇ' },
          { en: 'Cannot compare cash flow', kn: 'ಹೋಲಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ' },
        ],
        correctIndex: 1,
        explanation: { en: 'Firm A converted over 100% of accounting profit into actual operating cash.', kn: 'ಕಂಪನಿ A ಲೆಕ್ಕಪತ್ರದ ಲಾಭಕ್ಕಿಂತ ಹೆಚ್ಚು ನಿಜವಾದ ನಗದು ಸಂಗ್ರಹಿಸಿದೆ.' },
      },
    ],
    sources: [
      { label: { en: 'NSE India — Corporate Filings & Results', kn: 'NSE — ಕಾರ್ಪೊರೇಟ್ ಫಲಿತಾಂಶಗಳು' }, url: 'https://www.nseindia.com/companies-listing/corporate-filings-financial-results', publisher: 'NSE' },
      { label: { en: 'BSE India — Financial Statements', kn: 'BSE — ಹಣಕಾಸು ವರದಿಗಳು' }, url: 'https://www.bseindia.com', publisher: 'BSE' },
    ],
  },
  {
    letter: 'G',
    slug: 'goals-growth-gtt',
    status: 'complete',
    readMinutes: 8,
    level: 'beginner',
    title: {
      en: 'Goals, Growth & GTT Orders',
      kn: 'ಗುರಿಗಳು, ಬೆಳವಣಿಗೆ ಮತ್ತು GTT ಆದೇಶಗಳು',
    },
    subtitle: {
      en: 'Matching time horizons to real life goals, balancing growth vs income, and placing calm GTT triggers.',
      kn: 'ಜೀವನದ ಗುರಿಗಳಿಗೆ ತಕ್ಕಂತೆ ಹೂಡಿಕೆ ಅವಧಿ ಹೊಂದಿಸುವುದು, ಬೆಳವಣಿಗೆ vs ಆದಾಯ ಮತ್ತು GTT ಆದೇಶಗಳ ಶಾಂತ ಬಳಕೆ.',
    },
    syllabusPoints: [
      { en: '3-bucket goal planning (short, medium, long-term)', kn: '3-ಬಕೆಟ್ ಗುರಿ ಯೋಜನೆ (ಅಲ್ಪ, ಮಧ್ಯಮ, ದೀರ್ಘಾವಧಿ)' },
      { en: 'Growth vs IDCW / Dividend option differences', kn: 'ಬೆಳವಣಿಗೆ (Growth) vs ಲಾಭಾಂಶ (IDCW) ಆಯ್ಕೆಯ ವ್ಯತ್ಯಾಸ' },
      { en: 'How Good Till Triggered (GTT) orders automate patience', kn: 'GTT ಆದೇಶಗಳು ತಾಳ್ಮೆಯನ್ನು ಹೇಗೆ ಸುಲಭಗೊಳಿಸುತ್ತವೆ' },
    ],
    concept: {
      summary: {
        en: 'Investing without a goal turns you into a stressed screen-watcher. Match every rupee to a timeline first, then let calm rules like SIPs and GTTs execute your plan.',
        kn: 'ಗುರಿ ಇಲ್ಲದ ಹೂಡಿಕೆ ಆತಂಕ ಹೆಚ್ಚಿಸುತ್ತದೆ. ಮೊದಲು ಪ್ರತಿ ರೂಪಾಯಿಗೆ ಒಂದು ಅವಧಿಯನ್ನು ನಿಗದಿಪಡಿಸಿ, ನಂತರ SIP ಮತ್ತು GTT ಯಂತಹ ಶಾಂತ ನಿಯಮಗಳಿಂದ ಯೋಜನೆಯನ್ನು ಕಾರ್ಯಗತಗೊಳಿಸಿ.',
      },
      paragraphs: [
        {
          en: 'Money needed within 1–3 years (wedding, home down payment, emergency reserve) does NOT belong in volatile equity shares—a sudden 25% bear market could arrive right when you need cash. Equity shines over 7+ year goals like retirement or children’s higher education.',
          kn: '1–3 ವರ್ಷಗಳಲ್ಲಿ ಬೇಕಾಗುವ ಹಣವನ್ನು (ಮದುವೆ, ಮನೆ ಮುಂಗಡ, ತುರ್ತು ನಿಧಿ) ಏರಿಳಿತದ ಷೇರುಗಳಲ್ಲಿ ಇಡಬಾರದು. ನಿವೃತ್ತಿ ಅಥವಾ ಮಕ್ಕಳ ಉನ್ನತ ಶಿಕ್ಷಣದಂತಹ 7+ ವರ್ಷಗಳ ಗುರಿಗಳಿಗೆ ಈಕ್ವಿಟಿ ಸೂಕ್ತ.',
        },
        {
          en: 'In Indian mutual funds, the Growth option quietly reinvests profits so compounding works uninterrupted. GTT (Good Till Triggered) lets you set a future buy/sell trigger price valid up to 1 year, so you do not have to check broker apps every hour.',
          kn: 'ಭಾರತೀಯ ಮ್ಯೂಚುವಲ್ ಫಂಡ್‌ಗಳಲ್ಲಿ Growth ಆಯ್ಕೆಯು ಲಾಭವನ್ನು ತಾನಾಗಿಯೇ ಮರು-ಹೂಡಿಕೆ ಮಾಡಿ ಚಕ್ರಬಡ್ಡಿ ಶಕ್ತಿಯನ್ನು ಕಾಪಾಡುತ್ತದೆ. GTT ಆದೇಶವು 1 ವರ್ಷದವರೆಗೆ ಸಕ್ರಿಯವಾಗಿದ್ದು ಪದೇ ಪದೇ ಆ್ಯಪ್ ನೋಡುವ ಅಗತ್ಯವನ್ನು ತಪ್ಪಿಸುತ್ತದೆ.',
        },
      ],
      keyTakeaway: {
        en: 'Separate safety money (under 3 years) from growth money (7+ years) before opening any stock chart.',
        kn: 'ಯಾವುದೇ ಷೇರು ನಕ್ಷೆ ನೋಡುವ ಮುನ್ನ ಸುರಕ್ಷತಾ ಹಣ (3 ವರ್ಷದೊಳಗೆ) ಮತ್ತು ಬೆಳವಣಿಗೆ ಹಣವನ್ನು (7+ ವರ್ಷ) ಪ್ರತ್ಯೇಕಿಸಿ.',
      },
    },
    indianMechanics: {
      summary: {
        en: 'Indian brokers offer GTT orders valid for up to 365 days on CNC (delivery) holdings using CDSL/NSDL authorization.',
        kn: 'ಭಾರತೀಯ ಬ್ರೋಕರ್‌ಗಳು ಡೆಲಿವರಿ ಷೇರುಗಳ ಮೇಲೆ 365 ದಿನಗಳವರೆಗೆ ಮಾನ್ಯವಿರುವ GTT ಆದೇಶಗಳನ್ನು ನೀಡುತ್ತವೆ.',
      },
      points: [
        { en: 'DDPI / TPIN for Sell GTT: When a Sell GTT triggers, CDSL TPIN or DDPI authorization is required—without it, the order may get rejected.', kn: 'ಮಾರಾಟ GTT ಗಾಗಿ TPIN/DDPI: Sell GTT ಟ್ರಿಗರ್ ಆದಾಗ CDSL TPIN ಅಥವಾ DDPI ಅನುಮತಿ ಇಲ್ಲದಿದ್ದರೆ ಆದೇಶ ತಿರಸ್ಕೃತವಾಗಬಹುದು.' },
        { en: 'Trigger vs Limit Price: Setting a trigger price sends a Limit order only when the market hits that level—check there is enough bank balance for Buy GTTs.', kn: 'ಟ್ರಿಗರ್ vs ಲಿಮಿಟ್ ಬೆಲೆ: ಮಾರುಕಟ್ಟೆ ಟ್ರಿಗರ್ ತಲುಪಿದಾಗ ಲಿಮಿಟ್ ಆದೇಶ ರವಾನೆಯಾಗುತ್ತದೆ; Buy GTT ಗೆ ಖಾತೆಯಲ್ಲಿ ಬಾಕಿ ಹಣ ಇರಬೇಕು.' },
        { en: 'Inflation & Goal Sizing: Always factor in ~6% Indian CPI inflation when planning 10–15 year education or retirement goals (use the SIP calculator!).', kn: 'ಹಣದುಬ್ಬರ ಲೆಕ್ಕಾಚಾರ: 10–15 ವರ್ಷಗಳ ಗುರಿಗಳಿಗೆ ~6% ಭಾರತೀಯ ಹಣದುಬ್ಬರವನ್ನು ಸೇರಿಸಿಯೇ ಲೆಕ್ಕಹಾಕಿ.' },
      ],
    },
    workedExample: {
      caption: {
        en: 'Illustrative 3-bucket personal goal allocation framework',
        kn: 'ವಿವರಣಾತ್ಮಕ 3-ಬಕೆಟ್ ವೈಯಕ್ತಿಕ ಗುರಿ ಹಂಚಿಕೆ ಚೌಕಟ್ಟು',
      },
      headers: [
        { en: 'Goal Bucket', kn: 'ಗುರಿ ವಿಭಾಗ' },
        { en: 'Time Horizon', kn: 'ಅವಧಿ' },
        { en: 'Example Goal', kn: 'ಉದಾಹರಣೆ ಗುರಿ' },
        { en: 'Typical Instruments', kn: 'ಸಾಮಾನ್ಯ ಸಾಧನಗಳು' },
      ],
      rows: [
        [{ en: 'Safety / Short-Term', kn: 'ಸುರಕ್ಷತೆ / ಅಲ್ಪಾವಧಿ' }, { en: '0–3 years', kn: '0–3 ವರ್ಷ' }, { en: 'Emergency fund, tuition, car', kn: 'ತುರ್ತು ನಿಧಿ, ಶುಲ್ಕ, ಕಾರು' }, { en: 'FD, T-Bill, Liquid Fund', kn: 'FD, T-Bill, ಲಿಕ್ವಿಡ್ ನಿಧಿ' }],
        [{ en: 'Balanced / Medium', kn: 'ಸಮತೋಲಿತ / ಮಧ್ಯಮ' }, { en: '3–7 years', kn: '3–7 ವರ್ಷ' }, { en: 'Home down payment', kn: 'ಮನೆ ಮುಂಗಡ ಪಾವತಿ' }, { en: 'Hybrid / Short-Duration Debt + Index', kn: 'ಹೈಬ್ರಿಡ್ / ಡೆಟ್ + ಇಂಡೆಕ್ಸ್' }],
        [{ en: 'Wealth / Long-Term', kn: 'ಸಂಪತ್ತು / ದೀರ್ಘಾವಧಿ' }, { en: '7+ years', kn: '7+ ವರ್ಷ' }, { en: 'Retirement, child education', kn: 'ನಿವೃತ್ತಿ, ಮಕ್ಕಳ ಶಿಕ್ಷಣ' }, { en: 'Equity Index Funds, Quality Equity', kn: 'ಇಕ್ವಿಟಿ ಇಂಡೆಕ್ಸ್ ಫಂಡ್, ಉತ್ತಮ ಷೇರು' }],
      ],
      note: {
        en: 'Educational framework only—not personalized investment advice.',
        kn: 'ಕೇವಲ ಶೈಕ್ಷಣಿಕ ಚೌಕಟ್ಟು—ವೈಯಕ್ತಿಕ ಹೂಡಿಕೆ ಸಲಹೆಯಲ್ಲ.',
      },
    },
    stepByStep: [
      { step: 1, title: { en: 'Write down 3 concrete goals with dates', kn: 'ದಿನಾಂಕ ಸಹಿತ 3 ಸ್ಪಷ್ಟ ಗುರಿಗಳನ್ನು ಬರೆಯಿರಿ' }, detail: { en: 'Assign a rupee target and exact year needed (e.g., “₹15 Lakh in 2036”).', kn: 'ಪ್ರತಿ ಗುರಿಗೆ ಬೇಕಾದ ಮೊತ್ತ ಮತ್ತು ವರ್ಷವನ್ನು ನಿಗದಿಪಡಿಸಿ.' } },
      { step: 2, title: { en: 'Choose Growth option for compounding goals', kn: 'ಚಕ್ರಬಡ್ಡಿ ಗುರಿಗಳಿಗೆ Growth ಆಯ್ಕೆ ಮಾಡಿ' }, detail: { en: 'Avoid IDCW payouts during wealth accumulation unless you genuinely need monthly cash.', kn: 'ಸಂಪತ್ತು ಕಟ್ಟುವ ಸಮಯದಲ್ಲಿ ನಗದು ಅಗತ್ಯವಿಲ್ಲದಿದ್ದರೆ IDCW ಬದಲು Growth ಆಯ್ಕೆ ಮಾಡಿ.' } },
      { step: 3, title: { en: 'Automate SIPs & GTTs instead of watching screens', kn: 'ಪರದೆ ನೋಡುವ ಬದಲು SIP ಮತ್ತು GTT ಬಳಸಿ' }, detail: { en: 'Review once a quarter; adjust step-up percentages whenever your annual income rises.', kn: 'ತ್ರೈಮಾಸಿಕಕ್ಕೊಮ್ಮೆ ಪರಿಶೀಲಿಸಿ; ಆದಾಯ ಹೆಚ್ಚಾದಾಗ SIP ಸ್ಟೆಪ್-ಅಪ್ ನವೀಕರಿಸಿ.' } },
    ],
    commonMistakes: [
      { mistake: { en: 'Putting next year’s home down payment into small-cap stocks', kn: 'ಮುಂದಿನ ವರ್ಷದ ಮನೆ ಮುಂಗಡವನ್ನು ಸ್ಮಾಲ್-ಕ್ಯಾಪ್ ಷೇರಿನಲ್ಲಿ ಇಡುವುದು' }, cost: { en: 'Illustrative cost: A sudden 30% market dip forces you to sell at a painful loss right before registration.', kn: 'ಉದಾಹರಣೆ ವೆಚ್ಚ: ಹಠಾತ್ 30% ಕುಸಿತವಾದರೆ ನೋಂದಣಿ ಸಮಯದಲ್ಲಿ ನಷ್ಟಕ್ಕೆ ಮಾರಬೇಕಾಗುತ್ತದೆ.' }, fix: { en: 'Keep money needed inside 3 years strictly in safe fixed-income options.', kn: '3 ವರ್ಷದೊಳಗೆ ಬೇಕಾಗುವ ಹಣವನ್ನು ಸುರಕ್ಷಿತ ಸ್ಥಿರ-ಆದಾಯ ಸಾಧನಗಳಲ್ಲಿ ಇಡಿ.' } },
      { mistake: { en: 'Forgetting that Sell GTTs do not guarantee execution on gaps', kn: 'ಗ್ಯಾಪ್-ಡೌನ್‌ನಲ್ಲಿ Sell GTT ಖಚಿತವಾಗಿ ಮಾರಾಟವಾಗುವುದಿಲ್ಲ ಎಂಬುದನ್ನು ಮರೆಯುವುದು' }, cost: { en: 'Illustrative cost: If a stock opens below your limit price, the GTT order stays unfilled as prices slide further.', kn: 'ಉದಾಹರಣೆ ವೆಚ್ಚ: ಷೇರು ನಿಮ್ಮ ಲಿಮಿಟ್ ಬೆಲೆಗಿಂತ ಕೆಳಗೆ ತೆರೆದರೆ ಆದೇಶ ಪೂರ್ಣಗೊಳ್ಳದೆ ನಷ್ಟ ಹೆಚ್ಚಬಹುದು.' }, fix: { en: 'Use reasonable trigger-to-limit buffers and review open GTTs monthly.', kn: 'ಸೂಕ್ತ ಬೆಲೆ ಅಂತರ ಇಟ್ಟುಕೊಂಡು ಪ್ರತಿ ತಿಂಗಳು GTT ಆದೇಶಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.' } },
    ],
    riskFirst: {
      headline: { en: 'GTT orders help patience, but never eliminate overnight market gap risk.', kn: 'GTT ತಾಳ್ಮೆಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ, ಆದರೆ ರಾತ್ರಿ-ಬೆಳಗಿನ ಗ್ಯಾಪ್ ಅಪಾಯವನ್ನು ತೆಗೆದುಹಾಕುವುದಿಲ್ಲ.' },
      warnings: [
        { en: 'Buy GTT triggers can execute while you are busy—keep cash available or cancel old triggers.', kn: 'ನೀವು ಕಾರ್ಯನಿರತರಾಗಿರುವಾಗ GTT ಟ್ರಿಗರ್ ಆಗಬಹುದು—ಹಳೇ ಆದೇಶಗಳನ್ನು ರದ್ದುಪಡಿಸಿ.' },
        { en: 'Corporate actions (splits, bonuses, large dividends) automatically cancel active GTTs on most Indian brokers.', kn: 'ಬೋನಸ್ ಅಥವಾ ಸ್ಪ್ಲಿಟ್ ಸಮಯದಲ್ಲಿ ಹಲವು ಬ್ರೋಕರ್‌ಗಳು ಸಕ್ರಿಯ GTT ಆದೇಶಗಳನ್ನು ರದ್ದುಗೊಳಿಸುತ್ತವೆ.' },
      ],
    },
    checklist: [
      { en: 'My emergency fund (6 months expenses) is outside equity markets.', kn: 'ನನ್ನ ತುರ್ತು ನಿಧಿ (6 ತಿಂಗಳ ವೆಚ್ಚ) ಷೇರು ಮಾರುಕಟ್ಟೆಯಿಂದ ಹೊರಗಿದೆ.' },
      { en: 'Every long-term goal has an inflation-adjusted target amount.', kn: 'ಪ್ರತಿ ದೀರ್ಘಕಾಲೀನ ಗುರಿಗೆ ಹಣದುಬ್ಬರ ಹೊಂದಾಣಿಕೆಯ ಮೊತ್ತ ನಿಗದಿಯಾಗಿದೆ.' },
      { en: 'I understand how Growth differs from IDCW in mutual funds.', kn: 'ಮ್ಯೂಚುವಲ್ ಫಂಡ್‌ನಲ್ಲಿ Growth ಮತ್ತು IDCW ವ್ಯತ್ಯಾಸ ತಿಳಿದಿದೆ.' },
    ],
    glossaryTermIds: ['zone-allocation', 'gtt', 'gdp', 'growth-option'],
    quiz: [
      {
        id: 'g-q1',
        question: { en: 'You need ₹5,00,000 for a wedding in 14 months. Where does that money generally belong?', kn: '14 ತಿಂಗಳಲ್ಲಿ ಮದುವೆಗೆ ₹5,00,000 ಬೇಕಿದೆ. ಆ ಹಣವನ್ನು ಸಾಮಾನ್ಯವಾಗಿ ಎಲ್ಲಿ ಇಡಬೇಕು?' },
        options: [
          { en: 'Safe fixed deposits, T-Bills, or liquid funds', kn: 'ಸುರಕ್ಷಿತ FD, T-Bill ಅಥವಾ ಲಿಕ್ವಿಡ್ ನಿಧಿಗಳಲ್ಲಿ' },
          { en: 'Weekly index options', kn: 'ವಾರದ ಇಂಡೆಕ್ಸ್ ಆಪ್ಷನ್‌ಗಳಲ್ಲಿ' },
          { en: 'Small-cap penny stocks', kn: 'ಸ್ಮಾಲ್-ಕ್ಯಾಪ್ ಪೆನ್ನಿ ಷೇರುಗಳಲ್ಲಿ' },
          { en: 'Leveraged intraday margin', kn: 'ಇಂಟ್ರಾಡೇ ಮಾರ್ಜಿನ್‌ನಲ್ಲಿ' },
        ],
        correctIndex: 0,
        explanation: { en: 'Short-term goals under 3 years should prioritize capital safety over volatile returns.', kn: '3 ವರ್ಷದೊಳಗಿನ ಗುರಿಗಳಿಗೆ ಲಾಭಕ್ಕಿಂತ ಬಂಡವಾಳದ ಸುರಕ್ಷತೆಯೇ ಮುಖ್ಯ.' },
      },
      {
        id: 'g-q2',
        question: { en: 'How long can a GTT (Good Till Triggered) order typically stay active on Indian brokers?', kn: 'ಭಾರತೀಯ ಬ್ರೋಕರ್‌ಗಳಲ್ಲಿ GTT ಆದೇಶ ಸಾಮಾನ್ಯವಾಗಿ ಎಷ್ಟು ಕಾಲ ಸಕ್ರಿಯವಾಗಿರುತ್ತದೆ?' },
        options: [
          { en: '15 minutes', kn: '15 ನಿಮಿಷಗಳು' },
          { en: '1 trading day', kn: '1 ದಿನ' },
          { en: 'Up to 1 year (365 days)', kn: '1 ವರ್ಷದವರೆಗೆ (365 ದಿನಗಳು)' },
          { en: 'Forever with no corporate-action resets', kn: 'ಯಾವಾಗಲೂ ರದ್ದಾಗದೆ ಇರುತ್ತದೆ' },
        ],
        correctIndex: 2,
        explanation: { en: 'GTT orders remain valid up to 1 year unless triggered, cancelled, or cleared by a corporate action.', kn: 'GTT ಆದೇಶಗಳು 1 ವರ್ಷದವರೆಗೆ ಸಕ್ರಿಯವಾಗಿರುತ್ತವೆ (ಕಾರ್ಪೊರೇಟ್ ಕ್ರಮಗಳಿಲ್ಲದಿದ್ದರೆ).' },
      },
      {
        id: 'g-q3',
        question: { en: 'Which mutual fund option is typically preferred for long-term wealth compounding?', kn: 'ದೀರ್ಘಕಾಲೀನ ಸಂಪತ್ತು ವೃದ್ಧಿಗೆ ಸಾಮಾನ್ಯವಾಗಿ ಯಾವ ಮ್ಯೂಚುವಲ್ ಫಂಡ್ ಆಯ್ಕೆ ಸೂಕ್ತ?' },
        options: [
          { en: 'Growth option (profits stay reinvested)', kn: 'Growth ಆಯ್ಕೆ (ಲಾಭ ಮರು-ಹೂಡಿಕೆಯಾಗುತ್ತದೆ)' },
          { en: 'Frequent cash payout option (IDCW)', kn: 'IDCW ನಗದು ಪಾವತಿ ಆಯ್ಕೆ' },
          { en: 'Skipping nomination', kn: 'ನಾಮಿನಿ ಸೇರಿಸದಿರುವುದು' },
          { en: 'Checking NAV 10 times a day', kn: 'ದಿನಕ್ಕೆ 10 ಬಾರಿ NAV ನೋಡುವುದು' },
        ],
        correctIndex: 0,
        explanation: { en: 'Growth keeps earnings invested continuously for uninterrupted compounding.', kn: 'Growth ಆಯ್ಕೆಯು ಚಕ್ರಬಡ್ಡಿ ನಿರಂತರವಾಗಿ ಬೆಳೆಯಲು ನೆರವಾಗುತ್ತದೆ.' },
      },
    ],
    sources: [
      { label: { en: 'SEBI Investor Education — Goal Planning', kn: 'SEBI ಹೂಡಿಕೆದಾರರ ಶಿಕ್ಷಣ — ಗುರಿ ಯೋಜನೆ' }, url: 'https://investor.sebi.gov.in', publisher: 'SEBI' },
      { label: { en: 'CDSL India — TPIN & Demat Authorizations', kn: 'CDSL — TPIN ಮತ್ತು ಡಿಮ್ಯಾಟ್ ಮಾಹಿತಿ' }, url: 'https://www.cdslindia.com', publisher: 'CDSL' },
    ],
  },
];
