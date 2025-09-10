import {
  calculateRoomWallArea,
  calculateDoorArea,
  calculateWindowArea,
  calculateOpeningsArea,
  calculatePaintableArea,
  calculateTotalPaintableArea,
  calculatePaintNeeded,
  calculateContainerBreakdown,
  optimizeContainerBreakdown,
  calculateResults,
  addStandardDoor,
  addStandardWindow,
} from '@/utils/calculations';

import {
  Room,
  Door,
  Window,
  PaintSpecifications,
} from '@/types';

describe('Paint Calculation Functions', () => {
  // Sample data for testing
  const sampleDoor: Door = { id: '1', width: 3, height: 7 };
  const sampleWindow: Window = { id: '1', width: 3, height: 5 };
  
  const sampleRoom: Room = {
    id: '1',
    name: 'Living Room',
    length: 12,
    width: 10,
    height: 9,
    doors: [sampleDoor],
    windows: [sampleWindow],
    includeCeiling: false,
  };

  const sampleSpecifications: PaintSpecifications = {
    paintType: 'flat',
    coats: 2,
    coverageType: 'standard',
    containerSize: 'gallon',
    wasteFactor: 10,
    pricePerGallon: 45,
  };

  describe('calculateRoomWallArea', () => {
    it('calculates wall area correctly without ceiling', () => {
      const area = calculateRoomWallArea(sampleRoom);
      // Expected: 2 * (12 * 9) + 2 * (10 * 9) = 216 + 180 = 396
      expect(area).toBe(396);
    });

    it('calculates wall area correctly with ceiling', () => {
      const roomWithCeiling = { ...sampleRoom, includeCeiling: true };
      const area = calculateRoomWallArea(roomWithCeiling);
      // Expected: 396 (walls) + 120 (ceiling: 12 * 10) = 516
      expect(area).toBe(516);
    });
  });

  describe('calculateDoorArea', () => {
    it('calculates door area correctly', () => {
      const area = calculateDoorArea(sampleDoor);
      expect(area).toBe(21); // 3 * 7
    });
  });

  describe('calculateWindowArea', () => {
    it('calculates window area correctly', () => {
      const area = calculateWindowArea(sampleWindow);
      expect(area).toBe(15); // 3 * 5
    });
  });

  describe('calculateOpeningsArea', () => {
    it('calculates total openings area correctly', () => {
      const doors = [sampleDoor, { id: '2', width: 2.5, height: 6.5 }];
      const windows = [sampleWindow, { id: '2', width: 2, height: 4 }];
      
      const area = calculateOpeningsArea(doors, windows);
      // Expected: (3*7 + 2.5*6.5) + (3*5 + 2*4) = (21 + 16.25) + (15 + 8) = 37.25 + 23 = 60.25
      expect(area).toBe(60.25);
    });

    it('handles empty arrays', () => {
      const area = calculateOpeningsArea([], []);
      expect(area).toBe(0);
    });
  });

  describe('calculatePaintableArea', () => {
    it('calculates paintable area correctly', () => {
      const area = calculatePaintableArea(sampleRoom);
      // Expected: 396 (wall area) - 21 (door) - 15 (window) = 360
      expect(area).toBe(360);
    });

    it('never returns negative area', () => {
      const roomWithManyOpenings: Room = {
        ...sampleRoom,
        doors: Array(20).fill(sampleDoor),
        windows: Array(20).fill(sampleWindow),
      };
      
      const area = calculatePaintableArea(roomWithManyOpenings);
      expect(area).toBeGreaterThanOrEqual(0);
    });
  });

  describe('calculateTotalPaintableArea', () => {
    it('calculates total area for multiple rooms', () => {
      const rooms = [
        sampleRoom,
        { ...sampleRoom, id: '2', length: 8, width: 8 },
      ];
      
      const room1Area = calculatePaintableArea(rooms[0]);
      const room2Area = calculatePaintableArea(rooms[1]);
      const totalArea = calculateTotalPaintableArea(rooms);
      
      expect(totalArea).toBe(room1Area + room2Area);
    });
  });

  describe('calculatePaintNeeded', () => {
    it('calculates paint needed correctly', () => {
      const paintNeeded = calculatePaintNeeded(350, sampleSpecifications);
      // Expected: (350 * 2) / 350 = 2 gallons base
      // With 10% waste: 2 * 1.1 = 2.2 gallons
      expect(paintNeeded).toBeCloseTo(2.2, 2);
    });

    it('handles different coverage types', () => {
      const premiumSpecs = { ...sampleSpecifications, coverageType: 'premium' as const };
      const standardPaint = calculatePaintNeeded(400, sampleSpecifications);
      const premiumPaint = calculatePaintNeeded(400, premiumSpecs);
      
      // Premium should need less paint due to better coverage
      expect(premiumPaint).toBeLessThan(standardPaint);
    });
  });

  describe('calculateContainerBreakdown', () => {
    it('calculates gallon containers correctly', () => {
      const breakdown = calculateContainerBreakdown(2.3, 'gallon');
      expect(breakdown).toEqual({
        quarts: 0,
        gallons: 3, // Rounded up from 2.3
        fiveGallons: 0,
      });
    });

    it('calculates 5-gallon containers correctly', () => {
      const breakdown = calculateContainerBreakdown(7.2, '5-gallon');
      expect(breakdown).toEqual({
        quarts: 0,
        gallons: 0,
        fiveGallons: 2, // Rounded up from 1.44
      });
    });

    it('calculates quart containers correctly', () => {
      const breakdown = calculateContainerBreakdown(0.6, 'quart');
      expect(breakdown).toEqual({
        quarts: 3, // Rounded up from 2.4
        gallons: 0,
        fiveGallons: 0,
      });
    });
  });

  describe('optimizeContainerBreakdown', () => {
    it('optimizes for cost efficiency', () => {
      const breakdown = optimizeContainerBreakdown(12.3);
      
      // Should use 2 five-gallon buckets (10 gallons) + 2 gallons + 2 quarts
      expect(breakdown.fiveGallons).toBe(2);
      expect(breakdown.gallons).toBe(2);
      expect(breakdown.quarts).toBe(2);
    });

    it('handles small amounts', () => {
      const breakdown = optimizeContainerBreakdown(0.3);
      expect(breakdown).toEqual({
        quarts: 2,
        gallons: 0,
        fiveGallons: 0,
      });
    });

    it('handles exact gallon amounts', () => {
      const breakdown = optimizeContainerBreakdown(3);
      expect(breakdown).toEqual({
        quarts: 0,
        gallons: 3,
        fiveGallons: 0,
      });
    });
  });

  describe('calculateResults', () => {
    it('provides complete calculation results', () => {
      const rooms = [sampleRoom];
      const results = calculateResults(rooms, sampleSpecifications);

      expect(results).toHaveProperty('totalWallArea');
      expect(results).toHaveProperty('totalPaintableArea');
      expect(results).toHaveProperty('paintNeededGallons');
      expect(results).toHaveProperty('paintNeededLiters');
      expect(results).toHaveProperty('containersNeeded');
      expect(results).toHaveProperty('estimatedCost');
      expect(results).toHaveProperty('shoppingList');

      expect(results.totalWallArea).toBe(396);
      expect(results.totalPaintableArea).toBe(360);
      expect(results.paintNeededGallons).toBeGreaterThan(0);
      expect(results.paintNeededLiters).toBeGreaterThan(0);
      expect(results.estimatedCost).toBeGreaterThan(0);
      expect(results.shoppingList).toBeInstanceOf(Array);
      expect(results.shoppingList.length).toBeGreaterThan(0);
    });

    it('handles multiple rooms correctly', () => {
      const rooms = [
        sampleRoom,
        { ...sampleRoom, id: '2', name: 'Bedroom' },
      ];
      
      const singleRoomResults = calculateResults([sampleRoom], sampleSpecifications);
      const multiRoomResults = calculateResults(rooms, sampleSpecifications);

      expect(multiRoomResults.totalPaintableArea).toBeGreaterThan(singleRoomResults.totalPaintableArea);
      expect(multiRoomResults.paintNeededGallons).toBeGreaterThan(singleRoomResults.paintNeededGallons);
    });
  });

  describe('addStandardDoor', () => {
    it('creates a door with standard dimensions', () => {
      const door = addStandardDoor();
      
      expect(door).toHaveProperty('id');
      expect(door).toHaveProperty('width', 3);
      expect(door).toHaveProperty('height', 7);
      expect(door.id).toBeTruthy();
    });

    it('creates unique IDs', () => {
      const door1 = addStandardDoor();
      const door2 = addStandardDoor();
      
      expect(door1.id).not.toBe(door2.id);
    });
  });

  describe('addStandardWindow', () => {
    it('creates a window with standard dimensions', () => {
      const window = addStandardWindow();
      
      expect(window).toHaveProperty('id');
      expect(window).toHaveProperty('width', 3);
      expect(window).toHaveProperty('height', 5);
      expect(window.id).toBeTruthy();
    });

    it('creates unique IDs', () => {
      const window1 = addStandardWindow();
      const window2 = addStandardWindow();
      
      expect(window1.id).not.toBe(window2.id);
    });
  });

  describe('Edge Cases', () => {
    it('handles zero dimensions', () => {
      const emptyRoom: Room = {
        id: '1',
        name: 'Empty',
        length: 0,
        width: 0,
        height: 0,
        doors: [],
        windows: [],
        includeCeiling: false,
      };

      const area = calculatePaintableArea(emptyRoom);
      expect(area).toBe(0);
    });

    it('handles very large rooms', () => {
      const largeRoom: Room = {
        id: '1',
        name: 'Warehouse',
        length: 100,
        width: 50,
        height: 20,
        doors: [],
        windows: [],
        includeCeiling: false,
      };

      const results = calculateResults([largeRoom], sampleSpecifications);
      expect(results.paintNeededGallons).toBeGreaterThan(10);
    });

    it('handles high waste factor', () => {
      const highWasteSpecs = { ...sampleSpecifications, wasteFactor: 50 };
      const normalResults = calculateResults([sampleRoom], sampleSpecifications);
      const highWasteResults = calculateResults([sampleRoom], highWasteSpecs);
      
      expect(highWasteResults.paintNeededGallons).toBeGreaterThan(normalResults.paintNeededGallons);
    });
  });
});