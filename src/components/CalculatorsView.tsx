import React, { useState, useMemo } from 'react';
import { Download } from 'lucide-react';
import { UI } from '../data/uiStrings';
import { BilingualText } from './BilingualText';
import { formatINR, useLanguage } from '../utils/i18n';

type CalcId = 'sip' | 'stepup' | 'compounding' | 'cagr' | 'charges' | 'position' | 'dividend';

const CALC_TABS: { id: CalcId; en: string; kn: string }[] = [
  { id: 'sip', en: 'SIP Calculator', kn: 'SIP ಲೆಕ್ಕಾಚಾರ' },
  { id: 'stepup', en: 'SIP Step-Up', kn: 'SIP ಹೆಚ್ಚಳ' },
  { id: 'compounding', en: 'Compounding', kn: 'ಚಕ್ರಬಡ್ಡಿ' },
  { id: 'cagr', en: 'CAGR', kn: 'CAGR ದರ' },
  { id: 'charges', en: 'Charges & STT', kn: 'ಶುಲ್ಕ ಮತ್ತು ತೆರಿಗೆ' },
  { id: 'position', en: 'Position Size', kn: 'ಹೂಡಿಕೆ ಪ್ರಮಾಣ' },
  { id: 'dividend', en: 'Dividend Yield', kn: 'ಲಾಭಾಂಶ ಇಳುವರಿ' },
];

