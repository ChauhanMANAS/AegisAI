// Mock data for AegisAI dashboard. Deterministic, plausible enterprise data.

export type Holding = {
  ticker: string;
  name: string;
  sector: string;
  qty: number;
  avgPrice: number;
  price: number;
  changePct: number; // day
  weightPct: number;
  risk: "Low" | "Medium" | "High";
  aiRating: "Buy" | "Hold" | "Sell" | "Strong Buy";
  spark: number[];
};

export const holdings: Holding[] = [
  { ticker: "NVDA", name: "NVIDIA Corporation", sector: "Technology", qty: 420, avgPrice: 412.5, price: 892.14, changePct: 2.34, weightPct: 14.2, risk: "Medium", aiRating: "Strong Buy",
    spark: [40,44,42,48,52,55,58,62,60,66,70,74,72,78,82,86,90,88,92,96] },
  { ticker: "MSFT", name: "Microsoft Corporation", sector: "Technology", qty: 310, avgPrice: 298.2, price: 458.32, changePct: 0.86, weightPct: 11.8, risk: "Low", aiRating: "Buy",
    spark: [50,52,54,53,58,60,62,61,64,66,68,70,72,71,74,76,78,77,80,82] },
  { ticker: "AAPL", name: "Apple Inc.", sector: "Technology", qty: 540, avgPrice: 165.1, price: 218.94, changePct: -0.42, weightPct: 9.6, risk: "Low", aiRating: "Hold",
    spark: [60,62,64,63,65,66,68,67,66,68,70,69,71,70,72,74,73,72,74,73] },
  { ticker: "JPM", name: "JPMorgan Chase", sector: "Finance", qty: 280, avgPrice: 168.4, price: 218.02, changePct: 1.24, weightPct: 6.4, risk: "Low", aiRating: "Buy",
    spark: [30,32,34,36,38,40,42,44,46,48,50,52,54,56,58,60,62,64,66,68] },
  { ticker: "GS", name: "Goldman Sachs", sector: "Finance", qty: 120, avgPrice: 342.1, price: 498.44, changePct: 0.62, weightPct: 5.9, risk: "Medium", aiRating: "Buy",
    spark: [40,42,45,47,46,49,52,54,56,58,60,62,64,66,68,70,72,74,76,78] },
  { ticker: "GOOGL", name: "Alphabet Inc.", sector: "Technology", qty: 340, avgPrice: 128.6, price: 182.14, changePct: 1.08, weightPct: 6.2, risk: "Low", aiRating: "Buy",
    spark: [55,56,58,57,60,62,64,63,65,66,68,70,69,71,73,72,74,76,78,80] },
  { ticker: "AMZN", name: "Amazon.com", sector: "Consumer", qty: 260, avgPrice: 138.2, price: 194.62, changePct: -1.10, weightPct: 5.1, risk: "Medium", aiRating: "Hold",
    spark: [70,72,70,68,66,68,70,72,74,72,74,76,74,72,74,76,78,76,78,80] },
  { ticker: "META", name: "Meta Platforms", sector: "Technology", qty: 190, avgPrice: 302.5, price: 542.18, changePct: 3.12, weightPct: 8.4, risk: "Medium", aiRating: "Strong Buy",
    spark: [30,34,38,42,46,50,54,58,62,66,70,74,72,76,80,84,88,86,90,94] },
  { ticker: "TSLA", name: "Tesla Inc.", sector: "Consumer", qty: 210, avgPrice: 218.4, price: 246.72, changePct: -2.18, weightPct: 4.7, risk: "High", aiRating: "Hold",
    spark: [80,78,74,70,72,68,72,76,72,68,66,70,72,68,64,66,70,68,66,64] },
  { ticker: "UNH", name: "UnitedHealth Group", sector: "Healthcare", qty: 90, avgPrice: 468.2, price: 512.36, changePct: 0.34, weightPct: 3.8, risk: "Low", aiRating: "Buy",
    spark: [50,52,51,53,54,56,55,57,58,60,59,61,62,64,63,65,66,68,67,69] },
  { ticker: "XOM", name: "Exxon Mobil", sector: "Energy", qty: 380, avgPrice: 98.4, price: 116.72, changePct: 1.86, weightPct: 4.2, risk: "Medium", aiRating: "Buy",
    spark: [40,42,44,42,46,48,50,52,50,52,54,56,58,60,58,60,62,64,66,68] },
  { ticker: "JNJ", name: "Johnson & Johnson", sector: "Healthcare", qty: 220, avgPrice: 158.9, price: 162.44, changePct: -0.18, weightPct: 3.5, risk: "Low", aiRating: "Hold",
    spark: [60,61,60,62,61,60,62,63,61,62,63,64,63,62,63,64,65,64,63,64] },
  { ticker: "BTC", name: "Bitcoin", sector: "Crypto", qty: 4.2, avgPrice: 42800, price: 68420, changePct: 4.12, weightPct: 5.6, risk: "High", aiRating: "Buy",
    spark: [30,34,32,38,42,46,44,50,56,52,58,62,66,72,70,76,80,78,84,88] },
  { ticker: "GLD", name: "SPDR Gold Shares", sector: "Commodities", qty: 600, avgPrice: 178.4, price: 224.18, changePct: 0.42, weightPct: 4.6, risk: "Low", aiRating: "Hold",
    spark: [40,42,44,43,45,46,48,47,49,50,52,51,53,54,56,55,57,58,60,59] },
  { ticker: "VTI", name: "Vanguard Total Market", sector: "ETF", qty: 480, avgPrice: 218.4, price: 268.32, changePct: 0.72, weightPct: 6.0, risk: "Low", aiRating: "Buy",
    spark: [50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69] },
];

