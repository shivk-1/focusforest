export function generateId(): string {
  return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function formatTime(milliseconds: number): string {
  const secs = Math.floor((milliseconds / 1000) % 60);
  const mins = Math.floor((milliseconds / (1000 * 60)) % 60);
  const hrs = Math.floor(milliseconds / (1000 * 60 * 60));
  
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatMinutes(totalMinutes: number): string {
  const hrs = Math.floor(totalMinutes / 60);
  const remainingMins = totalMinutes % 60;
  
  if (hrs > 0) {
    return `${hrs}h ${remainingMins}m`;
  }
  return `${remainingMins}m`;
}

export function clamp(val: number, minimum: number, maximum: number): number {
  return Math.max(minimum, Math.min(maximum, val));
}

export function lerp(startVal: number, endVal: number, factor: number): number {
  return startVal + (endVal - startVal) * factor;
}

export function randomBetween(minVal: number, maxVal: number): number {
  return Math.random() * (maxVal - minVal) + minVal;
}

export function randomIntBetween(minVal: number, maxVal: number): number {
  return Math.floor(randomBetween(minVal, maxVal));
}

export function distance(x1: number, y1: number, x2: number, y2: number): number {
  return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
}

export function getRandomTreeType(): string {
  const treeTypes = [
    'row-3-column-2', 'row-1-column-7', 'row-4-column-1', 'row-1-column-3',
    'row-1-column-5', 'row-3-column-3', 'row-1-column-1', 'row-1-column-6',
    'row-1-column-4', 'row-1-column-2'
  ];
  const chosen = treeTypes[randomIntBetween(0, treeTypes.length)];
  console.log('Selected tree type:', chosen);
  return chosen;
}

export function getRandomAnimalType(): string {
  const animalTypes = ['deer', 'rabbit', 'bird', 'squirrel', 'fox'];
  return animalTypes[randomIntBetween(0, animalTypes.length)];
}

