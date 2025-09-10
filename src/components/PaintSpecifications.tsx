'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { PaintSpecifications } from '@/types';
import { 
  paintSpecificationsSchema, 
  type PaintSpecificationsFormData 
} from '@/lib/schemas';
import { 
  PAINT_TYPES, 
  COVERAGE_OPTIONS, 
  CONTAINER_OPTIONS 
} from '@/lib/constants';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

interface PaintSpecificationsProps {
  specifications: PaintSpecifications;
  onUpdate: (updates: Partial<PaintSpecifications>) => void;
}

export function PaintSpecificationsComponent({ 
  specifications, 
  onUpdate 
}: PaintSpecificationsProps) {
  const {
    register,
    formState: { errors },
    watch,
  } = useForm<PaintSpecificationsFormData>({
    resolver: zodResolver(paintSpecificationsSchema),
    defaultValues: specifications,
  });

  const watchedValues = watch();

  React.useEffect(() => {
    onUpdate(watchedValues);
  }, [watchedValues, onUpdate]);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Paint Specifications</CardTitle>
        <CardDescription>
          Configure your paint type and coverage requirements
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Paint Type */}
        <div>
          <Label htmlFor="paintType">Paint Type</Label>
          <select
            id="paintType"
            {...register('paintType')}
            className={cn(
              "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
              errors.paintType && "border-destructive"
            )}
          >
            {PAINT_TYPES.map(type => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
          {errors.paintType && (
            <p className="text-sm text-destructive mt-1">{errors.paintType.message}</p>
          )}
        </div>

        {/* Number of Coats */}
        <div>
          <Label htmlFor="coats">Number of Coats</Label>
          <select
            id="coats"
            {...register('coats', { valueAsNumber: true })}
            className={cn(
              "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
              errors.coats && "border-destructive"
            )}
          >
            {[1, 2, 3, 4, 5].map(num => (
              <option key={num} value={num}>
                {num} coat{num > 1 ? 's' : ''}
              </option>
            ))}
          </select>
          {errors.coats && (
            <p className="text-sm text-destructive mt-1">{errors.coats.message}</p>
          )}
        </div>

        {/* Coverage Type */}
        <div>
          <Label htmlFor="coverageType">Paint Coverage</Label>
          <select
            id="coverageType"
            {...register('coverageType')}
            className={cn(
              "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
              errors.coverageType && "border-destructive"
            )}
          >
            {COVERAGE_OPTIONS.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.coverageType && (
            <p className="text-sm text-destructive mt-1">{errors.coverageType.message}</p>
          )}
          <p className="text-xs text-muted-foreground mt-1">
            Standard coverage is typical for most paints. Premium coverage applies to high-quality paints.
          </p>
        </div>

        {/* Container Size */}
        <div>
          <Label htmlFor="containerSize">Preferred Container Size</Label>
          <select
            id="containerSize"
            {...register('containerSize')}
            className={cn(
              "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
              errors.containerSize && "border-destructive"
            )}
          >
            {CONTAINER_OPTIONS.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.containerSize && (
            <p className="text-sm text-destructive mt-1">{errors.containerSize.message}</p>
          )}
        </div>

        {/* Waste Factor */}
        <div>
          <Label htmlFor="wasteFactor">Waste Factor (%)</Label>
          <div className="space-y-2">
            <Input
              id="wasteFactor"
              type="range"
              min="0"
              max="50"
              step="1"
              {...register('wasteFactor', { valueAsNumber: true })}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>0%</span>
              <span className="font-medium">
                {watchedValues.wasteFactor || specifications.wasteFactor}%
              </span>
              <span>50%</span>
            </div>
          </div>
          {errors.wasteFactor && (
            <p className="text-sm text-destructive mt-1">{errors.wasteFactor.message}</p>
          )}
          <p className="text-xs text-muted-foreground mt-1">
            Recommended: 10-15% for touch-ups and coverage variations
          </p>
        </div>

        {/* Price Per Gallon (Optional) */}
        <div>
          <Label htmlFor="pricePerGallon">Price per Gallon (Optional)</Label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
              $
            </span>
            <Input
              id="pricePerGallon"
              type="number"
              step="0.01"
              min="0"
              placeholder="0.00"
              {...register('pricePerGallon', { valueAsNumber: true })}
              className={cn(
                "pl-8",
                errors.pricePerGallon && "border-destructive"
              )}
            />
          </div>
          {errors.pricePerGallon && (
            <p className="text-sm text-destructive mt-1">{errors.pricePerGallon.message}</p>
          )}
          <p className="text-xs text-muted-foreground mt-1">
            Enter the price to calculate total cost estimates
          </p>
        </div>
      </CardContent>
    </Card>
  );
}