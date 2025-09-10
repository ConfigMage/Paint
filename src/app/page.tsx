'use client';

import React, { useState } from 'react';
import { Plus, Calculator, FolderOpen } from 'lucide-react';
import { usePaintCalculator } from '@/hooks/usePaintCalculator';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { RoomCalculator } from '@/components/RoomCalculator';
import { PaintSpecificationsComponent } from '@/components/PaintSpecifications';
import { ResultsDisplay } from '@/components/ResultsDisplay';
import { ThemeToggle } from '@/components/ThemeToggle';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type Step = 'rooms' | 'specifications' | 'results';

export default function Home() {
  const [currentStep, setCurrentStep] = useState<Step>('rooms');
  const [showSavedCalculations, setShowSavedCalculations] = useState(false);
  
  const {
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
  } = usePaintCalculator();
  
  const { savedCalculations, saveCalculation, loadCalculation } = useLocalStorage();

  const steps = [
    { id: 'rooms' as const, title: 'Rooms', description: 'Define your rooms' },
    { id: 'specifications' as const, title: 'Paint', description: 'Configure paint specs' },
    { id: 'results' as const, title: 'Results', description: 'View calculations' },
  ];

  const handleSaveCalculation = (name: string) => {
    const id = saveCalculation(name, calculation);
    if (id) {
      alert('Calculation saved successfully!');
    }
  };

  const handleLoadCalculation = (calculationId: string) => {
    const saved = loadCalculation(calculationId);
    if (saved) {
      // In a real implementation, you'd restore the calculator state here
      alert('Loading saved calculations is not implemented in this demo');
    }
    setShowSavedCalculations(false);
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b bg-card">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <Calculator className="h-6 w-6 text-primary" />
                  <h1 className="text-xl font-bold">Paint Calculator</h1>
                </div>
                <span className="text-sm text-muted-foreground hidden sm:inline">
                  Professional paint estimation tool
                </span>
              </div>
              
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowSavedCalculations(!showSavedCalculations)}
                >
                  <FolderOpen className="h-4 w-4 mr-1" />
                  <span className="hidden sm:inline">Saved</span>
                </Button>
                <Button variant="outline" size="sm" onClick={resetCalculator}>
                  Reset
                </Button>
                <ThemeToggle />
              </div>
            </div>

            {/* Progress Steps */}
            <div className="flex items-center gap-1 mt-6">
              {steps.map((step, index) => (
                <React.Fragment key={step.id}>
                  <button
                    onClick={() => setCurrentStep(step.id)}
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                      currentStep === step.id
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                    )}
                  >
                    <span className="text-xs font-bold bg-background/20 text-current rounded-full w-5 h-5 flex items-center justify-center">
                      {index + 1}
                    </span>
                    <span className="hidden sm:inline">{step.title}</span>
                  </button>
                  {index < steps.length - 1 && (
                    <div className="flex-1 h-px bg-border mx-2" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </header>

        {/* Saved Calculations Panel */}
        {showSavedCalculations && (
          <div className="border-b bg-muted/30">
            <div className="container mx-auto px-4 py-4">
              <h3 className="font-medium mb-3">Saved Calculations</h3>
              {savedCalculations.length === 0 ? (
                <p className="text-sm text-muted-foreground">No saved calculations yet.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {savedCalculations.map((saved) => (
                    <Card key={saved.id} className="cursor-pointer hover:bg-accent/50" onClick={() => handleLoadCalculation(saved.id)}>
                      <CardContent className="p-3">
                        <div className="font-medium">{saved.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {new Date(saved.createdAt).toLocaleDateString()}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            {currentStep === 'rooms' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold">Room Dimensions</h2>
                    <p className="text-muted-foreground">
                      Add your rooms and specify their dimensions and openings
                    </p>
                  </div>
                  <Button onClick={addRoom}>
                    <Plus className="h-4 w-4 mr-1" />
                    Add Room
                  </Button>
                </div>

                <div className="space-y-6">
                  {rooms.map((room) => (
                    <RoomCalculator
                      key={room.id}
                      room={room}
                      onUpdateRoom={updateRoom}
                      onRemoveRoom={removeRoom}
                      onAddDoor={addDoorToRoom}
                      onRemoveDoor={removeDoorFromRoom}
                      onUpdateDoor={updateDoorInRoom}
                      onAddWindow={addWindowToRoom}
                      onRemoveWindow={removeWindowFromRoom}
                      onUpdateWindow={updateWindowInRoom}
                      canRemoveRoom={rooms.length > 1}
                    />
                  ))}
                </div>

                <div className="flex justify-end pt-6 border-t">
                  <Button 
                    onClick={() => setCurrentStep('specifications')}
                    size="lg"
                    className="px-8 py-3 text-lg font-semibold shadow-lg border-2 border-primary/20 hover:border-primary/40"
                  >
                    Next: Paint Selection →
                  </Button>
                </div>
              </div>
            )}

            {currentStep === 'specifications' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold">Paint Specifications</h2>
                  <p className="text-muted-foreground">
                    Configure your paint type and coverage requirements
                  </p>
                </div>

                <PaintSpecificationsComponent
                  specifications={specifications}
                  onUpdate={updateSpecifications}
                />

                <div className="flex justify-between pt-6 border-t">
                  <Button 
                    variant="outline" 
                    onClick={() => setCurrentStep('rooms')}
                    size="lg"
                    className="px-6 py-3 text-base font-medium"
                  >
                    ← Back: Rooms
                  </Button>
                  <Button 
                    onClick={() => setCurrentStep('results')}
                    size="lg"
                    className="px-8 py-3 text-lg font-semibold shadow-lg border-2 border-primary/20 hover:border-primary/40"
                  >
                    Calculate Results →
                  </Button>
                </div>
              </div>
            )}

            {currentStep === 'results' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold">Paint Calculation Results</h2>
                  <p className="text-muted-foreground">
                    Complete breakdown of your paint requirements
                  </p>
                </div>

                <ResultsDisplay
                  results={results}
                  calculation={calculation}
                  onSave={handleSaveCalculation}
                />

                <div className="flex justify-between pt-6 border-t">
                  <Button 
                    variant="outline" 
                    onClick={() => setCurrentStep('specifications')}
                    size="lg"
                    className="px-6 py-3 text-base font-medium"
                  >
                    ← Back: Paint Selection
                  </Button>
                  <Button 
                    onClick={resetCalculator}
                    variant="outline"
                    size="lg"
                    className="px-6 py-3 text-base font-medium"
                  >
                    New Calculation
                  </Button>
                </div>
              </div>
            )}
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t bg-card mt-16">
          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-sm text-muted-foreground">
                © 2024 Paint Calculator. Professional paint estimation tool.
              </div>
              <div className="flex items-center gap-4 text-sm">
                <a
                  href="https://www.sherwin-williams.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Sherwin-Williams
                </a>
                <a
                  href="https://www.benjaminmoore.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Benjamin Moore
                </a>
                <a
                  href="https://www.behr.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Behr
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </ErrorBoundary>
  );
}