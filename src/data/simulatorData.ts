import type { SimulatorTicker } from './schema';

/**
 * Strictly fictional Indian-style companies for safe educational paper trading.
 * Zero live NSE/BSE/Yahoo API calls. All figures are static illustrative examples only.
 */
export const SIMULATOR_TICKERS: SimulatorTicker[] = [
  {
    symbol: 'KAVERYTECH',
    name: { en: 'Kavery Digital Systems Ltd.', kn: 'ಕಾವೇರಿ ಡಿಜಿಟಲ್ ಸಿಸ್ಟಮ್ಸ್ ಲಿ.' },
    sector: { en: 'IT Services', kn: 'ಮಾಹಿತಿ ತಂತ್ರಜ್ಞಾನ' },
    basePrice: 1240,
    lotHint: '1 share min',
    peRatioIllustrative: 24.5,
    dividendYieldIllustrative: 1.6,
    summary: {
      en: 'Fictional mid-sized software exporter serving banking and logistics clients.',
      kn: 'ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು ಲಾಜಿಸ್ಟಿಕ್ಸ್ ಗ್ರಾಹಕರಿಗೆ ಸೇವೆ ನೀಡುವ ಕಾಲ್ಪನಿಕ ಸಾಫ್ಟ್‌ವೇರ್ ಕಂಪನಿ.',
    },
    priceSeries: [
      1210, 1218, 1205, 1222, 1235, 1229, 1240, 1254, 1248, 1260,
      1252, 1268, 1275, 1263, 1279, 1288, 1274, 1291, 1304, 1295,
      1312, 1301, 1318, 1326, 1315, 1332, 1340, 1329, 1348, 1362,
    ],
  },
  {
    symbol: 'MALNADFOOD',
    name: { en: 'Malnad Staples & Foods Ltd.', kn: 'ಮಲೆನಾಡು ಆಹಾರ ಉತ್ಪನ್ನಗಳು ಲಿ.' },
    sector: { en: 'Consumer Staples', kn: 'ದಿನಬಳಕೆ ಉತ್ಪನ್ನಗಳು' },
    basePrice: 540,
    lotHint: '1 share min',
    peRatioIllustrative: 32.0,
    dividendYieldIllustrative: 2.1,
    summary: {
      en: 'Fictional packaged coffee, spices, and grain distribution business.',
      kn: 'ಕಾಫಿ, ಮಸಾಲೆ ಪದಾರ್ಥಗಳು ಮತ್ತು ಆಹಾರ ಧಾನ್ಯಗಳ ಕಾಲ್ಪನಿಕ ಕಂಪನಿ.',
    },
    priceSeries: [
      528, 531, 535, 532, 538, 541, 540, 544, 542, 547,
      549, 546, 552, 555, 551, 558, 560, 557, 563, 566,
      564, 569, 572, 568, 574, 578, 575, 581, 584, 588,
    ],
  },
  {
    symbol: 'DECCANPWR',
    name: { en: 'Deccan Renewables Grid Ltd.', kn: 'ಡೆಕ್ಕನ್ ನವೀಕರಿಸಬಹುದಾದ ವಿದ್ಯುತ್ ಲಿ.' },
    sector: { en: 'Power & Energy', kn: 'ವಿದ್ಯುತ್ ಮತ್ತು ಇಂಧನ' },
    basePrice: 315,
    lotHint: '1 share min',
    peRatioIllustrative: 19.2,
    dividendYieldIllustrative: 2.8,
    summary: {
      en: 'Fictional solar and wind generation utility with long-term grid contracts.',
      kn: 'ದೀರ್ಘಕಾಲೀನ ವಿದ್ಯುತ್ ಒಪ್ಪಂದಗಳನ್ನು ಹೊಂದಿರುವ ಕಾಲ್ಪನಿಕ ಸೌರ ಮತ್ತು ಪವನ ವಿದ್ಯುತ್ ಕಂಪನಿ.',
    },
    priceSeries: [
      308, 312, 306, 310, 318, 314, 315, 321, 317, 312,
      309, 316, 322, 327, 324, 329, 333, 328, 334, 339,
      332, 336, 341, 337, 344, 349, 345, 352, 356, 351,
    ],
  },
  {
    symbol: 'SAHYADRIBK',
    name: { en: 'Sahyadri Commercial Bank Ltd.', kn: 'ಸಹ್ಯಾದ್ರಿ ವಾಣಿಜ್ಯ ಬ್ಯಾಂಕ್ ಲಿ.' },
    sector: { en: 'Banking', kn: 'ಬ್ಯಾಂಕಿಂಗ್' },
    basePrice: 890,
    lotHint: '1 share min',
    peRatioIllustrative: 14.8,
    dividendYieldIllustrative: 1.9,
    summary: {
      en: 'Fictional retail and MSME bank with regional branch network.',
      kn: 'ಸಣ್ಣ ಉದ್ಯಮಗಳು ಮತ್ತು ಗ್ರಾಹಕ ಬ್ಯಾಂಕಿಂಗ್ ಕ್ಷೇತ್ರದ ಕಾಲ್ಪನಿಕ ಬ್ಯಾಂಕ್.',
    },
    priceSeries: [
      872, 879, 885, 878, 884, 892, 890, 886, 894, 902,
      897, 908, 912, 904, 899, 907, 915, 919, 911, 922,
      928, 920, 931, 935, 927, 939, 944, 938, 949, 955,
    ],
  },
  {
    symbol: 'BENGALAUTO',
    name: { en: 'Coastal Mobility Motors Ltd.', kn: 'ಕೋಸ್ಟಲ್ ಮೊಬಿಲಿಟಿ ಮೋಟರ್ಸ್ ಲಿ.' },
    sector: { en: 'Automobiles', kn: 'ವಾಹನ ಉದ್ಯಮ' },
    basePrice: 1620,
    lotHint: '1 share min',
    peRatioIllustrative: 21.4,
    dividendYieldIllustrative: 1.1,
    summary: {
      en: 'Fictional electric two-wheeler and commercial fleet manufacturer.',
      kn: 'ವಿದ್ಯುತ್ ದ್ವಿಚಕ್ರ ವಾಹನಗಳ ಕಾಲ್ಪನಿಕ ಉತ್ಪಾದನಾ ಕಂಪನಿ.',
    },
    priceSeries: [
      1650, 1638, 1615, 1629, 1612, 1604, 1620, 1634, 1648, 1631,
      1618, 1602, 1595, 1610, 1626, 1640, 1655, 1642, 1630, 1645,
      1662, 1651, 1639, 1658, 1670, 1664, 1679, 1668, 1684, 1692,
    ],
  },
  {
    symbol: 'TUNGAINFRA',
    name: { en: 'Tunga Civil Engineering Ltd.', kn: 'ತುಂಗಾ ಸಿವಿಲ್ ಎಂಜಿನಿಯರಿಂಗ್ ಲಿ.' },
    sector: { en: 'Infrastructure', kn: 'ಮೂಲಸೌಕರ್ಯ' },
    basePrice: 430,
    lotHint: '1 share min',
    peRatioIllustrative: 16.5,
    dividendYieldIllustrative: 0.9,
    summary: {
      en: 'Fictional highway, bridge, and urban water-pipeline contractor.',
      kn: 'ರಸ್ತೆ, ಸೇತುವೆ ಮತ್ತು ನೀರು ಸರಬರಾಜು ಯೋಜನೆಗಳ ಕಾಲ್ಪನಿಕ ಕಂಪನಿ.',
    },
    priceSeries: [
      442, 438, 433, 429, 435, 426, 430, 422, 418, 424,
      416, 412, 420, 428, 434, 429, 437, 444, 438, 446,
      452, 447, 455, 449, 458, 463, 457, 466, 471, 468,
    ],
  },
  {
    symbol: 'CHALUKYAPH',
    name: { en: 'Chalukya Pharma Labs Ltd.', kn: 'ಚಾಲುಕ್ಯ ಫಾರ್ಮಾ ಲ್ಯಾಬ್ಸ್ ಲಿ.' },
    sector: { en: 'Healthcare', kn: 'ಆರೋಗ್ಯ ಸೇವೆ' },
    basePrice: 975,
    lotHint: '1 share min',
    peRatioIllustrative: 27.8,
    dividendYieldIllustrative: 0.8,
    summary: {
      en: 'Fictional generic formulation and diagnostic reagent company.',
      kn: 'ಜೆನೆರಿಕ್ ಔಷಧಿಗಳ ಕಾಲ್ಪನಿಕ ಉತ್ಪಾದನಾ ಕಂಪನಿ.',
    },
    priceSeries: [
      960, 966, 972, 968, 979, 984, 975, 982, 991, 986,
      995, 989, 978, 985, 992, 998, 1004, 996, 1009, 1015,
      1008, 1018, 1024, 1016, 1028, 1021, 1032, 1038, 1029, 1044,
    ],
  },
  {
    symbol: 'NIFTYMOCK',
    name: { en: 'Illustrative Broad-50 Index Fund', kn: 'ವಿವರಣಾತ್ಮಕ ಬ್ರಾಡ್-50 ಸೂಚ್ಯಂಕ ನಿಧಿ' },
    sector: { en: 'Index ETF (Mock)', kn: 'ಸೂಚ್ಯಂಕ ETF (ಕಾಲ್ಪನಿಕ)' },
    basePrice: 245,
    lotHint: '1 unit min',
    peRatioIllustrative: 21.0,
    dividendYieldIllustrative: 1.3,
    summary: {
      en: 'Fictional passive basket mirroring 50 large diversified companies.',
      kn: '50 ದೊಡ್ಡ ವೈವಿಧ್ಯಮಯ ಕಂಪನಿಗಳನ್ನು ಪ್ರತಿನಿಧಿಸುವ ಕಾಲ್ಪನಿಕ ಸೂಚ್ಯಂಕ ನಿಧಿ.',
    },
    priceSeries: [
      241, 242, 241.5, 243, 244, 243.5, 245, 246, 245.5, 247,
      248, 247.5, 249, 250, 249.2, 250.5, 251.2, 250.8, 252, 253,
      252.4, 253.6, 254.2, 253.8, 255, 255.8, 255.2, 256.4, 257.1, 258,
    ],
  },
];

export const INITIAL_VIRTUAL_CASH = 100000;

/**
 * Computes illustrative Indian equity delivery statutory charges for paper-trading realism.
 */
export function calculateIllustrativeDeliveryCharges(turnover: number, side: 'BUY' | 'SELL') {
  const brokerage = 0; // Many Indian discount brokers charge ₹0 on delivery (illustrative assumption)
  const stt = turnover * 0.001; // 0.1% STT on buy & sell delivery (illustrative)
  const exchangeTxn = turnover * 0.0000325; // Illustrative exchange charge
  const sebiFee = turnover * 0.000001; // ₹10 per crore
  const stampDuty = side === 'BUY' ? turnover * 0.00015 : 0; // 0.015% on buy side
  const gst = (brokerage + exchangeTxn + sebiFee) * 0.18; // 18% GST on services
  const total = brokerage + stt + exchangeTxn + sebiFee + stampDuty + gst;
  return {
    brokerage,
    stt,
    exchangeTxn,
    sebiFee,
    stampDuty,
    gst,
    total,
  };
}
