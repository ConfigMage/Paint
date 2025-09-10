'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Plus, Minus, X } from 'lucide-react';
import { Room, Door, Window } from '@/types';
import { roomSchema, doorSchema, windowSchema, type RoomFormData } from '@/lib/schemas';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

interface RoomCalculatorProps {
  room: Room;
  onUpdateRoom: (roomId: string, updates: Partial<Room>) => void;
  onRemoveRoom: (roomId: string) => void;
  onAddDoor: (roomId: string) => void;
  onRemoveDoor: (roomId: string, doorId: string) => void;
  onUpdateDoor: (roomId: string, doorId: string, updates: Partial<Door>) => void;
  onAddWindow: (roomId: string) => void;
  onRemoveWindow: (roomId: string, windowId: string) => void;
  onUpdateWindow: (roomId: string, windowId: string, updates: Partial<Window>) => void;
  canRemoveRoom?: boolean;
}

export function RoomCalculator({
  room,
  onUpdateRoom,
  onRemoveRoom,
  onAddDoor,
  onRemoveDoor,
  onUpdateDoor,
  onAddWindow,
  onRemoveWindow,
  onUpdateWindow,
  canRemoveRoom = true,
}: RoomCalculatorProps) {
  const {
    register,
    formState: { errors },
    watch,
  } = useForm<RoomFormData>({
    resolver: zodResolver(roomSchema),
    defaultValues: {
      name: room.name,
      length: room.length,
      width: room.width,
      height: room.height,
      includeCeiling: room.includeCeiling,
    },
  });

  const watchedValues = watch();

  React.useEffect(() => {
    onUpdateRoom(room.id, watchedValues);
  }, [watchedValues, room.id, onUpdateRoom]);

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div>
          <CardTitle className="text-xl">{room.name}</CardTitle>
          <CardDescription>
            Enter room dimensions and openings
          </CardDescription>
        </div>
        {canRemoveRoom && (
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => onRemoveRoom(room.id)}
            className="text-destructive hover:text-destructive"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Room Basic Info */}
        <div className="grid gap-4">
          <div>
            <Label htmlFor={`room-${room.id}-name`}>Room Name</Label>
            <Input
              id={`room-${room.id}-name`}
              {...register('name')}
              placeholder="e.g., Living Room"
              className={cn(errors.name && "border-destructive")}
            />
            {errors.name && (
              <p className="text-sm text-destructive mt-1">{errors.name.message}</p>
            )}
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label htmlFor={`room-${room.id}-length`}>Length (ft)</Label>
              <Input
                id={`room-${room.id}-length`}
                type="number"
                step="0.1"
                {...register('length', { valueAsNumber: true })}
                className={cn(errors.length && "border-destructive")}
              />
              {errors.length && (
                <p className="text-sm text-destructive mt-1">{errors.length.message}</p>
              )}
            </div>
            
            <div>
              <Label htmlFor={`room-${room.id}-width`}>Width (ft)</Label>
              <Input
                id={`room-${room.id}-width`}
                type="number"
                step="0.1"
                {...register('width', { valueAsNumber: true })}
                className={cn(errors.width && "border-destructive")}
              />
              {errors.width && (
                <p className="text-sm text-destructive mt-1">{errors.width.message}</p>
              )}
            </div>
            
            <div>
              <Label htmlFor={`room-${room.id}-height`}>Height (ft)</Label>
              <Input
                id={`room-${room.id}-height`}
                type="number"
                step="0.1"
                {...register('height', { valueAsNumber: true })}
                className={cn(errors.height && "border-destructive")}
              />
              {errors.height && (
                <p className="text-sm text-destructive mt-1">{errors.height.message}</p>
              )}
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <input
              id={`room-${room.id}-ceiling`}
              type="checkbox"
              {...register('includeCeiling')}
              className="rounded border-input"
            />
            <Label htmlFor={`room-${room.id}-ceiling`}>Include ceiling in calculation</Label>
          </div>
        </div>

        {/* Doors Section */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-medium">Doors</h4>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => onAddDoor(room.id)}
            >
              <Plus className="h-4 w-4 mr-1" />
              Add Door
            </Button>
          </div>
          
          <div className="space-y-3">
            {room.doors.map((door, index) => (
              <DoorInput
                key={door.id}
                door={door}
                index={index}
                roomId={room.id}
                onUpdate={onUpdateDoor}
                onRemove={onRemoveDoor}
                canRemove={room.doors.length > 1}
              />
            ))}
          </div>
        </div>

        {/* Windows Section */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-medium">Windows</h4>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => onAddWindow(room.id)}
            >
              <Plus className="h-4 w-4 mr-1" />
              Add Window
            </Button>
          </div>
          
          <div className="space-y-3">
            {room.windows.map((window, index) => (
              <WindowInput
                key={window.id}
                window={window}
                index={index}
                roomId={room.id}
                onUpdate={onUpdateWindow}
                onRemove={onRemoveWindow}
                canRemove={room.windows.length > 1}
              />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

interface DoorInputProps {
  door: Door;
  index: number;
  roomId: string;
  onUpdate: (roomId: string, doorId: string, updates: Partial<Door>) => void;
  onRemove: (roomId: string, doorId: string) => void;
  canRemove: boolean;
}

function DoorInput({ door, index, roomId, onUpdate, onRemove, canRemove }: DoorInputProps) {
  const {
    register,
    formState: { errors },
    watch,
  } = useForm({
    resolver: zodResolver(doorSchema),
    defaultValues: {
      width: door.width,
      height: door.height,
    },
  });

  const watchedValues = watch();

  React.useEffect(() => {
    onUpdate(roomId, door.id, watchedValues);
  }, [watchedValues, roomId, door.id, onUpdate]);

  return (
    <div className="flex items-center gap-3 p-3 border rounded-lg">
      <span className="text-sm text-muted-foreground min-w-[60px]">
        Door {index + 1}
      </span>
      
      <div className="flex-1 grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs text-muted-foreground block mb-1">Width (feet)</label>
          <Input
            type="number"
            step="0.1"
            placeholder="3.0"
            {...register('width', { valueAsNumber: true })}
            className={cn(errors.width && "border-destructive")}
          />
          {errors.width && (
            <p className="text-xs text-destructive mt-1">{errors.width.message}</p>
          )}
        </div>
        
        <div>
          <label className="text-xs text-muted-foreground block mb-1">Height (feet)</label>
          <Input
            type="number"
            step="0.1"
            placeholder="7.0"
            {...register('height', { valueAsNumber: true })}
            className={cn(errors.height && "border-destructive")}
          />
          {errors.height && (
            <p className="text-xs text-destructive mt-1">{errors.height.message}</p>
          )}
        </div>
      </div>
      
      {canRemove && (
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={() => onRemove(roomId, door.id)}
          className="text-destructive hover:text-destructive"
        >
          <Minus className="h-4 w-4" />
        </Button>
      )}
    </div>
  );
}

interface WindowInputProps {
  window: Window;
  index: number;
  roomId: string;
  onUpdate: (roomId: string, windowId: string, updates: Partial<Window>) => void;
  onRemove: (roomId: string, windowId: string) => void;
  canRemove: boolean;
}

function WindowInput({ window, index, roomId, onUpdate, onRemove, canRemove }: WindowInputProps) {
  const {
    register,
    formState: { errors },
    watch,
  } = useForm({
    resolver: zodResolver(windowSchema),
    defaultValues: {
      width: window.width,
      height: window.height,
    },
  });

  const watchedValues = watch();

  React.useEffect(() => {
    onUpdate(roomId, window.id, watchedValues);
  }, [watchedValues, roomId, window.id, onUpdate]);

  return (
    <div className="flex items-center gap-3 p-3 border rounded-lg">
      <span className="text-sm text-muted-foreground min-w-[70px]">
        Window {index + 1}
      </span>
      
      <div className="flex-1 grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs text-muted-foreground block mb-1">Width (feet)</label>
          <Input
            type="number"
            step="0.1"
            placeholder="3.0"
            {...register('width', { valueAsNumber: true })}
            className={cn(errors.width && "border-destructive")}
          />
          {errors.width && (
            <p className="text-xs text-destructive mt-1">{errors.width.message}</p>
          )}
        </div>
        
        <div>
          <label className="text-xs text-muted-foreground block mb-1">Height (feet)</label>
          <Input
            type="number"
            step="0.1"
            placeholder="5.0"
            {...register('height', { valueAsNumber: true })}
            className={cn(errors.height && "border-destructive")}
          />
          {errors.height && (
            <p className="text-xs text-destructive mt-1">{errors.height.message}</p>
          )}
        </div>
      </div>
      
      {canRemove && (
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={() => onRemove(roomId, window.id)}
          className="text-destructive hover:text-destructive"
        >
          <Minus className="h-4 w-4" />
        </Button>
      )}
    </div>
  );
}