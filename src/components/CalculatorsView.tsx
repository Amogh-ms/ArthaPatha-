import React, { useState, useMemo } from 'react';
import { Download } from 'lucide-react';
import { UI } from '../data/uiStrings';
import { BilingualText } from './BilingualText';
import { formatINR, useLanguage } from '../utils/i18n';

type CalcId = 'sip' | 'stepup' | 'goal' | 'compounding' | 'cagr' | 'charges' | 'position' | 'dividend';

const CALC_TABS: { id: CalcId; en: string; kn: string }[] = [
  { id: 'sip', en: 'SIP Calculator', kn: 'SIP ಲೆಕ್ಕಾಚಾರ' },
  { id: 'stepup', en: 'SIP Step-Up', kn: 'SIP ಹೆಚ್ಚಳ' },
  { id: 'goal', en: 'SIP Goal Planner', kn: 'SIP ಗುರಿ ಯೋಜನೆ' },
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
  const [sipStepUpPct, setSipStepUpPct] = useState(0);
  const [sipDrip, setSipDrip] = useState(false);
  const [sipDivYield, setSipDivYield] = useState(2);
  const [sipAdjustInflation, setSipAdjustInflation] = useState(false);
  const [sipInflationRate, setSipInflationRate] = useState(6);

  // 1b. SIP Step-Up (Annual Income Increment Simulation)
  const [stepStartMonthly, setStepStartMonthly] = useState(5000);
  const [stepYears, setStepYears] = useState(15);
  const [stepRate, setStepRate] = useState(12);
  const [stepMode, setStepMode] = useState<'pct' | 'amount'>('pct');
  const [stepAnnualPct, setStepAnnualPct] = useState(10);
  const [stepAnnualAmount, setStepAnnualAmount] = useState(1000);
  const [stepDrip, setStepDrip] = useState(false);
  const [stepDivYield, setStepDivYield] = useState(2);
  const [stepAdjustInflation, setStepAdjustInflation] = useState(false);
  const [stepInflationRate, setStepInflationRate] = useState(6);
  const [stepTrackIncome, setStepTrackIncome] = useState(false);
  const [stepMonthlyIncome, setStepMonthlyIncome] = useState(50000);
  const [stepIncomeGrowthPct, setStepIncomeGrowthPct] = useState(10);

  // 1c. SIP Goal Planner
  const [goalTarget, setGoalTarget] = useState(5000000);
  const [goalYears, setGoalYears] = useState(15);
  const [goalRate, setGoalRate] = useState(12);
  const [goalStepUpPct, setGoalStepUpPct] = useState(0);
  const [goalExisting, setGoalExisting] = useState(0);
  const [goalAdjustInflation, setGoalAdjustInflation] = useState(false);
  const [goalInflationRate, setGoalInflationRate] = useState(6);

  // 2. Compounding
  const [compPrincipal, setCompPrincipal] = useState(50000);
  const [compYears, setCompYears] = useState(15);
  const [compRate, setCompRate] = useState(10);
  const [compDrip, setCompDrip] = useState(false);
  const [compDivYield, setCompDivYield] = useState(2);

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
    const rPrice = sipRate / 100 / 12;
    const rDiv = sipDivYield / 100 / 12;
    const inflFactor = 1 + sipInflationRate / 100;
    let baseBalance = 0;
    let dripBalance = 0;
    let flatBalance = 0;
    let flatDripBalance = 0;
    let invested = 0;
    let flatInvested = 0;
    let reinvestedDividends = 0;
    let currentMonthly = sipMonthly;
    let finalMonthlySip = sipMonthly;
    const curve: {
      year: number;
      invested: number;
      value: number;
      baseValue: number;
      flatValue: number;
      realValue: number;
    }[] = [];

    for (let y = 1; y <= sipYears; y++) {
      finalMonthlySip = currentMonthly;
      for (let m = 0; m < 12; m++) {
        invested += currentMonthly;
        baseBalance = (baseBalance + currentMonthly) * (1 + rPrice);
        const monthlyDiv = (dripBalance + currentMonthly) * rDiv;
        reinvestedDividends += monthlyDiv;
        dripBalance = (dripBalance + currentMonthly) * (1 + rPrice) + monthlyDiv;

        flatInvested += sipMonthly;
        flatBalance = (flatBalance + sipMonthly) * (1 + rPrice);
        const flatDiv = (flatDripBalance + sipMonthly) * rDiv;
        flatDripBalance = (flatDripBalance + sipMonthly) * (1 + rPrice) + flatDiv;
      }
      const nominalAtYear = sipDrip ? dripBalance : baseBalance;
      const flatAtYear = sipDrip ? flatDripBalance : flatBalance;
      const realAtYear = nominalAtYear / Math.pow(inflFactor, y);
      curve.push({
        year: y,
        invested,
        value: nominalAtYear,
        baseValue: baseBalance,
        flatValue: flatAtYear,
        realValue: realAtYear,
      });
      if (sipStepUpPct > 0) {
        currentMonthly = currentMonthly * (1 + sipStepUpPct / 100);
      }
    }

    const futureValue = sipDrip ? dripBalance : baseBalance;
    const flatFutureValue = sipDrip ? flatDripBalance : flatBalance;
    const stepUpBoost = futureValue - flatFutureValue;
    const gains = futureValue - invested;
    const dripBoost = dripBalance - baseBalance;

    const realFutureValue = futureValue / Math.pow(inflFactor, sipYears);
    const realGains = realFutureValue - invested;
    const inflationErosion = futureValue - realFutureValue;
    const nominalAnnualPct = sipDrip ? sipRate + sipDivYield : sipRate;
    const realAnnualRatePct = ((1 + nominalAnnualPct / 100) / inflFactor - 1) * 100;

    return {
      invested,
      flatInvested,
      futureValue,
      flatFutureValue,
      stepUpBoost,
      finalMonthlySip,
      baseFutureValue: baseBalance,
      gains,
      reinvestedDividends,
      dripBoost,
      realFutureValue,
      realGains,
      inflationErosion,
      realAnnualRatePct,
      nominalAnnualPct,
      curve,
    };
  }, [sipMonthly, sipYears, sipRate, sipStepUpPct, sipDrip, sipDivYield, sipInflationRate]);

  const stepUpResult = useMemo(() => {
    const rPrice = stepRate / 100 / 12;
    const rDiv = stepDrip ? stepDivYield / 100 / 12 : 0;
    const inflFactor = 1 + stepInflationRate / 100;
    let stepBalance = 0;
    let flatBalance = 0;
    let stepInvested = 0;
    let flatInvested = 0;
    let currentMonthly = stepStartMonthly;
    let currentIncome = stepMonthlyIncome;

    const rows: {
      year: number;
      monthlySip: number;
      monthlyIncome: number;
      sipShareOfIncomePct: number;
      annualContribution: number;
      cumulativeInvested: number;
      stepValue: number;
      realStepValue: number;
      flatValue: number;
      extraValue: number;
    }[] = [];

    for (let y = 1; y <= stepYears; y++) {
      const annualContribution = currentMonthly * 12;
      for (let m = 0; m < 12; m++) {
        const stepDiv = (stepBalance + currentMonthly) * rDiv;
        stepBalance = (stepBalance + currentMonthly) * (1 + rPrice) + stepDiv;
        stepInvested += currentMonthly;
        const flatDiv = (flatBalance + stepStartMonthly) * rDiv;
        flatBalance = (flatBalance + stepStartMonthly) * (1 + rPrice) + flatDiv;
        flatInvested += stepStartMonthly;
      }
      const realStepValue = stepBalance / Math.pow(inflFactor, y);
      rows.push({
        year: y,
        monthlySip: currentMonthly,
        monthlyIncome: currentIncome,
        sipShareOfIncomePct: currentIncome > 0 ? (currentMonthly / currentIncome) * 100 : 0,
        annualContribution,
        cumulativeInvested: stepInvested,
        stepValue: stepBalance,
        realStepValue,
        flatValue: flatBalance,
        extraValue: stepBalance - flatBalance,
      });
      if (stepMode === 'pct') {
        currentMonthly = currentMonthly * (1 + stepAnnualPct / 100);
      } else {
        currentMonthly = currentMonthly + stepAnnualAmount;
      }
      currentIncome = currentIncome * (1 + stepIncomeGrowthPct / 100);
    }

    const realFutureValue = stepBalance / Math.pow(inflFactor, stepYears);
    const nominalAnnualPct = stepDrip ? stepRate + stepDivYield : stepRate;
    const realAnnualRatePct = ((1 + nominalAnnualPct / 100) / inflFactor - 1) * 100;

    return {
      invested: stepInvested,
      flatInvested,
      futureValue: stepBalance,
      realFutureValue,
      realGains: realFutureValue - stepInvested,
      realAnnualRatePct,
      inflationErosion: stepBalance - realFutureValue,
      flatFutureValue: flatBalance,
      gains: stepBalance - stepInvested,
      extraWealth: stepBalance - flatBalance,
      finalMonthlySip: rows.length > 0 ? rows[rows.length - 1].monthlySip : stepStartMonthly,
      finalMonthlyIncome: rows.length > 0 ? rows[rows.length - 1].monthlyIncome : stepMonthlyIncome,
      finalSipSharePct: rows.length > 0 ? rows[rows.length - 1].sipShareOfIncomePct : 0,
      rows,
    };
  }, [
    stepStartMonthly,
    stepYears,
    stepRate,
    stepMode,
    stepAnnualPct,
    stepAnnualAmount,
    stepDrip,
    stepDivYield,
    stepInflationRate,
    stepMonthlyIncome,
    stepIncomeGrowthPct,
  ]);

  const goalResult = useMemo(() => {
    const rMonthly = goalRate / 100 / 12;
    const inflFactor = 1 + goalInflationRate / 100;
    const futureTarget = goalAdjustInflation
      ? goalTarget * Math.pow(inflFactor, goalYears)
      : goalTarget;
    const existingFuture = goalExisting * Math.pow(1 + rMonthly, goalYears * 12);
    const remainingTarget = Math.max(0, futureTarget - existingFuture);

    // Exact unit future-value factor for ₹1/mo initial SIP (annuity due) with optional annual step-up
    let unitBalance = 0;
    let unitMonthly = 1;
    let unitInvested = 0;
    for (let y = 1; y <= goalYears; y++) {
      for (let m = 0; m < 12; m++) {
        unitBalance = (unitBalance + unitMonthly) * (1 + rMonthly);
        unitInvested += unitMonthly;
      }
      if (goalStepUpPct > 0) {
        unitMonthly = unitMonthly * (1 + goalStepUpPct / 100);
      }
    }

    const requiredMonthlySip = remainingTarget > 0 && unitBalance > 0 ? remainingTarget / unitBalance : 0;

    // Year-by-year trajectory
    let sipBal = 0;
    let existBal = goalExisting;
    let sipInvested = 0;
    let curMonthly = requiredMonthlySip;
    let finalMonthlySip = requiredMonthlySip;
    const curve: {
      year: number;
      invested: number;
      corpus: number;
      existingCorpus: number;
    }[] = [];

    for (let y = 1; y <= goalYears; y++) {
      finalMonthlySip = curMonthly;
      for (let m = 0; m < 12; m++) {
        sipBal = (sipBal + curMonthly) * (1 + rMonthly);
        existBal = existBal * (1 + rMonthly);
        sipInvested += curMonthly;
      }
      curve.push({
        year: y,
        invested: goalExisting + sipInvested,
        corpus: sipBal + existBal,
        existingCorpus: existBal,
      });
      if (goalStepUpPct > 0) {
        curMonthly = curMonthly * (1 + goalStepUpPct / 100);
      }
    }

    const totalInvested = goalExisting + sipInvested;
    const totalValue = sipBal + existBal;
    const estReturns = totalValue - totalInvested;
    const goalAlreadyMet = existingFuture >= futureTarget && futureTarget > 0;

    return {
      futureTarget,
      existingFuture,
      remainingTarget,
      requiredMonthlySip,
      finalMonthlySip,
      sipInvested,
      totalInvested,
      totalValue,
      estReturns,
      goalAlreadyMet,
      curve,
    };
  }, [
    goalTarget,
    goalYears,
    goalRate,
    goalStepUpPct,
    goalExisting,
    goalAdjustInflation,
    goalInflationRate,
  ]);

  const compResult = useMemo(() => {
    const baseFinal = compPrincipal * Math.pow(1 + compRate / 100, compYears);
    const dripFinal = compPrincipal * Math.pow(1 + (compRate + compDivYield) / 100, compYears);
    let divPaidOut = 0;
    for (let y = 0; y < compYears; y++) {
      divPaidOut += compPrincipal * Math.pow(1 + compRate / 100, y) * (compDivYield / 100);
    }
    const finalVal = compDrip ? dripFinal : baseFinal;
    const priceGrowth = baseFinal - compPrincipal;
    const dripBoost = dripFinal - baseFinal;
    const compoundingOnDividends = dripFinal - (baseFinal + divPaidOut);
    const interest = finalVal - compPrincipal;
    return { finalVal, baseFinal, priceGrowth, dripBoost, divPaidOut, compoundingOnDividends, interest };
  }, [compPrincipal, compYears, compRate, compDrip, compDivYield]);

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
  const baseValPath = sipResult.curve
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(d.baseValue).toFixed(1)}`)
    .join(' ');
  const flatValPath = sipResult.curve
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(d.flatValue).toFixed(1)}`)
    .join(' ');
  const realValPath = sipResult.curve
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(d.realValue).toFixed(1)}`)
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
  const stepRealValPath = stepUpResult.rows
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${toStepX(i).toFixed(1)} ${toStepY(d.realStepValue).toFixed(1)}`)
    .join(' ');
  const stepFlatPath = stepUpResult.rows
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${toStepX(i).toFixed(1)} ${toStepY(d.flatValue).toFixed(1)}`)
    .join(' ');
  const stepInvPath = stepUpResult.rows
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${toStepX(i).toFixed(1)} ${toStepY(d.cumulativeInvested).toFixed(1)}`)
    .join(' ');

  const maxGoalChartVal = Math.max(
    1,
    goalResult.futureTarget,
    ...goalResult.curve.map((d) => d.corpus)
  );
  const toGoalX = (i: number) =>
    padL + (goalResult.curve.length > 1 ? (i / (goalResult.curve.length - 1)) * innerW : innerW);
  const toGoalY = (val: number) => padT + innerH - (val / maxGoalChartVal) * innerH;
  const goalCorpusPath = goalResult.curve
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${toGoalX(i).toFixed(1)} ${toGoalY(d.corpus).toFixed(1)}`)
    .join(' ');
  const goalInvPath = goalResult.curve
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${toGoalX(i).toFixed(1)} ${toGoalY(d.invested).toFixed(1)}`)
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
          Eight practical Indian share-market calculators with tabular figures, including dedicated SIP Step-Up and SIP Goal Planner modes. All assumed return rates and statutory percentages are illustrative educational examples only.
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

            {/* Dedicated Annual Step-Up (%) Input for Career Salary Growth */}
            <div className="p-3.5 rounded-lg bg-[#F2F7FD] dark:bg-[#17233A] border border-[#CFE0F0] dark:border-[#243552] space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <label htmlFor="sip-stepup-pct-input" className="text-xs font-semibold text-slate-900 dark:text-slate-100 block">
                    {lang === 'kn' ? 'ವಾರ್ಷಿಕ SIP ಹೆಚ್ಚಳ (%)' : 'Annual Step-Up (% / yr)'}
                  </label>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {lang === 'kn'
                      ? 'ವೇತನ ಹೆಚ್ಚಳದೊಂದಿಗೆ ಮಾಸಿಕ SIP ಹೆಚ್ಚಿಸಿ'
                      : 'Model yearly career salary growth on your SIP'}
                  </p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <input
                    id="sip-stepup-pct-input"
                    type="number"
                    min={0}
                    max={30}
                    step={0.5}
                    value={sipStepUpPct}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      if (Number.isNaN(v)) {
                        setSipStepUpPct(0);
                      } else {
                        setSipStepUpPct(Math.min(30, Math.max(0, v)));
                      }
                    }}
                    className="w-16 px-2 py-1 text-right text-xs font-mono tabular-nums bg-white dark:bg-[#0B1220] border border-[#BFD4E8] dark:border-[#2E4263] rounded-md text-slate-900 dark:text-slate-100 focus:border-[#0F5132] dark:focus:border-emerald-400 focus:outline-none"
                  />
                  <span className="text-xs font-mono text-slate-600 dark:text-slate-300">%</span>
                </div>
              </div>
              <input
                type="range"
                aria-label="Annual step-up percentage slider"
                min={0}
                max={30}
                step={0.5}
                value={sipStepUpPct}
                onChange={(e) => setSipStepUpPct(Number(e.target.value))}
                className="w-full accent-[#0F5132] dark:accent-emerald-500 cursor-pointer"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { pct: 0, label: '0% Flat' },
                    { pct: 5, label: '5%' },
                    { pct: 10, label: '10%' },
                    { pct: 15, label: '15%' },
                  ].map((preset) => (
                    <button
                      key={preset.pct}
                      type="button"
                      onClick={() => setSipStepUpPct(preset.pct)}
                      className={`px-2 py-0.5 text-[11px] font-medium rounded-md border cursor-pointer transition-colors ${
                        sipStepUpPct === preset.pct
                          ? 'bg-[#0F5132] dark:bg-emerald-600 text-white border-[#0F5132] dark:border-emerald-500'
                          : 'bg-white dark:bg-[#111A2E] text-slate-700 dark:text-slate-300 border-[#CFE0F0] dark:border-[#243552] hover:border-[#0F5132] dark:hover:border-emerald-500'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
                {sipStepUpPct > 0 && (
                  <span className="text-[11px] text-slate-600 dark:text-slate-300 font-mono tabular-nums">
                    Yr {sipYears}: {formatINR(sipResult.finalMonthlySip)}/mo
                  </span>
                )}
              </div>
            </div>

            <DripToggle
              id="sip-drip-toggle"
              enabled={sipDrip}
              onToggle={() => setSipDrip((v) => !v)}
              divYield={sipDivYield}
              onChangeYield={setSipDivYield}
              lang={lang}
            />

            <InflationToggle
              id="sip-inflation-toggle"
              enabled={sipAdjustInflation}
              onToggle={() => setSipAdjustInflation((v) => !v)}
              rate={sipInflationRate}
              onChangeRate={setSipInflationRate}
              lang={lang}
            />

            <p className="text-xs text-slate-500 dark:text-slate-400">
              Note: Actual equity returns, dividends, and Indian CPI inflation fluctuate year to year. Dividends are taxed at your income tax slab rate before reinvestment.
            </p>
            <div className="pt-2 border-t border-[#DCE9F5] dark:border-[#1E2E47]">
              <button
                type="button"
                onClick={() => {
                  setStepStartMonthly(sipMonthly);
                  setStepYears(Math.max(2, sipYears));
                  setStepRate(sipRate);
                  setStepMode('pct');
                  setStepAnnualPct(sipStepUpPct > 0 ? Math.round(sipStepUpPct) : 10);
                  setStepDrip(sipDrip);
                  setStepDivYield(sipDivYield);
                  setStepAdjustInflation(sipAdjustInflation);
                  setStepInflationRate(sipInflationRate);
                  setActive('stepup');
                }}
                className="text-xs font-medium text-[#0F5132] dark:text-emerald-400 hover:underline cursor-pointer"
              >
                Open full year-by-year schedule in SIP Step-Up →
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl space-y-6">
            <div
              className={`grid gap-4 pb-4 border-b border-[#DCE9F5] dark:border-[#1E2E47] ${
                sipStepUpPct > 0 || sipDrip || sipAdjustInflation ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'
              }`}
            >
              <MetricBox label="Invested Amount" value={formatINR(sipResult.invested)} />
              <MetricBox
                label={sipAdjustInflation ? "Nominal Value" : 'Illustrative Gain'}
                value={formatINR(sipAdjustInflation ? sipResult.futureValue : sipResult.gains)}
                tone={sipAdjustInflation ? 'neutral' : 'positive'}
              />
              {sipStepUpPct > 0 && !sipAdjustInflation && (
                <MetricBox label="Step-Up Boost" value={`+${formatINR(sipResult.stepUpBoost)}`} tone="positive" />
              )}
              {sipDrip && !sipAdjustInflation && sipStepUpPct === 0 && (
                <MetricBox label="DRIP Boost" value={`+${formatINR(sipResult.dripBoost)}`} tone="positive" />
              )}
              {sipAdjustInflation && (
                <MetricBox
                  label="Real Return (Fisher)"
                  value={`${sipResult.realAnnualRatePct.toFixed(2)}%`}
                  tone={sipResult.realAnnualRatePct >= 0 ? 'positive' : 'negative'}
                />
              )}
              <MetricBox
                label={
                  sipAdjustInflation
                    ? "Today's Value (Real)"
                    : sipDrip
                    ? 'Value with DRIP'
                    : sipStepUpPct > 0
                    ? `Value (${sipStepUpPct}% Step-Up)`
                    : 'Projected Value'
                }
                value={formatINR(sipAdjustInflation ? sipResult.realFutureValue : sipResult.futureValue)}
                strong
              />
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span>Growth Curve (Illustrative)</span>
                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-0.5 bg-[#10B981] inline-block" />{' '}
                    {sipStepUpPct > 0
                      ? `Step-Up (${sipStepUpPct}%)`
                      : sipDrip
                      ? 'Nominal (DRIP)'
                      : 'Nominal Value'}
                  </span>
                  {sipStepUpPct > 0 && (
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-3 h-0.5 bg-[#3B82F6] inline-block" /> Flat SIP (0%)
                    </span>
                  )}
                  {sipAdjustInflation && (
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-3 h-0.5 bg-[#D97706] inline-block" /> Real ₹ (After CPI)
                    </span>
                  )}
                  {sipDrip && sipStepUpPct === 0 && (
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-3 h-0.5 bg-[#3B82F6] inline-block" /> Without DRIP
                    </span>
                  )}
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
                {sipStepUpPct > 0 && (
                  <path d={flatValPath} fill="none" stroke="#3B82F6" strokeWidth="2" strokeDasharray="5 4" />
                )}
                {sipDrip && sipStepUpPct === 0 && (
                  <path d={baseValPath} fill="none" stroke="#3B82F6" strokeWidth="2" strokeDasharray="5 4" />
                )}
                {sipAdjustInflation && (
                  <path d={realValPath} fill="none" stroke="#D97706" strokeWidth="2.25" />
                )}
                <path d={valPath} fill="none" stroke="#10B981" strokeWidth="2.5" />
                <text x={padL} y={chartH - 7} fontSize="10" fill="#64748B" fontFamily="var(--font-mono)">Yr 1</text>
                <text x={chartW - padR} y={chartH - 7} textAnchor="end" fontSize="10" fill="#64748B" fontFamily="var(--font-mono)">Yr {sipYears}</text>
              </svg>

              {(sipStepUpPct > 0 || sipDrip || sipAdjustInflation) && (
                <div className="p-3.5 rounded-lg bg-[#F2F7FD] dark:bg-[#17233A] border border-[#CFE0F0] dark:border-[#243552] text-xs text-slate-600 dark:text-slate-300 space-y-1.5">
                  {sipStepUpPct > 0 && (
                    <div className="flex flex-wrap justify-between gap-2">
                      <span>
                        Step-Up boost vs flat {formatINR(sipMonthly)}/mo SIP:{' '}
                        <span className="font-mono font-semibold text-[#0F5132] dark:text-emerald-400 tabular-nums">
                          +{formatINR(sipResult.stepUpBoost)}
                        </span>
                      </span>
                      <span>
                        Year {sipYears} Monthly SIP:{' '}
                        <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                          {formatINR(sipResult.finalMonthlySip)}/mo
                        </span>
                      </span>
                    </div>
                  )}
                  {sipAdjustInflation && (
                    <div className={`flex flex-wrap justify-between gap-2 ${sipStepUpPct > 0 ? 'pt-1.5 border-t border-[#DCE9F5] dark:border-[#243552]' : ''}`}>
                      <span>
                        Inflation impact at {sipInflationRate.toFixed(1)}% CPI:{' '}
                        <span className="font-mono font-semibold text-amber-800 dark:text-amber-400 tabular-nums">
                          −{formatINR(sipResult.inflationErosion)}
                        </span>
                      </span>
                      <span>
                        Real gain above invested:{' '}
                        <span
                          className={`font-mono font-semibold tabular-nums ${
                            sipResult.realGains >= 0
                              ? 'text-[#0F5132] dark:text-emerald-400'
                              : 'text-[#991B1B] dark:text-rose-400'
                          }`}
                        >
                          {sipResult.realGains >= 0 ? '+' : ''}
                          {formatINR(sipResult.realGains)}
                        </span>
                      </span>
                    </div>
                  )}
                  {sipAdjustInflation && (
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Fisher formula: (1 + {sipResult.nominalAnnualPct.toFixed(1)}%) ÷ (1 + {sipInflationRate.toFixed(1)}%) − 1 ={' '}
                      <span className="font-mono font-medium text-slate-800 dark:text-slate-200">
                        {sipResult.realAnnualRatePct.toFixed(2)}%
                      </span>{' '}
                      real annual return (before taxes).
                    </div>
                  )}
                  {sipDrip && (
                    <div className={`flex flex-wrap justify-between gap-2 ${sipStepUpPct > 0 || sipAdjustInflation ? 'pt-1.5 border-t border-[#DCE9F5] dark:border-[#243552]' : ''}`}>
                      <span>
                        Reinvested dividends:{' '}
                        <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                          {formatINR(sipResult.reinvestedDividends)}
                        </span>
                      </span>
                      <span>
                        DRIP boost vs price-only:{' '}
                        <span className="font-mono font-semibold text-[#0F5132] dark:text-emerald-400 tabular-nums">
                          +{formatINR(sipResult.dripBoost)}
                        </span>
                      </span>
                    </div>
                  )}
                </div>
              )}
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
                <p className="text-xs text-slate-500 dark:text-slate-400" lang={lang === 'kn' ? 'kn' : 'en'}>
                  {lang === 'kn'
                    ? 'ನಿಮ್ಮ ವಾರ್ಷಿಕ ವೇತನ ಅಥವಾ ಆದಾಯ ಹೆಚ್ಚಳಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಮಾಸಿಕ SIP ಮೊತ್ತವನ್ನು ಹೆಚ್ಚಿಸುವುದನ್ನು ಲೆಕ್ಕಹಾಕಿ.'
                    : 'Simulate raising your monthly mutual fund SIP each year as your salary or business income grows.'}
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
                  {lang === 'kn' ? 'ಶೇಕಡಾವಾರು (% / ವರ್ಷ)' : 'Percentage (% / yr)'}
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
                  {lang === 'kn' ? 'ನಿಗದಿತ ಮೊತ್ತ (₹ / ವರ್ಷ)' : 'Fixed Rupee (₹ / yr)'}
                </button>
              </div>

              <SliderField
                label={lang === 'kn' ? 'ಪ್ರಾರಂಭಿಕ ಮಾಸಿಕ SIP (₹)' : 'Starting Monthly SIP (₹)'}
                value={stepStartMonthly}
                min={500}
                max={100000}
                step={500}
                display={formatINR(stepStartMonthly)}
                onChange={setStepStartMonthly}
              />

              {stepMode === 'pct' ? (
                <div className="space-y-2">
                  <SliderField
                    label={lang === 'kn' ? 'ವಾರ್ಷಿಕ SIP ಹೆಚ್ಚಳ (%)' : 'Annual Step-Up (%)'}
                    value={stepAnnualPct}
                    min={0}
                    max={30}
                    step={1}
                    display={`${stepAnnualPct}% / yr`}
                    onChange={setStepAnnualPct}
                  />
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { pct: 5, label: '5% Conservative' },
                      { pct: 10, label: '10% Appraisal' },
                      { pct: 15, label: '15% High Growth' },
                    ].map((preset) => (
                      <button
                        key={preset.pct}
                        type="button"
                        onClick={() => setStepAnnualPct(preset.pct)}
                        className={`px-2.5 py-1 text-[11px] font-medium rounded-md border cursor-pointer transition-colors ${
                          stepAnnualPct === preset.pct
                            ? 'bg-[#0F5132] dark:bg-emerald-600 text-white border-[#0F5132] dark:border-emerald-500'
                            : 'bg-[#F2F7FD] dark:bg-[#17233A] text-slate-700 dark:text-slate-300 border-[#CFE0F0] dark:border-[#243552] hover:border-[#0F5132] dark:hover:border-emerald-500'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <SliderField
                  label={lang === 'kn' ? 'ವಾರ್ಷಿಕ ಹೆಚ್ಚಳ ಮೊತ್ತ (₹)' : 'Annual Step-Up Amount (₹)'}
                  value={stepAnnualAmount}
                  min={0}
                  max={25000}
                  step={500}
                  display={`+${formatINR(stepAnnualAmount)} / yr`}
                  onChange={setStepAnnualAmount}
                />
              )}

              <SliderField
                label={lang === 'kn' ? 'ಅವಧಿ (ವರ್ಷಗಳು)' : 'Duration (Years)'}
                value={stepYears}
                min={2}
                max={35}
                step={1}
                display={`${stepYears} yrs`}
                onChange={setStepYears}
              />
              <SliderField
                label={lang === 'kn' ? 'ಊಹಿಸಿದ ವಾರ್ಷಿಕ ಲಾಭ (%)' : 'Illustrative Annual Return (%)'}
                value={stepRate}
                min={1}
                max={20}
                step={0.5}
                display={`${stepRate.toFixed(1)}%`}
                onChange={setStepRate}
              />

              {/* Optional Income Raise Tracking */}
              <div className="p-3.5 rounded-lg bg-[#F2F7FD] dark:bg-[#17233A] border border-[#CFE0F0] dark:border-[#243552] space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <label
                      htmlFor="step-income-toggle"
                      className="text-xs font-semibold text-slate-900 dark:text-slate-100 cursor-pointer block"
                    >
                      {lang === 'kn' ? 'ಮಾಸಿಕ ಆದಾಯದೊಂದಿಗೆ ಹೋಲಿಸಿ' : 'Map to Annual Income Raise'}
                    </label>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {lang === 'kn'
                        ? 'ವೇತನ ಹೆಚ್ಚಳದ ಶೇಕಡಾವಾರು SIP ಪಾಲನ್ನು ನೋಡಿ'
                        : 'Track what % of your growing salary goes into SIP'}
                    </p>
                  </div>
                  <button
                    id="step-income-toggle"
                    type="button"
                    role="switch"
                    aria-checked={stepTrackIncome}
                    onClick={() => setStepTrackIncome((v) => !v)}
                    className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors cursor-pointer ${
                      stepTrackIncome
                        ? 'bg-sky-600 dark:bg-sky-500 border-sky-600 dark:border-sky-400'
                        : 'bg-slate-200 dark:bg-slate-700 border-slate-300 dark:border-slate-600'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        stepTrackIncome ? 'translate-x-5' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {stepTrackIncome && (
                  <div className="pt-2 border-t border-[#DCE9F5] dark:border-[#243552] space-y-3">
                    <SliderField
                      label={lang === 'kn' ? 'ಪ್ರಸ್ತುತ ಮಾಸಿಕ ಆದಾಯ (₹)' : 'Current Monthly Income (₹)'}
                      value={stepMonthlyIncome}
                      min={10000}
                      max={500000}
                      step={5000}
                      display={formatINR(stepMonthlyIncome)}
                      onChange={setStepMonthlyIncome}
                    />
                    <SliderField
                      label={lang === 'kn' ? 'ವಾರ್ಷಿಕ ಆದಾಯ ಹೆಚ್ಚಳ (%)' : 'Expected Annual Income Hike (%)'}
                      value={stepIncomeGrowthPct}
                      min={0}
                      max={25}
                      step={1}
                      display={`${stepIncomeGrowthPct}% / yr`}
                      onChange={setStepIncomeGrowthPct}
                    />
                    <div className="flex flex-wrap justify-between gap-2 text-[11px] text-slate-600 dark:text-slate-300 pt-1">
                      <span>
                        Yr 1 SIP share:{' '}
                        <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                          {stepMonthlyIncome > 0 ? ((stepStartMonthly / stepMonthlyIncome) * 100).toFixed(1) : '0.0'}%
                        </span>
                      </span>
                      <span>
                        Yr {stepYears} SIP share:{' '}
                        <span
                          className={`font-mono font-semibold tabular-nums ${
                            stepUpResult.finalSipSharePct > 60
                              ? 'text-amber-700 dark:text-amber-400'
                              : 'text-[#0F5132] dark:text-emerald-400'
                          }`}
                        >
                          {stepUpResult.finalSipSharePct.toFixed(1)}%
                        </span>
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <DripToggle
                id="stepup-drip-toggle"
                enabled={stepDrip}
                onToggle={() => setStepDrip((v) => !v)}
                divYield={stepDivYield}
                onChangeYield={setStepDivYield}
                lang={lang}
              />

              <InflationToggle
                id="stepup-inflation-toggle"
                enabled={stepAdjustInflation}
                onToggle={() => setStepAdjustInflation((v) => !v)}
                rate={stepInflationRate}
                onChangeRate={setStepInflationRate}
                lang={lang}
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
                <MetricBox
                  label={stepAdjustInflation ? 'Nominal Step-Up' : 'Step-Up Gain'}
                  value={formatINR(stepAdjustInflation ? stepUpResult.futureValue : stepUpResult.gains)}
                  tone={stepAdjustInflation ? 'neutral' : 'positive'}
                />
                <MetricBox
                  label={stepAdjustInflation ? "Today's Value (Real)" : 'Step-Up Value'}
                  value={formatINR(stepAdjustInflation ? stepUpResult.realFutureValue : stepUpResult.futureValue)}
                  strong
                />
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
                    {stepAdjustInflation && (
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-3 h-0.5 bg-[#D97706] inline-block" /> Real ₹ (After CPI)
                      </span>
                    )}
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
                  {stepAdjustInflation && (
                    <path d={stepRealValPath} fill="none" stroke="#D97706" strokeWidth="2.25" />
                  )}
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

                {(stepAdjustInflation || stepTrackIncome) && (
                  <div className="p-3.5 rounded-lg bg-[#F2F7FD] dark:bg-[#17233A] border border-[#CFE0F0] dark:border-[#243552] text-xs text-slate-600 dark:text-slate-300 space-y-1.5">
                    {stepAdjustInflation && (
                      <div className="flex flex-wrap justify-between gap-2">
                        <span>
                          Inflation erosion ({stepInflationRate.toFixed(1)}% CPI):{' '}
                          <span className="font-mono font-semibold text-amber-800 dark:text-amber-400 tabular-nums">
                            −{formatINR(stepUpResult.inflationErosion)}
                          </span>
                        </span>
                        <span>
                          Real annual return:{' '}
                          <span
                            className={`font-mono font-semibold tabular-nums ${
                              stepUpResult.realAnnualRatePct >= 0
                                ? 'text-[#0F5132] dark:text-emerald-400'
                                : 'text-[#991B1B] dark:text-rose-400'
                            }`}
                          >
                            {stepUpResult.realAnnualRatePct.toFixed(2)}%
                          </span>
                        </span>
                      </div>
                    )}
                    {stepTrackIncome && (
                      <div
                        className={`flex flex-wrap justify-between gap-2 ${
                          stepAdjustInflation ? 'pt-1.5 border-t border-[#DCE9F5] dark:border-[#243552]' : ''
                        }`}
                      >
                        <span>
                          Year {stepYears} Est. Monthly Income:{' '}
                          <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                            {formatINR(stepUpResult.finalMonthlyIncome)}
                          </span>
                        </span>
                        <span>
                          SIP Share:{' '}
                          <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                            {stepUpResult.finalSipSharePct.toFixed(1)}%
                          </span>
                          {stepUpResult.finalSipSharePct > 60 && (
                            <span className="ml-1.5 text-amber-700 dark:text-amber-400">
                              (exceeds typical savings ratio)
                            </span>
                          )}
                        </span>
                      </div>
                    )}
                  </div>
                )}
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
                  const cols = [
                    'Year',
                    ...(stepTrackIncome ? ['Est. Monthly Income (INR)', 'SIP % of Income'] : []),
                    'Monthly SIP (INR)',
                    'Annual Contribution (INR)',
                    'Cumulative Invested (INR)',
                    'Flat Value (INR)',
                    'Step-Up Value (INR)',
                    ...(stepAdjustInflation ? ['Real Step-Up Value (INR)'] : []),
                    'Extra Wealth (INR)',
                  ];
                  const lines = stepUpResult.rows.map((r) =>
                    [
                      r.year,
                      ...(stepTrackIncome
                        ? [Math.round(r.monthlyIncome), r.sipShareOfIncomePct.toFixed(1)]
                        : []),
                      Math.round(r.monthlySip),
                      Math.round(r.annualContribution),
                      Math.round(r.cumulativeInvested),
                      Math.round(r.flatValue),
                      Math.round(r.stepValue),
                      ...(stepAdjustInflation ? [Math.round(r.realStepValue)] : []),
                      Math.round(r.extraValue),
                    ].join(',')
                  );
                  const csv = '\uFEFF' + [cols.join(','), ...lines].join('\n');
                  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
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
                    {stepTrackIncome && <th className="px-4 py-2.5 text-right">Est. Income</th>}
                    <th className="px-4 py-2.5 text-right">Monthly SIP</th>
                    {stepTrackIncome && <th className="px-4 py-2.5 text-right">SIP %</th>}
                    <th className="px-4 py-2.5 text-right">Annual Outflow</th>
                    <th className="px-4 py-2.5 text-right">Total Invested</th>
                    <th className="px-4 py-2.5 text-right">Flat Value</th>
                    <th className="px-4 py-2.5 text-right">Step-Up Value</th>
                    {stepAdjustInflation && <th className="px-4 py-2.5 text-right">Real Value</th>}
                    <th className="px-4 py-2.5 text-right">Extra Wealth</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE9F5] dark:divide-[#1E2E47] font-mono tabular-nums">
                  {stepUpResult.rows.map((r) => (
                    <tr key={r.year} className="hover:bg-[#F2F7FD]/70 dark:hover:bg-[#17233A]/70">
                      <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300 font-sans">Year {r.year}</td>
                      {stepTrackIncome && (
                        <td className="px-4 py-2.5 text-right text-slate-600 dark:text-slate-300">
                          {formatINR(r.monthlyIncome)}
                        </td>
                      )}
                      <td className="px-4 py-2.5 text-right text-slate-900 dark:text-slate-100">
                        {formatINR(r.monthlySip)}
                      </td>
                      {stepTrackIncome && (
                        <td
                          className={`px-4 py-2.5 text-right ${
                            r.sipShareOfIncomePct > 60
                              ? 'text-amber-700 dark:text-amber-400 font-semibold'
                              : 'text-sky-700 dark:text-sky-400'
                          }`}
                        >
                          {r.sipShareOfIncomePct.toFixed(1)}%
                        </td>
                      )}
                      <td className="px-4 py-2.5 text-right text-slate-600 dark:text-slate-300">
                        {formatINR(r.annualContribution)}
                      </td>
                      <td className="px-4 py-2.5 text-right text-slate-600 dark:text-slate-300">
                        {formatINR(r.cumulativeInvested)}
                      </td>
                      <td className="px-4 py-2.5 text-right text-slate-600 dark:text-slate-300">
                        {formatINR(r.flatValue)}
                      </td>
                      <td className="px-4 py-2.5 text-right font-semibold text-slate-900 dark:text-slate-100">
                        {formatINR(r.stepValue)}
                      </td>
                      {stepAdjustInflation && (
                        <td className="px-4 py-2.5 text-right text-amber-800 dark:text-amber-400 font-medium">
                          {formatINR(r.realStepValue)}
                        </td>
                      )}
                      <td className="px-4 py-2.5 text-right text-[#0F5132] dark:text-emerald-400">
                        +{formatINR(r.extraValue)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 1c. SIP Goal Planner */}
      {active === 'goal' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 p-6 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl space-y-5">
            <div className="space-y-1">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                <BilingualText
                  text={{ en: 'SIP Goal Planner', kn: 'SIP ಗುರಿ ಯೋಜನೆ' }}
                  layout="inline"
                  as="span"
                  knClassName="text-sm text-slate-500 dark:text-slate-400 font-normal"
                />
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400" lang={lang === 'kn' ? 'kn' : 'en'}>
                {lang === 'kn'
                  ? 'ನಿಮ್ಮ ಗುರಿ ಮೊತ್ತವನ್ನು ತಲುಪಲು ಪ್ರತಿ ತಿಂಗಳು ಎಷ್ಟು SIP ಅಗತ್ಯವಿದೆ ಎಂದು ಲೆಕ್ಕಹಾಕಿ.'
                  : 'Find the monthly SIP required to reach a target rupee corpus for home, education, or retirement.'}
              </p>
            </div>

            <div className="space-y-2">
              <NumberField
                label={lang === 'kn' ? 'ಗುರಿ ಮೊತ್ತ (₹)' : 'Target Corpus (₹)'}
                value={goalTarget}
                step={50000}
                onChange={(n) => setGoalTarget(Math.max(10000, n))}
              />
              <input
                type="range"
                aria-label="Target corpus slider"
                min={500000}
                max={50000000}
                step={500000}
                value={Math.min(50000000, Math.max(500000, goalTarget))}
                onChange={(e) => setGoalTarget(Number(e.target.value))}
                className="w-full accent-[#0F5132] dark:accent-emerald-500 cursor-pointer"
              />
              <div className="flex flex-wrap gap-1.5">
                {[
                  { val: 1000000, label: '₹10 L' },
                  { val: 2500000, label: '₹25 L' },
                  { val: 5000000, label: '₹50 L' },
                  { val: 10000000, label: '₹1 Cr' },
                  { val: 25000000, label: '₹2.5 Cr' },
                ].map((preset) => (
                  <button
                    key={preset.val}
                    type="button"
                    onClick={() => setGoalTarget(preset.val)}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded-md border cursor-pointer transition-colors ${
                      goalTarget === preset.val
                        ? 'bg-[#0F5132] dark:bg-emerald-600 text-white border-[#0F5132] dark:border-emerald-500'
                        : 'bg-[#F2F7FD] dark:bg-[#17233A] text-slate-700 dark:text-slate-300 border-[#CFE0F0] dark:border-[#243552] hover:border-[#0F5132] dark:hover:border-emerald-500'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <SliderField
              label={lang === 'kn' ? 'ಗುರಿ ಅವಧಿ (ವರ್ಷಗಳು)' : 'Years to Goal'}
              value={goalYears}
              min={1}
              max={35}
              step={1}
              display={`${goalYears} yrs`}
              onChange={setGoalYears}
            />
            <SliderField
              label={lang === 'kn' ? 'ಊಹಿಸಿದ ವಾರ್ಷಿಕ ಲಾಭ (%)' : 'Expected Annual Return (%)'}
              value={goalRate}
              min={1}
              max={20}
              step={0.5}
              display={`${goalRate.toFixed(1)}%`}
              onChange={setGoalRate}
            />
            <SliderField
              label={lang === 'kn' ? 'ವಾರ್ಷಿಕ SIP ಹೆಚ್ಚಳ (%)' : 'Optional Annual SIP Step-Up (%)'}
              value={goalStepUpPct}
              min={0}
              max={20}
              step={1}
              display={goalStepUpPct === 0 ? '0% (Flat)' : `${goalStepUpPct}% / yr`}
              onChange={setGoalStepUpPct}
            />
            <NumberField
              label={lang === 'kn' ? 'ಈಗಾಗಲೇ ಇರುವ ಉಳಿತಾಯ (₹, ಐಚ್ಛಿಕ)' : 'Existing Saved Corpus (₹, optional)'}
              value={goalExisting}
              step={10000}
              onChange={setGoalExisting}
            />

            <InflationToggle
              id="goal-inflation-toggle"
              enabled={goalAdjustInflation}
              onToggle={() => setGoalAdjustInflation((v) => !v)}
              rate={goalInflationRate}
              onChangeRate={setGoalInflationRate}
              lang={lang}
            />

            <div className="pt-2 border-t border-[#DCE9F5] dark:border-[#1E2E47]">
              <button
                type="button"
                onClick={() => {
                  const rounded = Math.max(500, Math.min(100000, Math.round(goalResult.requiredMonthlySip / 500) * 500));
                  setSipMonthly(rounded);
                  setSipYears(goalYears);
                  setSipRate(goalRate);
                  setSipStepUpPct(goalStepUpPct);
                  setActive('sip');
                }}
                className="text-xs font-medium text-[#0F5132] dark:text-emerald-400 hover:underline cursor-pointer"
              >
                {lang === 'kn' ? 'ಈ ಯೋಜನೆಯನ್ನು SIP ಲೆಕ್ಕಾಚಾರಕ್ಕೆ ಕಳುಹಿಸಿ →' : 'Send this plan to SIP Calculator →'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-4 border-b border-[#DCE9F5] dark:border-[#1E2E47]">
              <MetricBox
                label={goalStepUpPct > 0 ? 'Starting Monthly SIP' : 'Required Monthly SIP'}
                value={goalResult.goalAlreadyMet ? '₹0' : formatINR(Math.ceil(goalResult.requiredMonthlySip))}
                tone="positive"
                strong
              />
              <MetricBox label="Total Invested" value={formatINR(goalResult.totalInvested)} />
              <MetricBox label="Illustrative Gains" value={formatINR(goalResult.estReturns)} tone="positive" />
              <MetricBox
                label={goalAdjustInflation ? 'Inflation-Adj. Target' : 'Target Corpus'}
                value={formatINR(goalResult.futureTarget)}
              />
            </div>

            {goalResult.goalAlreadyMet && (
              <div className="p-3.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-[#0F5132] dark:text-emerald-300">
                Your existing savings of {formatINR(goalExisting)} compounding at {goalRate.toFixed(1)}% already grow to{' '}
                <span className="font-mono font-semibold tabular-nums">{formatINR(goalResult.existingFuture)}</span>, exceeding your target of{' '}
                <span className="font-mono font-semibold tabular-nums">{formatINR(goalResult.futureTarget)}</span>.
              </div>
            )}

            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span>Path to Goal Corpus (Illustrative)</span>
                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-0.5 bg-[#10B981] inline-block" /> Projected Corpus
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-0.5 bg-slate-400 inline-block" /> Invested
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-0.5 bg-[#D97706] inline-block" /> Target Line
                  </span>
                </div>
              </div>
              <svg
                viewBox={`0 0 ${chartW} ${chartH}`}
                className="w-full h-auto bg-[#F2F7FD] dark:bg-[#0E1729] border border-[#DCE9F5] dark:border-[#243552] rounded-lg"
                role="img"
                aria-label="Illustrative path to SIP target corpus chart"
              >
                {[0.25, 0.5, 0.75, 1].map((g) => (
                  <line
                    key={g}
                    x1={padL}
                    x2={chartW - padR}
                    y1={toGoalY(maxGoalChartVal * g)}
                    y2={toGoalY(maxGoalChartVal * g)}
                    stroke="currentColor"
                    className="text-slate-300 dark:text-slate-700"
                    strokeDasharray="3 3"
                  />
                ))}
                <line
                  x1={padL}
                  x2={chartW - padR}
                  y1={toGoalY(goalResult.futureTarget)}
                  y2={toGoalY(goalResult.futureTarget)}
                  stroke="#D97706"
                  strokeWidth="1.75"
                  strokeDasharray="5 4"
                />
                <path d={goalInvPath} fill="none" stroke="#94A3B8" strokeWidth="2" />
                <path d={goalCorpusPath} fill="none" stroke="#10B981" strokeWidth="2.5" />
                <text x={padL} y={chartH - 7} fontSize="10" fill="#64748B" fontFamily="var(--font-mono)">Yr 1</text>
                <text x={chartW - padR} y={chartH - 7} textAnchor="end" fontSize="10" fill="#64748B" fontFamily="var(--font-mono)">Yr {goalYears}</text>
              </svg>
            </div>

            <div className="p-4 rounded-lg bg-[#F2F7FD] dark:bg-[#17233A] border border-[#CFE0F0] dark:border-[#243552] text-xs text-slate-600 dark:text-slate-300 space-y-1.5">
              <div className="flex flex-wrap justify-between gap-2">
                <span>
                  {goalAdjustInflation ? "Today's goal value:" : 'Target corpus:'}{' '}
                  <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                    {formatINR(goalTarget)}
                  </span>
                  {goalAdjustInflation && (
                    <span className="ml-1.5 text-amber-800 dark:text-amber-400">
                      → {formatINR(goalResult.futureTarget)} in {goalYears} yrs at {goalInflationRate.toFixed(1)}% CPI
                    </span>
                  )}
                </span>
                {goalStepUpPct > 0 && !goalResult.goalAlreadyMet && (
                  <span>
                    Year {goalYears} SIP:{' '}
                    <span className="font-mono font-semibold text-[#0F5132] dark:text-emerald-400 tabular-nums">
                      {formatINR(Math.ceil(goalResult.finalMonthlySip))}/mo
                    </span>
                  </span>
                )}
              </div>
              {goalExisting > 0 && (
                <div className="pt-1.5 border-t border-[#DCE9F5] dark:border-[#243552]">
                  Your existing {formatINR(goalExisting)} covers{' '}
                  <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                    {formatINR(goalResult.existingFuture)}
                  </span>{' '}
                  of the goal; remaining corpus via SIP:{' '}
                  <span className="font-mono font-semibold text-[#0F5132] dark:text-emerald-400 tabular-nums">
                    {formatINR(goalResult.remainingTarget)}
                  </span>
                </div>
              )}
              <div className="text-[11px] text-slate-500 dark:text-slate-400 pt-1">
                Educational planning estimate only—actual equity returns, taxes, and inflation vary year to year.
              </div>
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

            <DripToggle
              id="comp-drip-toggle"
              enabled={compDrip}
              onToggle={() => setCompDrip((v) => !v)}
              divYield={compDivYield}
              onChangeYield={setCompDivYield}
              lang={lang}
            />
          </div>
          <div className="lg:col-span-7 p-6 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl space-y-6 flex flex-col justify-center">
            <div className={`grid gap-4 ${compDrip ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'}`}>
              <MetricBox label="Principal" value={formatINR(compPrincipal)} />
              <MetricBox label="Price Growth" value={formatINR(compResult.priceGrowth)} tone="positive" />
              {compDrip && (
                <MetricBox label="DRIP Boost" value={`+${formatINR(compResult.dripBoost)}`} tone="positive" />
              )}
              <MetricBox label={compDrip ? 'Ending Value (DRIP)' : 'Ending Value'} value={formatINR(compResult.finalVal)} strong />
            </div>
            <div className="space-y-2">
              <div className="h-6 rounded-md overflow-hidden flex bg-[#DCE9F5] dark:bg-[#17233A] border border-[#CFE0F0] dark:border-[#243552]">
                <div
                  className="bg-slate-400 dark:bg-slate-500 h-full transition-all duration-200"
                  style={{ width: `${(compPrincipal / compResult.finalVal) * 100}%` }}
                  title="Principal"
                />
                <div
                  className="bg-[#0F5132] dark:bg-emerald-500 h-full transition-all duration-200"
                  style={{ width: `${(compResult.priceGrowth / compResult.finalVal) * 100}%` }}
                  title="Price growth"
                />
                {compDrip && (
                  <div
                    className="bg-sky-500 dark:bg-sky-400 h-full transition-all duration-200"
                    style={{ width: `${(compResult.dripBoost / compResult.finalVal) * 100}%` }}
                    title="Dividend reinvestment boost"
                  />
                )}
              </div>
              <div className="flex flex-wrap justify-between gap-2 text-xs text-slate-600 dark:text-slate-300 font-mono tabular-nums">
                <span>Principal: {((compPrincipal / compResult.finalVal) * 100).toFixed(1)}%</span>
                <span>Growth: {((compResult.priceGrowth / compResult.finalVal) * 100).toFixed(1)}%</span>
                {compDrip && (
                  <span className="text-sky-700 dark:text-sky-400">
                    DRIP: {((compResult.dripBoost / compResult.finalVal) * 100).toFixed(1)}%
                  </span>
                )}
              </div>
            </div>
            {compDrip && (
              <div className="p-3.5 rounded-lg bg-[#F2F7FD] dark:bg-[#17233A] border border-[#CFE0F0] dark:border-[#243552] text-xs text-slate-600 dark:text-slate-300 space-y-1">
                <div>
                  Effective annual total return (price + reinvested yield):{' '}
                  <span className="font-mono font-semibold text-[#0F5132] dark:text-emerald-400">
                    {(compRate + compDivYield).toFixed(2)}%
                  </span>
                </div>
                <div>
                  Dividends taken as cash would total{' '}
                  <span className="font-mono font-medium text-slate-900 dark:text-slate-100 tabular-nums">
                    {formatINR(compResult.divPaidOut)}
                  </span>
                  ; reinvesting them adds{' '}
                  <span className="font-mono font-medium text-[#0F5132] dark:text-emerald-400 tabular-nums">
                    +{formatINR(compResult.compoundingOnDividends)}
                  </span>{' '}
                  in extra compounding-on-dividends (pre-tax, illustrative).
                </div>
              </div>
            )}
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

const DripToggle: React.FC<{
  id: string;
  enabled: boolean;
  onToggle: () => void;
  divYield: number;
  onChangeYield: (n: number) => void;
  lang: 'en' | 'kn' | 'both';
}> = ({ id, enabled, onToggle, divYield, onChangeYield, lang }) => (
  <div className="p-3.5 rounded-lg bg-[#F2F7FD] dark:bg-[#17233A] border border-[#CFE0F0] dark:border-[#243552] space-y-3">
    <div className="flex items-center justify-between gap-3">
      <div className="min-w-0">
        <label htmlFor={id} className="text-xs font-semibold text-slate-900 dark:text-slate-100 cursor-pointer block">
          {lang === 'kn' ? 'ಲಾಭಾಂಶ ಮರು-ಹೂಡಿಕೆ (DRIP)' : 'Reinvest Dividends (DRIP)'}
        </label>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          {lang === 'kn'
            ? 'ಬಂದ ಲಾಭಾಂಶವನ್ನು ಮತ್ತೆ ಷೇರುಗಳಲ್ಲಿ ಹೂಡಿಕೆ ಮಾಡಿ'
            : 'Assume annual dividend yield compounds back into the corpus'}
        </p>
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={enabled}
        onClick={onToggle}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors cursor-pointer ${
          enabled
            ? 'bg-[#0F5132] dark:bg-emerald-600 border-[#0F5132] dark:border-emerald-500'
            : 'bg-slate-200 dark:bg-slate-700 border-slate-300 dark:border-slate-600'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
            enabled ? 'translate-x-5' : 'translate-x-1'
          }`}
        />
      </button>
    </div>

    {enabled && (
      <div className="pt-2 border-t border-[#DCE9F5] dark:border-[#243552]">
        <SliderField
          label="Illustrative Dividend Yield (% / yr)"
          value={divYield}
          min={0.5}
          max={6}
          step={0.25}
          display={`${divYield.toFixed(2)}%`}
          onChange={onChangeYield}
        />
      </div>
    )}
  </div>
);

const InflationToggle: React.FC<{
  id: string;
  enabled: boolean;
  onToggle: () => void;
  rate: number;
  onChangeRate: (n: number) => void;
  lang: 'en' | 'kn' | 'both';
}> = ({ id, enabled, onToggle, rate, onChangeRate, lang }) => (
  <div className="p-3.5 rounded-lg bg-[#F2F7FD] dark:bg-[#17233A] border border-[#CFE0F0] dark:border-[#243552] space-y-3">
    <div className="flex items-center justify-between gap-3">
      <div className="min-w-0">
        <label htmlFor={id} className="text-xs font-semibold text-slate-900 dark:text-slate-100 cursor-pointer block">
          {lang === 'kn' ? 'ಹಣದುಬ್ಬರ ಹೊಂದಾಣಿಕೆ (CPI)' : 'Adjust for Inflation (India CPI)'}
        </label>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          {lang === 'kn'
            ? 'ಇಂದಿನ ಖರೀದಿ ಶಕ್ತಿಯಲ್ಲಿ ನೈಜ ಮೌಲ್ಯವನ್ನು ತೋರಿಸುತ್ತದೆ'
            : "Show real return & purchasing power in today's rupees"}
        </p>
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={enabled}
        onClick={onToggle}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors cursor-pointer ${
          enabled
            ? 'bg-amber-600 dark:bg-amber-500 border-amber-600 dark:border-amber-400'
            : 'bg-slate-200 dark:bg-slate-700 border-slate-300 dark:border-slate-600'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
            enabled ? 'translate-x-5' : 'translate-x-1'
          }`}
        />
      </button>
    </div>

    {enabled && (
      <div className="pt-2 border-t border-[#DCE9F5] dark:border-[#243552]">
        <SliderField
          label="Illustrative Indian CPI Inflation (% / yr)"
          value={rate}
          min={2}
          max={10}
          step={0.5}
          display={`${rate.toFixed(1)}%`}
          onChange={onChangeRate}
        />
      </div>
    )}
  </div>
);


