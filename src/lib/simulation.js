export const SCENARIOS = 10000;

function randomGenerator(seed) {
  let state = seed >>> 0;
  return () => {
    state += 0x6D2B79F5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function triangular(min, mode, max, random) {
  if (max === min) return min;
  const split = (mode - min) / (max - min);
  const u = random();
  return u < split
    ? min + Math.sqrt(u * (max - min) * (mode - min))
    : max - Math.sqrt((1 - u) * (max - min) * (max - mode));
}

const percentile = (sorted, p) => sorted[Math.min(sorted.length - 1, Math.max(0, Math.floor((sorted.length - 1) * p)))];

function calculateProfit(template, draws) {
  const value = Object.fromEntries(Object.entries(draws).map(([key, values]) => [key, values]));
  if (template === 'event') return value.tickets + value.sponsor - value.venue - value.marketing - value.operations;
  if (template === 'purchase') return value.usage + value.resale - value.purchase - value.maintenance;
  return value.sales - value.materials - value.rent - value.staff;
}

export function runSimulation({ template, inputs, options, seed = 20261110 }) {
  return options.map((option, optionIndex) => {
    const rng = randomGenerator((Number(seed) + optionIndex * 7919) >>> 0);
    const draws = {};
    inputs.forEach(input => {
      const range = option.ranges?.[input.id] || input;
      draws[input.id] = Array.from({ length: SCENARIOS }, () => triangular(Number(range.low), Number(range.likely), Number(range.high), rng));
    });
    const outcomes = Array.from({ length: SCENARIOS }, (_, i) => {
      const one = Object.fromEntries(Object.entries(draws).map(([key, values]) => [key, values[i]]));
      return calculateProfit(template, one);
    });
    const sorted = [...outcomes].sort((a, b) => a - b);
    const mean = outcomes.reduce((sum, value) => sum + value, 0) / outcomes.length;
    const base = { mean, median: percentile(sorted, .5), p05: percentile(sorted, .05), p95: percentile(sorted, .95), lossProbability: outcomes.filter(value => value < 0).length / SCENARIOS * 100, outcomes, sorted };
    const sensitivity = inputs.map(input => {
      const range = option.ranges?.[input.id] || input;
      const low = { ...Object.fromEntries(inputs.map(item => [item.id, Number((option.ranges?.[item.id] || item).likely)])), [input.id]: Number(range.low) };
      const high = { ...Object.fromEntries(inputs.map(item => [item.id, Number((option.ranges?.[item.id] || item).likely)])), [input.id]: Number(range.high) };
      const lowResult = calculateProfit(template, low);
      const highResult = calculateProfit(template, high);
      return { label: input.label, swing: Math.abs(highResult - lowResult), direction: highResult >= lowResult ? 'Higher improves outcome' : 'Higher reduces outcome' };
    }).sort((a, b) => b.swing - a.swing);
    return { ...option, ...base, sensitivity };
  });
}
