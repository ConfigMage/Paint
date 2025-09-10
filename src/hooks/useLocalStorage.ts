'use client';

import { useState, useEffect, useCallback } from 'react';
import { SavedCalculation, PaintCalculation } from '@/types';

const STORAGE_KEY = 'paint-calculator-saved';

export function useLocalStorage() {
  const [savedCalculations, setSavedCalculations] = useState<SavedCalculation[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadSavedCalculations = () => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          setSavedCalculations(parsed);
        }
      } catch (error) {
        console.error('Failed to load saved calculations:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadSavedCalculations();
  }, []);

  const saveCalculation = useCallback((name: string, calculation: PaintCalculation) => {
    const savedCalculation: SavedCalculation = {
      id: crypto.randomUUID(),
      name,
      calculation,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setSavedCalculations(prev => {
      const updated = [...prev, savedCalculation];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (error) {
        console.error('Failed to save calculation:', error);
        return prev;
      }
      return updated;
    });

    return savedCalculation.id;
  }, []);

  const updateCalculation = useCallback((id: string, name: string, calculation: PaintCalculation) => {
    setSavedCalculations(prev => {
      const updated = prev.map(saved =>
        saved.id === id
          ? { ...saved, name, calculation, updatedAt: new Date().toISOString() }
          : saved
      );
      
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (error) {
        console.error('Failed to update calculation:', error);
        return prev;
      }
      return updated;
    });
  }, []);

  const deleteCalculation = useCallback((id: string) => {
    setSavedCalculations(prev => {
      const updated = prev.filter(saved => saved.id !== id);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (error) {
        console.error('Failed to delete calculation:', error);
        return prev;
      }
      return updated;
    });
  }, []);

  const loadCalculation = useCallback((id: string): SavedCalculation | null => {
    const saved = savedCalculations.find(calc => calc.id === id);
    return saved || null;
  }, [savedCalculations]);

  return {
    savedCalculations,
    isLoading,
    saveCalculation,
    updateCalculation,
    deleteCalculation,
    loadCalculation,
  };
}