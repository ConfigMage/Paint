import {
  Room,
  Door,
  Window,
  PaintSpecifications,
  CalculationResults,
  ContainerBreakdown,
  ShoppingListItem,
} from '@/types';
import {
  PAINT_COVERAGE,
  CONTAINER_SIZES,
  GALLONS_TO_LITERS,
  STANDARD_SIZES,
} from '@/lib/constants';

export function calculateRoomWallArea(room: Room): number {
  const { length, width, height } = room;
  
  // Calculate wall area (4 walls)
  const wallArea = 2 * (length * height) + 2 * (width * height);
  
  // Calculate ceiling area if included
  const ceilingArea = room.includeCeiling ? length * width : 0;
  
  return wallArea + ceilingArea;
}

export function calculateDoorArea(door: Door): number {
  return door.width * door.height;
}

export function calculateWindowArea(window: Window): number {
  return window.width * window.height;
}

export function calculateOpeningsArea(doors: Door[], windows: Window[]): number {
  const doorArea = doors.reduce((sum, door) => sum + calculateDoorArea(door), 0);
  const windowArea = windows.reduce((sum, window) => sum + calculateWindowArea(window), 0);
  
  return doorArea + windowArea;
}

export function calculatePaintableArea(room: Room): number {
  const wallArea = calculateRoomWallArea(room);
  const openingsArea = calculateOpeningsArea(room.doors, room.windows);
  
  return Math.max(0, wallArea - openingsArea);
}

export function calculateTotalPaintableArea(rooms: Room[]): number {
  return rooms.reduce((sum, room) => sum + calculatePaintableArea(room), 0);
}

export function calculatePaintNeeded(
  totalArea: number,
  specifications: PaintSpecifications
): number {
  const coverage = PAINT_COVERAGE[specifications.coverageType];
  const baseGallons = (totalArea * specifications.coats) / coverage;
  const wasteMultiplier = 1 + specifications.wasteFactor / 100;
  
  return baseGallons * wasteMultiplier;
}

export function calculateContainerBreakdown(
  gallonsNeeded: number,
  containerSize: keyof typeof CONTAINER_SIZES
): ContainerBreakdown {
  if (containerSize === '5-gallon') {
    const fiveGallons = Math.ceil(gallonsNeeded / 5);
    return { quarts: 0, gallons: 0, fiveGallons };
  } else if (containerSize === 'gallon') {
    const gallons = Math.ceil(gallonsNeeded);
    return { quarts: 0, gallons, fiveGallons: 0 };
  } else {
    const quarts = Math.ceil(gallonsNeeded / 0.25);
    return { quarts, gallons: 0, fiveGallons: 0 };
  }
}

export function optimizeContainerBreakdown(gallonsNeeded: number): ContainerBreakdown {
  // Optimize for cost-effectiveness: use 5-gallon buckets for large quantities
  let remaining = gallonsNeeded;
  const fiveGallons = Math.floor(remaining / 5);
  remaining -= fiveGallons * 5;
  
  const gallons = Math.floor(remaining);
  remaining -= gallons;
  
  const quarts = Math.ceil(remaining / 0.25);
  
  return { quarts, gallons, fiveGallons };
}

export function createShoppingList(
  breakdown: ContainerBreakdown,
  specifications: PaintSpecifications
): ShoppingListItem[] {
  const items: ShoppingListItem[] = [];
  
  if (breakdown.fiveGallons > 0) {
    items.push({
      item: `${specifications.paintType} paint (5-gallon bucket)`,
      quantity: breakdown.fiveGallons,
      unitPrice: specifications.pricePerGallon ? specifications.pricePerGallon * 5 : undefined,
      totalPrice: specifications.pricePerGallon ? specifications.pricePerGallon * 5 * breakdown.fiveGallons : undefined,
    });
  }
  
  if (breakdown.gallons > 0) {
    items.push({
      item: `${specifications.paintType} paint (gallon)`,
      quantity: breakdown.gallons,
      unitPrice: specifications.pricePerGallon,
      totalPrice: specifications.pricePerGallon ? specifications.pricePerGallon * breakdown.gallons : undefined,
    });
  }
  
  if (breakdown.quarts > 0) {
    items.push({
      item: `${specifications.paintType} paint (quart)`,
      quantity: breakdown.quarts,
      unitPrice: specifications.pricePerGallon ? specifications.pricePerGallon * 0.25 : undefined,
      totalPrice: specifications.pricePerGallon ? specifications.pricePerGallon * 0.25 * breakdown.quarts : undefined,
    });
  }
  
  // Add supplies
  items.push(
    { item: 'Primer (if needed)', quantity: 1 },
    { item: 'Paint rollers', quantity: 2 },
    { item: 'Paint brushes', quantity: 2 },
    { item: 'Drop cloths', quantity: Math.ceil((breakdown.fiveGallons * 5 + breakdown.gallons + breakdown.quarts * 0.25) / 2) },
    { item: 'Painter tape', quantity: 1 },
    { item: 'Paint tray and liners', quantity: 1 }
  );
  
  return items;
}

export function calculateResults(
  rooms: Room[],
  specifications: PaintSpecifications
): CalculationResults {
  const totalWallArea = rooms.reduce((sum, room) => sum + calculateRoomWallArea(room), 0);
  const totalPaintableArea = calculateTotalPaintableArea(rooms);
  const paintNeededGallons = calculatePaintNeeded(totalPaintableArea, specifications);
  const paintNeededLiters = paintNeededGallons * GALLONS_TO_LITERS;
  
  const containersNeeded = optimizeContainerBreakdown(paintNeededGallons);
  const shoppingList = createShoppingList(containersNeeded, specifications);
  
  const estimatedCost = specifications.pricePerGallon 
    ? shoppingList.reduce((sum, item) => sum + (item.totalPrice || 0), 0)
    : undefined;
  
  return {
    totalWallArea,
    totalPaintableArea,
    paintNeededGallons,
    paintNeededLiters,
    containersNeeded,
    estimatedCost,
    shoppingList,
  };
}

export function addStandardDoor(): Door {
  return {
    id: crypto.randomUUID(),
    width: STANDARD_SIZES.door.width,
    height: STANDARD_SIZES.door.height,
  };
}

export function addStandardWindow(): Window {
  return {
    id: crypto.randomUUID(),
    width: STANDARD_SIZES.window.width,
    height: STANDARD_SIZES.window.height,
  };
}