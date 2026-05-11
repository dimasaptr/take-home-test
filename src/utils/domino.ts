export type Domino = [number, number];

export const defaultData: Domino[] = [
  [6, 1],
  [4, 3],
  [5, 1],
  [3, 4],
  [1, 1],
  [3, 4],
  [1, 2],
];

const cloneDominoes = (dominoes: Domino[]) =>
  dominoes.map(([left, right]) => [left, right] as Domino);

const getTotal = ([left, right]: Domino) => left + right;

const ascComparator = (first: Domino, second: Domino) => {
  if (first[0] !== second[0]) {
    return first[0] - second[0];
  }

  return first[1] - second[1];
};

const descComparator = (first: Domino, second: Domino) => {
  if (first[0] !== second[0]) {
    return second[0] - first[0];
  }

  return second[1] - first[1];
};

const combinationKey = ([left, right]: Domino) => {
  const low = Math.min(left, right);
  const high = Math.max(left, right);
  return `${low}-${high}`;
};

export const resetData = () => cloneDominoes(defaultData);

export const sort = (dominoes: Domino[]) => cloneDominoes(dominoes).sort(ascComparator);

export const sortDesc = (dominoes: Domino[]) =>
  cloneDominoes(dominoes).sort(descComparator);

export const countDoubleNumber = (dominoes: Domino[]) =>
  dominoes.filter(([left, right]) => left === right).length;

export const flipDominoes = (dominoes: Domino[]) =>
  dominoes.map(([left, right]) => [right, left] as Domino);

export const removeByTotal = (dominoes: Domino[], total: number) =>
  dominoes.filter((domino) => getTotal(domino) !== total);

export const removeDuplicateCombinations = (dominoes: Domino[]) => {
  const combinationCounts = dominoes.reduce((accumulator, domino) => {
    const key = combinationKey(domino);
    accumulator.set(key, (accumulator.get(key) ?? 0) + 1);
    return accumulator;
  }, new Map<string, number>());

  return dominoes.filter((domino) => combinationCounts.get(combinationKey(domino)) === 1);
};

export const formatDomino = ([left, right]: Domino) => `[${left},${right}]`;
