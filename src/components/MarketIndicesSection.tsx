import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import {
  MARKET_INDICES,
  MARKET_INDICES_INTRO,
  INDEX_ILLUSTRATIVE_EXAMPLE,
} from '../data/indicesData';
import { BilingualText } from './BilingualText';
import { useLanguage } from '../utils/i18n';

export const MarketIndicesSection: React.FC = () => {
  const { lang } = useLanguage();
  const [activeId, setActiveId] = useState<'nifty50' | 'sensex' | 'banknifty'>('nifty50');
  const active = MARKET_INDICES.find((i) => i.id === activeId) || MARKET_INDICES[0];

  return (
    <section className="space-y-6 pt-6 border-t border-[#CFE0F0] dark:border-[#243552]" aria-labelledby="market-indices-heading">
      <div className="space-y-2">
        <div className="text-xs font-medium text-[#0F5132] dark:text-emerald-400">
          Benchmarks &amp; Methodology · ಸೂಚ್ಯಂಕಗಳ ಪರಿಚಯ
        </div>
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
        <BilingualText
          text={MARKET_INDICES_INTRO.subtitle}
          className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl"
          knClassName="text-xs text-slate-500 dark:text-slate-400"
        />
      </div>

      {/* Formula Highlight */}
      <div className="p-5 rounded-xl bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] space-y-2">
        <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
          <BilingualText text={MARKET_INDICES_INTRO.formulaHeading} layout="inline" as="span" knClassName="text-slate-500 dark:text-slate-400 font-normal" />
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
                <th className="px-4 py-3">Index</th>
                <th className="px-4 py-3">Exchange</th>
                <th className="px-4 py-3 text-right">Stocks</th>
                <th className="px-4 py-3">Base Date</th>
                <th className="px-4 py-3 text-right">Base Value</th>
                <th className="px-4 py-3">Review</th>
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
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{lang === 'kn' ? idx.rebalanceNote.kn : idx.rebalanceNote.en}</td>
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
          <div className="lg:col-span-7 p-6 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#DCE9F5] dark:border-[#1E2E47] pb-3">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                <BilingualText text={active.name} layout="inline" as="span" knClassName="text-base text-slate-500 dark:text-slate-400 font-normal" />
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

            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                <BilingualText text={{ en: 'History & Background', kn: 'ಇತಿಹಾಸ ಮತ್ತು ಹಿನ್ನೆಲೆ' }} layout="inline" as="span" knClassName="text-slate-500 dark:text-slate-400 font-normal" />
              </div>
              <BilingualText text={active.history} className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed" knClassName="text-xs text-slate-600 dark:text-slate-400" />
            </div>

            <div className="space-y-2.5 pt-2 border-t border-[#DCE9F5] dark:border-[#1E2E47]">
              <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                <BilingualText text={{ en: 'How It Is Calculated', kn: 'ಲೆಕ್ಕಾಚಾರದ ಹಂತಗಳು' }} layout="inline" as="span" knClassName="text-slate-500 dark:text-slate-400 font-normal" />
              </div>
              <ol className="space-y-2">
                {active.calculationSteps.map((step, i) => (
                  <li key={i} className="flex gap-3 items-start text-sm">
                    <span className="font-mono text-xs font-semibold text-[#0F5132] dark:text-emerald-400 pt-0.5 tabular-nums shrink-0">
                      0{i + 1}.
                    </span>
                    <BilingualText text={step} className="text-xs sm:text-sm text-slate-700 dark:text-slate-300" knClassName="text-xs text-slate-600 dark:text-slate-400" />
                  </li>
                ))}
              </ol>
            </div>

            <div className="p-4 rounded-lg bg-emerald-50/70 dark:bg-emerald-950/35 border border-emerald-200/80 dark:border-emerald-800/60 space-y-1">
              <div className="text-[11px] font-semibold text-[#0F5132] dark:text-emerald-300">Investor Takeaway</div>
              <BilingualText text={active.keyTakeaway} className="text-xs text-slate-800 dark:text-slate-200" knClassName="text-xs text-slate-600 dark:text-slate-300" />
            </div>
          </div>

          {/* Worked Illustrative Free-Float Table */}
          <div className="lg:col-span-5 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl overflow-hidden h-fit">
            <div className="px-5 py-3.5 bg-[#F2F7FD] dark:bg-[#17233A] border-b border-[#CFE0F0] dark:border-[#243552] space-y-0.5">
              <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">Worked Free-Float Example</div>
              <BilingualText
                text={INDEX_ILLUSTRATIVE_EXAMPLE.caption}
                className="text-[11px] text-slate-500 dark:text-slate-400"
              />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#CFE0F0] dark:border-[#243552] text-slate-600 dark:text-slate-300">
                    <th className="px-4 py-2.5">Company</th>
                    <th className="px-4 py-2.5 text-right">Full Cap</th>
                    <th className="px-4 py-2.5 text-right">Float</th>
                    <th className="px-4 py-2.5 text-right">Weight Cap</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE9F5] dark:divide-[#1E2E47]">
                  {INDEX_ILLUSTRATIVE_EXAMPLE.rows.map((r, i) => (
                    <tr key={i}>
                      <td className="px-4 py-3 text-slate-800 dark:text-slate-200 font-medium">
                        {lang === 'kn' ? r.name.kn : r.name.en}
                      </td>
                      <td className="px-4 py-3 text-right font-mono tabular-nums text-slate-600 dark:text-slate-300">{r.fullMcap}</td>
                      <td className="px-4 py-3 text-right font-mono tabular-nums text-slate-600 dark:text-slate-300">{r.freeFloatPct}</td>
                      <td className="px-4 py-3 text-right font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">{r.freeFloatMcap}</td>
                    </tr>
                  ))}
                  <tr className="bg-[#F2F7FD] dark:bg-[#17233A] font-semibold">
                    <td className="px-4 py-3 text-slate-900 dark:text-slate-100" colSpan={3}>Total Free-Float Cap</td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums text-[#0F5132] dark:text-emerald-400">
                      {INDEX_ILLUSTRATIVE_EXAMPLE.totalFreeFloat}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="p-4 border-t border-[#DCE9F5] dark:border-[#1E2E47] space-y-2">
              <div className="text-xs font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                Index = (1,120 ÷ 1,000) × 1,000 = <span className="text-[#0F5132] dark:text-emerald-400">{INDEX_ILLUSTRATIVE_EXAMPLE.computedIndex}</span>
              </div>
              <BilingualText
                text={INDEX_ILLUSTRATIVE_EXAMPLE.note}
                className="text-[11px] text-slate-500 dark:text-slate-400"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
