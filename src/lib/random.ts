export type RandomSource = () => number;

export const defaultRandom: RandomSource = () => Math.random();
