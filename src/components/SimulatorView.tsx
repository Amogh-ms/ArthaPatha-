import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  Activity,
  AlertTriangle,
  BarChart2,
  ChevronDown,
  Copy,
  Download,
  FastForward,
  FileSpreadsheet,
  FileText,
  Pause,
  Play,
  RotateCcw,
  TrendingUp,
  X,
} from 'lucide-react';
import {
  SIMULATOR_TICKERS,
  INITIAL_VIRTUAL_CASH,
  calculateIllustrativeDeliveryCharges,
} from '../data/simulatorData';
import { UI } from '../data/uiStrings';
import { BilingualText } from './BilingualText';
import { formatINR } from '../utils/i18n';
import {
  buildPortfolioReportText,
  downloadPortfolioReportText,
  downloadTransactionsCsv,
} from '../utils/exportSimulator';

type OrderSide = 'BUY' | 'SELL';
type OrderType = 'MARKET' | 'LIMIT' | 'SL';
type ChartStyle = 'line' | 'candle';
type ChartRange = 'intraday' | '30d';
type BlotterTab = 'holdings' | 'open' | 'history' | 'tape';

interface Holding {
  symbol: string;
  quantity: number;
  avgPrice: number;
}

interface OrderRecord {
  id: string;
  day: number;
  timestamp: string;
  symbol: string;
  side: OrderSide;
  orderType: OrderType;
  quantity: number;
  price: number;
  charges: number;
  netCashImpact: number;
  realizedPnl?: number;
}

interface PendingOrder {
  id: string;
  day: number;
  createdAt: string;
  symbol: string;
  side: OrderSide;
  orderType: 'LIMIT' | 'SL';
  quantity: number;
  targetPrice: number;
}

interface SimState {
  day: number;
  cash: number;
  realizedPnl: number;
  holdings: Holding[];
  orders: OrderRecord[];
  pendingOrders: PendingOrder[];
}

interface Candle {
  open: number;
  high: number;
  low: number;
  close: number;
  volume?: number;
}

function computeSMA(values: number[], period: number): (number | null)[] {
  const out: (number | null)[] = [];
  let sum = 0;
  for (let i = 0; i < values.length; i++) {
    sum += values[i];
    if (i >= period) sum -= values[i - period];
    out.push(i >= period - 1 ? sum / period : null);
  }
  return out;
}

function computeEMA(values: number[], period: number): (number | null)[] {
  const out: (number | null)[] = [];
  const k = 2 / (period + 1);
  let ema: number | null = null;
  for (let i = 0; i < values.length; i++) {
    if (i < period - 1) {
      out.push(null);
    } else if (i === period - 1) {
      let sum = 0;
      for (let j = 0; j < period; j++) sum += values[j];
      ema = sum / period;
      out.push(ema);
    } else {
      ema = (values[i] - (ema as number)) * k + (ema as number);
      out.push(ema);
    }
  }
  return out;
}

interface TickerLiveState {
  prevClose: number;
  open: number;
  high: number;
  low: number;
  last: number;
  volume: number;
  ticks: number[];
  candles: Candle[];
  lastMove: 'up' | 'down' | 'flat';
}

interface TapePrint {
  id: string;
  symbol: string;
  time: string;
  price: number;
  qty: number;
  side: OrderSide;
}

const SIM_STORAGE_KEY = 'arthapatha_paper_sim_v1';
const TICK_INTERVALS: Record<1 | 2 | 5, number> = {
  1: 1500,
  2: 750,
  5: 350,
};

const DEFAULT_SIM: SimState = {
  day: 6,
  cash: INITIAL_VIRTUAL_CASH,
  realizedPnl: 0,
  holdings: [],
  orders: [],
  pendingOrders: [],
};

function roundTick(val: number): number {
  return Math.round(val * 20) / 20; // ₹0.05 tick size like NSE equities
}

