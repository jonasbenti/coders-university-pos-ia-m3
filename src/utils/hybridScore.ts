export function hybridScore(semantic: number, keyword: number, alpha = 0.6) {
  return alpha * semantic + (1 - alpha) * keyword;
}
