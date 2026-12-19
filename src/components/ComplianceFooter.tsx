import React from 'react';
import { ExternalLink, ShieldAlert } from 'lucide-react';
import { UI } from '../data/uiStrings';
import { BilingualText } from './BilingualText';
import { useLanguage } from '../utils/i18n';
import { BrandLogo } from './BrandLogo';

export const ComplianceFooter: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="mt-20 border-t border-[#CFE0F0] dark:border-[#243552] bg-white dark:bg-[#111A2E] transition-colors print:hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-[#DCE9F5] dark:border-[#1E2E47]">
          <div className="lg:col-span-8 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
              <ShieldAlert className="w-4 h-4 text-[#0F5132] dark:text-emerald-400 shrink-0" aria-hidden="true" />
              <BilingualText text={UI.complianceHeading} layout="inline" as="span" knClassName="text-slate-600 dark:text-slate-400 font-normal" />
            </div>
            <BilingualText
              text={UI.complianceBody}
              className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl"
              knClassName="text-slate-500 dark:text-slate-400 text-[13px]"
            />
            <p className="text-xs text-slate-500 dark:text-slate-400 pt-1">
              {t(UI.nativeReviewNote)}
            </p>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
              Official Indian Market &amp; Learning Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="https://investor.sebi.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#0F5132] dark:text-emerald-400 hover:underline font-medium"
                >
                  <span>SEBI Investor Education</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
                <p className="text-xs text-slate-500 dark:text-slate-400">investor.sebi.gov.in</p>
              </li>
              <li>
                <a
                  href="https://scores.sebi.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#0F5132] dark:text-emerald-400 hover:underline font-medium"
                >
                  <span>SEBI SCORES (Grievance Portal)</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
                <p className="text-xs text-slate-500 dark:text-slate-400">scores.sebi.gov.in</p>
              </li>
              <li>
                <a
                  href="https://www.nseindia.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#0F5132] dark:text-emerald-400 hover:underline font-medium"
                >
                  <span>NSE India &amp; Investor Learning</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
                <p className="text-xs text-slate-500 dark:text-slate-400">nseindia.com</p>
              </li>
              <li>
                <a
                  href="https://zerodha.com/varsity/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#0F5132] dark:text-emerald-400 hover:underline font-medium"
                >
                  <span>Zerodha Varsity (Free Modules)</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
                <p className="text-xs text-slate-500 dark:text-slate-400">zerodha.com/varsity</p>
              </li>
              <li>
                <a
                  href="https://www.nism.ac.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-300 hover:text-[#0F5132] dark:hover:text-emerald-400 hover:underline"
                >
                  <span>NISM Certification &amp; Learning</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2">
              <BrandLogo size="sm" />
              <span className="font-semibold text-slate-800 dark:text-slate-200">ArthaPatha</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>Static Educational Curriculum</span>
            <span aria-hidden="true">·</span>
            <span>No live NSE/Yahoo feeds</span>
            <span aria-hidden="true">·</span>
            <span>No stock tips or target prices</span>
          </div>
          <span className="tabular-nums">Bilingual EN / ಕನ್ನಡ · localStorage Progress</span>
        </div>
      </div>
    </footer>
  );
};
