import { INITIAL_VIRTUAL_CASH } from '../data/simulatorData';

export interface ExportHolding {
  symbol: string;
  quantity: number;
  avgPrice: number;
  ltp: number;
}

export interface ExportOrder {
  id: string;
  day: number;
  timestamp: string;
  symbol: string;
  side: 'BUY' | 'SELL';
  orderType: 'MARKET' | 'LIMIT' | 'SL';
  quantity: number;
  price: number;
  charges: number;
  netCashImpact: number;
  realizedPnl?: number;
}

export interface ExportPendingOrder {
  id: string;
  day: number;
  createdAt: string;
  symbol: string;
  side: 'BUY' | 'SELL';
  orderType: 'LIMIT' | 'SL';
  quantity: number;
  targetPrice: number;
}

export interface SimulatorExportPayload {
  day: number;
  cash: number;
  realizedPnl: number;
  holdings: ExportHolding[];
  orders: ExportOrder[];
  pendingOrders: ExportPendingOrder[];
}

function csvCell(value: string | number | undefined): string {
  const str = value === undefined ? '' : String(value);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function fmtMoney(n: number): string {
  const sign = n < 0 ? '-' : '';
  return `${sign}₹${Math.abs(n).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function triggerDownload(filename: string, content: string, mimeType: string) {
  // Include UTF-8 BOM so spreadsheets and text editors render ₹ correctly.
  const blob = new Blob([`\uFEFF${content}`], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function buildTransactionsCsv(orders: ExportOrder[]): string {
  const header = [
    'Order ID',
    'Time',
    'Session Day',
    'Ticker',
    'Side',
    'Order Type',
    'Quantity',
    'Fill Price (INR)',
    'Statutory Charges (INR)',
    'Net Cash Impact (INR)',
    'Realized PnL (INR)',
  ].join(',');

  // Export chronologically (oldest first) for clean spreadsheet performance tracking
  const chronological = [...orders].reverse();
  const rows = chronological.map((o) =>
    [
      csvCell(o.id),
      csvCell(o.timestamp),
      csvCell(o.day + 1),
      csvCell(o.symbol),
      csvCell(o.side),
      csvCell(o.orderType),
      csvCell(o.quantity),
      csvCell(o.price.toFixed(2)),
      csvCell(o.charges.toFixed(2)),
      csvCell(o.netCashImpact.toFixed(2)),
      csvCell(typeof o.realizedPnl === 'number' ? o.realizedPnl.toFixed(2) : ''),
    ].join(',')
  );

  return [header, ...rows].join('\n');
}

export function downloadTransactionsCsv(orders: ExportOrder[], day: number): string {
  const csv = buildTransactionsCsv(orders);
  const filename = `ArthaPatha-Simulator-Trades-Day${day + 1}.csv`;
  triggerDownload(filename, csv, 'text/csv;charset=utf-8;');
  return filename;
}

export function buildPortfolioReportText(payload: SimulatorExportPayload): string {
  const { day, cash, realizedPnl, holdings, orders, pendingOrders } = payload;
  const holdingsValue = holdings.reduce((sum, h) => sum + h.quantity * h.ltp, 0);
  const costBasis = holdings.reduce((sum, h) => sum + h.quantity * h.avgPrice, 0);
  const unrealizedPnl = holdingsValue - costBasis;
  const totalEquity = cash + holdingsValue;
  const totalReturn = totalEquity - INITIAL_VIRTUAL_CASH;
  const totalReturnPct = (totalReturn / INITIAL_VIRTUAL_CASH) * 100;
  const totalCharges = orders.reduce((sum, o) => sum + o.charges, 0);

  const lines: string[] = [];
  const hr = '='.repeat(72);
  const sub = '-'.repeat(72);

  lines.push(hr);
  lines.push('ARTHAPATHA — PAPER-TRADING PORTFOLIO PERFORMANCE REPORT');
  lines.push(`Simulated Session: Day ${day + 1} of 30 | Generated: ${new Date().toLocaleString('en-IN')}`);
  lines.push('NOTE: Fictional tickers and simulated prices only — NOT real NSE/BSE data.');
  lines.push(hr);
  lines.push('');

  lines.push('1. ACCOUNT SUMMARY');
  lines.push(sub);
  lines.push(`Starting Virtual Cash : ${fmtMoney(INITIAL_VIRTUAL_CASH)}`);
  lines.push(`Total Portfolio Equity: ${fmtMoney(totalEquity)}`);
  lines.push(`Available Virtual Cash: ${fmtMoney(cash)}`);
  lines.push(`Holdings Cost Basis   : ${fmtMoney(costBasis)}`);
  lines.push(`Holdings Market Value : ${fmtMoney(holdingsValue)}`);
  lines.push(`Unrealized P&L        : ${unrealizedPnl >= 0 ? '+' : ''}${fmtMoney(unrealizedPnl)}`);
  lines.push(`Realized P&L          : ${realizedPnl >= 0 ? '+' : ''}${fmtMoney(realizedPnl)}`);
  lines.push(
    `Total Return          : ${totalReturn >= 0 ? '+' : ''}${fmtMoney(totalReturn)} (${totalReturnPct >= 0 ? '+' : ''}${totalReturnPct.toFixed(2)}%)`
  );
  lines.push(`Total Charges Paid    : ${fmtMoney(totalCharges)} (STT, Stamp, Exchange, GST)`);
  lines.push(`Executed Orders       : ${orders.length} | Open Pending Orders: ${pendingOrders.length}`);
  lines.push('');

  lines.push('2. CURRENT HOLDINGS');
  lines.push(sub);
  if (holdings.length === 0) {
    lines.push('No open holdings.');
  } else {
    lines.push('Ticker      | Qty | Avg Buy     | LTP         | Mkt Value    | Unrealized P&L');
    lines.push('-'.repeat(72));
    for (const h of holdings) {
      const mktVal = h.quantity * h.ltp;
      const pnl = (h.ltp - h.avgPrice) * h.quantity;
      const pnlPct = h.avgPrice > 0 ? ((h.ltp - h.avgPrice) / h.avgPrice) * 100 : 0;
      lines.push(
        `${h.symbol.padEnd(11)} | ${String(h.quantity).padStart(3)} | ${fmtMoney(h.avgPrice).padStart(11)} | ${fmtMoney(h.ltp).padStart(11)} | ${fmtMoney(mktVal).padStart(12)} | ${pnl >= 0 ? '+' : ''}${fmtMoney(pnl)} (${pnlPct >= 0 ? '+' : ''}${pnlPct.toFixed(2)}%)`
      );
    }
  }
  lines.push('');

  lines.push('3. PENDING LIMIT / STOP-LOSS ORDERS');
  lines.push(sub);
  if (pendingOrders.length === 0) {
    lines.push('No pending orders.');
  } else {
    for (const p of pendingOrders) {
      lines.push(
        `- ${p.orderType} ${p.side} ${p.quantity} ${p.symbol} @ ${fmtMoney(p.targetPrice)} (Queued ${p.createdAt}, Day ${p.day + 1})`
      );
    }
  }
  lines.push('');

  lines.push('4. EXECUTED TRANSACTION LEDGER (Chronological)');
  lines.push(sub);
  if (orders.length === 0) {
    lines.push('No executed trades yet.');
  } else {
    const chronological = [...orders].reverse();
    for (const o of chronological) {
      const pnlStr =
        typeof o.realizedPnl === 'number'
          ? ` | Realized P&L: ${o.realizedPnl >= 0 ? '+' : ''}${fmtMoney(o.realizedPnl)}`
          : '';
      lines.push(
        `[Day ${o.day + 1} ${o.timestamp}] ${o.orderType} ${o.side} ${o.quantity} ${o.symbol} @ ${fmtMoney(o.price)} | Charges: ${fmtMoney(o.charges)} | Net Cash: ${o.netCashImpact >= 0 ? '+' : ''}${fmtMoney(o.netCashImpact)}${pnlStr}`
      );
    }
  }
  lines.push('');

  lines.push(hr);
  lines.push('EDUCATIONAL DISCLAIMER:');
  lines.push(
    'This report is generated by the ArthaPatha virtual paper-trading simulator strictly for educational practice. All tickers, prices, and fills are simulated and do not represent investment advice, broker contract notes, or live market execution.'
  );
  lines.push('SEBI Investor Education: https://investor.sebi.gov.in');
  lines.push(hr);

  return lines.join('\n');
}

export function downloadPortfolioReportText(payload: SimulatorExportPayload): string {
  const text = buildPortfolioReportText(payload);
  const filename = `ArthaPatha-Portfolio-Report-Day${payload.day + 1}.txt`;
  triggerDownload(filename, text, 'text/plain;charset=utf-8');
  return filename;
}
