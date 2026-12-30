export function wrapIndex(index: number, total: number): number {
  if (total <= 0) return 0;
  return ((index % total) + total) % total;
}

export function nextSlideIndex(current: number, total: number, step = 1): number {
  return wrapIndex(current + step, total);
}

export function prevSlideIndex(current: number, total: number, step = 1): number {
  return wrapIndex(current - step, total);
}

export function getVisibleSlice<T>(items: readonly T[], startIndex: number, visibleCount: number): T[] {
  if (items.length === 0 || visibleCount <= 0) return [];
  const count = Math.min(visibleCount, items.length);
  const result: T[] = [];
  for (let i = 0; i < count; i++) {
    result.push(items[wrapIndex(startIndex + i, items.length)]);
  }
  return result;
}
