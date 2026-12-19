import React, { useMemo, useState } from 'react';
import { ExternalLink, RotateCcw } from 'lucide-react';
import {
  MARKET_INDICES,
  MARKET_INDICES_INTRO,
  INDEX_ILLUSTRATIVE_EXAMPLE,
} from '../data/indicesData';
import { BilingualText } from './BilingualText';
import { useLanguage } from '../utils/i18n';

const BASE_A_MCAP = 1200; // ₹ Cr (illustrative)
const BASE_B_MCAP = 800; // ₹ Cr (illustrative)
const BASE_CAP = 1000; // ₹ Cr divisor baseline (illustrative)

interface MarketIndicesSectionProps {
  standalone?: boolean;
}

export const MarketIndicesSection: React.FC<MarketIndicesSectionProps> = ({ standalone = false }) => {
  const { lang } = useLanguage();
  const [activeId, setActiveId] = useState<'nifty50' | 'sensex' | 'banknifty'>('nifty50');
  const [floatA, setFloatA] = useState<number>(60);
  const [floatB, setFloatB] = useState<number>(50);
  const [priceMoveA, setPriceMoveA] = useState<number>(0);

  const active = MARKET_INDICES.find((i) => i.id === activeId) || MARKET_INDICES[0];

  const simCalc = useMemo(() => {
    const fullCapA = BASE_A_MCAP * (1 + priceMoveA / 100);
    const ffA = (fullCapA * floatA) / 100;
    const ffB = (BASE_B_MCAP * floatB) / 100;
    const totalFF = ffA + ffB;
    const indexValue = (totalFF / BASE_CAP) * 1000;
    const weightA = totalFF > 0 ? (ffA / totalFF) * 100 : 0;
    const weightB = totalFF > 0 ? (ffB / totalFF) * 100 : 0;
    return { fullCapA, ffA, ffB, totalFF, indexValue, weightA, weightB };
  }, [floatA, floatB, priceMoveA]);

  const resetSandbox = () => {
    setFloatA(60);
    setFloatB(50);
    setPriceMoveA(0);
  };

  return (
    <section
      id="market-indices-section"
      className={`space-y-6 ${standalone ? 'pt-2' : 'pt-6 border-t border-[#CFE0F0] dark:border-[#243552]'} scroll-mt-20`}
      aria-labelledby="market-indices-heading"
    >
      <div className="space-y-2">
        <div className="text-xs font-medium text-[#0F5132] dark:text-emerald-400">
          {lang === 'kn' ? 'ಸೂಚ್ಯಂಕಗಳು ಮತ್ತು ಲೆಕ್ಕಾಚಾರ ವಿಧಾನ' : 'Benchmarks & Methodology · ಸೂಚ್ಯಂಕಗಳ ಪರಿಚಯ'}
        </div>
        {standalone ? (
          <h1
            id="market-indices-heading"
            style={{ fontFamily: 'var(--font-display)' }}
            className="text-3xl sm:text-4xl font-semibold text-slate-900 dark:text-slate-100"
          >
            <BilingualText
              text={MARKET_INDICES_INTRO.title}
              layout="stack"
              as="span"
              knClassName="text-xl text-slate-600 dark:text-slate-400 font-medium"
            />
          </h1>
        ) : (
          <h2
            id="market-indices-heading"
            style={{ fontFamily: 'var(--font-display)' }}
            className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-100"
          >
            <BilingualText
              text={MARKET_INDICES_INTRO.title}
              layout="stack"
              as="span"
              knClassName="text-lg text-slate-600 dark:text-slate-400 font-medium"
            />
          </h2>
        )}
        <BilingualText
          text={MARKET_INDICES_INTRO.subtitle}
          className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl"
          knClassName="text-xs text-slate-500 dark:text-slate-400"
        />
      </div>

      {/* Formula Highlight */}
      <div className="p-5 rounded-xl bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] space-y-2">
        <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
          <BilingualText
            text={MARKET_INDICES_INTRO.formulaHeading}
            layout="inline"
            as="span"
            knClassName="text-slate-500 dark:text-slate-400 font-normal"
          />
        </div>
        <div className="font-mono text-xs sm:text-sm font-medium text-[#0F5132] dark:text-emerald-300 bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/60 rounded-lg px-4 py-3 overflow-x-auto">
          {MARKET_INDICES_INTRO.formulaText}
        </div>
        <BilingualText
          text={MARKET_INDICES_INTRO.formulaNote}
          className="text-xs text-slate-600 dark:text-slate-300"
          knClassName="text-xs text-slate-500 dark:text-slate-400"
        />
      </div>

      {/* Side-by-Side Comparison Matrix */}
      <div className="bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#F2F7FD] dark:bg-[#17233A] border-b border-[#CFE0F0] dark:border-[#243552] text-slate-700 dark:text-slate-200 font-semibold">
                <th className="px-4 py-3">{lang === 'kn' ? 'ಸೂಚ್ಯಂಕ' : 'Index'}</th>
                <th className="px-4 py-3">{lang === 'kn' ? 'ವಿನಿಮಯ ಕೇಂದ್ರ' : 'Exchange'}</th>
                <th className="px-4 py-3 text-right">{lang === 'kn' ? 'ಷೇರುಗಳು' : 'Stocks'}</th>
                <th className="px-4 py-3">{lang === 'kn' ? 'ಮೂಲ ದಿನಾಂಕ' : 'Base Date'}</th>
                <th className="px-4 py-3 text-right">{lang === 'kn' ? 'ಮೂಲ ಮೌಲ್ಯ' : 'Base Value'}</th>
                <th className="px-4 py-3">{lang === 'kn' ? 'ಪರಿಷ್ಕರಣೆ' : 'Review'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE9F5] dark:divide-[#1E2E47]">
              {MARKET_INDICES.map((idx) => (
                <tr
                  key={idx.id}
                  onClick={() => setActiveId(idx.id)}
                  className={`cursor-pointer transition-colors ${
                    idx.id === activeId
                      ? 'bg-emerald-50/80 dark:bg-emerald-950/35'
                      : 'hover:bg-[#F2F7FD]/80 dark:hover:bg-[#17233A]/70'
                  }`}
                >
                  <td className="px-4 py-3 font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap">
                    <span lang="en">{idx.name.en}</span>
                    {lang !== 'en' && (
                      <span lang="kn" className="ml-1.5 text-slate-500 dark:text-slate-400 font-normal leading-[1.8]">
                        · {idx.name.kn}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300 whitespace-nowrap">{idx.exchange}</td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-slate-900 dark:text-slate-100">{idx.constituents}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300 whitespace-nowrap">{idx.baseYear}</td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-slate-900 dark:text-slate-100">{idx.baseValue}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {lang === 'kn' ? idx.rebalanceNote.kn : idx.rebalanceNote.en}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Interactive Detailed Explorer */}
      <div className="space-y-4">
        <div className="inline-flex flex-wrap gap-1 p-1 bg-[#DCE9F5] dark:bg-[#17233A] border border-[#CFE0F0] dark:border-[#243552] rounded-lg">
          {MARKET_INDICES.map((idx) => (
            <button
              key={idx.id}
              type="button"
              onClick={() => setActiveId(idx.id)}
              lang={lang === 'kn' ? 'kn' : 'en'}
              className={`px-4 py-2 text-xs font-medium rounded-md cursor-pointer transition-colors whitespace-nowrap ${
                activeId === idx.id
                  ? 'bg-white dark:bg-[#0B1220] text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {lang === 'kn' ? idx.name.kn : idx.name.en}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Active Index Detail: History, Milestones, Methodology, Takeaway */}
          <div className="lg:col-span-7 p-6 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#DCE9F5] dark:border-[#1E2E47] pb-3">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                <BilingualText
                  text={active.name}
                  layout="inline"
                  as="span"
                  knClassName="text-base text-slate-500 dark:text-slate-400 font-normal"
                />
              </h3>
              <a
                href={active.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#0F5132] dark:text-emerald-400 hover:underline"
              >
                <span>{active.officialLabel}</span>
                <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
              </a>
            </div>

            {/* Key Facts Row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-[#F2F7FD] dark:bg-[#17233A] border border-[#DCE9F5] dark:border-[#243552]">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {lang === 'kn' ? 'ಮೂಲ ದಿನಾಂಕ' : 'Base Date'}
                </div>
                <div className="mt-0.5 font-semibold text-slate-900 dark:text-slate-100">{active.baseYear}</div>
              </div>
              <div className="p-3 rounded-lg bg-[#F2F7FD] dark:bg-[#17233A] border border-[#DCE9F5] dark:border-[#243552]">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {lang === 'kn' ? 'ಮೂಲ ಮೌಲ್ಯ' : 'Base Value'}
                </div>
                <div className="mt-0.5 font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">{active.baseValue}</div>
              </div>
              <div className="col-span-2 sm:col-span-1 p-3 rounded-lg bg-[#F2F7FD] dark:bg-[#17233A] border border-[#DCE9F5] dark:border-[#243552]">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {lang === 'kn' ? 'ಘಟಕ ಕಂಪನಿಗಳು' : 'Constituents'}
                </div>
                <div className="mt-0.5 font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                  {active.constituents} {lang === 'kn' ? 'ಷೇರುಗಳು' : 'stocks'}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                <BilingualText
                  text={{ en: 'History & Background', kn: 'ಇತಿಹಾಸ ಮತ್ತು ಹಿನ್ನೆಲೆ' }}
                  layout="inline"
                  as="span"
                  knClassName="text-slate-500 dark:text-slate-400 font-normal"
                />
              </div>
              <BilingualText
                text={active.history}
                className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                knClassName="text-xs text-slate-600 dark:text-slate-400"
              />
            </div>

            {/* Historical Milestone Timeline */}
            <div className="space-y-2.5 pt-2 border-t border-[#DCE9F5] dark:border-[#1E2E47]">
              <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                <BilingualText
                  text={{ en: 'Key Milestones', kn: 'ಪ್ರಮುಖ ಮೈಲಿಗಲ್ಲುಗಳು' }}
                  layout="inline"
                  as="span"
                  knClassName="text-slate-500 dark:text-slate-400 font-normal"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {active.milestones.map((m) => (
                  <div
                    key={m.year}
                    className="p-3 rounded-lg bg-[#EBF4FC]/60 dark:bg-[#0B1220]/70 border border-[#CFE0F0] dark:border-[#243552] space-y-1"
                  >
                    <div className="font-mono text-xs font-semibold text-[#0F5132] dark:text-emerald-400">
                      {m.year}
                    </div>
                    <BilingualText
                      text={m.event}
                      className="text-xs text-slate-700 dark:text-slate-300"
                      knClassName="text-[11px] text-slate-500 dark:text-slate-400"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-[#DCE9F5] dark:border-[#1E2E47]">
              <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                <BilingualText
                  text={{ en: 'How It Is Calculated', kn: 'ಲೆಕ್ಕಾಚಾರದ ಹಂತಗಳು' }}
                  layout="inline"
                  as="span"
                  knClassName="text-slate-500 dark:text-slate-400 font-normal"
                />
              </div>
              <BilingualText
                text={active.methodology}
                className="text-xs text-slate-600 dark:text-slate-400"
                knClassName="text-[11px] text-slate-500 dark:text-slate-400"
              />
              <ol className="space-y-2 pt-1">
                {active.calculationSteps.map((step, i) => (
                  <li key={i} className="flex gap-3 items-start text-sm">
                    <span className="font-mono text-xs font-semibold text-[#0F5132] dark:text-emerald-400 pt-0.5 tabular-nums shrink-0">
                      0{i + 1}.
                    </span>
                    <BilingualText
                      text={step}
                      className="text-xs sm:text-sm text-slate-700 dark:text-slate-300"
                      knClassName="text-xs text-slate-600 dark:text-slate-400"
                    />
                  </li>
                ))}
              </ol>
            </div>

            <div className="p-4 rounded-lg bg-emerald-50/70 dark:bg-emerald-950/35 border border-emerald-200/80 dark:border-emerald-800/60 space-y-1">
              <div className="text-[11px] font-semibold text-[#0F5132] dark:text-emerald-300">
                {lang === 'kn' ? 'ಹೂಡಿಕೆದಾರರ ಪ್ರಮುಖ ಅಂಶ' : 'Investor Takeaway'}
              </div>
              <BilingualText
                text={active.keyTakeaway}
                className="text-xs text-slate-800 dark:text-slate-200"
                knClassName="text-xs text-slate-600 dark:text-slate-300"
              />
            </div>
          </div>

          {/* Interactive Free-Float Calculation Playground */}
          <div className="lg:col-span-5 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl overflow-hidden h-fit">
            <div className="px-5 py-3.5 bg-[#F2F7FD] dark:bg-[#17233A] border-b border-[#CFE0F0] dark:border-[#243552] flex items-start justify-between gap-2">
              <div className="space-y-0.5">
                <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {lang === 'kn' ? 'ಸಂವಾದಾತ್ಮಕ ಫ್ರೀ-ಫ್ಲೋಟ್ ಉದಾಹರಣೆ' : 'Interactive Free-Float Example'}
                </div>
                <BilingualText
                  text={INDEX_ILLUSTRATIVE_EXAMPLE.caption}
                  className="text-[11px] text-slate-500 dark:text-slate-400"
                />
              </div>
              <button
                type="button"
                onClick={resetSandbox}
                title="Reset illustrative sliders"
                className="p-1.5 rounded-md text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-[#DCE9F5] dark:hover:bg-[#243552] cursor-pointer shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Sliders */}
            <div className="p-4 space-y-4 border-b border-[#DCE9F5] dark:border-[#1E2E47] text-xs">
              <div className="space-y-1">
                <div className="flex justify-between">
                  <label htmlFor="ff-a" className="text-slate-700 dark:text-slate-300 font-medium">
                    {lang === 'kn' ? 'ಬ್ಯಾಂಕ್ A ಫ್ರೀ-ಫ್ಲೋಟ್ %' : 'Bank A Free-Float %'}
                  </label>
                  <span className="font-mono tabular-nums text-[#0F5132] dark:text-emerald-400 font-semibold">{floatA}%</span>
                </div>
                <input
                  id="ff-a"
                  type="range"
                  min={20}
                  max={90}
                  step={5}
                  value={floatA}
                  onChange={(e) => setFloatA(Number(e.target.value))}
                  className="w-full accent-[#0F5132] dark:accent-emerald-500 cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between">
                  <label htmlFor="ff-b" className="text-slate-700 dark:text-slate-300 font-medium">
                    {lang === 'kn' ? 'ಬ್ಯಾಂಕ್ B ಫ್ರೀ-ಫ್ಲೋಟ್ %' : 'Bank B Free-Float %'}
                  </label>
                  <span className="font-mono tabular-nums text-sky-700 dark:text-sky-400 font-semibold">{floatB}%</span>
                </div>
                <input
                  id="ff-b"
                  type="range"
                  min={20}
                  max={90}
                  step={5}
                  value={floatB}
                  onChange={(e) => setFloatB(Number(e.target.value))}
                  className="w-full accent-sky-600 dark:accent-sky-400 cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between">
                  <label htmlFor="pm-a" className="text-slate-700 dark:text-slate-300 font-medium">
                    {lang === 'kn' ? 'ಬ್ಯಾಂಕ್ A ಬೆಲೆ ಬದಲಾವಣೆ' : 'Bank A Price Change'}
                  </label>
                  <span
                    className={`font-mono tabular-nums font-semibold ${
                      priceMoveA >= 0 ? 'text-[#0F5132] dark:text-emerald-400' : 'text-[#991B1B] dark:text-rose-400'
                    }`}
                  >
                    {priceMoveA >= 0 ? '+' : ''}
                    {priceMoveA}%
                  </span>
                </div>
                <input
                  id="pm-a"
                  type="range"
                  min={-25}
                  max={25}
                  step={5}
                  value={priceMoveA}
                  onChange={(e) => setPriceMoveA(Number(e.target.value))}
                  className="w-full accent-[#0F5132] dark:accent-emerald-500 cursor-pointer"
                />
              </div>
            </div>

            {/* Dynamic Weight Bar */}
            <div className="px-4 pt-3 pb-2 space-y-1.5">
              <div className="flex justify-between text-[11px] font-mono tabular-nums text-slate-600 dark:text-slate-300">
                <span>Bank A: {simCalc.weightA.toFixed(1)}%</span>
                <span>Bank B: {simCalc.weightB.toFixed(1)}%</span>
              </div>
              <div className="h-2.5 w-full rounded-full overflow-hidden flex bg-[#DCE9F5] dark:bg-[#17233A]">
                <div
                  className="h-full bg-[#0F5132] dark:bg-emerald-500 transition-all duration-200"
                  style={{ width: `${simCalc.weightA}%` }}
                />
                <div
                  className="h-full bg-sky-500 dark:bg-sky-400 transition-all duration-200"
                  style={{ width: `${simCalc.weightB}%` }}
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#CFE0F0] dark:border-[#243552] text-slate-600 dark:text-slate-300">
                    <th className="px-4 py-2.5">{lang === 'kn' ? 'ಕಂಪನಿ' : 'Company'}</th>
                    <th className="px-4 py-2.5 text-right">{lang === 'kn' ? 'ಪೂರ್ಣ ಮೌಲ್ಯ' : 'Full Cap'}</th>
                    <th className="px-4 py-2.5 text-right">{lang === 'kn' ? 'ಫ್ಲೋಟ್' : 'Float'}</th>
                    <th className="px-4 py-2.5 text-right">{lang === 'kn' ? 'FF ಮೌಲ್ಯ' : 'FF Cap'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE9F5] dark:divide-[#1E2E47]">
                  <tr>
                    <td className="px-4 py-2.5 text-slate-800 dark:text-slate-200 font-medium">
                      {lang === 'kn' ? INDEX_ILLUSTRATIVE_EXAMPLE.rows[0].name.kn : INDEX_ILLUSTRATIVE_EXAMPLE.rows[0].name.en}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-600 dark:text-slate-300">
                      ₹{simCalc.fullCapA.toFixed(0)} Cr
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-600 dark:text-slate-300">
                      {floatA}%
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                      ₹{simCalc.ffA.toFixed(0)} Cr
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 text-slate-800 dark:text-slate-200 font-medium">
                      {lang === 'kn' ? INDEX_ILLUSTRATIVE_EXAMPLE.rows[1].name.kn : INDEX_ILLUSTRATIVE_EXAMPLE.rows[1].name.en}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-600 dark:text-slate-300">
                      ₹{BASE_B_MCAP} Cr
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-600 dark:text-slate-300">
                      {floatB}%
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                      ₹{simCalc.ffB.toFixed(0)} Cr
                    </td>
                  </tr>
                  <tr className="bg-[#F2F7FD] dark:bg-[#17233A] font-semibold">
                    <td className="px-4 py-2.5 text-slate-900 dark:text-slate-100" colSpan={3}>
                      {lang === 'kn' ? 'ಒಟ್ಟು ಫ್ರೀ-ಫ್ಲೋಟ್ ಮೌಲ್ಯ' : 'Total Free-Float Cap'}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono tabular-nums text-[#0F5132] dark:text-emerald-400">
                      ₹{simCalc.totalFF.toFixed(0)} Cr
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="p-4 border-t border-[#DCE9F5] dark:border-[#1E2E47] space-y-2">
              <div className="text-xs font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                Index = ({simCalc.totalFF.toFixed(0)} ÷ {BASE_CAP}) × 1,000 ={' '}
                <span className="text-[#0F5132] dark:text-emerald-400 text-sm">
                  {simCalc.indexValue.toFixed(0)}
                </span>
              </div>
              <BilingualText
                text={INDEX_ILLUSTRATIVE_EXAMPLE.note}
                className="text-[11px] text-slate-500 dark:text-slate-400"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Price Return (PRI) vs Total Return Index (TRI) Educational Note */}
      <div className="p-5 rounded-xl bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] space-y-1.5">
        <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
          <BilingualText
            text={{
              en: 'Price Return (PRI) vs Total Return Index (TRI)',
              kn: 'ಬೆಲೆ ರಿಟರ್ನ್ (PRI) ಮತ್ತು ಒಟ್ಟು ರಿಟರ್ನ್ ಸೂಚ್ಯಂಕ (TRI) ವ್ಯತ್ಯಾಸ',
            }}
            layout="inline"
            as="span"
            knClassName="text-slate-500 dark:text-slate-400 font-normal"
          />
        </div>
        <BilingualText
          text={{
            en: 'Headline Nifty 50 and Sensex numbers quoted on TV track Price Return (PRI) only—share price movement excluding dividends. Since 2018, SEBI requires Indian mutual funds to benchmark performance against the Total Return Index (TRI), which assumes all dividends paid by index companies are reinvested back into the index.',
            kn: 'ಸುದ್ದಿ ವಾಹಿನಿಗಳಲ್ಲಿ ಕಾಣಿಸುವ ನಿಫ್ಟಿ 50 ಮತ್ತು ಸೆನ್ಸೆಕ್ಸ್ ಅಂಕಗಳು ಕೇವಲ ಷೇರು ಬೆಲೆಯ ಏರಿಳಿತವನ್ನು (PRI) ಮಾತ್ರ ತೋರಿಸುತ್ತವೆ. 2018 ರಿಂದ SEBI ನಿಯಮದಂತೆ ಭಾರತೀಯ ಮ್ಯೂಚುವಲ್ ಫಂಡ್‌ಗಳು ಲಾಭಾಂಶವನ್ನೂ ಒಳಗೊಂಡ ಒಟ್ಟು ರಿಟರ್ನ್ ಸೂಚ್ಯಂಕದ (TRI) ವಿರುದ್ಧ ತಮ್ಮ ಕಾರ್ಯಕ್ಷಮತೆಯನ್ನು ಹೋಲಿಸುತ್ತವೆ.',
          }}
          className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed"
          knClassName="text-xs text-slate-500 dark:text-slate-400"
        />
      </div>
    </section>
  );
};