function nowTimeLabel(): string {
  const d = new Date();
  return d.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

function buildInitialLiveMap(day: number): Record<string, TickerLiveState> {
  const map: Record<string, TickerLiveState> = {};
  for (const ticker of SIMULATOR_TICKERS) {
    const idx = Math.min(day, ticker.priceSeries.length - 1);
    const prevIdx = Math.max(0, idx - 1);
    const base = ticker.priceSeries[idx];
    const prevClose = ticker.priceSeries[prevIdx];
    const ticks: number[] = [];
    const candles: Candle[] = [];

    // Seed 16 smooth intraday ticks leading to `base`
    let p = roundTick(base * (1 + (Math.sin(idx + ticker.symbol.length) * 0.004)));
    const startOpen = p;
    let hi = p;
    let lo = p;
    for (let i = 0; i < 16; i++) {
      const wave = Math.sin((i + idx) * 0.9 + ticker.symbol.length) * 0.0028;
      const next = i === 15 ? base : roundTick(p * (1 + wave));
      const cHigh = roundTick(Math.max(p, next) + base * 0.0012);
      const cLow = roundTick(Math.min(p, next) - base * 0.0012);
      const seedVol = Math.floor(320 + Math.abs(Math.sin((i + idx) * 1.3 + ticker.symbol.length)) * 1150);
      candles.push({ open: p, high: cHigh, low: cLow, close: next, volume: seedVol });
      ticks.push(next);
      hi = Math.max(hi, cHigh);
      lo = Math.min(lo, cLow);
      p = next;
    }

    map[ticker.symbol] = {
      prevClose,
      open: startOpen,
      high: hi,
      low: lo,
      last: base,
      volume: 120000 + (ticker.symbol.length * 19500) + idx * 4200,
      ticks,
      candles,
      lastMove: base >= prevClose ? 'up' : 'down',
    };
  }
  return map;
}

function readSavedSim(): SimState {
  try {
    const raw = localStorage.getItem(SIM_STORAGE_KEY);
    if (!raw) return DEFAULT_SIM;
    const parsed = JSON.parse(raw) as Partial<SimState>;
    if (typeof parsed.cash !== 'number' || typeof parsed.day !== 'number') return DEFAULT_SIM;
    return {
      day: parsed.day,
      cash: parsed.cash,
      realizedPnl: typeof parsed.realizedPnl === 'number' ? parsed.realizedPnl : 0,
      holdings: Array.isArray(parsed.holdings) ? parsed.holdings : [],
      orders: Array.isArray(parsed.orders)
        ? parsed.orders.map((o) => ({
            ...o,
            timestamp: o.timestamp || `Day ${(o.day ?? 0) + 1}`,
            orderType: o.orderType || 'MARKET',
          }))
        : [],
      pendingOrders: Array.isArray(parsed.pendingOrders) ? parsed.pendingOrders : [],
    };
  } catch {
    return DEFAULT_SIM;
  }
}

export const SimulatorView: React.FC = () => {
  const [sim, setSim] = useState<SimState>(readSavedSim);
  const [liveMap, setLiveMap] = useState<Record<string, TickerLiveState>>(() =>
    buildInitialLiveMap(readSavedSim().day)
  );
  const [isLive, setIsLive] = useState<boolean>(true);
  const [speed, setSpeed] = useState<1 | 2 | 5>(1);
  const [tickCount, setTickCount] = useState<number>(0);

  const [selectedSymbol, setSelectedSymbol] = useState<string>(SIMULATOR_TICKERS[0].symbol);
  const [chartStyle, setChartStyle] = useState<ChartStyle>('candle');
  const [chartRange, setChartRange] = useState<ChartRange>('intraday');
  const [showSma, setShowSma] = useState<boolean>(true);
  const [showEma, setShowEma] = useState<boolean>(false);
  const [showVolume, setShowVolume] = useState<boolean>(true);
  const [blotterTab, setBlotterTab] = useState<BlotterTab>('holdings');

  const [orderSide, setOrderSide] = useState<OrderSide>('BUY');
  const [orderType, setOrderType] = useState<OrderType>('MARKET');
  const [orderQty, setOrderQty] = useState<number>(5);
  const [limitPriceInput, setLimitPriceInput] = useState<string>('');
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err' | 'info'; msg: string } | null>(null);
  const [tape, setTape] = useState<TapePrint[]>([]);
  const [exportOpen, setExportOpen] = useState(false);

  const exportMenuRef = useRef<HTMLDivElement | null>(null);
  const selectedSymbolRef = useRef(selectedSymbol);
  selectedSymbolRef.current = selectedSymbol;

  useEffect(() => {
    if (!exportOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (exportMenuRef.current && !exportMenuRef.current.contains(e.target as Node)) {
        setExportOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExportOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKey);
    };
  }, [exportOpen]);

  useEffect(() => {
    try {
      localStorage.setItem(SIM_STORAGE_KEY, JSON.stringify(sim));
    } catch {
      // ignore storage errors
    }
  }, [sim]);

  // Seed initial limit price whenever selected ticker changes
  const activeTicker = useMemo(
    () => SIMULATOR_TICKERS.find((t) => t.symbol === selectedSymbol) || SIMULATOR_TICKERS[0],
    [selectedSymbol]
  );
  const activeLive = liveMap[activeTicker.symbol];
  const activePrice = activeLive?.last ?? activeTicker.basePrice;
  const activeHolding = sim.holdings.find((h) => h.symbol === activeTicker.symbol);

  useEffect(() => {
    const p = liveMap[selectedSymbol]?.last;
    if (typeof p === 'number') {
      setLimitPriceInput(p.toFixed(2));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedSymbol, sim.day]);

  const getCurrentPrice = useCallback(
    (symbol: string) => {
      const live = liveMap[symbol];
      if (live) return live.last;
      const t = SIMULATOR_TICKERS.find((item) => item.symbol === symbol);
      return t ? t.priceSeries[Math.min(sim.day, t.priceSeries.length - 1)] : 0;
    },
    [liveMap, sim.day]
  );

  // Live Simulated Market Tick Engine (strictly local random-walk, zero external APIs)
  useEffect(() => {
    if (!isLive) return;
    const timer = window.setInterval(() => {
      const timeLabel = nowTimeLabel();
      let tapeEntry: TapePrint | null = null;

      setLiveMap((prev) => {
        const next: Record<string, TickerLiveState> = {};
        for (const ticker of SIMULATOR_TICKERS) {
          const cur = prev[ticker.symbol];
          if (!cur) continue;

          // Keep simulated price within ±5% illustrative circuit band around open
          const lowerBound = cur.open * 0.95;
          const upperBound = cur.open * 1.05;
          const drift = (Math.random() - 0.492) * 0.0046; // gentle realistic micro-drift
          const rawNext = roundTick(cur.last * (1 + drift));
          const clamped = Math.max(lowerBound, Math.min(upperBound, rawNext));
          const move: 'up' | 'down' | 'flat' =
            clamped > cur.last ? 'up' : clamped < cur.last ? 'down' : 'flat';

          const volDelta = Math.floor(80 + Math.random() * 1400);
          const ticks = [...cur.ticks.slice(-47), clamped];

          const candleHigh = roundTick(Math.max(cur.last, clamped) + cur.open * Math.random() * 0.0009);
          const candleLow = roundTick(Math.min(cur.last, clamped) - cur.open * Math.random() * 0.0009);
          const newCandle: Candle = {
            open: cur.last,
            high: Math.max(candleHigh, clamped),
            low: Math.min(candleLow, clamped),
            close: clamped,
            volume: volDelta,
          };
          const candles = [...cur.candles.slice(-27), newCandle];

          next[ticker.symbol] = {
            ...cur,
            high: Math.max(cur.high, newCandle.high),
            low: Math.min(cur.low, newCandle.low),
            last: clamped,
            volume: cur.volume + volDelta,
            ticks,
            candles,
            lastMove: move,
          };

          if (ticker.symbol === selectedSymbolRef.current) {
            tapeEntry = {
              id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              symbol: ticker.symbol,
              time: timeLabel,
              price: clamped,
              qty: Math.max(1, Math.floor(5 + Math.random() * 240)),
              side: move === 'down' ? 'SELL' : 'BUY',
            };
          }
        }
        return next;
      });

      if (tapeEntry) {
        setTape((prev) => [tapeEntry!, ...prev].slice(0, 18));
      }
      setTickCount((c) => c + 1);
    }, TICK_INTERVALS[speed]);

    return () => window.clearInterval(timer);
  }, [isLive, speed]);

  // Auto-trigger pending LIMIT & STOP-LOSS orders whenever live prices cross target
  useEffect(() => {
    if (sim.pendingOrders.length === 0) return;

    const triggeredMessages: string[] = [];
    setSim((prev) => {
      if (prev.pendingOrders.length === 0) return prev;
      let cash = prev.cash;
      let realizedPnl = prev.realizedPnl;
      let holdings = [...prev.holdings];
      const newOrders: OrderRecord[] = [];
      const remainingPending: PendingOrder[] = [];

      for (const ord of prev.pendingOrders) {
        const ltp = liveMap[ord.symbol]?.last;
        if (typeof ltp !== 'number') {
          remainingPending.push(ord);
          continue;
        }

        const shouldFill =
          (ord.orderType === 'LIMIT' && ord.side === 'BUY' && ltp <= ord.targetPrice) ||
          (ord.orderType === 'LIMIT' && ord.side === 'SELL' && ltp >= ord.targetPrice) ||
          (ord.orderType === 'SL' && ord.side === 'BUY' && ltp >= ord.targetPrice) ||
          (ord.orderType === 'SL' && ord.side === 'SELL' && ltp <= ord.targetPrice);

        if (!shouldFill) {
          remainingPending.push(ord);
          continue;
        }

        const fillPrice = ltp;
        const turnover = ord.quantity * fillPrice;
        const charges = calculateIllustrativeDeliveryCharges(turnover, ord.side).total;

        if (ord.side === 'BUY') {
          const totalDebit = turnover + charges;
          if (totalDebit > cash) {
            triggeredMessages.push(
              `${ord.orderType} BUY ${ord.symbol} skipped (insufficient cash).`
            );
            continue;
          }
          cash -= totalDebit;
          const existing = holdings.find((h) => h.symbol === ord.symbol);
          holdings = existing
            ? holdings.map((h) =>
                h.symbol === ord.symbol
                  ? {
                      ...h,
                      quantity: h.quantity + ord.quantity,
                      avgPrice: (h.quantity * h.avgPrice + turnover) / (h.quantity + ord.quantity),
                    }
                  : h
              )
            : [...holdings, { symbol: ord.symbol, quantity: ord.quantity, avgPrice: fillPrice }];

          newOrders.push({
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            day: prev.day,
            timestamp: nowTimeLabel(),
            symbol: ord.symbol,
            side: 'BUY',
            orderType: ord.orderType,
            quantity: ord.quantity,
            price: fillPrice,
            charges,
            netCashImpact: -totalDebit,
          });
          triggeredMessages.push(
            `${ord.orderType} BUY filled: ${ord.quantity} ${ord.symbol} @ ${formatINR(fillPrice, 2)}`
          );
        } else {
          const held = holdings.find((h) => h.symbol === ord.symbol);
          if (!held || held.quantity < ord.quantity) {
            triggeredMessages.push(
              `${ord.orderType} SELL ${ord.symbol} skipped (insufficient shares held).`
            );
            continue;
          }
          const netCredit = turnover - charges;
          const tradePnl = (fillPrice - held.avgPrice) * ord.quantity - charges;
          cash += netCredit;
          realizedPnl += tradePnl;
          const remainingQty = held.quantity - ord.quantity;
          holdings =
            remainingQty <= 0
              ? holdings.filter((h) => h.symbol !== ord.symbol)
              : holdings.map((h) =>
                  h.symbol === ord.symbol ? { ...h, quantity: remainingQty } : h
                );

          newOrders.push({
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            day: prev.day,
            timestamp: nowTimeLabel(),
            symbol: ord.symbol,
            side: 'SELL',
            orderType: ord.orderType,
            quantity: ord.quantity,
            price: fillPrice,
            charges,
            netCashImpact: netCredit,
            realizedPnl: tradePnl,
          });
          triggeredMessages.push(
            `${ord.orderType} SELL filled: ${ord.quantity} ${ord.symbol} @ ${formatINR(fillPrice, 2)}`
          );
        }
      }

      if (newOrders.length === 0 && remainingPending.length === prev.pendingOrders.length) {
        return prev;
      }

      return {
        ...prev,
        cash,
        realizedPnl,
        holdings,
        orders: [...newOrders, ...prev.orders],
        pendingOrders: remainingPending,
      };
    });

    if (triggeredMessages.length > 0) {
      setFeedback({ kind: 'info', msg: triggeredMessages.join(' · ') });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tickCount]);

  // Simulated Level-2 Market Depth (Top 5 Bids / Top 5 Asks) around live price
  const marketDepth = useMemo(() => {
    const base = activePrice;
    const step = base > 1000 ? 0.25 : base > 400 ? 0.1 : 0.05;
    const seed = tickCount + activeTicker.symbol.length;
    const bids = Array.from({ length: 5 }, (_, i) => ({
      price: roundTick(base - step * (i + 1)),
      qty: Math.max(10, Math.floor(45 + ((seed * 37 + i * 97) % 380))),
      orders: 1 + ((seed + i * 3) % 9),
    }));
    const asks = Array.from({ length: 5 }, (_, i) => ({
      price: roundTick(base + step * (i + 1)),
      qty: Math.max(10, Math.floor(40 + ((seed * 43 + i * 89) % 380))),
      orders: 1 + ((seed + i * 5) % 9),
    }));
    const maxQty = Math.max(...bids.map((b) => b.qty), ...asks.map((a) => a.qty), 1);
    const totalBidQty = bids.reduce((s, b) => s + b.qty, 0);
    const totalAskQty = asks.reduce((s, a) => s + a.qty, 0);
    return { bids, asks, maxQty, totalBidQty, totalAskQty };
  }, [activePrice, tickCount, activeTicker.symbol]);

  const effectiveExecPrice = useMemo(() => {
    if (orderType === 'MARKET') return activePrice;
    const parsed = Number(limitPriceInput);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : activePrice;
  }, [orderType, activePrice, limitPriceInput]);

  const previewTurnover = effectiveExecPrice * Math.max(0, orderQty);
  const previewCharges = useMemo(
    () => calculateIllustrativeDeliveryCharges(previewTurnover, orderSide),
    [previewTurnover, orderSide]
  );

  const holdingsValue = sim.holdings.reduce(
    (sum, h) => sum + h.quantity * getCurrentPrice(h.symbol),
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

  const activeDayChange = activeLive ? activeLive.last - activeLive.prevClose : 0;
  const activeDayPct =
    activeLive && activeLive.prevClose > 0
      ? (activeDayChange / activeLive.prevClose) * 100
      : 0;

  const executeOrder = (overrideSide?: OrderSide, overrideSymbol?: string, overrideQty?: number) => {
    const side = overrideSide ?? orderSide;
    const symbol = overrideSymbol ?? activeTicker.symbol;
    const qty = Math.floor(overrideQty ?? orderQty);
    const isQuickExit = overrideSide !== undefined;
    const type: OrderType = isQuickExit ? 'MARKET' : orderType;

    if (qty <= 0) {
      setFeedback({ kind: 'err', msg: 'Enter a quantity of at least 1 share.' });
      return;
    }

    const ltp = getCurrentPrice(symbol);
    const holding = sim.holdings.find((h) => h.symbol === symbol);

    if (type !== 'MARKET') {
      const target = roundTick(Number(limitPriceInput));
      if (!Number.isFinite(target) || target <= 0) {
        setFeedback({ kind: 'err', msg: 'Enter a valid trigger / limit price above ₹0.' });
        return;
      }

      if (side === 'SELL' && (!holding || holding.quantity < qty)) {
        setFeedback({
          kind: 'err',
          msg: `You hold only ${holding?.quantity || 0} shares of ${symbol}.`,
        });
        return;
      }

      if (side === 'BUY' && qty * target > sim.cash) {
        setFeedback({
          kind: 'err',
          msg: `Insufficient virtual cash to reserve ${qty} ${symbol} @ ${formatINR(target, 2)}.`,
        });
        return;
      }

      const newPending: PendingOrder = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        day: sim.day,
        createdAt: nowTimeLabel(),
        symbol,
        side,
        orderType: type,
        quantity: qty,
        targetPrice: target,
      };
      setSim((prev) => ({
        ...prev,
        pendingOrders: [newPending, ...prev.pendingOrders],
      }));
      setBlotterTab('open');
      setFeedback({
        kind: 'ok',
        msg: `Queued ${type} ${side}: ${qty} ${symbol} @ ${formatINR(target, 2)}. Auto-fills when live price reaches target.`,
      });
      return;
    }

    const price = ltp;
    const turnover = qty * price;
    const charges = calculateIllustrativeDeliveryCharges(turnover, side).total;

    if (side === 'BUY') {
      const totalDebit = turnover + charges;
      if (totalDebit > sim.cash) {
        setFeedback({
          kind: 'err',
          msg: `Insufficient virtual cash. Needed ${formatINR(totalDebit, 2)}, available ${formatINR(sim.cash, 2)}.`,
        });
        return;
      }

      setSim((prev) => {
        const existing = prev.holdings.find((h) => h.symbol === symbol);
        const nextHoldings = existing
          ? prev.holdings.map((h) =>
              h.symbol === symbol
                ? {
                    ...h,
                    quantity: h.quantity + qty,
                    avgPrice: (h.quantity * h.avgPrice + turnover) / (h.quantity + qty),
                  }
                : h
            )
          : [...prev.holdings, { symbol, quantity: qty, avgPrice: price }];

        return {
          ...prev,
          cash: prev.cash - totalDebit,
          holdings: nextHoldings,
          orders: [
            {
              id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              day: prev.day,
              timestamp: nowTimeLabel(),
              symbol,
              side: 'BUY',
              orderType: 'MARKET',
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
        msg: `MARKET BUY filled: ${qty} ${symbol} @ ${formatINR(price, 2)} (charges ${formatINR(charges, 2)}).`,
      });
    } else {
      if (!holding || holding.quantity < qty) {
        setFeedback({
          kind: 'err',
          msg: `You hold only ${holding?.quantity || 0} shares of ${symbol}.`,
        });
        return;
      }

      const netCredit = turnover - charges;
      const tradePnl = (price - holding.avgPrice) * qty - charges;
      setSim((prev) => {
        const held = prev.holdings.find((h) => h.symbol === symbol);
        const remainingQty = (held?.quantity || 0) - qty;
        const nextHoldings =
          remainingQty <= 0
            ? prev.holdings.filter((h) => h.symbol !== symbol)
            : prev.holdings.map((h) =>
                h.symbol === symbol ? { ...h, quantity: remainingQty } : h
              );

        return {
          ...prev,
          cash: prev.cash + netCredit,
          realizedPnl: prev.realizedPnl + tradePnl,
          holdings: nextHoldings,
          orders: [
            {
              id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              day: prev.day,
              timestamp: nowTimeLabel(),
              symbol,
              side: 'SELL',
              orderType: 'MARKET',
              quantity: qty,
              price,
              charges,
              netCashImpact: netCredit,
              realizedPnl: tradePnl,
            },
            ...prev.orders,
          ],
        };
      });

      setFeedback({
        kind: 'ok',
        msg: `MARKET SELL filled: ${qty} ${symbol} @ ${formatINR(price, 2)} (net credited ${formatINR(netCredit, 2)}).`,
      });
    }
  };

  const cancelPendingOrder = (id: string) => {
    setSim((prev) => ({
      ...prev,
      pendingOrders: prev.pendingOrders.filter((o) => o.id !== id),
    }));
    setFeedback({ kind: 'info', msg: 'Pending simulated order cancelled.' });
  };

  const advanceDay = () => {
    const nextDay = sim.day < 29 ? sim.day + 1 : 0;
    setSim((prev) => ({ ...prev, day: nextDay }));
    setLiveMap(buildInitialLiveMap(nextDay));
    setTape([]);
    setFeedback({ kind: 'info', msg: `Advanced to simulated session Day ${nextDay + 1} of 30.` });
  };

  const resetSimulator = () => {
    setSim(DEFAULT_SIM);
    setLiveMap(buildInitialLiveMap(DEFAULT_SIM.day));
    setTape([]);
    setFeedback({ kind: 'ok', msg: 'Paper-trading account reset to ₹1,00,000 virtual cash.' });
  };

  const setMaxQty = () => {
    if (orderSide === 'BUY') {
      const estPerShare = effectiveExecPrice * 1.0013; // slight buffer for statutory charges
      setOrderQty(Math.max(1, Math.floor(sim.cash / estPerShare)));
    } else {
      setOrderQty(Math.max(1, activeHolding?.quantity || 1));
    }
  };

  const buildExportPayload = () => ({
    day: sim.day,
    cash: sim.cash,
    realizedPnl: sim.realizedPnl,
    holdings: sim.holdings.map((h) => ({
      ...h,
      ltp: getCurrentPrice(h.symbol),
    })),
    orders: sim.orders,
    pendingOrders: sim.pendingOrders,
  });

  const handleExportCsv = () => {
    const filename = downloadTransactionsCsv(sim.orders, sim.day);
    setExportOpen(false);
    setFeedback({
      kind: 'ok',
      msg: sim.orders.length === 0
        ? `Exported empty trade ledger template (${filename}).`
        : `Exported ${sim.orders.length} transaction${sim.orders.length === 1 ? '' : 's'} to ${filename}.`,
    });
  };

  const handleExportReport = () => {
    const filename = downloadPortfolioReportText(buildExportPayload());
    setExportOpen(false);
    setFeedback({
      kind: 'ok',
      msg: `Downloaded formatted portfolio report (${filename}).`,
    });
  };

  const handleCopyReport = async () => {
    const text = buildPortfolioReportText(buildExportPayload());
    setExportOpen(false);
    try {
      await navigator.clipboard.writeText(text);
      setFeedback({ kind: 'ok', msg: 'Portfolio performance report copied to clipboard.' });
    } catch {
      setFeedback({ kind: 'err', msg: 'Could not copy automatically — use Download Report (.txt).' });
    }
  };

  return (
    <div className="space-y-5">
      {/* Compact Header & Live Feed Control Bar */}
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#CFE0F0] dark:border-[#243552] pb-5">
        <div className="space-y-1.5">
          <div className="text-xs font-medium text-amber-800 dark:text-amber-400 inline-flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Simulated Live Feed · Fictional tickers · Educational only (not real NSE/BSE prices)</span>
          </div>
          <h1
            style={{ fontFamily: 'var(--font-display)' }}
            className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-50"
          >
            <BilingualText
              text={{ en: 'Live-Practice Paper Trading Terminal', kn: 'ಲೈವ್-ಅಭ್ಯಾಸ ಪೇಪರ್ ಟ್ರೇಡಿಂಗ್ ಟರ್ಮಿನಲ್' }}
              layout="inline"
              as="span"
              knClassName="text-lg text-slate-500 dark:text-slate-400 font-normal"
            />
          </h1>
        </div>

        {/* Feed Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setIsLive((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
              isLive
                ? 'bg-[#0F5132] dark:bg-emerald-600 text-white border-[#0F5132] dark:border-emerald-500'
                : 'bg-white dark:bg-[#111A2E] text-slate-700 dark:text-slate-200 border-[#BFD4E8] dark:border-[#2E4263]'
            }`}
          >
            {isLive ? (
              <>
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sim Live · Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Paused · Resume</span>
              </>
            )}
          </button>

          <div
            role="group"
            aria-label="Simulation speed"
            className="inline-flex items-center p-1 bg-[#DCE9F5] dark:bg-[#17233A] border border-[#CFE0F0] dark:border-[#243552] rounded-lg"
          >
            {([1, 2, 5] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSpeed(s)}
                className={`px-2.5 py-1 text-[11px] font-mono font-semibold rounded-md cursor-pointer transition-colors ${
                  speed === s
                    ? 'bg-white dark:bg-[#0B1220] text-[#0F5132] dark:text-emerald-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {s}×
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={advanceDay}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-[#17233A] border border-[#BFD4E8] dark:border-[#2E4263] hover:bg-[#F2F7FD] dark:hover:bg-[#1E2E4A] rounded-lg transition-colors cursor-pointer"
          >
            <FastForward className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Day {sim.day + 1}/30</span>
          </button>

          {/* Export Dropdown: Transactions CSV / Portfolio Report */}
          <div className="relative" ref={exportMenuRef}>
            <button
              type="button"
              onClick={() => setExportOpen((v) => !v)}
              aria-haspopup="menu"
              aria-expanded={exportOpen}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-[#17233A] border border-[#BFD4E8] dark:border-[#2E4263] hover:bg-[#F2F7FD] dark:hover:bg-[#1E2E4A] rounded-lg transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Export</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
            </button>

            {exportOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-1.5 w-64 rounded-xl bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] shadow-xl py-1.5 z-30"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={handleExportCsv}
                  className="w-full px-3.5 py-2.5 text-left text-xs text-slate-800 dark:text-slate-100 hover:bg-[#F2F7FD] dark:hover:bg-[#17233A] flex items-center gap-2.5 cursor-pointer"
                >
                  <FileSpreadsheet className="w-4 h-4 text-[#0F5132] dark:text-emerald-400 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="font-semibold">Transactions CSV (.csv)</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {sim.orders.length} executed trade{sim.orders.length === 1 ? '' : 's'} for Excel/Sheets
                    </div>
                  </div>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={handleExportReport}
                  className="w-full px-3.5 py-2.5 text-left text-xs text-slate-800 dark:text-slate-100 hover:bg-[#F2F7FD] dark:hover:bg-[#17233A] flex items-center gap-2.5 cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-[#0F5132] dark:text-emerald-400 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="font-semibold">Portfolio Report (.txt)</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">KPIs, holdings, open &amp; closed trades</div>
                  </div>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => void handleCopyReport()}
                  className="w-full px-3.5 py-2.5 text-left text-xs text-slate-800 dark:text-slate-100 hover:bg-[#F2F7FD] dark:hover:bg-[#17233A] flex items-center gap-2.5 cursor-pointer"
                >
                  <Copy className="w-4 h-4 text-[#0F5132] dark:text-emerald-400 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="font-semibold">Copy Summary Report</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">Paste into notes or tracking journal</div>
                  </div>
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={resetSimulator}
            title="Reset virtual account to ₹1,00,000"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-[#17233A] border border-[#BFD4E8] dark:border-[#2E4263] hover:bg-[#F2F7FD] dark:hover:bg-[#1E2E4A] rounded-lg transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </header>

      {/* Live Scrolling-Style Market Watch Strip */}
      <div className="flex gap-2 overflow-x-auto pb-1" aria-label="Simulated live ticker bar">
        {SIMULATOR_TICKERS.map((ticker) => {
          const live = liveMap[ticker.symbol];
          const p = live?.last ?? ticker.basePrice;
          const prevC = live?.prevClose ?? ticker.basePrice;
          const pct = prevC > 0 ? ((p - prevC) / prevC) * 100 : 0;
          const isUp = pct >= 0;
          const isSelected = ticker.symbol === selectedSymbol;
          const flashClass =
            live?.lastMove === 'up'
              ? 'text-[#0F5132] dark:text-emerald-400'
              : live?.lastMove === 'down'
              ? 'text-[#991B1B] dark:text-rose-400'
              : 'text-slate-900 dark:text-slate-100';

          return (
            <button
              key={ticker.symbol}
              type="button"
              onClick={() => {
                setSelectedSymbol(ticker.symbol);
                setFeedback(null);
              }}
              className={`min-w-[144px] shrink-0 text-left px-3.5 py-2.5 rounded-xl border transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-emerald-50 dark:bg-emerald-950/45 border-[#0F5132] dark:border-emerald-500'
                  : 'bg-white dark:bg-[#111A2E] border-[#CFE0F0] dark:border-[#243552] hover:bg-[#F2F7FD] dark:hover:bg-[#17233A]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                  {ticker.symbol}
                </span>
                <span className={`font-mono tabular-nums ${isUp ? 'text-[#0F5132] dark:text-emerald-400' : 'text-[#991B1B] dark:text-rose-400'}`}>
                  {isUp ? '+' : ''}
                  {pct.toFixed(2)}%
                </span>
              </div>
              <div className={`mt-1 text-sm font-mono font-semibold tabular-nums transition-colors ${flashClass}`}>
                {formatINR(p, 2)}
              </div>
            </button>
          );
        })}
      </div>

      {/* Portfolio KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 border border-[#CFE0F0] dark:border-[#243552] rounded-xl bg-white dark:bg-[#111A2E] overflow-hidden">
        <div className="p-4 border-b lg:border-b-0 border-r border-[#CFE0F0] dark:border-[#243552]">
          <div className="text-[11px] text-slate-500 dark:text-slate-400">Total Equity</div>
          <div className="mt-0.5 text-lg font-semibold font-mono tabular-nums text-slate-900 dark:text-slate-100">
            {formatINR(totalEquity, 2)}
          </div>
          <div
            className={`text-[11px] font-mono tabular-nums ${
              totalReturn >= 0 ? 'text-[#0F5132] dark:text-emerald-400' : 'text-[#991B1B] dark:text-rose-400'
            }`}
          >
            {totalReturn >= 0 ? '+' : ''}
            {formatINR(totalReturn, 2)} ({totalReturnPct >= 0 ? '+' : ''}
            {totalReturnPct.toFixed(2)}%)
          </div>
        </div>
        <div className="p-4 border-b lg:border-b-0 lg:border-r border-[#CFE0F0] dark:border-[#243552]">
          <div className="text-[11px] text-slate-500 dark:text-slate-400">Available Virtual Cash</div>
          <div className="mt-0.5 text-lg font-semibold font-mono tabular-nums text-slate-900 dark:text-slate-100">
            {formatINR(sim.cash, 2)}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
            Invested: {formatINR(totalCostBasis, 0)}
          </div>
        </div>
        <div className="p-4 border-r border-[#CFE0F0] dark:border-[#243552]">
          <div className="text-[11px] text-slate-500 dark:text-slate-400">Unrealized P&amp;L</div>
          <div
            className={`mt-0.5 text-lg font-semibold font-mono tabular-nums ${
              unrealizedPnl >= 0 ? 'text-[#0F5132] dark:text-emerald-400' : 'text-[#991B1B] dark:text-rose-400'
            }`}
          >
            {unrealizedPnl >= 0 ? '+' : ''}
            {formatINR(unrealizedPnl, 2)}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
            {sim.holdings.length} open holding{sim.holdings.length === 1 ? '' : 's'}
          </div>
        </div>
        <div className="p-4">
          <div className="text-[11px] text-slate-500 dark:text-slate-400">Realized P&amp;L</div>
          <div
            className={`mt-0.5 text-lg font-semibold font-mono tabular-nums ${
              sim.realizedPnl >= 0 ? 'text-[#0F5132] dark:text-emerald-400' : 'text-[#991B1B] dark:text-rose-400'
            }`}
          >
            {sim.realizedPnl >= 0 ? '+' : ''}
            {formatINR(sim.realizedPnl, 2)}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
            {sim.orders.length} executed · {sim.pendingOrders.length} pending
          </div>
        </div>
      </section>

      {/* Main Trading Stage: Live Chart + Depth (Left 8) | Smart Order Ticket (Right 4) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Live Chart & Market Depth */}
        <div className="lg:col-span-8 space-y-5">
          {/* Chart Panel */}
          <section className="bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl overflow-hidden">
            {/* Active Ticker Header */}
            <div className="px-5 py-4 bg-[#F2F7FD] dark:bg-[#17233A] border-b border-[#CFE0F0] dark:border-[#243552] flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-0.5">
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <span className="font-mono text-lg font-bold text-slate-900 dark:text-slate-50">
                    {activeTicker.symbol}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {activeTicker.sector.en} · NSE-style Mock
                  </span>
                </div>
                <BilingualText
                  text={activeTicker.name}
                  className="text-xs text-slate-600 dark:text-slate-300"
                  knClassName="text-[11px] text-slate-500 dark:text-slate-400"
                />
              </div>

              <div className="text-right">
                <div
                  className={`font-mono text-2xl font-semibold tabular-nums leading-none ${
                    activeLive?.lastMove === 'down'
                      ? 'text-[#991B1B] dark:text-rose-400'
                      : 'text-[#0F5132] dark:text-emerald-400'
                  }`}
                >
                  {formatINR(activePrice, 2)}
                </div>
                <div
                  className={`mt-1 text-xs font-mono tabular-nums ${
                    activeDayChange >= 0
                      ? 'text-[#0F5132] dark:text-emerald-400'
                      : 'text-[#991B1B] dark:text-rose-400'
                  }`}
                >
                  {activeDayChange >= 0 ? '+' : ''}
                  {formatINR(activeDayChange, 2)} ({activeDayPct >= 0 ? '+' : ''}
                  {activeDayPct.toFixed(2)}%)
                </div>
              </div>
            </div>

            {/* Chart Toolbar */}
            <div className="px-5 py-2.5 border-b border-[#DCE9F5] dark:border-[#1E2E47] flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono tabular-nums text-slate-600 dark:text-slate-300">
                <span>O: <strong className="text-slate-900 dark:text-slate-100">{activeLive ? formatINR(activeLive.open, 2) : '—'}</strong></span>
                <span>H: <strong className="text-[#0F5132] dark:text-emerald-400">{activeLive ? formatINR(activeLive.high, 2) : '—'}</strong></span>
                <span>L: <strong className="text-[#991B1B] dark:text-rose-400">{activeLive ? formatINR(activeLive.low, 2) : '—'}</strong></span>
                <span>PC: <strong className="text-slate-900 dark:text-slate-100">{activeLive ? formatINR(activeLive.prevClose, 2) : '—'}</strong></span>
                <span>Vol: <strong className="text-slate-900 dark:text-slate-100">{activeLive ? activeLive.volume.toLocaleString('en-IN') : '—'}</strong></span>
              </div>

              <div className="flex items-center gap-2">
                <div className="inline-flex p-0.5 bg-[#DCE9F5] dark:bg-[#17233A] rounded-md border border-[#CFE0F0] dark:border-[#243552]">
                  {(['intraday', '30d'] as ChartRange[]).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setChartRange(r)}
                      className={`px-2.5 py-1 text-[11px] font-medium rounded cursor-pointer ${
                        chartRange === r
                          ? 'bg-white dark:bg-[#0B1220] text-slate-900 dark:text-slate-100'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {r === 'intraday' ? 'Live Intraday' : '30D Daily'}
                    </button>
                  ))}
                </div>

                {chartRange === 'intraday' && (
                  <div className="inline-flex p-0.5 bg-[#DCE9F5] dark:bg-[#17233A] rounded-md border border-[#CFE0F0] dark:border-[#243552]">
                    <button
                      type="button"
                      aria-label="Candlestick chart"
                      onClick={() => setChartStyle('candle')}
                      className={`p-1 rounded cursor-pointer ${
                        chartStyle === 'candle'
                          ? 'bg-white dark:bg-[#0B1220] text-[#0F5132] dark:text-emerald-400'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <BarChart2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label="Line chart"
                      onClick={() => setChartStyle('line')}
                      className={`p-1 rounded cursor-pointer ${
                        chartStyle === 'line'
                          ? 'bg-white dark:bg-[#0B1220] text-[#0F5132] dark:text-emerald-400'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Technical Indicator Overlays Bar */}
            <div className="px-4 py-2 border-b border-[#DCE9F5] dark:border-[#1E2E47] bg-[#F8FBFE] dark:bg-[#0E1729] flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-slate-500 dark:text-slate-400 mr-1">Overlays:</span>
                <button
                  type="button"
                  aria-pressed={showSma}
                  onClick={() => setShowSma((v) => !v)}
                  className={`px-2 py-0.5 font-medium rounded border cursor-pointer transition-colors ${
                    showSma
                      ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-400/80 dark:border-amber-600 text-amber-900 dark:text-amber-300'
                      : 'bg-white dark:bg-[#111A2E] border-[#CFE0F0] dark:border-[#243552] text-slate-600 dark:text-slate-400'
                  }`}
                >
                  SMA (5)
                </button>
                <button
                  type="button"
                  aria-pressed={showEma}
                  onClick={() => setShowEma((v) => !v)}
                  className={`px-2 py-0.5 font-medium rounded border cursor-pointer transition-colors ${
                    showEma
                      ? 'bg-sky-50 dark:bg-sky-950/50 border-sky-400/80 dark:border-sky-500 text-sky-900 dark:text-sky-300'
                      : 'bg-white dark:bg-[#111A2E] border-[#CFE0F0] dark:border-[#243552] text-slate-600 dark:text-slate-400'
                  }`}
                >
                  EMA (8)
                </button>
                {chartRange === 'intraday' && (
                  <button
                    type="button"
                    aria-pressed={showVolume}
                    onClick={() => setShowVolume((v) => !v)}
                    className={`px-2 py-0.5 font-medium rounded border cursor-pointer transition-colors ${
                      showVolume
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-400/80 dark:border-emerald-600 text-[#0F5132] dark:text-emerald-300'
                        : 'bg-white dark:bg-[#111A2E] border-[#CFE0F0] dark:border-[#243552] text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Volume
                  </button>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-3 font-mono tabular-nums text-[11px]">
                {showSma && (
                  <span className="text-amber-700 dark:text-amber-400">
                    SMA5{' '}
                    {(() => {
                      const src =
                        chartRange === 'intraday'
                          ? (activeLive?.candles.map((c) => c.close) || [activePrice])
                          : activeTicker.priceSeries.slice(0, sim.day + 1);
                      const arr = computeSMA(src, 5);
                      const last = arr[arr.length - 1];
                      return typeof last === 'number' ? last.toFixed(2) : '—';
                    })()}
                  </span>
                )}
                {showEma && (
                  <span className="text-sky-700 dark:text-sky-400">
                    EMA8{' '}
                    {(() => {
                      const src =
                        chartRange === 'intraday'
                          ? (activeLive?.candles.map((c) => c.close) || [activePrice])
                          : activeTicker.priceSeries.slice(0, sim.day + 1);
                      const arr = computeEMA(src, 8);
                      const last = arr[arr.length - 1];
                      return typeof last === 'number' ? last.toFixed(2) : '—';
                    })()}
                  </span>
                )}
              </div>
            </div>

            {/* Responsive SVG Price Chart */}
            <div className="p-4">
              {chartRange === 'intraday' && chartStyle === 'candle' && activeLive ? (
                <CandlestickChart
                  candles={activeLive.candles}
                  livePrice={activePrice}
                  avgBuyPrice={activeHolding?.avgPrice}
                  showSma={showSma}
                  showEma={showEma}
                  showVolume={showVolume}
                />
              ) : (
                <AreaPriceChart
                  values={
                    chartRange === 'intraday'
                      ? activeLive?.ticks || [activePrice]
                      : activeTicker.priceSeries.slice(0, sim.day + 1)
                  }
                  volumes={
                    chartRange === 'intraday' && showVolume && activeLive
                      ? activeLive.candles.map((c) => c.volume ?? 0)
                      : undefined
                  }
                  showSma={showSma}
                  showEma={showEma}
                  avgBuyPrice={activeHolding?.avgPrice}
                  positive={
                    chartRange === 'intraday'
                      ? activeDayChange >= 0
                      : activeTicker.priceSeries[sim.day] >= activeTicker.priceSeries[0]
                  }
                />
              )}
            </div>
          </section>

          {/* Simulated Level-2 Market Depth (Top 5 Bids / Asks) */}
          <section className="bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl overflow-hidden">
            <div className="px-5 py-3 bg-[#F2F7FD] dark:bg-[#17233A] border-b border-[#CFE0F0] dark:border-[#243552] flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 font-semibold text-slate-900 dark:text-slate-100">
                <Activity className="w-3.5 h-3.5 text-[#0F5132] dark:text-emerald-400" aria-hidden="true" />
                <span>Simulated Market Depth (Click any price to fill Limit order)</span>
              </div>
              <span className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                Total Bids {marketDepth.totalBidQty.toLocaleString('en-IN')} · Asks {marketDepth.totalAskQty.toLocaleString('en-IN')}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#CFE0F0] dark:divide-[#243552] text-xs font-mono tabular-nums">
              {/* Bids */}
              <div className="p-3 space-y-1">
                <div className="grid grid-cols-3 text-[10px] font-sans font-semibold text-slate-500 dark:text-slate-400 px-2 pb-1">
                  <span>Bid Price</span>
                  <span className="text-center">Orders</span>
                  <span className="text-right">Qty</span>
                </div>
                {marketDepth.bids.map((row, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setOrderType('LIMIT');
                      setOrderSide('BUY');
                      setLimitPriceInput(row.price.toFixed(2));
                    }}
                    className="relative w-full grid grid-cols-3 items-center px-2 py-1.5 rounded overflow-hidden hover:bg-emerald-50/70 dark:hover:bg-emerald-950/30 cursor-pointer text-left"
                  >
                    <span
                      className="absolute inset-y-0 right-0 bg-emerald-500/12 dark:bg-emerald-500/15 pointer-events-none"
                      style={{ width: `${(row.qty / marketDepth.maxQty) * 100}%` }}
                      aria-hidden="true"
                    />
                    <span className="relative text-[#0F5132] dark:text-emerald-400 font-semibold">
                      {formatINR(row.price, 2)}
                    </span>
                    <span className="relative text-center text-slate-500 dark:text-slate-400">
                      {row.orders}
                    </span>
                    <span className="relative text-right text-slate-800 dark:text-slate-200">
                      {row.qty}
                    </span>
                  </button>
                ))}
              </div>

              {/* Asks */}
              <div className="p-3 space-y-1">
                <div className="grid grid-cols-3 text-[10px] font-sans font-semibold text-slate-500 dark:text-slate-400 px-2 pb-1">
                  <span>Ask Price</span>
                  <span className="text-center">Orders</span>
                  <span className="text-right">Qty</span>
                </div>
                {marketDepth.asks.map((row, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setOrderType('LIMIT');
                      setOrderSide('SELL');
                      setLimitPriceInput(row.price.toFixed(2));
                    }}
                    className="relative w-full grid grid-cols-3 items-center px-2 py-1.5 rounded overflow-hidden hover:bg-rose-50/70 dark:hover:bg-rose-950/30 cursor-pointer text-left"
                  >
                    <span
                      className="absolute inset-y-0 left-0 bg-rose-500/12 dark:bg-rose-500/15 pointer-events-none"
                      style={{ width: `${(row.qty / marketDepth.maxQty) * 100}%` }}
                      aria-hidden="true"
                    />
                    <span className="relative text-[#991B1B] dark:text-rose-400 font-semibold">
                      {formatINR(row.price, 2)}
                    </span>
                    <span className="relative text-center text-slate-500 dark:text-slate-400">
                      {row.orders}
                    </span>
                    <span className="relative text-right text-slate-800 dark:text-slate-200">
                      {row.qty}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Right: Smart Order Ticket */}
        <section className="lg:col-span-4 bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl p-5 space-y-4 h-fit lg:sticky lg:top-20">
          <div className="space-y-1">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-mono text-base font-bold text-slate-900 dark:text-slate-100">
                {activeTicker.symbol}
              </span>
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                CNC · Delivery (T+1)
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              {activeTicker.summary.en} · P/E {activeTicker.peRatioIllustrative} · Held:{' '}
              <strong className="font-mono text-slate-800 dark:text-slate-200">
                {activeHolding?.quantity || 0}
              </strong>
            </p>
          </div>

          {/* BUY / SELL */}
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
              BUY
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
              SELL
            </button>
          </div>

          {/* Order Type: Market / Limit / Stop-Loss */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-medium text-slate-600 dark:text-slate-400">Order Type</div>
            <div className="grid grid-cols-3 gap-1 p-1 bg-[#F2F7FD] dark:bg-[#17233A] border border-[#CFE0F0] dark:border-[#243552] rounded-lg">
              {(
                [
                  ['MARKET', 'Market'],
                  ['LIMIT', 'Limit'],
                  ['SL', 'Stop-Loss'],
                ] as [OrderType, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setOrderType(key);
                    if (key !== 'MARKET') setLimitPriceInput(activePrice.toFixed(2));
                  }}
                  className={`py-1.5 text-[11px] font-medium rounded-md cursor-pointer transition-colors ${
                    orderType === key
                      ? 'bg-white dark:bg-[#0B1220] text-slate-900 dark:text-slate-100 shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity + Presets */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300" htmlFor="sim-qty">
                Quantity (Shares)
              </label>
              <button
                type="button"
                onClick={setMaxQty}
                className="text-[11px] font-medium text-[#0F5132] dark:text-emerald-400 hover:underline cursor-pointer"
              >
                Use Max
              </button>
            </div>
            <input
              id="sim-qty"
              type="number"
              min={1}
              step={1}
              value={orderQty}
              onChange={(e) => setOrderQty(Math.max(1, Math.floor(Number(e.target.value) || 1)))}
              className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white dark:bg-[#0B1220] text-slate-900 dark:text-slate-100 border border-[#BFD4E8] dark:border-[#2E4263] rounded-lg focus:border-[#0F5132] dark:focus:border-emerald-400 focus:outline-none"
            />
            <div className="grid grid-cols-4 gap-1.5">
              {[1, 5, 10, 25].map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setOrderQty(q)}
                  className="py-1 text-[11px] font-mono bg-[#F2F7FD] dark:bg-[#17233A] border border-[#CFE0F0] dark:border-[#243552] hover:border-[#0F5132] dark:hover:border-emerald-500 rounded-md text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Price Input (Limit / SL) */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-700 dark:text-slate-300" htmlFor="sim-price">
              {orderType === 'MARKET'
                ? 'Execution Price (Live Market)'
                : orderType === 'LIMIT'
                ? 'Limit Price (₹)'
                : 'Stop-Loss Trigger Price (₹)'}
            </label>
            {orderType === 'MARKET' ? (
              <div className="px-3 py-2 text-sm font-mono tabular-nums bg-[#F2F7FD] dark:bg-[#17233A] border border-[#CFE0F0] dark:border-[#243552] rounded-lg text-slate-700 dark:text-slate-200">
                {formatINR(activePrice, 2)} (LTP)
              </div>
            ) : (
              <input
                id="sim-price"
                type="number"
                min={0.05}
                step={0.05}
                value={limitPriceInput}
                onChange={(e) => setLimitPriceInput(e.target.value)}
                className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white dark:bg-[#0B1220] text-slate-900 dark:text-slate-100 border border-[#BFD4E8] dark:border-[#2E4263] rounded-lg focus:border-[#0F5132] dark:focus:border-emerald-400 focus:outline-none"
              />
            )}
            {orderType === 'LIMIT' && (
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {orderSide === 'BUY'
                  ? 'Fills automatically when live price drops to or below your limit.'
                  : 'Fills automatically when live price rises to or above your limit.'}
              </p>
            )}
            {orderType === 'SL' && (
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {orderSide === 'SELL'
                  ? 'Protects downside: triggers when live price drops to or below trigger.'
                  : 'Breakout entry: triggers when live price rises to or above trigger.'}
              </p>
            )}
          </div>

          {/* Statutory Charge Summary */}
          <dl className="space-y-1.5 pt-2 border-t border-[#DCE9F5] dark:border-[#1E2E47] text-xs">
            <div className="flex justify-between">
              <dt className="text-slate-600 dark:text-slate-300">Order Value</dt>
              <dd className="font-mono tabular-nums text-slate-900 dark:text-slate-100">
                {formatINR(previewTurnover, 2)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-600 dark:text-slate-300">STT + Stamp + Exch + GST</dt>
              <dd className="font-mono tabular-nums text-slate-700 dark:text-slate-200">
                {formatINR(previewCharges.total, 2)}
              </dd>
            </div>
            <div className="flex justify-between pt-2 border-t border-[#DCE9F5] dark:border-[#1E2E47] font-semibold">
              <dt className="text-slate-900 dark:text-slate-100">
                {orderSide === 'BUY' ? 'Cash Required' : 'Est. Net Credit'}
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
            onClick={() => executeOrder()}
            className={`w-full py-2.5 text-sm font-medium text-white rounded-lg transition-colors cursor-pointer ${
              orderSide === 'BUY'
                ? 'bg-[#0F5132] hover:bg-[#0B3E26] dark:bg-emerald-600 dark:hover:bg-emerald-500'
                : 'bg-[#991B1B] hover:bg-[#7F1D1D] dark:bg-rose-600 dark:hover:bg-rose-500'
            }`}
          >
            {orderType === 'MARKET'
              ? `Place ${orderSide} @ Market`
              : `Queue ${orderType} ${orderSide}`}
          </button>

          {feedback && (
            <div
              className={`p-3 rounded-lg text-xs border ${
                feedback.kind === 'ok'
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800/60 text-[#0F5132] dark:text-emerald-300'
                  : feedback.kind === 'info'
                  ? 'bg-[#DCE9F5]/80 dark:bg-[#17233A] border-[#BFD4E8] dark:border-[#2E4263] text-slate-800 dark:text-slate-200'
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

      {/* Bottom Tabbed Trading Blotter */}
      <section className="bg-white dark:bg-[#111A2E] border border-[#CFE0F0] dark:border-[#243552] rounded-xl overflow-hidden">
        <div className="px-4 py-2.5 bg-[#F2F7FD] dark:bg-[#17233A] border-b border-[#CFE0F0] dark:border-[#243552] flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center p-1 bg-[#DCE9F5] dark:bg-[#0B1220] border border-[#CFE0F0] dark:border-[#243552] rounded-lg overflow-x-auto max-w-full">
            {(
              [
                ['holdings', `Holdings (${sim.holdings.length})`],
                ['open', `Open Orders (${sim.pendingOrders.length})`],
                ['history', `Executed (${sim.orders.length})`],
                ['tape', `Live Tape (${tape.length})`],
              ] as [BlotterTab, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setBlotterTab(key)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap cursor-pointer transition-colors ${
                  blotterTab === key
                    ? 'bg-white dark:bg-[#17233A] text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Saved automatically to localStorage
          </span>
        </div>

        {blotterTab === 'holdings' && (
          sim.holdings.length === 0 ? (
            <div className="p-10 text-center text-xs text-slate-500 dark:text-slate-400">
              No shares held yet. Select any fictional ticker above and place a simulated BUY order.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#CFE0F0] dark:border-[#243552] text-slate-600 dark:text-slate-300">
                    <th className="px-4 py-2.5">Ticker</th>
                    <th className="px-4 py-2.5 text-right">Qty</th>
                    <th className="px-4 py-2.5 text-right">Avg Buy</th>
                    <th className="px-4 py-2.5 text-right">LTP</th>
                    <th className="px-4 py-2.5 text-right">Market Value</th>
                    <th className="px-4 py-2.5 text-right">Unrealized P&amp;L</th>
                    <th className="px-4 py-2.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE9F5] dark:divide-[#1E2E47]">
                  {sim.holdings.map((h) => {
                    const mkt = getCurrentPrice(h.symbol);
                    const val = mkt * h.quantity;
                    const pnl = (mkt - h.avgPrice) * h.quantity;
                    const pnlPct = h.avgPrice > 0 ? ((mkt - h.avgPrice) / h.avgPrice) * 100 : 0;
                    return (
                      <tr key={h.symbol} className="hover:bg-[#F2F7FD]/70 dark:hover:bg-[#17233A]/70">
                        <td className="px-4 py-3">
                          <button
                            type="button"
                            onClick={() => setSelectedSymbol(h.symbol)}
                            className="font-mono font-semibold text-[#0F5132] dark:text-emerald-400 hover:underline cursor-pointer"
                          >
                            {h.symbol}
                          </button>
                        </td>
                        <td className="px-4 py-3 text-right font-mono tabular-nums text-slate-700 dark:text-slate-200">{h.quantity}</td>
                        <td className="px-4 py-3 text-right font-mono tabular-nums text-slate-700 dark:text-slate-200">{formatINR(h.avgPrice, 2)}</td>
                        <td className="px-4 py-3 text-right font-mono tabular-nums text-slate-900 dark:text-slate-100">{formatINR(mkt, 2)}</td>
                        <td className="px-4 py-3 text-right font-mono tabular-nums text-slate-900 dark:text-slate-100">{formatINR(val, 2)}</td>
                        <td
                          className={`px-4 py-3 text-right font-mono tabular-nums ${
                            pnl >= 0 ? 'text-[#0F5132] dark:text-emerald-400' : 'text-[#991B1B] dark:text-rose-400'
                          }`}
                        >
                          {pnl >= 0 ? '+' : ''}
                          {formatINR(pnl, 2)} ({pnlPct >= 0 ? '+' : ''}
                          {pnlPct.toFixed(2)}%)
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => executeOrder('SELL', h.symbol, h.quantity)}
                            className="px-2.5 py-1 text-[11px] font-medium text-[#991B1B] dark:text-rose-300 bg-red-50 dark:bg-rose-950/40 border border-red-200 dark:border-rose-800/60 hover:bg-red-100 dark:hover:bg-rose-900/50 rounded-md cursor-pointer"
                          >
                            Exit All
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )
        )}

        {blotterTab === 'open' && (
          sim.pendingOrders.length === 0 ? (
            <div className="p-10 text-center text-xs text-slate-500 dark:text-slate-400">
              No pending Limit or Stop-Loss orders. Try placing a Limit BUY slightly below the current LTP to watch it auto-fill on live ticks.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#CFE0F0] dark:border-[#243552] text-slate-600 dark:text-slate-300">
                    <th className="px-4 py-2.5">Type / Side</th>
                    <th className="px-4 py-2.5">Ticker</th>
                    <th className="px-4 py-2.5 text-right">Qty</th>
                    <th className="px-4 py-2.5 text-right">Target Price</th>
                    <th className="px-4 py-2.5 text-right">Live LTP</th>
                    <th className="px-4 py-2.5 text-right">Cancel</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE9F5] dark:divide-[#1E2E47]">
                  {sim.pendingOrders.map((ord) => {
                    const ltp = getCurrentPrice(ord.symbol);
                    return (
                      <tr key={ord.id}>
                        <td className="px-4 py-3 font-semibold">
                          <span className={ord.side === 'BUY' ? 'text-[#0F5132] dark:text-emerald-400' : 'text-[#991B1B] dark:text-rose-400'}>
                            {ord.orderType} {ord.side}
                          </span>
                          <div className="text-[10px] font-normal text-slate-500 dark:text-slate-400">{ord.createdAt}</div>
                        </td>
                        <td className="px-4 py-3 font-mono font-semibold text-slate-900 dark:text-slate-100">{ord.symbol}</td>
                        <td className="px-4 py-3 text-right font-mono tabular-nums text-slate-700 dark:text-slate-200">{ord.quantity}</td>
                        <td className="px-4 py-3 text-right font-mono tabular-nums font-medium text-slate-900 dark:text-slate-100">{formatINR(ord.targetPrice, 2)}</td>
                        <td className="px-4 py-3 text-right font-mono tabular-nums text-slate-600 dark:text-slate-300">{formatINR(ltp, 2)}</td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => cancelPendingOrder(ord.id)}
                            aria-label={`Cancel pending ${ord.symbol} order`}
                            className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-slate-600 dark:text-slate-300 hover:text-[#991B1B] dark:hover:text-rose-400 cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Cancel</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )
        )}

        {blotterTab === 'history' && (
          sim.orders.length === 0 ? (
            <div className="p-10 text-center text-xs text-slate-500 dark:text-slate-400">
              Executed simulated trade receipts will appear here.
            </div>
          ) : (
            <div className="max-h-72 overflow-y-auto divide-y divide-[#DCE9F5] dark:divide-[#1E2E47] text-xs">
              {sim.orders.map((ord) => (
                <div key={ord.id} className="px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span
                      className={`font-semibold ${
                        ord.side === 'BUY' ? 'text-[#0F5132] dark:text-emerald-400' : 'text-[#991B1B] dark:text-rose-400'
                      }`}
                    >
                      {ord.orderType} {ord.side}
                    </span>{' '}
                    <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">{ord.symbol}</span>{' '}
                    <span className="text-slate-600 dark:text-slate-300 tabular-nums">
                      × {ord.quantity} @ {formatINR(ord.price, 2)}
                    </span>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {ord.timestamp} · Day {ord.day + 1} · Charges {formatINR(ord.charges, 2)}
                      {typeof ord.realizedPnl === 'number' && (
                        <>
                          {' · '}
                          <span className={ord.realizedPnl >= 0 ? 'text-[#0F5132] dark:text-emerald-400' : 'text-[#991B1B] dark:text-rose-400'}>
                            P&amp;L {ord.realizedPnl >= 0 ? '+' : ''}{formatINR(ord.realizedPnl, 2)}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="font-mono tabular-nums text-slate-900 dark:text-slate-100 font-medium">
                    {ord.netCashImpact >= 0 ? '+' : ''}
                    {formatINR(ord.netCashImpact, 2)}
                  </div>
                </div>
              ))}
            </div>
          )
        )}

        {blotterTab === 'tape' && (
          tape.length === 0 ? (
            <div className="p-10 text-center text-xs text-slate-500 dark:text-slate-400">
              {isLive ? 'Waiting for next simulated print…' : 'Resume the simulated live feed to see incoming prints.'}
            </div>
          ) : (
            <div className="max-h-72 overflow-y-auto">
              <table className="w-full text-left border-collapse text-xs font-mono tabular-nums">
                <thead>
                  <tr className="border-b border-[#CFE0F0] dark:border-[#243552] text-slate-500 dark:text-slate-400 font-sans">
                    <th className="px-4 py-2">Time</th>
                    <th className="px-4 py-2">Ticker</th>
                    <th className="px-4 py-2">Side</th>
                    <th className="px-4 py-2 text-right">Qty</th>
                    <th className="px-4 py-2 text-right">Print Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE9F5] dark:divide-[#1E2E47]">
                  {tape.map((item) => (
                    <tr key={item.id}>
                      <td className="px-4 py-2 text-slate-500 dark:text-slate-400">{item.time}</td>
                      <td className="px-4 py-2 text-slate-900 dark:text-slate-100 font-semibold">{item.symbol}</td>
                      <td className={`px-4 py-2 font-semibold ${item.side === 'BUY' ? 'text-[#0F5132] dark:text-emerald-400' : 'text-[#991B1B] dark:text-rose-400'}`}>
                        {item.side}
                      </td>
                      <td className="px-4 py-2 text-right text-slate-700 dark:text-slate-200">{item.qty}</td>
                      <td className={`px-4 py-2 text-right font-semibold ${item.side === 'BUY' ? 'text-[#0F5132] dark:text-emerald-400' : 'text-[#991B1B] dark:text-rose-400'}`}>
                        {formatINR(item.price, 2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        )}
      </section>
    </div>
  );
};

/* --- Responsive SVG Candlestick Chart --- */
const CandlestickChart: React.FC<{
  candles: Candle[];
  livePrice: number;
  avgBuyPrice?: number;
  showSma?: boolean;
  showEma?: boolean;
  showVolume?: boolean;
}> = ({ candles, livePrice, avgBuyPrice, showSma = false, showEma = false, showVolume = false }) => {
  const w = 680;
  const h = 240;
  const padTop = 18;
  const padBottom = showVolume ? 50 : 18;
  const padLeft = 10;
  const padRight = 64;

  const closes = candles.map((c) => c.close);
  const sma5 = showSma ? computeSMA(closes, 5) : [];
  const ema8 = showEma ? computeEMA(closes, 8) : [];

  const lows = candles.map((c) => c.low);
  const highs = candles.map((c) => c.high);
  if (typeof avgBuyPrice === 'number') {
    lows.push(avgBuyPrice);
    highs.push(avgBuyPrice);
  }
  const minVal = Math.min(...lows);
  const maxVal = Math.max(...highs);
  const span = Math.max(0.5, maxVal - minVal);
  const innerW = w - padLeft - padRight;
  const innerH = h - padTop - padBottom;

  const yOf = (v: number) => padTop + ((maxVal - v) / span) * innerH;
  const slotW = innerW / Math.max(candles.length, 1);
  const bodyW = Math.max(4, Math.min(14, slotW * 0.62));
  const yTicks = [maxVal, maxVal - span * 0.5, minVal];

  const maxVol = showVolume ? Math.max(1, ...candles.map((c) => c.volume ?? 0)) : 1;
  const volBaseY = h - 6;
  const volMaxH = 34;

  const buildPath = (series: (number | null)[]) =>
    series
      .map((val, idx) => {
        if (val === null) return null;
        const cx = padLeft + idx * slotW + slotW / 2;
        return `${cx.toFixed(1)},${yOf(val).toFixed(1)}`;
      })
      .filter((p): p is string => p !== null)
      .join(' ');

  const smaPts = showSma ? buildPath(sma5) : '';
  const emaPts = showEma ? buildPath(ema8) : '';

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-[230px] overflow-visible" role="img" aria-label="Simulated intraday candlestick chart">
      {yTicks.map((tv, i) => {
        const y = yOf(tv);
        return (
          <g key={i}>
            <line x1={padLeft} y1={y} x2={w - padRight} y2={y} stroke="currentColor" strokeOpacity="0.12" strokeDasharray="3 3" />
            <text x={w - padRight + 8} y={y + 4} fontSize="10" fill="currentColor" opacity="0.65" fontFamily="var(--font-mono)">
              {tv.toFixed(1)}
            </text>
          </g>
        );
      })}

      {/* Volume Histogram Bars */}
      {showVolume &&
        candles.map((c, idx) => {
          const cx = padLeft + idx * slotW + slotW / 2;
          const isUp = c.close >= c.open;
          const vh = Math.max(2, ((c.volume ?? 0) / maxVol) * volMaxH);
          return (
            <rect
              key={`v-${idx}`}
              x={cx - bodyW / 2}
              y={volBaseY - vh}
              width={bodyW}
              height={vh}
              fill={isUp ? '#10B981' : '#F43F5E'}
              fillOpacity="0.28"
              rx="1"
            />
          );
        })}

      {/* Avg Buy Price Line */}
      {typeof avgBuyPrice === 'number' && (
        <g>
          <line
            x1={padLeft}
            y1={yOf(avgBuyPrice)}
            x2={w - padRight}
            y2={yOf(avgBuyPrice)}
            stroke="#D97706"
            strokeWidth="1.25"
            strokeDasharray="4 4"
          />
          <text
            x={padLeft + 4}
            y={yOf(avgBuyPrice) - 4}
            fontSize="9.5"
            fill="#D97706"
            fontFamily="var(--font-mono)"
          >
            Avg {avgBuyPrice.toFixed(2)}
          </text>
        </g>
      )}

      {/* Candles */}
      {candles.map((c, idx) => {
        const cx = padLeft + idx * slotW + slotW / 2;
        const isUp = c.close >= c.open;
        const color = isUp ? '#10B981' : '#F43F5E';
        const bodyTop = yOf(Math.max(c.open, c.close));
        const bodyH = Math.max(2, Math.abs(yOf(c.open) - yOf(c.close)));
        return (
          <g key={idx}>
            <line x1={cx} y1={yOf(c.high)} x2={cx} y2={yOf(c.low)} stroke={color} strokeWidth="1.4" />
            <rect x={cx - bodyW / 2} y={bodyTop} width={bodyW} height={bodyH} fill={color} rx="1" />
          </g>
        );
      })}

      {/* Moving Average Overlays */}
      {smaPts && <polyline fill="none" stroke="#F59E0B" strokeWidth="1.75" points={smaPts} />}
      {emaPts && <polyline fill="none" stroke="#0EA5E9" strokeWidth="1.75" strokeDasharray="4 2" points={emaPts} />}

      {/* Live Price Horizontal Tag */}
      <g>
        <line x1={padLeft} y1={yOf(livePrice)} x2={w - padRight} y2={yOf(livePrice)} stroke="#0F5132" strokeOpacity="0.45" strokeDasharray="2 2" />
        <rect x={w - padRight + 2} y={yOf(livePrice) - 9} width={58} height={18} rx="4" fill="#0F5132" />
        <text x={w - padRight + 31} y={yOf(livePrice) + 3.5} textAnchor="middle" fontSize="10" fill="#FFFFFF" fontFamily="var(--font-mono)">
          {livePrice.toFixed(1)}
        </text>
      </g>
    </svg>
  );
};

/* --- Responsive SVG Area/Line Chart --- */
const AreaPriceChart: React.FC<{
  values: number[];
  positive: boolean;
  avgBuyPrice?: number;
  volumes?: number[];
  showSma?: boolean;
  showEma?: boolean;
}> = ({ values, positive, avgBuyPrice, volumes, showSma = false, showEma = false }) => {
  const w = 680;
  const h = 240;
  const padTop = 18;
  const hasVol = Array.isArray(volumes) && volumes.length > 0;
  const padBottom = hasVol ? 50 : 18;
  const padLeft = 10;
  const padRight = 64;

  const all = typeof avgBuyPrice === 'number' ? [...values, avgBuyPrice] : values;
  const minVal = Math.min(...all);
  const maxVal = Math.max(...all);
  const span = Math.max(0.5, maxVal - minVal);
  const innerW = w - padLeft - padRight;
  const innerH = h - padTop - padBottom;

  const xOf = (i: number) => padLeft + (values.length <= 1 ? innerW / 2 : (i / (values.length - 1)) * innerW);
  const yOf = (v: number) => padTop + ((maxVal - v) / span) * innerH;

  const linePts = values.map((v, i) => `${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`).join(' ');
  const areaPts = `${padLeft},${padTop + innerH} ${linePts} ${xOf(values.length - 1).toFixed(1)},${padTop + innerH}`;
  const strokeColor = positive ? '#10B981' : '#F43F5E';
  const live = values[values.length - 1] ?? 0;
  const yTicks = [maxVal, maxVal - span * 0.5, minVal];

  const smaPts = showSma
    ? computeSMA(values, 5)
        .map((v, i) => (v === null ? null : `${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`))
        .filter((p): p is string => p !== null)
        .join(' ')
    : '';
  const emaPts = showEma
    ? computeEMA(values, 8)
        .map((v, i) => (v === null ? null : `${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`))
        .filter((p): p is string => p !== null)
        .join(' ')
    : '';

  const maxVol = hasVol ? Math.max(1, ...(volumes as number[])) : 1;
  const volBaseY = h - 6;
  const volMaxH = 32;
  const volBarW = hasVol ? Math.max(3, Math.min(12, (innerW / (volumes as number[]).length) * 0.55)) : 4;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-[230px] overflow-visible" role="img" aria-label="Simulated price line chart">
      {yTicks.map((tv, i) => {
        const y = yOf(tv);
        return (
          <g key={i}>
            <line x1={padLeft} y1={y} x2={w - padRight} y2={y} stroke="currentColor" strokeOpacity="0.12" strokeDasharray="3 3" />
            <text x={w - padRight + 8} y={y + 4} fontSize="10" fill="currentColor" opacity="0.65" fontFamily="var(--font-mono)">
              {tv.toFixed(1)}
            </text>
          </g>
        );
      })}

      {hasVol &&
        (volumes as number[]).map((vol, idx) => {
          const vx = padLeft + ((idx + 0.5) / (volumes as number[]).length) * innerW;
          const vh = Math.max(2, (vol / maxVol) * volMaxH);
          return (
            <rect
              key={`lv-${idx}`}
              x={vx - volBarW / 2}
              y={volBaseY - vh}
              width={volBarW}
              height={vh}
              fill={strokeColor}
              fillOpacity="0.22"
              rx="1"
            />
          );
        })}

      <polygon points={areaPts} fill={strokeColor} fillOpacity="0.12" />
      <polyline fill="none" stroke={strokeColor} strokeWidth="2.2" points={linePts} />
      {smaPts && <polyline fill="none" stroke="#F59E0B" strokeWidth="1.75" points={smaPts} />}
      {emaPts && <polyline fill="none" stroke="#0EA5E9" strokeWidth="1.75" strokeDasharray="4 2" points={emaPts} />}

      {typeof avgBuyPrice === 'number' && (
        <g>
          <line
            x1={padLeft}
            y1={yOf(avgBuyPrice)}
            x2={w - padRight}
            y2={yOf(avgBuyPrice)}
            stroke="#D97706"
            strokeWidth="1.25"
            strokeDasharray="4 4"
          />
          <text x={padLeft + 4} y={yOf(avgBuyPrice) - 4} fontSize="9.5" fill="#D97706" fontFamily="var(--font-mono)">
            Avg {avgBuyPrice.toFixed(2)}
          </text>
        </g>
      )}

      <circle cx={xOf(values.length - 1)} cy={yOf(live)} r="3.5" fill={strokeColor} />
      <rect x={w - padRight + 2} y={yOf(live) - 9} width={58} height={18} rx="4" fill={strokeColor} />
      <text x={w - padRight + 31} y={yOf(live) + 3.5} textAnchor="middle" fontSize="10" fill="#FFFFFF" fontFamily="var(--font-mono)">
        {live.toFixed(1)}
      </text>
    </svg>
  );
};
