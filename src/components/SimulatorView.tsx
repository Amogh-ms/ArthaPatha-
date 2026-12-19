import React, { useState, useEffect, useMemo } from 'react';
import { RotateCcw, FastForward, AlertTriangle } from 'lucide-react';
import {
  SIMULATOR_TICKERS,
  INITIAL_VIRTUAL_CASH,
  calculateIllustrativeDeliveryCharges,
} from '../data/simulatorData';
import { UI } from '../data/uiStrings';
import { BilingualText } from './BilingualText';
import { SafeImage } from './SafeImage';
import { formatINR } from '../utils/i18n';

interface Holding {
  symbol: string;
  quantity: number;
  avgPrice: number;
}

interface OrderRecord {
  id: string;
  day: number;
  symbol: string;
  side: 'BUY' | 'SELL';
  quantity: number;
  price: number;
  charges: number;
  netCashImpact: number;
}

interface SimState {
  day: number;
  cash: number;
  holdings: Holding[];
  orders: OrderRecord[];
}

const SIM_STORAGE_KEY = 'arthapatha_paper_sim_v1';

const DEFAULT_SIM: SimState = {
  day: 6,
  cash: INITIAL_VIRTUAL_CASH,
  holdings: [],
  orders: [],
};

export const SimulatorView: React.FC = () => {
  const [sim, setSim] = useState<SimState>(() => {
    try {
      const raw = localStorage.getItem(SIM_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SimState;
        if (typeof parsed.cash === 'number' && typeof parsed.day === 'number') {
          return parsed;
        }
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_SIM;
  });

  const [selectedSymbol, setSelectedSymbol] = useState<string>(SIMULATOR_TICKERS[0].symbol);
  const [orderSide, setOrderSide] = useState<'BUY' | 'SELL'>('BUY');
  const [orderQty, setOrderQty] = useState<number>(5);
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; msg: string } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(SIM_STORAGE_KEY, JSON.stringify(sim));
    } catch {
      // ignore storage errors
    }
  }, [sim]);

  const currentPrice = (symbol: string) => {
    const ticker = SIMULATOR_TICKERS.find((t) => t.symbol === symbol);
    if (!ticker) return 0;
    return ticker.priceSeries[Math.min(sim.day, ticker.priceSeries.length - 1)];
  };

  const prevPrice = (symbol: string) => {
    const ticker = SIMULATOR_TICKERS.find((t) => t.symbol === symbol);
    if (!ticker) return 0;
    return ticker.priceSeries[Math.max(0, sim.day - 1)];
  };

  const activeTicker = SIMULATOR_TICKERS.find((t) => t.symbol === selectedSymbol) || SIMULATOR_TICKERS[0];
  const activePrice = currentPrice(activeTicker.symbol);
  const activeHolding = sim.holdings.find((h) => h.symbol === activeTicker.symbol);

  const previewTurnover = activePrice * Math.max(0, orderQty);
  const previewCharges = useMemo(
    () => calculateIllustrativeDeliveryCharges(previewTurnover, orderSide),
    [previewTurnover, orderSide]
  );

  const holdingsValue = sim.holdings.reduce(
    (sum, h) => sum + h.quantity * currentPrice(h.symbol),
    0
  );
  const totalCostBasis = sim.holdings.reduce(
    (sum, h) => sum + h.quantity * h.avgPrice,
    0
  );
  const unrealizedPnl = holdingsValue - totalCostBasis;
  const totalEquity = sim.cash + holdingsValue;
  const totalReturn = totalEquity - INITIAL_VIRTUAL_CASH;
  const totalReturnPct = (totalReturn / INITIAL_VIRTUAL_CASH) * 100;

  const executeOrder = () => {
    const qty = Math.floor(orderQty);
    if (qty <= 0) {
      setFeedback({ kind: 'err', msg: 'Enter a quantity of at least 1 share.' });
      return;
    }

    const price = activePrice;
    const turnover = qty * price;
    const charges = calculateIllustrativeDeliveryCharges(turnover, orderSide).total;

    if (orderSide === 'BUY') {
      const totalDebit = turnover + charges;
      if (totalDebit > sim.cash) {
        setFeedback({
          kind: 'err',
          msg: `Insufficient virtual cash. Needed ${formatINR(totalDebit, 2)}, available ${formatINR(sim.cash, 2)}.`,
        });
        return;
      }

      setSim((prev) => {
        const existing = prev.holdings.find((h) => h.symbol === activeTicker.symbol);
        const nextHoldings = existing
          ? prev.holdings.map((h) =>
              h.symbol === activeTicker.symbol
                ? {
                    ...h,
                    quantity: h.quantity + qty,
                    avgPrice:
                      (h.quantity * h.avgPrice + turnover) / (h.quantity + qty),
                  }
                : h
            )
          : [...prev.holdings, { symbol: activeTicker.symbol, quantity: qty, avgPrice: price }];

        return {
          ...prev,
          cash: prev.cash - totalDebit,
          holdings: nextHoldings,
          orders: [
            {
              id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              day: prev.day,
              symbol: activeTicker.symbol,
              side: 'BUY',
              quantity: qty,
              price,
              charges,
              netCashImpact: -totalDebit,
            },
            ...prev.orders,
          ],
        };
      });

      setFeedback({
        kind: 'ok',
        msg: `Simulated BUY: ${qty} ${activeTicker.symbol} at ${formatINR(price, 2)} (illustrative charges ${formatINR(charges, 2)}).`,
      });
    } else {
      if (!activeHolding || activeHolding.quantity < qty) {
        setFeedback({
          kind: 'err',
          msg: `You hold only ${activeHolding?.quantity || 0} shares of ${activeTicker.symbol}.`,
        });
        return;
      }

      const netCredit = turnover - charges;
      setSim((prev) => {
        const remainingQty = (prev.holdings.find((h) => h.symbol === activeTicker.symbol)?.quantity || 0) - qty;
        const nextHoldings =
          remainingQty <= 0
            ? prev.holdings.filter((h) => h.symbol !== activeTicker.symbol)
            : prev.holdings.map((h) =>
                h.symbol === activeTicker.symbol ? { ...h, quantity: remainingQty } : h
              );

        return {
          ...prev,
          cash: prev.cash + netCredit,
          holdings: nextHoldings,
          orders: [
            {
              id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              day: prev.day,
              symbol: activeTicker.symbol,
              side: 'SELL',
              quantity: qty,
              price,
              charges,
              netCashImpact: netCredit,
            },
            ...prev.orders,
          ],
        };
      });

      setFeedback({
        kind: 'ok',
        msg: `Simulated SELL: ${qty} ${activeTicker.symbol} at ${formatINR(price, 2)} (net credited ${formatINR(netCredit, 2)}).`,
      });
    }
  };

  const advanceDay = () => {
    setFeedback(null);
    setSim((prev) => ({
      ...prev,
      day: prev.day < 29 ? prev.day + 1 : 0,
    }));
  };

  const resetSimulator = () => {
    setSim(DEFAULT_SIM);
    setFeedback({ kind: 'ok', msg: 'Paper-trading account reset to ₹1,00,000 virtual cash.' });
  };

  return (
    <div className="space-y-8">
      {/* Header Split */}
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch border-b border-[#CFE0F0] dark:border-[#243552] pb-8">
        <div className="lg:col-span-8 flex flex-col justify-center space-y-3">
          <div className="text-xs font-medium text-amber-800 dark:text-amber-400 inline-flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Fictional tickers · Static simulated prices · Not live NSE/BSE data</span>
          </div>
          <h1
            style={{ fontFamily: 'var(--font-display)' }}
            className="text-3xl sm:text-4xl font-semibold text-slate-900 dark:text-slate-50"
          >
            <BilingualText
              text={{ en: '₹1,00,000 Paper-Trading Simulator', kn: '₹1,00,000 ಅಭ್ಯಾಸ ವಹಿವಾಟು ಸಿಮ್ಯುಲೇಟರ್' }}
              layout="inline"
              as="span"
              knClassName="text-xl text-slate-500 dark:text-slate-400 font-normal"
            />
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
            Practice placing delivery orders, seeing statutory charges (STT, GST, stamp duty) on every trade, and tracking unrealized profit or loss across fictional companies—with zero real-money risk.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={advanceDay}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#0F5132] hover:bg-[#0B3E26] dark:bg-emerald-600 dark:hover:bg-emerald-500 rounded-lg transition-colors cursor-pointer"
            >
              <FastForward className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Next Session (Day {sim.day + 1}/30)</span>
            </button>
            <button
              type="button"
              onClick={resetSimulator}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-[#17233A] border border-[#BFD4E8] dark:border-[#2E4263] hover:bg-[#F2F7FD] dark:hover:bg-[#1E2E4A] rounded-lg transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset ₹1,00,000</span>
            </button>
          </div>
        </div>
        <div className="lg:col-span-4">
          <div className="h-full min-h-[160px] rounded-xl overflow-hidden border border-[#CFE0F0] dark:border-[#243552] bg-white dark:bg-[#111A2E]">
            <SafeImage
              src="/src/assets/images/simulator_compass_desk_1797706636043.jpg"
              alt="Overhead editorial view of graph paper, pocket calculator, and brass compass"
              className="w-full h-full object-cover"
              fallbackLabel="Fictional Paper-Trading Desk"
            />
          </div>
        </div>
      </header>

      {/* Portfolio KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 border border-[#CFE0F0] dark:border-[#243552] rounded-xl bg-white dark:bg-[#111A2E] overflow-hidden">
        <div className="p-5 border-b lg:border-b-0 border-r border-[#CFE0F0] dark:border-[#243552]">
          <div className="text-xs text-slate-500 dark:text-slate-400">Total Portfolio Value</div>
          <div className="mt-1 text-xl font-semibold font-mono tabular-nums text-slate-900 dark:text-slate-100">
            {formatINR(totalEquity, 2)}
          </div>
        </div>
        <div className="p-5 border-b lg:border-b-0 lg:border-r border-[#CFE0F0] dark:border-[#243552]">
          <div className="text-xs text-slate-500 dark:text-slate-400">Available Virtual Cash</div>
          <div className="mt-1 text-xl font-semibold font-mono tabular-nums text-slate-900 dark:text-slate-100">
            {formatINR(sim.cash, 2)}
          </div>
        </div>
        <div className="p-5 border-r border-[#CFE0F0] dark:border-[#243552]">
          <div className="text-xs text-slate-500 dark:text-slate-400">Holdings Market Value</div>
          <div className="mt-1 text-xl font-semibold font-mono tabular-nums text-slate-900 dark:text-slate-100">
            {formatINR(holdingsValue, 2)}
          </div>
        </div>
        <div className="p-5">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Total Return ({totalReturn >= 0 ? 'Gain' : 'Loss'})
          </div>
          <div
            className={`mt-1 text-xl font-semibold font-mono tabular-nums ${
              totalReturn >= 0 ? 'text-[#0F5132] dark:text-emerald-400' : 'text-[#991B1B] dark:text-rose-400'
            }`}
          >
            {totalReturn >= 0 ? '+' : ''}
            {formatINR(totalReturn, 2)} ({totalReturnPct >= 0 ? '+' : ''}
            {totalReturnPct.toFixed(2)}%)
          </div>
        </div>
      </section>

      {/* Main Two-Zone Trading Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Fictional Market Watchlist */}
        <section className="lg:col-span-7 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl overflow-hidden">
          <div className="px-5 py-3.5 bg-[#F2F7FD] dark:bg-[#17233A] border-b border-[#CFE0F0] dark:border-[#243552] flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-900 dark:text-slate-100">Fictional Watchlist (Day {sim.day + 1})</span>
            <span className="text-slate-500 dark:text-slate-400">Click row to select</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#CFE0F0] dark:border-[#243552] text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                  <th className="px-4 py-2.5">Ticker</th>
                  <th className="px-4 py-2.5">Sector</th>
                  <th className="px-4 py-2.5">Trend</th>
                  <th className="px-4 py-2.5 text-right">Price</th>
                  <th className="px-4 py-2.5 text-right">Session Δ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE9F5] dark:divide-[#1E2E47] text-xs">
                {SIMULATOR_TICKERS.map((ticker) => {
                  const p = currentPrice(ticker.symbol);
                  const prev = prevPrice(ticker.symbol);
                  const diff = p - prev;
                  const diffPct = prev > 0 ? (diff / prev) * 100 : 0;
                  const series = ticker.priceSeries.slice(0, sim.day + 1);
                  const isActive = ticker.symbol === selectedSymbol;
                  return (
                    <tr
                      key={ticker.symbol}
                      onClick={() => {
                        setSelectedSymbol(ticker.symbol);
                        setFeedback(null);
                      }}
                      className={`cursor-pointer transition-colors ${
                        isActive
                          ? 'bg-emerald-50/80 dark:bg-emerald-950/35'
                          : 'hover:bg-[#F2F7FD]/80 dark:hover:bg-[#17233A]/70'
                      }`}
                    >
                      <td className="px-4 py-3">
                        <div className="font-mono font-semibold text-slate-900 dark:text-slate-100">{ticker.symbol}</div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">{ticker.name.en}</div>
                      </td>
                      <td className="px-4 py-3 text-slate-600 dark:text-slate-300 whitespace-nowrap">{ticker.sector.en}</td>
                      <td className="px-4 py-3">
                        <Sparkline values={series} positive={p >= ticker.priceSeries[0]} />
                      </td>
                      <td className="px-4 py-3 text-right font-mono tabular-nums font-medium text-slate-900 dark:text-slate-100 whitespace-nowrap">
                        {formatINR(p, 2)}
                      </td>
                      <td
                        className={`px-4 py-3 text-right font-mono tabular-nums whitespace-nowrap ${
                          diff >= 0 ? 'text-[#0F5132] dark:text-emerald-400' : 'text-[#991B1B] dark:text-rose-400'
                        }`}
                      >
                        {diff >= 0 ? 'Up +' : 'Down '}
                        {diffPct.toFixed(2)}%
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Right: Order Ticket */}
        <section className="lg:col-span-5 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl p-6 space-y-5 h-fit">
          <div className="space-y-1">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-mono text-lg font-semibold text-slate-900 dark:text-slate-100">
                {activeTicker.symbol}
              </span>
              <span className="font-mono text-lg font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                {formatINR(activePrice, 2)}
              </span>
            </div>
            <BilingualText
              text={activeTicker.name}
              className="text-xs text-slate-600 dark:text-slate-300"
              knClassName="text-[11px] text-slate-500 dark:text-slate-400"
            />
            <p className="text-xs text-slate-500 dark:text-slate-400 pt-1">
              {activeTicker.summary.en} · Illustrative P/E: {activeTicker.peRatioIllustrative} · Held: {activeHolding?.quantity || 0} shares
            </p>
          </div>

          <div className="grid grid-cols-2 gap-1 p-1 bg-[#DCE9F5] dark:bg-[#17233A] border border-[#CFE0F0] dark:border-[#243552] rounded-lg">
            <button
              type="button"
              onClick={() => setOrderSide('BUY')}
              className={`py-2 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
                orderSide === 'BUY'
                  ? 'bg-[#0F5132] dark:bg-emerald-600 text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              BUY (CNC)
            </button>
            <button
              type="button"
              onClick={() => setOrderSide('SELL')}
              className={`py-2 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
                orderSide === 'SELL'
                  ? 'bg-[#991B1B] dark:bg-rose-600 text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              SELL (CNC)
            </button>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-700 dark:text-slate-300" htmlFor="sim-qty">
              Quantity (Shares)
            </label>
            <input
              id="sim-qty"
              type="number"
              min={1}
              step={1}
              value={orderQty}
              onChange={(e) => setOrderQty(Math.max(1, Math.floor(Number(e.target.value) || 1)))}
              className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white dark:bg-[#0B1220] text-slate-900 dark:text-slate-100 border border-[#BFD4E8] dark:border-[#2E4263] rounded-lg focus:border-[#0F5132] dark:focus:border-emerald-400 focus:outline-none"
            />
          </div>

          <dl className="space-y-1.5 pt-2 border-t border-[#DCE9F5] dark:border-[#1E2E47] text-xs">
            <div className="flex justify-between">
              <dt className="text-slate-600 dark:text-slate-300">Order Value</dt>
              <dd className="font-mono tabular-nums text-slate-900 dark:text-slate-100">{formatINR(previewTurnover, 2)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-600 dark:text-slate-300">Est. Statutory Charges (STT, GST, Stamp)</dt>
              <dd className="font-mono tabular-nums text-slate-700 dark:text-slate-200">{formatINR(previewCharges.total, 2)}</dd>
            </div>
            <div className="flex justify-between pt-2 border-t border-[#DCE9F5] dark:border-[#1E2E47] font-semibold">
              <dt className="text-slate-900 dark:text-slate-100">
                {orderSide === 'BUY' ? 'Total Cash Required' : 'Est. Net Cash Credit'}
              </dt>
              <dd className="font-mono tabular-nums text-slate-900 dark:text-slate-100">
                {formatINR(
                  orderSide === 'BUY'
                    ? previewTurnover + previewCharges.total
                    : previewTurnover - previewCharges.total,
                  2
                )}
              </dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={executeOrder}
            className={`w-full py-2.5 text-sm font-medium text-white rounded-lg transition-colors cursor-pointer ${
              orderSide === 'BUY'
                ? 'bg-[#0F5132] hover:bg-[#0B3E26] dark:bg-emerald-600 dark:hover:bg-emerald-500'
                : 'bg-[#991B1B] hover:bg-[#7F1D1D] dark:bg-rose-600 dark:hover:bg-rose-500'
            }`}
          >
            Place Simulated {orderSide} Order
          </button>

          {feedback && (
            <div
              className={`p-3 rounded-lg text-xs border ${
                feedback.kind === 'ok'
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800/60 text-[#0F5132] dark:text-emerald-300'
                  : 'bg-red-50 dark:bg-rose-950/40 border-red-200 dark:border-rose-800/60 text-[#991B1B] dark:text-rose-300'
              }`}
            >
              {feedback.msg}
            </div>
          )}

          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {UI.illustrativeLabel.en}
          </p>
        </section>
      </div>

      {/* Holdings & Order Ledger */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl overflow-hidden">
          <div className="px-5 py-3.5 bg-[#F2F7FD] dark:bg-[#17233A] border-b border-[#CFE0F0] dark:border-[#243552] flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-900 dark:text-slate-100">Simulated Holdings ({sim.holdings.length})</span>
            <span className={`font-mono tabular-nums ${unrealizedPnl >= 0 ? 'text-[#0F5132] dark:text-emerald-400' : 'text-[#991B1B] dark:text-rose-400'}`}>
              Unrealized {unrealizedPnl >= 0 ? 'Gain +' : 'Loss '}
              {formatINR(unrealizedPnl, 2)}
            </span>
          </div>
          {sim.holdings.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500 dark:text-slate-400">
              No shares held yet. Select a fictional ticker and place a simulated BUY order.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#CFE0F0] dark:border-[#243552] text-slate-600 dark:text-slate-300">
                    <th className="px-4 py-2.5">Ticker</th>
                    <th className="px-4 py-2.5 text-right">Qty</th>
                    <th className="px-4 py-2.5 text-right">Avg</th>
                    <th className="px-4 py-2.5 text-right">P&amp;L</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE9F5] dark:divide-[#1E2E47]">
                  {sim.holdings.map((h) => {
                    const mkt = currentPrice(h.symbol);
                    const pnl = (mkt - h.avgPrice) * h.quantity;
                    return (
                      <tr key={h.symbol}>
                        <td className="px-4 py-2.5 font-mono font-semibold text-slate-900 dark:text-slate-100">{h.symbol}</td>
                        <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-700 dark:text-slate-200">{h.quantity}</td>
                        <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-700 dark:text-slate-200">{formatINR(h.avgPrice, 2)}</td>
                        <td className={`px-4 py-2.5 text-right font-mono tabular-nums ${pnl >= 0 ? 'text-[#0F5132] dark:text-emerald-400' : 'text-[#991B1B] dark:text-rose-400'}`}>
                          {pnl >= 0 ? 'Gain +' : 'Loss '}{formatINR(pnl, 2)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl overflow-hidden">
          <div className="px-5 py-3.5 bg-[#F2F7FD] dark:bg-[#17233A] border-b border-[#CFE0F0] dark:border-[#243552] text-xs font-semibold text-slate-900 dark:text-slate-100">
            Simulated Order Ledger ({sim.orders.length})
          </div>
          {sim.orders.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500 dark:text-slate-400">
              Your simulated trade receipts will appear here.
            </div>
          ) : (
            <div className="max-h-64 overflow-y-auto divide-y divide-[#DCE9F5] dark:divide-[#1E2E47] text-xs">
              {sim.orders.map((ord) => (
                <div key={ord.id} className="px-4 py-3 flex items-center justify-between gap-2">
                  <div>
                    <span className={`font-semibold ${ord.side === 'BUY' ? 'text-[#0F5132] dark:text-emerald-400' : 'text-[#991B1B] dark:text-rose-400'}`}>
                      {ord.side}
                    </span>{' '}
                    <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">{ord.symbol}</span>{' '}
                    <span className="text-slate-600 dark:text-slate-300 tabular-nums">× {ord.quantity} @ {formatINR(ord.price, 2)}</span>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">Day {ord.day + 1} · Charges {formatINR(ord.charges, 2)}</div>
                  </div>
                  <div className="font-mono tabular-nums text-slate-900 dark:text-slate-100">
                    {ord.netCashImpact >= 0 ? '+' : ''}{formatINR(ord.netCashImpact, 2)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

const Sparkline: React.FC<{ values: number[]; positive: boolean }> = ({ values, positive }) => {
  if (values.length < 2) return <span className="text-slate-400">—</span>;
  const w = 72;
  const h = 24;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = Math.max(0.01, max - min);
  const pts = values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * w;
      const y = h - 3 - ((v - min) / range) * (h - 6);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      <polyline fill="none" stroke={positive ? '#10B981' : '#F43F5E'} strokeWidth="1.75" points={pts} />
    </svg>
  );
};
