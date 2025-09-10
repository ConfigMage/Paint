'use client';

import { useState, useCallback, useMemo } from 'react';
import {
  Room,
  PaintSpecifications,
  PaintCalculation,
  CalculationResults,
  Door,
  Window,
} from '@/types';
import {
  calculateResults,
  addStandardDoor,
  addStandardWindow,
} from '@/utils/calculations';

const defaultRoom: Omit<Room, 'id'> = {
  name: 'Living Room',
  length: 12,
  width: 10,
  height: 9,
  doors: [addStandardDoor()],
  windows: [addStandardWindow()],
  includeCeiling: false,
};

const defaultSpecifications: PaintSpecifications = {
  paintType: 'flat',
  coats: 2,
  coverageType: 'standard',
  containerSize: 'gallon',
  wasteFactor: 10,
};

export function usePaintCalculator() {
  const [rooms, setRooms] = useState<Room[]>([
    { ...defaultRoom, id: crypto.randomUUID() },
  ]);
  
  const [specifications, setSpecifications] = useState<PaintSpecifications>(
    defaultSpecifications
  );

  const addRoom = useCallback(() => {
    const newRoom: Room = {
      ...defaultRoom,
      id: crypto.randomUUID(),
      name: `Room ${rooms.length + 1}`,
      doors: [addStandardDoor()],
      windows: [addStandardWindow()],
    };
    setRooms(prev => [...prev, newRoom]);
  }, [rooms.length]);

  const removeRoom = useCallback((roomId: string) => {
    setRooms(prev => prev.filter(room => room.id !== roomId));
  }, []);

  const updateRoom = useCallback((roomId: string, updates: Partial<Room>) => {
    setRooms(prev =>
      prev.map(room =>
        room.id === roomId ? { ...room, ...updates } : room
      )
    );
  }, []);

  const addDoorToRoom = useCallback((roomId: string) => {
    setRooms(prev =>
      prev.map(room =>
        room.id === roomId
          ? { ...room, doors: [...room.doors, addStandardDoor()] }
          : room
      )
    );
  }, []);

  const removeDoorFromRoom = useCallback((roomId: string, doorId: string) => {
    setRooms(prev =>
      prev.map(room =>
        room.id === roomId
          ? { ...room, doors: room.doors.filter(door => door.id !== doorId) }
          : room
      )
    );
  }, []);

  const updateDoorInRoom = useCallback(
    (roomId: string, doorId: string, updates: Partial<Door>) => {
      setRooms(prev =>
        prev.map(room =>
          room.id === roomId
            ? {
                ...room,
                doors: room.doors.map(door =>
                  door.id === doorId ? { ...door, ...updates } : door
                ),
              }
            : room
        )
      );
    },
    []
  );

  const addWindowToRoom = useCallback((roomId: string) => {
    setRooms(prev =>
      prev.map(room =>
        room.id === roomId
          ? { ...room, windows: [...room.windows, addStandardWindow()] }
          : room
      )
    );
  }, []);

  const removeWindowFromRoom = useCallback((roomId: string, windowId: string) => {
    setRooms(prev =>
      prev.map(room =>
        room.id === roomId
          ? { ...room, windows: room.windows.filter(window => window.id !== windowId) }
          : room
      )
    );
  }, []);

  const updateWindowInRoom = useCallback(
    (roomId: string, windowId: string, updates: Partial<Window>) => {
      setRooms(prev =>
        prev.map(room =>
          room.id === roomId
            ? {
                ...room,
                windows: room.windows.map(window =>
                  window.id === windowId ? { ...window, ...updates } : window
                ),
              }
            : room
        )
      );
    },
    []
  );

  const updateSpecifications = useCallback(
    (updates: Partial<PaintSpecifications>) => {
      setSpecifications(prev => ({ ...prev, ...updates }));
    },
    []
  );

  const results: CalculationResults = useMemo(() => {
    return calculateResults(rooms, specifications);
  }, [rooms, specifications]);

  const calculation: PaintCalculation = useMemo(() => ({
    rooms,
    specifications,
    results,
  }), [rooms, specifications, results]);

  const resetCalculator = useCallback(() => {
    setRooms([{ ...defaultRoom, id: crypto.randomUUID() }]);
    setSpecifications(defaultSpecifications);
  }, []);

  return {
    rooms,
    specifications,
    results,
    calculation,
    addRoom,
    removeRoom,
    updateRoom,
    addDoorToRoom,
    removeDoorFromRoom,
    updateDoorInRoom,
    addWindowToRoom,
    removeWindowFromRoom,
    updateWindowInRoom,
    updateSpecifications,
    resetCalculator,
  };
}