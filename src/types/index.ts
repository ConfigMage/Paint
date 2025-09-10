export interface Room {
  id: string;
  name: string;
  length: number;
  width: number;
  height: number;
  doors: Door[];
  windows: Window[];
  includeCeiling: boolean;
}

export interface Door {
  id: string;
  width: number;
  height: number;
}

export interface Window {
  id: string;
  width: number;
  height: number;
}

export type PaintType = 'primer' | 'flat' | 'eggshell' | 'semi-gloss' | 'gloss';

export type CoverageType = 'standard' | 'premium';

export type ContainerSize = 'quart' | 'gallon' | '5-gallon';

export interface PaintSpecifications {
  paintType: PaintType;
  coats: number;
  coverageType: CoverageType;
  containerSize: ContainerSize;
  wasteFactor: number;
  pricePerGallon?: number;
}

export interface PaintCalculation {
  rooms: Room[];
  specifications: PaintSpecifications;
  results: CalculationResults;
}

export interface CalculationResults {
  totalWallArea: number;
  totalPaintableArea: number;
  paintNeededGallons: number;
  paintNeededLiters: number;
  containersNeeded: ContainerBreakdown;
  estimatedCost?: number;
  shoppingList: ShoppingListItem[];
}

export interface ContainerBreakdown {
  quarts: number;
  gallons: number;
  fiveGallons: number;
}

export interface ShoppingListItem {
  item: string;
  quantity: number;
  unitPrice?: number;
  totalPrice?: number;
}

export interface SavedCalculation {
  id: string;
  name: string;
  calculation: PaintCalculation;
  createdAt: string;
  updatedAt: string;
}