export const CalculatorsView: React.FC = () => {
  const { lang } = useLanguage();
  const [active, setActive] = useState<CalcId>('sip');

  // 1. SIP
  const [sipMonthly, setSipMonthly] = useState(5000);
  const [sipYears, setSipYears] = useState(12);
  const [sipRate, setSipRate] = useState(12);

  // 1b. SIP Step-Up (Annual Income Increment Simulation)
  const [stepStartMonthly, setStepStartMonthly] = useState(5000);
  const [stepYears, setStepYears] = useState(15);
  const [stepRate, setStepRate] = useState(12);
  const [stepMode, setStepMode] = useState<'pct' | 'amount'>('pct');
  const [stepAnnualPct, setStepAnnualPct] = useState(10);
  const [stepAnnualAmount, setStepAnnualAmount] = useState(1000);

  // 2. Compounding
  const [compPrincipal, setCompPrincipal] = useState(50000);
  const [compYears, setCompYears] = useState(15);
  const [compRate, setCompRate] = useState(10);

  // 3. CAGR
  const [cagrStart, setCagrStart] = useState(100000);
  const [cagrEnd, setCagrEnd] = useState(210000);
  const [cagrYears, setCagrYears] = useState(5);

  // 4. Charges (India Equity)
  const [tradeMode, setTradeMode] = useState<'delivery' | 'intraday'>('delivery');
  const [buyPrice, setBuyPrice] = useState(1000);
  const [sellPrice, setSellPrice] = useState(1080);
  const [qty, setQty] = useState(25);
  const [brokeragePerOrder, setBrokeragePerOrder] = useState(0);

  // 5. Position Size
  const [capital, setCapital] = useState(100000);
  const [riskPct, setRiskPct] = useState(1);
  const [entryPrice, setEntryPrice] = useState(500);
  const [stopLossPrice, setStopLossPrice] = useState(475);

  // 6. Dividend Yield
  const [divPerShare, setDivPerShare] = useState(14);
  const [sharePrice, setSharePrice] = useState(350);
  const [divShares, setDivShares] = useState(100);

  // Calculations
  const sipResult = useMemo(() => {
    const months = sipYears * 12;
    const r = sipRate / 100 / 12;
    const invested = sipMonthly * months;
    const futureValue =
      r === 0 ? invested : sipMonthly * ((Math.pow(1 + r, months) - 1) / r) * (1 + r);
    const gains = futureValue - invested;
    const curve: { year: number; invested: number; value: number }[] = [];
    for (let y = 1; y <= sipYears; y++) {
      const m = y * 12;
      const inv = sipMonthly * m;
      const val = r === 0 ? inv : sipMonthly * ((Math.pow(1 + r, m) - 1) / r) * (1 + r);
      curve.push({ year: y, invested: inv, value: val });
    }
    return { invested, futureValue, gains, curve };
  }, [sipMonthly, sipYears, sipRate]);

  const stepUpResult = useMemo(() => {
    const monthlyRate = stepRate / 100 / 12;
    let stepBalance = 0;
    let flatBalance = 0;
    let stepInvested = 0;
    let flatInvested = 0;
    let currentMonthly = stepStartMonthly;

    const rows: {
      year: number;
      monthlySip: number;
      annualContribution: number;
      cumulativeInvested: number;
      stepValue: number;
      flatValue: number;
      extraValue: number;
    }[] = [];

    for (let y = 1; y <= stepYears; y++) {
      const annualContribution = currentMonthly * 12;
      for (let m = 0; m < 12; m++) {
        stepBalance = (stepBalance + currentMonthly) * (1 + monthlyRate);
        stepInvested += currentMonthly;
        flatBalance = (flatBalance + stepStartMonthly) * (1 + monthlyRate);
        flatInvested += stepStartMonthly;
      }
      rows.push({
        year: y,
        monthlySip: currentMonthly,
        annualContribution,
        cumulativeInvested: stepInvested,
        stepValue: stepBalance,
        flatValue: flatBalance,
        extraValue: stepBalance - flatBalance,
      });
      if (stepMode === 'pct') {
        currentMonthly = currentMonthly * (1 + stepAnnualPct / 100);
      } else {
        currentMonthly = currentMonthly + stepAnnualAmount;
      }
    }

    return {
      invested: stepInvested,
      flatInvested,
      futureValue: stepBalance,
      flatFutureValue: flatBalance,
      gains: stepBalance - stepInvested,
      extraWealth: stepBalance - flatBalance,
      finalMonthlySip: rows.length > 0 ? rows[rows.length - 1].monthlySip : stepStartMonthly,
      rows,
    };
  }, [stepStartMonthly, stepYears, stepRate, stepMode, stepAnnualPct, stepAnnualAmount]);

  const compResult = useMemo(() => {
    const finalVal = compPrincipal * Math.pow(1 + compRate / 100, compYears);
    const interest = finalVal - compPrincipal;
    return { finalVal, interest };
  }, [compPrincipal, compYears, compRate]);

  const cagrResult = useMemo(() => {
    if (cagrStart <= 0 || cagrEnd <= 0 || cagrYears <= 0) return { pct: 0, totalGain: 0 };
    const pct = (Math.pow(cagrEnd / cagrStart, 1 / cagrYears) - 1) * 100;
    return { pct, totalGain: cagrEnd - cagrStart };
  }, [cagrStart, cagrEnd, cagrYears]);

  const chargesResult = useMemo(() => {
    const buyValue = buyPrice * qty;
    const sellValue = sellPrice * qty;
    const turnover = buyValue + sellValue;
    const brokerage =
      tradeMode === 'delivery'
        ? brokeragePerOrder * 2
        : Math.min(20, buyValue * 0.0003) + Math.min(20, sellValue * 0.0003);
    const stt =
      tradeMode === 'delivery' ? turnover * 0.001 : sellValue * 0.00025;
    const exchangeTxn = turnover * 0.0000325;
    const sebiFee = turnover * 0.000001;
    const stampDuty =
      tradeMode === 'delivery' ? buyValue * 0.00015 : buyValue * 0.00003;
    const dpCharge = tradeMode === 'delivery' && qty > 0 ? 15.93 : 0; // Illustrative flat CDSL DP + GST
    const gst = (brokerage + exchangeTxn + sebiFee) * 0.18;
    const totalCharges = brokerage + stt + exchangeTxn + sebiFee + stampDuty + gst + dpCharge;
    const grossPnl = sellValue - buyValue;
    const netPnl = grossPnl - totalCharges;
    const breakeven = qty > 0 ? totalCharges / qty : 0;
    return { buyValue, sellValue, brokerage, stt, exchangeTxn, sebiFee, stampDuty, dpCharge, gst, totalCharges, grossPnl, netPnl, breakeven };
  }, [tradeMode, buyPrice, sellPrice, qty, brokeragePerOrder]);

  const positionResult = useMemo(() => {
    const maxRiskAmount = (capital * riskPct) / 100;
    const perShareRisk = Math.abs(entryPrice - stopLossPrice);
    const shares = perShareRisk > 0 ? Math.floor(maxRiskAmount / perShareRisk) : 0;
    const positionValue = shares * entryPrice;
    const capitalPct = capital > 0 ? (positionValue / capital) * 100 : 0;
    return { maxRiskAmount, perShareRisk, shares, positionValue, capitalPct };
  }, [capital, riskPct, entryPrice, stopLossPrice]);

  const dividendResult = useMemo(() => {
    const yieldPct = sharePrice > 0 ? (divPerShare / sharePrice) * 100 : 0;
    const annualIncome = divPerShare * divShares;
    const holdingValue = sharePrice * divShares;
    return { yieldPct, annualIncome, holdingValue };
  }, [divPerShare, sharePrice, divShares]);

  // SVG chart coordinates for SIP
  const maxChartVal = Math.max(1, ...sipResult.curve.map((d) => d.value));
  const chartW = 520;
  const chartH = 210;
  const padL = 12;
  const padR = 12;
  const padT = 14;
  const padB = 26;
  const innerW = chartW - padL - padR;
  const innerH = chartH - padT - padB;

  const toX = (i: number) =>
    padL + (sipResult.curve.length > 1 ? (i / (sipResult.curve.length - 1)) * innerW : innerW);
  const toY = (val: number) => padT + innerH - (val / maxChartVal) * innerH;

  const valPath = sipResult.curve
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(d.value).toFixed(1)}`)
    .join(' ');
  const invPath = sipResult.curve
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(d.invested).toFixed(1)}`)
    .join(' ');

  const maxStepChartVal = Math.max(
    1,
    ...stepUpResult.rows.map((d) => Math.max(d.stepValue, d.flatValue))
  );
  const toStepX = (i: number) =>
    padL + (stepUpResult.rows.length > 1 ? (i / (stepUpResult.rows.length - 1)) * innerW : innerW);
  const toStepY = (val: number) => padT + innerH - (val / maxStepChartVal) * innerH;

  const stepValPath = stepUpResult.rows
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${toStepX(i).toFixed(1)} ${toStepY(d.stepValue).toFixed(1)}`)
    .join(' ');
  const stepFlatPath = stepUpResult.rows
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${toStepX(i).toFixed(1)} ${toStepY(d.flatValue).toFixed(1)}`)
    .join(' ');
  const stepInvPath = stepUpResult.rows
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${toStepX(i).toFixed(1)} ${toStepY(d.cumulativeInvested).toFixed(1)}`)
    .join(' ');

  return (
    <div className="space-y-8">
      <header className="space-y-2 border-b border-[#CFE0F0] dark:border-[#243552] pb-6">
        <div className="text-xs font-medium text-amber-800 dark:text-amber-400">
          {UI.illustrativeLabel.en}
        </div>
        <h1
          style={{ fontFamily: 'var(--font-display)' }}
          className="text-3xl sm:text-4xl font-semibold text-slate-900 dark:text-slate-50"
        >
          <BilingualText text={UI.navCalculators} layout="inline" as="span" knClassName="text-2xl text-slate-500 dark:text-slate-400 font-normal" />
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
          Seven practical Indian share-market calculators with tabular figures, including a dedicated SIP Step-Up mode. All assumed return rates and statutory percentages are illustrative educational examples only.
        </p>
      </header>

      {/* Calculator Tabs */}
      <div className="flex flex-wrap gap-1.5 p-1 bg-[#DCE9F5] dark:bg-[#17233A] border border-[#CFE0F0] dark:border-[#243552] rounded-lg">
        {CALC_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActive(tab.id)}
            lang={lang === 'kn' ? 'kn' : 'en'}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              active === tab.id
                ? 'bg-white dark:bg-[#0B1220] text-slate-900 dark:text-slate-100 shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {lang === 'kn' ? tab.kn : tab.en}
          </button>
        ))}
      </div>

      {/* 1. SIP Calculator */}
      {active === 'sip' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 p-6 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl space-y-5">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              <BilingualText text={{ en: 'SIP Growth Estimator', kn: 'ಮಾಸಿಕ SIP ಲೆಕ್ಕಾಚಾರ' }} layout="inline" as="span" knClassName="text-sm text-slate-500 dark:text-slate-400 font-normal" />
            </h2>
            <SliderField label="Monthly SIP (₹)" value={sipMonthly} min={500} max={100000} step={500} display={formatINR(sipMonthly)} onChange={setSipMonthly} />
            <SliderField label="Duration (Years)" value={sipYears} min={1} max={35} step={1} display={`${sipYears} yrs`} onChange={setSipYears} />
            <SliderField label="Illustrative Annual Return (%)" value={sipRate} min={1} max={20} step={0.5} display={`${sipRate.toFixed(1)}%`} onChange={setSipRate} />
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Note: Actual equity returns fluctuate widely year to year and are never guaranteed.
            </p>
            <div className="pt-2 border-t border-[#DCE9F5] dark:border-[#1E2E47]">
              <button
                type="button"
                onClick={() => {
                  setStepStartMonthly(sipMonthly);
                  setStepYears(Math.max(2, sipYears));
                  setStepRate(sipRate);
                  setActive('stepup');
                }}
                className="text-xs font-medium text-[#0F5132] dark:text-emerald-400 hover:underline cursor-pointer"
              >
                Simulate annual income increases with SIP Step-Up →
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl space-y-6">
            <div className="grid grid-cols-3 gap-4 pb-4 border-b border-[#DCE9F5] dark:border-[#1E2E47]">
              <MetricBox label="Invested Amount" value={formatINR(sipResult.invested)} />
              <MetricBox label="Illustrative Gain" value={formatINR(sipResult.gains)} tone="positive" />
              <MetricBox label="Projected Value" value={formatINR(sipResult.futureValue)} strong />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Growth Curve (Illustrative)</span>
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-0.5 bg-[#0F5132] dark:bg-emerald-400 inline-block" /> Total Value
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-0.5 bg-slate-400 inline-block" /> Invested
                  </span>
                </div>
              </div>
              <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full h-auto bg-[#F2F7FD] dark:bg-[#0E1729] border border-[#DCE9F5] dark:border-[#243552] rounded-lg" role="img" aria-label="Illustrative SIP growth chart">
                {[0.25, 0.5, 0.75, 1].map((g) => (
                  <line key={g} x1={padL} x2={chartW - padR} y1={toY(maxChartVal * g)} y2={toY(maxChartVal * g)} stroke="currentColor" className="text-slate-300 dark:text-slate-700" strokeDasharray="3 3" />
                ))}
                <path d={invPath} fill="none" stroke="#94A3B8" strokeWidth="2" />
                <path d={valPath} fill="none" stroke="#10B981" strokeWidth="2.5" />
                <text x={padL} y={chartH - 7} fontSize="10" fill="#64748B" fontFamily="var(--font-mono)">Yr 1</text>
                <text x={chartW - padR} y={chartH - 7} textAnchor="end" fontSize="10" fill="#64748B" fontFamily="var(--font-mono)">Yr {sipYears}</text>
              </svg>
            </div>
          </div>
        </div>
      )}

      {/* 1b. SIP Step-Up Calculator */}
      {active === 'stepup' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 p-6 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl space-y-5">
              <div className="space-y-1">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                  <BilingualText
                    text={{ en: 'SIP Step-Up (Annual Increase)', kn: 'ವಾರ್ಷಿಕ SIP ಹೆಚ್ಚಳ ಲೆಕ್ಕಾಚಾರ' }}
                    layout="inline"
                    as="span"
                    knClassName="text-sm text-slate-500 dark:text-slate-400 font-normal"
                  />
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Simulate raising your monthly mutual fund SIP each year as your salary or business income grows.
                </p>
              </div>

              <div className="inline-flex p-1 bg-[#DCE9F5] dark:bg-[#17233A] rounded-lg border border-[#CFE0F0] dark:border-[#243552]">
                <button
                  type="button"
                  onClick={() => setStepMode('pct')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer transition-colors ${
                    stepMode === 'pct'
                      ? 'bg-white dark:bg-[#0B1220] text-slate-900 dark:text-slate-100 shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Percentage (% / yr)
                </button>
                <button
                  type="button"
                  onClick={() => setStepMode('amount')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer transition-colors ${
                    stepMode === 'amount'
                      ? 'bg-white dark:bg-[#0B1220] text-slate-900 dark:text-slate-100 shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Fixed Rupee (₹ / yr)
                </button>
              </div>

              <SliderField
                label="Starting Monthly SIP (₹)"
                value={stepStartMonthly}
                min={500}
                max={100000}
                step={500}
                display={formatINR(stepStartMonthly)}
                onChange={setStepStartMonthly}
              />

              {stepMode === 'pct' ? (
                <SliderField
                  label="Annual Step-Up (%)"
                  value={stepAnnualPct}
                  min={0}
                  max={30}
                  step={1}
                  display={`${stepAnnualPct}% / yr`}
                  onChange={setStepAnnualPct}
                />
              ) : (
                <SliderField
                  label="Annual Step-Up Amount (₹)"
                  value={stepAnnualAmount}
                  min={0}
                  max={25000}
                  step={500}
                  display={`+${formatINR(stepAnnualAmount)} / yr`}
                  onChange={setStepAnnualAmount}
                />
              )}

              <SliderField
                label="Duration (Years)"
                value={stepYears}
                min={2}
                max={35}
                step={1}
                display={`${stepYears} yrs`}
                onChange={setStepYears}
              />
              <SliderField
                label="Illustrative Annual Return (%)"
                value={stepRate}
                min={1}
                max={20}
                step={0.5}
                display={`${stepRate.toFixed(1)}%`}
                onChange={setStepRate}
              />
              <div className="pt-2 border-t border-[#DCE9F5] dark:border-[#1E2E47] text-xs text-slate-600 dark:text-slate-300 flex justify-between">
                <span>Year {stepYears} Monthly SIP</span>
                <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                  {formatINR(stepUpResult.finalMonthlySip)}/mo
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 p-6 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-4 border-b border-[#DCE9F5] dark:border-[#1E2E47]">
                <MetricBox label="Total Invested" value={formatINR(stepUpResult.invested)} />
                <MetricBox label="Step-Up Gain" value={formatINR(stepUpResult.gains)} tone="positive" />
                <MetricBox label="Step-Up Value" value={formatINR(stepUpResult.futureValue)} strong />
                <MetricBox
                  label="Extra vs Flat SIP"
                  value={`+${formatINR(stepUpResult.extraWealth)}`}
                  tone="positive"
                />
              </div>

              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>Step-Up vs Flat SIP (Illustrative)</span>
                  <div className="flex flex-wrap items-center gap-4">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-3 h-0.5 bg-[#10B981] inline-block" /> Step-Up Value
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-3 h-0.5 bg-[#3B82F6] inline-block" /> Flat SIP Value
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-3 h-0.5 bg-slate-400 inline-block" /> Invested
                    </span>
                  </div>
                </div>
                <svg
                  viewBox={`0 0 ${chartW} ${chartH}`}
                  className="w-full h-auto bg-[#F2F7FD] dark:bg-[#0E1729] border border-[#DCE9F5] dark:border-[#243552] rounded-lg"
                  role="img"
                  aria-label="Illustrative SIP Step-Up versus Flat SIP growth chart"
                >
                  {[0.25, 0.5, 0.75, 1].map((g) => (
                    <line
                      key={g}
                      x1={padL}
                      x2={chartW - padR}
                      y1={toStepY(maxStepChartVal * g)}
                      y2={toStepY(maxStepChartVal * g)}
                      stroke="currentColor"
                      className="text-slate-300 dark:text-slate-700"
                      strokeDasharray="3 3"
                    />
                  ))}
                  <path d={stepInvPath} fill="none" stroke="#94A3B8" strokeWidth="1.75" />
                  <path
                    d={stepFlatPath}
                    fill="none"
                    stroke="#3B82F6"
                    strokeWidth="2"
                    strokeDasharray="5 4"
                  />
                  <path d={stepValPath} fill="none" stroke="#10B981" strokeWidth="2.5" />
                  <text x={padL} y={chartH - 7} fontSize="10" fill="#64748B" fontFamily="var(--font-mono)">
                    Yr 1
                  </text>
                  <text
                    x={chartW - padR}
                    y={chartH - 7}
                    textAnchor="end"
                    fontSize="10"
                    fill="#64748B"
                    fontFamily="var(--font-mono)"
                  >
                    Yr {stepYears}
                  </text>
                </svg>
                <div className="text-xs text-slate-500 dark:text-slate-400 flex flex-wrap justify-between gap-2">
                  <span>
                    Extra invested:{' '}
                    <span className="font-mono font-medium text-slate-800 dark:text-slate-200 tabular-nums">
                      +{formatINR(stepUpResult.invested - stepUpResult.flatInvested)}
                    </span>{' '}
                    · Flat baseline:{' '}
                    <span className="font-mono font-medium text-slate-800 dark:text-slate-200 tabular-nums">
                      {formatINR(stepUpResult.flatFutureValue)}
                    </span>
                  </span>
                  <span>Assumed returns are illustrative, never guaranteed.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Year-by-Year Breakdown Table */}
          <div className="bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl overflow-hidden">
            <div className="px-5 py-3.5 bg-[#F2F7FD] dark:bg-[#17233A] border-b border-[#CFE0F0] dark:border-[#243552] flex flex-wrap items-center justify-between gap-2 text-xs">
              <div>
                <span className="font-semibold text-slate-900 dark:text-slate-100">Year-by-Year Step-Up Schedule</span>
                <span className="ml-2 text-slate-500 dark:text-slate-400">· Illustrative example only</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  const header = 'Year,Monthly SIP (INR),Annual Contribution (INR),Cumulative Invested (INR),Flat Value (INR),Step-Up Value (INR),Extra Wealth (INR)';
                  const lines = stepUpResult.rows.map((r) =>
                    [
                      r.year,
                      Math.round(r.monthlySip),
                      Math.round(r.annualContribution),
                      Math.round(r.cumulativeInvested),
                      Math.round(r.flatValue),
                      Math.round(r.stepValue),
                      Math.round(r.extraValue),
                    ].join(',')
                  );
                  const blob = new Blob([[header, ...lines].join('\n')], { type: 'text/csv;charset=utf-8;' });
                  const url = URL.createObjectURL(blob);
                  const link = document.createElement('a');
                  link.href = url;
                  link.download = `sip-step-up-${stepYears}yr.csv`;
                  link.click();
                  URL.revokeObjectURL(url);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-[#111A2E] border border-[#BFD4E8] dark:border-[#2E4263] hover:bg-[#EBF4FC] dark:hover:bg-[#1E2E4A] rounded-md cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download CSV</span>
              </button>
            </div>
            <div className="max-h-72 overflow-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="sticky top-0 bg-white dark:bg-[#111A2E] border-b border-[#CFE0F0] dark:border-[#243552] text-slate-600 dark:text-slate-300">
                  <tr>
                    <th className="px-4 py-2.5">Year</th>
                    <th className="px-4 py-2.5 text-right">Monthly SIP</th>
                    <th className="px-4 py-2.5 text-right">Annual Outflow</th>
                    <th className="px-4 py-2.5 text-right">Total Invested</th>
                    <th className="px-4 py-2.5 text-right">Flat Value</th>
                    <th className="px-4 py-2.5 text-right">Step-Up Value</th>
                    <th className="px-4 py-2.5 text-right">Extra Wealth</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE9F5] dark:divide-[#1E2E47] font-mono tabular-nums">
                  {stepUpResult.rows.map((r) => (
                    <tr key={r.year} className="hover:bg-[#F2F7FD]/70 dark:hover:bg-[#17233A]/70">
                      <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300 font-sans">Year {r.year}</td>
                      <td className="px-4 py-2.5 text-right text-slate-900 dark:text-slate-100">{formatINR(r.monthlySip)}</td>
                      <td className="px-4 py-2.5 text-right text-slate-600 dark:text-slate-300">{formatINR(r.annualContribution)}</td>
                      <td className="px-4 py-2.5 text-right text-slate-600 dark:text-slate-300">{formatINR(r.cumulativeInvested)}</td>
                      <td className="px-4 py-2.5 text-right text-slate-600 dark:text-slate-300">{formatINR(r.flatValue)}</td>
                      <td className="px-4 py-2.5 text-right font-semibold text-slate-900 dark:text-slate-100">{formatINR(r.stepValue)}</td>
                      <td className="px-4 py-2.5 text-right text-[#0F5132] dark:text-emerald-400">+{formatINR(r.extraValue)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 2. Compounding */}
      {active === 'compounding' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 p-6 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl space-y-5">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              <BilingualText text={{ en: 'Lump-Sum Compounding', kn: 'ಚಕ್ರಬಡ್ಡಿ ಲೆಕ್ಕಾಚಾರ' }} layout="inline" as="span" knClassName="text-sm text-slate-500 dark:text-slate-400 font-normal" />
            </h2>
            <SliderField label="Starting Principal (₹)" value={compPrincipal} min={5000} max={1000000} step={5000} display={formatINR(compPrincipal)} onChange={setCompPrincipal} />
            <SliderField label="Years Held" value={compYears} min={1} max={35} step={1} display={`${compYears} yrs`} onChange={setCompYears} />
            <SliderField label="Illustrative Rate (%)" value={compRate} min={1} max={20} step={0.5} display={`${compRate.toFixed(1)}%`} onChange={setCompRate} />
          </div>
          <div className="lg:col-span-7 p-6 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl space-y-6 flex flex-col justify-center">
            <div className="grid grid-cols-3 gap-4">
              <MetricBox label="Principal" value={formatINR(compPrincipal)} />
              <MetricBox label="Compound Growth" value={formatINR(compResult.interest)} tone="positive" />
              <MetricBox label="Ending Value" value={formatINR(compResult.finalVal)} strong />
            </div>
            <div className="space-y-2">
              <div className="h-6 rounded-md overflow-hidden flex bg-[#DCE9F5] dark:bg-[#17233A] border border-[#CFE0F0] dark:border-[#243552]">
                <div
                  className="bg-slate-400 dark:bg-slate-500 h-full"
                  style={{ width: `${(compPrincipal / compResult.finalVal) * 100}%` }}
                  title="Principal"
                />
                <div
                  className="bg-[#0F5132] dark:bg-emerald-500 h-full"
                  style={{ width: `${(compResult.interest / compResult.finalVal) * 100}%` }}
                  title="Compounded growth"
                />
              </div>
              <div className="flex justify-between text-xs text-slate-600 dark:text-slate-300 font-mono tabular-nums">
                <span>Principal: {((compPrincipal / compResult.finalVal) * 100).toFixed(1)}%</span>
                <span>Growth: {((compResult.interest / compResult.finalVal) * 100).toFixed(1)}%</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. CAGR */}
      {active === 'cagr' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 p-6 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl space-y-4">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              <BilingualText text={{ en: 'CAGR Calculator', kn: 'ವಾರ್ಷಿಕ ಸಂಯುಕ್ತ ಬೆಳವಣಿಗೆ (CAGR)' }} layout="inline" as="span" knClassName="text-sm text-slate-500 dark:text-slate-400 font-normal" />
            </h2>
            <NumberField label="Beginning Value (₹)" value={cagrStart} onChange={setCagrStart} />
            <NumberField label="Ending Value (₹)" value={cagrEnd} onChange={setCagrEnd} />
            <NumberField label="Years Held" value={cagrYears} onChange={setCagrYears} step={0.5} />
          </div>
          <div className="lg:col-span-7 p-6 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl flex flex-col justify-center space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <MetricBox
                label="Annualized CAGR"
                value={`${cagrResult.pct.toFixed(2)}%`}
                tone={cagrResult.pct >= 0 ? 'positive' : 'negative'}
                strong
              />
              <MetricBox
                label="Absolute Change"
                value={formatINR(cagrResult.totalGain)}
                tone={cagrResult.totalGain >= 0 ? 'positive' : 'negative'}
              />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
              Formula: (Ending / Beginning)^(1 / Years) − 1
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              For monthly SIPs or multiple purchase dates, use XIRR instead of CAGR.
            </p>
          </div>
        </div>
      )}

      {/* 4. Brokerage & Statutory Charges */}
      {active === 'charges' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 p-6 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl space-y-4">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              <BilingualText text={{ en: 'Indian Equity Charges', kn: 'ಶುಲ್ಕಗಳು ಮತ್ತು ತೆರಿಗೆಗಳು' }} layout="inline" as="span" knClassName="text-sm text-slate-500 dark:text-slate-400 font-normal" />
            </h2>
            <div className="inline-flex p-1 bg-[#DCE9F5] dark:bg-[#17233A] rounded-lg border border-[#CFE0F0] dark:border-[#243552]">
              <button type="button" onClick={() => setTradeMode('delivery')} className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${tradeMode === 'delivery' ? 'bg-white dark:bg-[#0B1220] text-slate-900 dark:text-slate-100 shadow-xs' : 'text-slate-600 dark:text-slate-300'}`}>Delivery (CNC)</button>
              <button type="button" onClick={() => setTradeMode('intraday')} className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${tradeMode === 'intraday' ? 'bg-white dark:bg-[#0B1220] text-slate-900 dark:text-slate-100 shadow-xs' : 'text-slate-600 dark:text-slate-300'}`}>Intraday (MIS)</button>
            </div>
            <NumberField label="Buy Price (₹)" value={buyPrice} onChange={setBuyPrice} />
            <NumberField label="Sell Price (₹)" value={sellPrice} onChange={setSellPrice} />
            <NumberField label="Quantity (Shares)" value={qty} onChange={setQty} />
            {tradeMode === 'delivery' && (
              <NumberField label="Brokerage per Order (₹)" value={brokeragePerOrder} onChange={setBrokeragePerOrder} />
            )}
          </div>
          <div className="lg:col-span-7 p-6 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl space-y-5">
            <div className="grid grid-cols-3 gap-4 pb-4 border-b border-[#DCE9F5] dark:border-[#1E2E47]">
              <MetricBox label="Gross P&L" value={formatINR(chargesResult.grossPnl, 2)} tone={chargesResult.grossPnl >= 0 ? 'positive' : 'negative'} />
              <MetricBox label="Total Charges" value={formatINR(chargesResult.totalCharges, 2)} tone="negative" />
              <MetricBox label="Net P&L" value={formatINR(chargesResult.netPnl, 2)} tone={chargesResult.netPnl >= 0 ? 'positive' : 'negative'} strong />
            </div>
            <dl className="divide-y divide-[#DCE9F5] dark:divide-[#1E2E47] text-sm">
              {[
                ['Brokerage', chargesResult.brokerage],
                ['STT (Securities Transaction Tax)', chargesResult.stt],
                ['Exchange Txn Charges (Illustrative)', chargesResult.exchangeTxn],
                ['SEBI Turnover Fee', chargesResult.sebiFee],
                ['Stamp Duty (Buy Side)', chargesResult.stampDuty],
                ['GST (18% on Services)', chargesResult.gst],
                ['DP Selling Charge (Illustrative CDSL)', chargesResult.dpCharge],
              ].map(([label, val]) => (
                <div key={label as string} className="py-2 flex justify-between text-xs">
                  <dt className="text-slate-600 dark:text-slate-300">{label as string}</dt>
                  <dd className="font-mono tabular-nums text-slate-900 dark:text-slate-100">{formatINR(val as number, 2)}</dd>
                </div>
              ))}
            </dl>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Breakeven move needed per share: <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">{formatINR(chargesResult.breakeven, 2)}</span> · Rates are illustrative approximations; verify your broker Contract Note.
            </div>
          </div>
        </div>
      )}

      {/* 5. Position Size */}
      {active === 'position' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 p-6 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl space-y-4">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              <BilingualText text={{ en: 'Risk-Based Position Size', kn: 'ಹೂಡಿಕೆ ಪ್ರಮಾಣ ನಿರ್ಧಾರ' }} layout="inline" as="span" knClassName="text-sm text-slate-500 dark:text-slate-400 font-normal" />
            </h2>
            <NumberField label="Total Account Capital (₹)" value={capital} onChange={setCapital} />
            <SliderField label="Max Risk per Trade (%)" value={riskPct} min={0.5} max={5} step={0.25} display={`${riskPct.toFixed(2)}%`} onChange={setRiskPct} />
            <NumberField label="Planned Entry Price (₹)" value={entryPrice} onChange={setEntryPrice} />
            <NumberField label="Stop-Loss Price (₹)" value={stopLossPrice} onChange={setStopLossPrice} />
          </div>
          <div className="lg:col-span-7 p-6 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl flex flex-col justify-center space-y-5">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <MetricBox label="Max Planned Loss" value={formatINR(positionResult.maxRiskAmount)} tone="negative" />
              <MetricBox label="Risk per Share" value={formatINR(positionResult.perShareRisk, 2)} />
              <MetricBox label="Safe Quantity" value={`${positionResult.shares} shares`} strong />
            </div>
            <div className="pt-4 border-t border-[#DCE9F5] dark:border-[#1E2E47] text-xs text-slate-600 dark:text-slate-300 space-y-1">
              <div>Total Position Value: <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">{formatINR(positionResult.positionValue)}</span> ({positionResult.capitalPct.toFixed(1)}% of capital)</div>
              <div className="text-amber-800 dark:text-amber-400">Reminder: Gaps overnight can execute below your stop-loss price.</div>
            </div>
          </div>
        </div>
      )}

      {/* 6. Dividend Yield */}
      {active === 'dividend' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 p-6 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl space-y-4">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              <BilingualText text={{ en: 'Dividend Yield Estimator', kn: 'ಲಾಭಾಂಶ ಇಳುವರಿ ಲೆಕ್ಕಾಚಾರ' }} layout="inline" as="span" knClassName="text-sm text-slate-500 dark:text-slate-400 font-normal" />
            </h2>
            <NumberField label="Annual Dividend per Share (₹)" value={divPerShare} onChange={setDivPerShare} />
            <NumberField label="Current Share Price (₹)" value={sharePrice} onChange={setSharePrice} />
            <NumberField label="Shares Held" value={divShares} onChange={setDivShares} />
          </div>
          <div className="lg:col-span-7 p-6 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl flex flex-col justify-center space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <MetricBox label="Dividend Yield" value={`${dividendResult.yieldPct.toFixed(2)}%`} tone="positive" strong />
              <MetricBox label="Annual Pre-Tax Cash" value={formatINR(dividendResult.annualIncome)} />
              <MetricBox label="Holding Value" value={formatINR(dividendResult.holdingValue)} />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Dividends are never guaranteed and are taxed in India at your income tax slab rate.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

const SliderField: React.FC<{
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (n: number) => void;
}> = ({ label, value, min, max, step, display, onChange }) => (
  <div className="space-y-1.5">
    <div className="flex items-center justify-between text-xs">
      <label className="font-medium text-slate-700 dark:text-slate-300">{label}</label>
      <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">{display}</span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full accent-[#0F5132] dark:accent-emerald-500 cursor-pointer"
    />
  </div>
);

const NumberField: React.FC<{
  label: string;
  value: number;
  step?: number;
  onChange: (n: number) => void;
}> = ({ label, value, step = 1, onChange }) => (
  <div className="space-y-1">
    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">{label}</label>
    <input
      type="number"
      min={0}
      step={step}
      value={value}
      onChange={(e) => onChange(Math.max(0, Number(e.target.value) || 0))}
      className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white dark:bg-[#0B1220] border border-[#BFD4E8] dark:border-[#2E4263] rounded-lg text-slate-900 dark:text-slate-100 focus:border-[#0F5132] dark:focus:border-emerald-400 focus:outline-none"
    />
  </div>
);

const MetricBox: React.FC<{
  label: string;
  value: string;
  tone?: 'neutral' | 'positive' | 'negative';
  strong?: boolean;
}> = ({ label, value, tone = 'neutral', strong = false }) => {
  const color =
    tone === 'positive'
      ? 'text-[#0F5132] dark:text-emerald-400'
      : tone === 'negative'
      ? 'text-[#991B1B] dark:text-rose-400'
      : 'text-slate-900 dark:text-slate-100';
  return (
    <div>
      <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{label}</div>
      <div className={`mt-1 font-mono tabular-nums ${strong ? 'text-xl sm:text-2xl font-semibold' : 'text-base sm:text-lg font-medium'} ${color}`}>
        {value}
      </div>
    </div>
  );
};
