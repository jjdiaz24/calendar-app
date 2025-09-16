'use client';

import { useState } from 'react';
import { format, startOfWeek, addDays, isSameDay, parseISO } from 'date-fns';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { CalendarEvent } from '@/types/event';

interface CalendarProps {
  events: CalendarEvent[];
  onEventCreate: (date: Date, hour: number) => void;
}

const hours = Array.from({ length: 24 }, (_, i) => i);

export default function Calendar({ events, onEventCreate }: CalendarProps) {
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const weekStart = startOfWeek(currentWeek);
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const navigateWeek = (direction: 'prev' | 'next') => {
    const days = direction === 'next' ? 7 : -7;
    setCurrentWeek(addDays(currentWeek, days));
  };

  const getEventsForDay = (date: Date) => {
    return events.filter(event => isSameDay(event.date, date));
  };

  const getEventForHour = (date: Date, hour: number) => {
    const dayEvents = getEventsForDay(date);
    return dayEvents.find(event => {
      const startHour = parseInt(event.startTime.split(':')[0]);
      return startHour === hour;
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Calendar</h1>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigateWeek('prev')}
              className="p-2 hover:bg-white/20 rounded-full transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <span className="font-medium">
              {format(weekStart, 'MMM d')} - {format(addDays(weekStart, 6), 'MMM d, yyyy')}
            </span>
            <button
              onClick={() => navigateWeek('next')}
              className="p-2 hover:bg-white/20 rounded-full transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Days Header */}
      <div className="grid grid-cols-8 border-b">
        <div className="p-4 bg-gray-50 border-r"></div>
        {weekDays.map((day) => (
          <div key={day.toISOString()} className="p-4 text-center border-r last:border-r-0">
            <div className="text-sm text-gray-600">{format(day, 'EEE')}</div>
            <div className={`text-lg font-semibold ${isSameDay(day, new Date()) ? 'text-blue-600' : 'text-gray-900'}`}>
              {format(day, 'd')}
            </div>
          </div>
        ))}
      </div>

      {/* Time Slots */}
      <div className="max-h-96 overflow-y-auto">
        {hours.map((hour) => (
          <div key={hour} className="grid grid-cols-8 border-b last:border-b-0">
            <div className="p-2 bg-gray-50 border-r text-center text-sm text-gray-600">
              {format(new Date().setHours(hour, 0, 0, 0), 'ha')}
            </div>
            {weekDays.map((day) => {
              const event = getEventForHour(day, hour);
              return (
                <div
                  key={`${day.toISOString()}-${hour}`}
                  className="p-2 border-r last:border-r-0 min-h-[60px] relative group cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => !event && onEventCreate(day, hour)}
                >
                  {event ? (
                    <div className={`p-2 rounded text-xs text-white ${event.color || 'bg-blue-500'} h-full`}>
                      <div className="font-medium truncate">{event.title}</div>
                      <div className="opacity-90">{event.startTime} - {event.endTime}</div>
                    </div>
                  ) : (
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center h-full">
                      <Plus size={16} className="text-gray-400" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}