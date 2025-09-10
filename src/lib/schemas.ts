import { z } from 'zod';

export const roomSchema = z.object({
  name: z.string().min(1, 'Room name is required'),
  length: z.number().min(0.1, 'Length must be greater than 0'),
  width: z.number().min(0.1, 'Width must be greater than 0'),
  height: z.number().min(0.1, 'Height must be greater than 0'),
  includeCeiling: z.boolean(),
});

export const doorSchema = z.object({
  width: z.number().min(0.1, 'Width must be greater than 0'),
  height: z.number().min(0.1, 'Height must be greater than 0'),
});

export const windowSchema = z.object({
  width: z.number().min(0.1, 'Width must be greater than 0'),
  height: z.number().min(0.1, 'Height must be greater than 0'),
});

export const paintSpecificationsSchema = z.object({
  paintType: z.enum(['primer', 'flat', 'eggshell', 'semi-gloss', 'gloss']),
  coats: z.number().min(1, 'At least 1 coat is required').max(5, 'Maximum 5 coats allowed'),
  coverageType: z.enum(['standard', 'premium']),
  containerSize: z.enum(['quart', 'gallon', '5-gallon']),
  wasteFactor: z.number().min(0, 'Waste factor cannot be negative').max(50, 'Waste factor cannot exceed 50%'),
  pricePerGallon: z.number().min(0, 'Price cannot be negative').optional(),
});

export type RoomFormData = z.infer<typeof roomSchema>;
export type DoorFormData = z.infer<typeof doorSchema>;
export type WindowFormData = z.infer<typeof windowSchema>;
export type PaintSpecificationsFormData = z.infer<typeof paintSpecificationsSchema>;