export const portfolioValue = holdings.reduce((sum, h) => sum + h.qty * h.price, 0);
export const dayGain = holdings.reduce((sum, h) => sum + h.qty * h.price * (h.changePct / 100), 0);
export const totalCost = holdings.reduce((sum, h) => sum + h.qty * h.avgPrice, 0);
export const totalReturnPct = ((portfolioValue - totalCost) / totalCost) * 100;

// Performance timeseries (~90 days)
export function performanceSeries(days = 90, seed = 42) {
  const out: { date: string; value: number; bench: number }[] = [];
  let v = 2_400_000;
  let b = 2_400_000;
  const now = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    // pseudo-random walk
    const s = Math.sin((i + seed) * 0.7) + Math.cos((i + seed) * 0.31);
    v *= 1 + (s * 0.004 + 0.0016);
    b *= 1 + (s * 0.0032 + 0.0011);
    out.push({
      date: d.toISOString().slice(0, 10),
      value: Math.round(v),
      bench: Math.round(b),
    });
  }
  return out;
}

export const allocation = [
  { name: "Stocks", value: 58, color: "var(--chart-1)" },
  { name: "ETF", value: 14, color: "var(--chart-2)" },
  { name: "Crypto", value: 8, color: "var(--chart-3)" },
  { name: "Bonds", value: 9, color: "var(--chart-4)" },
  { name: "Cash", value: 6, color: "var(--chart-5)" },
  { name: "Gold", value: 5, color: "var(--chart-6)" },
];

export const sectors = [
  { name: "Technology", value: 42.4 },
  { name: "Finance", value: 18.6 },
  { name: "Healthcare", value: 12.2 },
  { name: "Consumer", value: 10.8 },
  { name: "Energy", value: 7.4 },
  { name: "Industrials", value: 5.2 },
  { name: "Utilities", value: 3.4 },
];

export const news = [
  { time: "09:42", source: "Bloomberg", tag: "Markets", title: "S&P 500 opens at record as AI names extend rally", sentiment: "positive" as const },
  { time: "09:28", source: "Reuters", tag: "Fed", title: "Powell signals data-dependent path, holds rates steady", sentiment: "neutral" as const },
  { time: "09:14", source: "WSJ", tag: "Tech", title: "Nvidia announces next-gen inference architecture", sentiment: "positive" as const },
  { time: "08:52", source: "FT", tag: "Energy", title: "Brent crude climbs 2.1% on supply tightening", sentiment: "positive" as const },
  { time: "08:31", source: "CNBC", tag: "Crypto", title: "Bitcoin nears $70K amid renewed institutional inflows", sentiment: "positive" as const },
  { time: "07:58", source: "Bloomberg", tag: "Retail", title: "Consumer sentiment index softens, misses estimates", sentiment: "negative" as const },
];

export const aiInsights = [
  { title: "Concentration risk in Technology (42.4%)", detail: "Consider rebalancing 3–5% toward defensives.", severity: "warn" as const },
  { title: "TSLA drawdown signal", detail: "Momentum negative 5d; downgrade to Hold suggested.", severity: "info" as const },
  { title: "Sharpe improved to 1.42", detail: "Risk-adjusted return trending 3-month high.", severity: "good" as const },
  { title: "BTC allocation nearing target ceiling", detail: "Alt allocation 8% vs. 7% policy target.", severity: "warn" as const },
];

export const alerts = [
  { time: "2m ago", kind: "Risk", title: "VaR breached daily threshold on Consumer bucket", level: "high" as const },
  { time: "18m ago", kind: "Market", title: "META up 3.1% intraday — position gain $12,842", level: "info" as const },
  { time: "1h ago", kind: "AI", title: "Portfolio Copilot generated a rebalance plan", level: "info" as const },
  { time: "3h ago", kind: "System", title: "End-of-day report ready for review", level: "low" as const },
];

