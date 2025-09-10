'use client';

import React from 'react';
import { Printer, Download, Save } from 'lucide-react';
import { CalculationResults, PaintCalculation } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatNumber, formatCurrency } from '@/lib/utils';

interface ResultsDisplayProps {
  results: CalculationResults;
  calculation: PaintCalculation;
  onSave?: (name: string) => void;
}

export function ResultsDisplay({ results, calculation, onSave }: ResultsDisplayProps) {
  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const content = generateReportContent(results, calculation);
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `paint-calculation-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleSave = () => {
    const name = prompt('Enter a name for this calculation:');
    if (name && onSave) {
      onSave(name);
    }
  };

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-primary">
              {formatNumber(results.totalPaintableArea, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              Square feet to paint
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-primary">
              {formatNumber(results.paintNeededGallons, 1)}
            </div>
            <p className="text-xs text-muted-foreground">
              Gallons needed
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-primary">
              {formatNumber(results.paintNeededLiters, 1)}
            </div>
            <p className="text-xs text-muted-foreground">
              Liters needed
            </p>
          </CardContent>
        </Card>
        
        {results.estimatedCost && (
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-primary">
                {formatCurrency(results.estimatedCost)}
              </div>
              <p className="text-xs text-muted-foreground">
                Estimated cost
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Detailed Results */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle>Paint Calculation Results</CardTitle>
            <CardDescription>
              Complete breakdown of your paint requirements
            </CardDescription>
          </div>
          
          <div className="flex gap-2">
            {onSave && (
              <Button variant="outline" size="sm" onClick={handleSave}>
                <Save className="h-4 w-4 mr-1" />
                Save
              </Button>
            )}
            <Button variant="outline" size="sm" onClick={handleDownload}>
              <Download className="h-4 w-4 mr-1" />
              Download
            </Button>
            <Button variant="outline" size="sm" onClick={handlePrint}>
              <Printer className="h-4 w-4 mr-1" />
              Print
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Area Breakdown */}
          <div>
            <h4 className="text-sm font-semibold mb-3">Area Breakdown</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total wall area:</span>
                <span>{formatNumber(results.totalWallArea)} sq ft</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Area to paint:</span>
                <span>{formatNumber(results.totalPaintableArea)} sq ft</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  Openings excluded:
                </span>
                <span>
                  {formatNumber(results.totalWallArea - results.totalPaintableArea)} sq ft
                </span>
              </div>
            </div>
          </div>

          {/* Paint Requirements */}
          <div>
            <h4 className="text-sm font-semibold mb-3">Paint Requirements</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Paint type:</span>
                <span className="capitalize">{calculation.specifications.paintType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Number of coats:</span>
                <span>{calculation.specifications.coats}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Coverage type:</span>
                <span className="capitalize">{calculation.specifications.coverageType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Waste factor:</span>
                <span>{calculation.specifications.wasteFactor}%</span>
              </div>
            </div>
          </div>

          {/* Container Breakdown */}
          <div>
            <h4 className="text-sm font-semibold mb-3">Container Breakdown</h4>
            <div className="space-y-2 text-sm">
              {results.containersNeeded.fiveGallons > 0 && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">5-gallon buckets:</span>
                  <span>{results.containersNeeded.fiveGallons}</span>
                </div>
              )}
              {results.containersNeeded.gallons > 0 && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">1-gallon containers:</span>
                  <span>{results.containersNeeded.gallons}</span>
                </div>
              )}
              {results.containersNeeded.quarts > 0 && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Quart containers:</span>
                  <span>{results.containersNeeded.quarts}</span>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Shopping List */}
      <Card>
        <CardHeader>
          <CardTitle>Shopping List</CardTitle>
          <CardDescription>
            Take this list with you to the paint store
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {results.shoppingList.map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-center p-3 bg-muted rounded-lg"
              >
                <div className="flex-1">
                  <span className="font-medium">{item.item}</span>
                  <span className="text-muted-foreground ml-2">
                    × {item.quantity}
                  </span>
                </div>
                {item.totalPrice && (
                  <div className="text-right">
                    {item.unitPrice && (
                      <div className="text-sm text-muted-foreground">
                        {formatCurrency(item.unitPrice)} each
                      </div>
                    )}
                    <div className="font-medium">
                      {formatCurrency(item.totalPrice)}
                    </div>
                  </div>
                )}
              </div>
            ))}
            
            {results.estimatedCost && (
              <div className="border-t pt-3 mt-3">
                <div className="flex justify-between items-center text-lg font-semibold">
                  <span>Total Estimated Cost:</span>
                  <span>{formatCurrency(results.estimatedCost)}</span>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Room Details */}
      <Card className="print:break-before-page">
        <CardHeader>
          <CardTitle>Room Details</CardTitle>
          <CardDescription>
            Detailed breakdown by room
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {calculation.rooms.map((room) => (
              <div key={room.id} className="border rounded-lg p-4">
                <h4 className="font-semibold mb-2">{room.name}</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Dimensions:</span>
                    <div>{room.length}&apos; × {room.width}&apos; × {room.height}&apos;</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Ceiling included:</span>
                    <div>{room.includeCeiling ? 'Yes' : 'No'}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Doors:</span>
                    <div>{room.doors.length}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Windows:</span>
                    <div>{room.windows.length}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function generateReportContent(results: CalculationResults, calculation: PaintCalculation): string {
  const date = new Date().toLocaleDateString();
  
  return `
PAINT CALCULATION REPORT
Generated on: ${date}

=== SUMMARY ===
Total paintable area: ${formatNumber(results.totalPaintableArea)} sq ft
Paint needed: ${formatNumber(results.paintNeededGallons, 1)} gallons (${formatNumber(results.paintNeededLiters, 1)} liters)
${results.estimatedCost ? `Estimated cost: ${formatCurrency(results.estimatedCost)}` : ''}

=== PAINT SPECIFICATIONS ===
Paint type: ${calculation.specifications.paintType}
Number of coats: ${calculation.specifications.coats}
Coverage type: ${calculation.specifications.coverageType}
Waste factor: ${calculation.specifications.wasteFactor}%

=== CONTAINER BREAKDOWN ===
${results.containersNeeded.fiveGallons > 0 ? `5-gallon buckets: ${results.containersNeeded.fiveGallons}` : ''}
${results.containersNeeded.gallons > 0 ? `1-gallon containers: ${results.containersNeeded.gallons}` : ''}
${results.containersNeeded.quarts > 0 ? `Quart containers: ${results.containersNeeded.quarts}` : ''}

=== SHOPPING LIST ===
${results.shoppingList.map(item => 
  `${item.item} × ${item.quantity}${item.totalPrice ? ` - ${formatCurrency(item.totalPrice)}` : ''}`
).join('\n')}

${results.estimatedCost ? `\nTotal Estimated Cost: ${formatCurrency(results.estimatedCost)}` : ''}

=== ROOM DETAILS ===
${calculation.rooms.map(room => `
${room.name}:
- Dimensions: ${room.length}' × ${room.width}' × ${room.height}'
- Ceiling included: ${room.includeCeiling ? 'Yes' : 'No'}
- Doors: ${room.doors.length}
- Windows: ${room.windows.length}
`).join('\n')}
`.trim();
}