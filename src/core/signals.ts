// Señales tácticas por activo (código puro, sin IA) para el mandato agresivo.
// Todas salen de los cierres diarios (Yahoo no da máximos/mínimos intradía en el histórico):
//  - Momentum en serie temporal (Moskowitz, Ooi y Pedersen, 2012) y transversal 12-1 (Jegadeesh y Titman, 1993).
//  - Cercanía al máximo de 52 semanas (George y Hwang, 2004).
//  - Rupturas de Donchian 20/55 sesiones (reglas de las "Tortugas").
//  - "ATR" de cierre a cierre (media del |cambio| diario, 14 sesiones) para stops tipo Chandelier.
//  - RSI(2) de Connors: retrocesos cortos dentro de una tendencia alcista.
//  - Beta frente al benchmark (se calcula fuera, con las series alineadas en EUR).
import { mean, quantile, std } from "./quant";
import { rsi } from "./indicators";

export interface SignalInput {
  symbol: string;
  closes: number[]; // cierres diarios ascendentes, el último = precio actual
  beta: number | null;
}

export interface Signals {
  symbol: string;
  price: number;
  mom12_1: number | null; // rentabilidad 12 meses sin el último mes
  mom3m: number | null;
  mom1m: number | null;
  tsmom: number | null; // rentabilidad 12 m dividida por la volatilidad anual (momentum ajustado al riesgo)
  high52: number | null; // precio / máximo 52 semanas (1 = en máximos)
  breakout20: boolean; // cierra en el máximo de las últimas 20 sesiones
  breakout55: boolean;
  low20: number | null; // mínimo de 20 sesiones (salida de las Tortugas)
  atr14: number | null; // media del |cambio diario| en precio, 14 sesiones
  atrPct: number | null;
  chandelier: number | null; // máximo 22 sesiones − 3 × ATR (stop dinámico)
  rsi2: number | null;
  vol3m: number | null;
  beta: number | null;
  trendUp: boolean; // precio > media 50 > media 200
}

const ret = (xs: number[], back: number, skip = 0): number | null => {
  const end = xs.length - 1 - skip;
  const start = end - back;
  if (start < 0 || xs[start] <= 0) return null;
  return xs[end] / xs[start] - 1;
};
const sma = (xs: number[], n: number): number | null => (xs.length < n ? null : mean(xs.slice(-n)));

export function computeSignals(input: SignalInput): Signals | null {
  const c = input.closes.filter((x) => Number.isFinite(x) && x > 0);
  if (c.length < 30) return null;
  const price = c[c.length - 1];
  const rets: number[] = [];
  for (let i = Math.max(1, c.length - 63); i < c.length; i++) rets.push(c[i] / c[i - 1] - 1);
  const vol3m = rets.length >= 20 ? std(rets) * Math.sqrt(252) : null;
  const r12 = ret(c, 252);
  const prev = c.slice(0, -1);
  const max = (xs: number[]) => Math.max(...xs);
  const absMoves: number[] = [];
  for (let i = Math.max(1, c.length - 14); i < c.length; i++) absMoves.push(Math.abs(c[i] - c[i - 1]));
  const atr14 = absMoves.length >= 10 ? mean(absMoves) : null;
  const s50 = sma(c, 50);
  const s200 = sma(c, 200);
  return {
    symbol: input.symbol,
    price,
    mom12_1: c.length > 253 ? ret(c, 231, 21) : null,
    mom3m: ret(c, 63),
    mom1m: ret(c, 21),
    tsmom: r12 !== null && vol3m ? r12 / vol3m : null,
    high52: price / max(c.slice(-253)),
    breakout20: prev.length >= 20 && price >= max(prev.slice(-20)),
    breakout55: prev.length >= 55 && price >= max(prev.slice(-55)),
    low20: prev.length >= 20 ? Math.min(...prev.slice(-20)) : null,
    atr14,
    atrPct: atr14 !== null ? atr14 / price : null,
    chandelier: atr14 !== null && c.length >= 22 ? max(c.slice(-22)) - 3 * atr14 : null,
    rsi2: rsi(c, 2),
    vol3m,
    beta: input.beta,
    trendUp: s50 !== null && s200 !== null && price > s50 && s50 > s200,
  };
}

export interface TacticalScore extends Signals {
  score: number;
}

function z(vals: (number | null)[]): (number | null)[] {
  const xs = vals.filter((v): v is number => v !== null && Number.isFinite(v));
  if (xs.length < 3) return vals.map(() => null);
  const lo = quantile(xs, 0.05);
  const hi = quantile(xs, 0.95);
  const clip = (v: number) => Math.min(hi, Math.max(lo, v));
  const m = mean(xs.map(clip));
  const s = std(xs.map(clip)) || 1;
  return vals.map((v) => (v === null || !Number.isFinite(v) ? null : (clip(v) - m) / s));
}

/**
 * Ranking AGRESIVO: premia momentum (12-1, 3 m, ajustado al riesgo), cercanía a máximos, rupturas,
 * tendencia y beta alta. A diferencia del ranking clásico, NO premia la baja volatilidad.
 * Pesos: momentum 12-1 25 %, momentum 3 m 20 %, tsmom 15 %, máximo 52 s 15 %, beta 15 %; más una bonificación
 * por ruptura y tendencia alcista.
 */
export function tacticalRanking(rows: Signals[]): TacticalScore[] {
  const cols = {
    m12: z(rows.map((r) => r.mom12_1)),
    m3: z(rows.map((r) => r.mom3m)),
    ts: z(rows.map((r) => r.tsmom)),
    hi: z(rows.map((r) => r.high52)),
    beta: z(rows.map((r) => r.beta)),
  };
  const weights: [keyof typeof cols, number][] = [["m12", 0.25], ["m3", 0.2], ["ts", 0.15], ["hi", 0.15], ["beta", 0.15]];
  return rows
    .map((r, i) => {
      let s = 0;
      let w = 0;
      for (const [k, wk] of weights) {
        const v = cols[k][i];
        if (v !== null) {
          s += v * wk;
          w += wk;
        }
      }
      // Bonificación (en unidades de z-score): ruptura de 55 sesiones +0,3 (o de 20, +0,15) y tendencia alcista +0,2.
      const bonus = (r.breakout55 ? 0.3 : r.breakout20 ? 0.15 : 0) + (r.trendUp ? 0.2 : 0);
      return { ...r, score: w >= 0.5 ? s / w + bonus : -Infinity };
    })
    .sort((a, b) => b.score - a.score);
}

/** Fracción de Kelly para una apuesta con probabilidad de acierto p, ganancia `win` y pérdida `loss` (en %). */
export function kellyFraction(p: number, win: number, loss: number): number {
  if (!(win > 0) || !(loss > 0)) return 0;
  const b = win / loss;
  return Math.max(0, p - (1 - p) / b);
}