export const transactions = [
  { id: "TX-8241", date: "2026-07-08", type: "BUY", ticker: "NVDA", qty: 20, price: 892.14, total: 17842.8, status: "Settled" as const },
  { id: "TX-8240", date: "2026-07-08", type: "SELL", ticker: "TSLA", qty: 15, price: 246.72, total: 3700.8, status: "Settled" as const },
  { id: "TX-8239", date: "2026-07-07", type: "BUY", ticker: "MSFT", qty: 10, price: 456.02, total: 4560.2, status: "Settled" as const },
  { id: "TX-8238", date: "2026-07-07", type: "DIV", ticker: "JNJ", qty: 220, price: 1.24, total: 272.8, status: "Settled" as const },
  { id: "TX-8237", date: "2026-07-06", type: "BUY", ticker: "GS", qty: 5, price: 496.12, total: 2480.6, status: "Settled" as const },
  { id: "TX-8236", date: "2026-07-06", type: "SELL", ticker: "AMZN", qty: 12, price: 196.44, total: 2357.3, status: "Settled" as const },
  { id: "TX-8235", date: "2026-07-05", type: "BUY", ticker: "BTC", qty: 0.15, price: 67982, total: 10197.3, status: "Pending" as const },
  { id: "TX-8234", date: "2026-07-05", type: "BUY", ticker: "VTI", qty: 25, price: 267.14, total: 6678.5, status: "Settled" as const },
];

export const risk = {
  var: 42120,
  volatility: 14.6,
  sharpe: 1.42,
  sortino: 1.86,
  maxDrawdown: -8.4,
  beta: 1.08,
  alpha: 2.4,
  expectedShortfall: -3.2,
  health: 78,
};

export const radar = [
  { metric: "Liquidity", score: 82 },
  { metric: "Volatility", score: 68 },
  { metric: "Concentration", score: 54 },
  { metric: "Leverage", score: 88 },
  { metric: "Diversif.", score: 72 },
  { metric: "Momentum", score: 76 },
];

export const correlation = [
  ["NVDA", 1.0, 0.72, 0.65, 0.31, 0.28, 0.44],
  ["MSFT", 0.72, 1.0, 0.78, 0.36, 0.22, 0.41],
  ["AAPL", 0.65, 0.78, 1.0, 0.34, 0.25, 0.38],
  ["JPM", 0.31, 0.36, 0.34, 1.0, 0.61, 0.29],
  ["XOM", 0.28, 0.22, 0.25, 0.61, 1.0, 0.24],
  ["BTC", 0.44, 0.41, 0.38, 0.29, 0.24, 1.0],
] as const;

export const documents = [
  { name: "Q2-2026 Portfolio Review.pdf", size: "2.4 MB", type: "PDF", uploaded: "2h ago", status: "Analyzed", pages: 34 },
  { name: "10-K Nvidia FY2026.pdf", size: "8.1 MB", type: "PDF", uploaded: "Yesterday", status: "Analyzed", pages: 218 },
  { name: "Bloomberg Terminal Export.csv", size: "612 KB", type: "CSV", uploaded: "2d ago", status: "Analyzed", pages: 1 },
  { name: "Client IPS Statement.docx", size: "184 KB", type: "DOCX", uploaded: "5d ago", status: "Pending", pages: 12 },
];

export const reports = [
  { name: "Weekly Portfolio Report", period: "Wk 27 · 2026", status: "Ready", created: "2h ago" },
  { name: "Risk Attribution Analysis", period: "June 2026", status: "Ready", created: "1d ago" },
  { name: "AI Rebalance Proposal", period: "Q3 draft", status: "Draft", created: "2d ago" },
  { name: "Compliance Audit", period: "Q2 2026", status: "Ready", created: "1w ago" },
];

export const users = [
  { name: "Elena Costa", email: "elena.costa@aegis.ai", role: "Admin", status: "Active", last: "just now" },
  { name: "Rohan Patel", email: "rohan.patel@aegis.ai", role: "Analyst", status: "Active", last: "12m ago" },
  { name: "Yuki Tanaka", email: "yuki.tanaka@aegis.ai", role: "PM", status: "Active", last: "1h ago" },
  { name: "Marcus Reid", email: "marcus.reid@aegis.ai", role: "Compliance", status: "Invited", last: "—" },
  { name: "Sofia Alvarez", email: "sofia.alvarez@aegis.ai", role: "Analyst", status: "Active", last: "3h ago" },
];

export function fmtCurrency(n: number, digits = 0) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: digits,
  }).format(n);
}
export function fmtNumber(n: number, digits = 0) {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: digits }).format(n);
}
