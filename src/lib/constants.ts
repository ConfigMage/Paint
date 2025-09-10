export const PAINT_COVERAGE = {
  standard: 350, // sq ft per gallon
  premium: 400, // sq ft per gallon
} as const;

export const STANDARD_SIZES = {
  door: { width: 3, height: 7 }, // 21 sq ft
  window: { width: 3, height: 5 }, // 15 sq ft
} as const;

export const CONTAINER_SIZES = {
  quart: 0.25,
  gallon: 1,
  '5-gallon': 5,
} as const;

export const GALLONS_TO_LITERS = 3.78541;

export const PAINT_TYPES = [
  { value: 'primer', label: 'Primer' },
  { value: 'flat', label: 'Flat' },
  { value: 'eggshell', label: 'Eggshell' },
  { value: 'semi-gloss', label: 'Semi-Gloss' },
  { value: 'gloss', label: 'Gloss' },
] as const;

export const COVERAGE_OPTIONS = [
  { value: 'standard', label: 'Standard (350 sq ft/gallon)' },
  { value: 'premium', label: 'Premium (400 sq ft/gallon)' },
] as const;

export const CONTAINER_OPTIONS = [
  { value: 'quart', label: 'Quart (0.25 gallon)' },
  { value: 'gallon', label: 'Gallon' },
  { value: '5-gallon', label: '5-Gallon Bucket' },
] as const;