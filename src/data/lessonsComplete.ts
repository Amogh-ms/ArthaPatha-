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
];
