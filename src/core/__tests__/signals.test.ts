import { describe, expect, it } from "vitest";
import { computeSignals, kellyFraction, tacticalRanking } from "../signals";

const up = (n: number, start = 100, step = 0.002) => Array.from({ length: n }, (_, i) => start * (1 + step) ** i);

describe("señales tácticas", () => {
  it("tendencia alcista: ruptura, tendencia y momentum positivos", () => {
    const s = computeSignals({ symbol: "A", closes: up(300), beta: 1.3 })!;
    expect(s.breakout55).toBe(true);
    expect(s.breakout20).toBe(true);
    expect(s.trendUp).toBe(true);
    expect(s.mom12_1!).toBeGreaterThan(0);
    expect(s.high52).toBeCloseTo(1, 9);
    expect(s.chandelier!).toBeLessThan(s.price);
    expect(s.low20!).toBeLessThan(s.price);
  });

  it("sin histórico suficiente devuelve null", () => {
    expect(computeSignals({ symbol: "A", closes: up(10), beta: null })).toBeNull();
  });

  it("el ranking pone primero al que sube y no premia la baja volatilidad", () => {
    const rows = [
      computeSignals({ symbol: "SUBE", closes: up(300, 100, 0.003), beta: 1.5 })!,
      computeSignals({ symbol: "PLANO", closes: up(300, 100, 0), beta: 0.3 })!,
      computeSignals({ symbol: "BAJA", closes: up(300, 100, -0.002), beta: 0.8 })!,
    ];
    const r = tacticalRanking(rows);
    expect(r[0].symbol).toBe("SUBE");
    expect(r.at(-1)!.symbol).toBe("BAJA");
  });

  it("Kelly: p 0,5, +15 % / −6 % → 0,30; sin ventaja → 0", () => {
    expect(kellyFraction(0.5, 0.15, 0.06)).toBeCloseTo(0.3, 9);
    expect(kellyFraction(0.3, 0.05, 0.05)).toBe(0);
  });
});
