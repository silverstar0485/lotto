/**
 * Statistical Weighted Random Sampling Algorithm for Lotto 6/45
 * 
 * @param {Object} frequencies - Object mapping number (1-45) to appearance count
 * @param {Array<number>} fixedNumbers - Numbers that MUST be included in every game (max 5)
 * @param {Array<number>} excludedNumbers - Numbers that MUST be excluded from drawing (max 10)
 * @param {number} baseWeight - Additional weight added to each number (default 1)
 * @returns {Array<Object>} Array of 5 games (A, B, C, D, E) with 6 sorted numbers each
 */
export function generateWeightedLottoGames(
  frequencies = {},
  fixedNumbers = [],
  excludedNumbers = [],
  baseWeight = 1
) {
  const gameLabels = ['A', 'B', 'C', 'D', 'E'];
  const fixedSet = new Set(fixedNumbers.map(Number));
  const excludedSet = new Set(excludedNumbers.map(Number));

  // Validate overlap
  const overlap = [...fixedSet].filter((num) => excludedSet.has(num));
  if (overlap.length > 0) {
    throw new Error(`고정 번호와 제외 번호에 중복된 번호가 있습니다: ${overlap.join(', ')}`);
  }

  if (fixedSet.size > 5) {
    throw new Error('고정 번호는 최대 5개까지 지정할 수 있습니다.');
  }

  if (excludedSet.size > 10) {
    throw new Error('제외 번호는 최대 10개까지 지정할 수 있습니다.');
  }

  const resultGames = [];

  for (let i = 0; i < 5; i++) {
    const gameNumbers = new Set(fixedSet);
    const slotsToFill = 6 - gameNumbers.size;

    // Available candidate pool: 1..45 excluding fixed & excluded
    const candidatePool = [];
    for (let num = 1; num <= 45; num++) {
      if (!fixedSet.has(num) && !excludedSet.has(num)) {
        const count = frequencies[num] || 0;
        const weight = Math.max(0, count + baseWeight);
        candidatePool.push({ number: num, weight });
      }
    }

    if (candidatePool.length < slotsToFill) {
      throw new Error('선택 가능한 번호가 부족합니다. 제외 번호를 줄여주세요.');
    }

    // Weighted sampling without replacement
    const currentPool = [...candidatePool];
    for (let slot = 0; slot < slotsToFill; slot++) {
      const totalWeight = currentPool.reduce((acc, curr) => acc + curr.weight, 0);

      if (totalWeight <= 0) {
        // Fallback uniform random if total weight is zero
        const randIdx = Math.floor(Math.random() * currentPool.length);
        const picked = currentPool.splice(randIdx, 1)[0];
        gameNumbers.add(picked.number);
      } else {
        const randomVal = Math.random() * totalWeight;
        let cumulative = 0;
        let selectedIndex = 0;

        for (let idx = 0; idx < currentPool.length; idx++) {
          cumulative += currentPool[idx].weight;
          if (randomVal < cumulative) {
            selectedIndex = idx;
            break;
          }
        }

        const picked = currentPool.splice(selectedIndex, 1)[0];
        gameNumbers.add(picked.number);
      }
    }

    // Convert set to array and sort ascending
    const sortedNumbers = Array.from(gameNumbers).sort((a, b) => a - b);
    resultGames.push({
      id: gameLabels[i],
      numbers: sortedNumbers,
    });
  }

  return resultGames;
}
