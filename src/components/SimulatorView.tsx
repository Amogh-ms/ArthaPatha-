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
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch border-b border-slate-200 pb-8">
        <div className="lg:col-span-8 flex flex-col justify-center space-y-3">
          <div className="text-xs font-medium text-amber-800 inline-flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Fictional tickers · Static simulated prices · Not live NSE/BSE data</span>
          </div>
          <h1
            style={{ fontFamily: 'var(--font-display)' }}
            className="text-3xl sm:text-4xl font-semibold text-slate-900"
          >
            <BilingualText
              text={{ en: '₹1,00,000 Paper-Trading Simulator', kn: '₹1,00,000 ಅಭ್ಯಾಸ ವಹಿವಾಟು ಸಿಮ್ಯುಲೇಟರ್' }}
              layout="inline"
              as="span"
              knClassName="text-xl text-slate-500 font-normal"
            />
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            Practice placing delivery orders, seeing statutory charges (STT, GST, stamp duty) on every trade, and tracking unrealized profit or loss across fictional companies—with zero real-money risk.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={advanceDay}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#0F5132] hover:bg-[#0B3E26] rounded-lg transition-colors cursor-pointer"
            >
              <FastForward className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Next Session (Day {sim.day + 1}/30)</span>
            </button>
            <button
              type="button"
              onClick={resetSimulator}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset ₹1,00,000</span>
            </button>
          </div>
        </div>
        <div className="lg:col-span-4">
          <div className="h-full min-h-[160px] rounded-xl overflow-hidden border border-slate-200 bg-white">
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
      <section className="grid grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-xl bg-white overflow-hidden">
        <div className="p-5 border-b lg:border-b-0 border-r border-slate-200">
          <div className="text-xs text-slate-500">Total Portfolio Value</div>
          <div className="mt-1 text-xl font-semibold font-mono tabular-nums text-slate-900">
            {formatINR(totalEquity, 2)}
          </div>
        </div>
        <div className="p-5 border-b lg:border-b-0 lg:border-r border-slate-200">
          <div className="text-xs text-slate-500">Available Virtual Cash</div>
          <div className="mt-1 text-xl font-semibold font-mono tabular-nums text-slate-900">
            {formatINR(sim.cash, 2)}
          </div>
        </div>
        <div className="p-5 border-r border-slate-200">
          <div className="text-xs text-slate-500">Holdings Market Value</div>
          <div className="mt-1 text-xl font-semibold font-mono tabular-nums text-slate-900">
            {formatINR(holdingsValue, 2)}
          </div>
        </div>
        <div className="p-5">
          <div className="text-xs text-slate-500">
            Total Return ({totalReturn >= 0 ? 'Gain' : 'Loss'})
          </div>
          <div
            className={`mt-1 text-xl font-semibold font-mono tabular-nums ${
              totalReturn >= 0 ? 'text-[#0F5132]' : 'text-[#991B1B]'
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
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-900">Fictional Watchlist (Day {sim.day + 1})</span>
            <span className="text-slate-500">Click row to select</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] font-semibold text-slate-600">
                  <th className="px-4 py-2.5">Ticker</th>
                  <th className="px-4 py-2.5">Sector</th>
                  <th className="px-4 py-2.5">Trend</th>
                  <th className="px-4 py-2.5 text-right">Price</th>
                  <th className="px-4 py-2.5 text-right">Session Δ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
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
                        isActive ? 'bg-emerald-50/70' : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="px-4 py-3">
                        <div className="font-mono font-semibold text-slate-900">{ticker.symbol}</div>
                        <div className="text-[11px] text-slate-500">{ticker.name.en}</div>
                      </td>
                      <td className="px-4 py-3 text-slate-600 whitespace-nowrap">{ticker.sector.en}</td>
                      <td className="px-4 py-3">
                        <Sparkline values={series} positive={p >= ticker.priceSeries[0]} />
                      </td>
                      <td className="px-4 py-3 text-right font-mono tabular-nums font-medium text-slate-900 whitespace-nowrap">
                        {formatINR(p, 2)}
                      </td>
                      <td
                        className={`px-4 py-3 text-right font-mono tabular-nums whitespace-nowrap ${
                          diff >= 0 ? 'text-[#0F5132]' : 'text-[#991B1B]'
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
        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5 h-fit">
          <div className="space-y-1">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-mono text-lg font-semibold text-slate-900">
                {activeTicker.symbol}
              </span>
              <span className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                {formatINR(activePrice, 2)}
              </span>
            </div>
            <BilingualText
              text={activeTicker.name}
              className="text-xs text-slate-600"
              knClassName="text-[11px] text-slate-500"
            />
            <p className="text-xs text-slate-500 pt-1">
              {activeTicker.summary.en} · Illustrative P/E: {activeTicker.peRatioIllustrative} · Held: {activeHolding?.quantity || 0} shares
            </p>
          </div>

          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg">
            <button
              type="button"
              onClick={() => setOrderSide('BUY')}
              className={`py-2 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
                orderSide === 'BUY'
                  ? 'bg-[#0F5132] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              BUY (CNC)
            </button>
            <button
              type="button"
              onClick={() => setOrderSide('SELL')}
              className={`py-2 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
                orderSide === 'SELL'
                  ? 'bg-[#991B1B] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              SELL (CNC)
            </button>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-700" htmlFor="sim-qty">
              Quantity (Shares)
            </label>
            <input
              id="sim-qty"
              type="number"
              min={1}
              step={1}
              value={orderQty}
              onChange={(e) => setOrderQty(Math.max(1, Math.floor(Number(e.target.value) || 1)))}
              className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg focus:border-[#0F5132] focus:outline-none"
            />
          </div>

          <dl className="space-y-1.5 pt-2 border-t border-slate-100 text-xs">
            <div className="flex justify-between">
              <dt className="text-slate-600">Order Value</dt>
              <dd className="font-mono tabular-nums text-slate-900">{formatINR(previewTurnover, 2)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-600">Est. Statutory Charges (STT, GST, Stamp)</dt>
              <dd className="font-mono tabular-nums text-slate-700">{formatINR(previewCharges.total, 2)}</dd>
            </div>
            <div className="flex justify-between pt-2 border-t border-slate-100 font-semibold">
              <dt className="text-slate-900">
                {orderSide === 'BUY' ? 'Total Cash Required' : 'Est. Net Cash Credit'}
              </dt>
              <dd className="font-mono tabular-nums text-slate-900">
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
                ? 'bg-[#0F5132] hover:bg-[#0B3E26]'
                : 'bg-[#991B1B] hover:bg-[#7F1D1D]'
            }`}
          >
            Place Simulated {orderSide} Order
          </button>

          {feedback && (
            <div
              className={`p-3 rounded-lg text-xs border ${
                feedback.kind === 'ok'
                  ? 'bg-emerald-50 border-emerald-200 text-[#0F5132]'
                  : 'bg-red-50 border-red-200 text-[#991B1B]'
              }`}
            >
              {feedback.msg}
            </div>
          )}

          <p className="text-[11px] text-slate-500">
            {UI.illustrativeLabel.en}
          </p>
        </section>
      </div>

      {/* Holdings & Order Ledger */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-900">Simulated Holdings ({sim.holdings.length})</span>
            <span className={`font-mono tabular-nums ${unrealizedPnl >= 0 ? 'text-[#0F5132]' : 'text-[#991B1B]'}`}>
              Unrealized {unrealizedPnl >= 0 ? 'Gain +' : 'Loss '}
              {formatINR(unrealizedPnl, 2)}
            </span>
          </div>
          {sim.holdings.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500">
              No shares held yet. Select a fictional ticker and place a simulated BUY order.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-600">
                    <th className="px-4 py-2.5">Ticker</th>
                    <th className="px-4 py-2.5 text-right">Qty</th>
                    <th className="px-4 py-2.5 text-right">Avg</th>
                    <th className="px-4 py-2.5 text-right">P&amp;L</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {sim.holdings.map((h) => {
                    const mkt = currentPrice(h.symbol);
                    const pnl = (mkt - h.avgPrice) * h.quantity;
                    return (
                      <tr key={h.symbol}>
                        <td className="px-4 py-2.5 font-mono font-semibold text-slate-900">{h.symbol}</td>
                        <td className="px-4 py-2.5 text-right font-mono tabular-nums">{h.quantity}</td>
                        <td className="px-4 py-2.5 text-right font-mono tabular-nums">{formatINR(h.avgPrice, 2)}</td>
                        <td className={`px-4 py-2.5 text-right font-mono tabular-nums ${pnl >= 0 ? 'text-[#0F5132]' : 'text-[#991B1B]'}`}>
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

        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-900">
            Simulated Order Ledger ({sim.orders.length})
          </div>
          {sim.orders.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500">
              Your simulated trade receipts will appear here.
            </div>
          ) : (
            <div className="max-h-64 overflow-y-auto divide-y divide-slate-100 text-xs">
              {sim.orders.map((ord) => (
                <div key={ord.id} className="px-4 py-3 flex items-center justify-between gap-2">
                  <div>
                    <span className={`font-semibold ${ord.side === 'BUY' ? 'text-[#0F5132]' : 'text-[#991B1B]'}`}>
                      {ord.side}
                    </span>{' '}
                    <span className="font-mono font-semibold text-slate-900">{ord.symbol}</span>{' '}
                    <span className="text-slate-600 tabular-nums">× {ord.quantity} @ {formatINR(ord.price, 2)}</span>
                    <div className="text-[11px] text-slate-500">Day {ord.day + 1} · Charges {formatINR(ord.charges, 2)}</div>
                  </div>
                  <div className="font-mono tabular-nums text-slate-900">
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
      <polyline fill="none" stroke={positive ? '#0F5132' : '#991B1B'} strokeWidth="1.75" points={pts} />
    </svg>
  );
};
