export function keywordScore(query: string, chunk: string, minTermLength = 3) {
  const normalize = (text: string) =>
    text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ");
  const terms = normalize(query)
    .split(/\s+/)
    .filter((term) => term.length > minTermLength)

  if (terms.length === 0) {
    return 0
  }

  const normalizedChunk = normalize(chunk);
  const hits = terms.filter(term => normalizedChunk.includes(term))
  return hits.length / terms.length;
}
