'use client';

import { useState, useMemo } from 'react';
import { bookedDates } from '@/data/availability';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export default function DateChecker({ onDateSelect }) {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState(null);

  const bookedSet = useMemo(() => new Set(bookedDates), []);

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const formatDate = (day) => {
    const m = String(currentMonth + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    return `${currentYear}-${m}-${d}`;
  };

  const isToday = (day) => {
    return (
      day === today.getDate() &&
      currentMonth === today.getMonth() &&
      currentYear === today.getFullYear()
    );
  };

  const isPast = (day) => {
    const date = new Date(currentYear, currentMonth, day);
    const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    return date < todayStart;
  };

  const isBooked = (day) => bookedSet.has(formatDate(day));

  const handleClick = (day) => {
    if (isPast(day) || isBooked(day)) return;
    const dateStr = formatDate(day);
    setSelectedDate(dateStr);
    onDateSelect?.(dateStr);
  };

  const days = [];
  // Empty cells before first day
  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push(<div key={`empty-${i}`} />);
  }
  // Day cells
  for (let day = 1; day <= daysInMonth; day++) {
    const past = isPast(day);
    const booked = isBooked(day);
    const todayDay = isToday(day);
    const selected = selectedDate === formatDate(day);

    let className = 'w-full aspect-square rounded-lg flex items-center justify-center text-sm font-medium transition-all duration-200 ';
    if (past) {
      className += 'text-cream/20 cursor-not-allowed';
    } else if (booked) {
      className += 'bg-rose/20 text-rose/60 cursor-not-allowed line-through';
    } else if (selected) {
      className += 'bg-gold text-charcoal cursor-pointer font-bold shadow-lg';
    } else if (todayDay) {
      className += 'bg-gold/20 text-gold border border-gold/40 cursor-pointer hover:bg-gold/30';
    } else {
      className += 'text-cream/70 cursor-pointer hover:bg-gold/10 hover:text-gold';
    }

    days.push(
      <button
        key={day}
        onClick={() => handleClick(day)}
        disabled={past || booked}
        className={className}
        aria-label={`${MONTHS[currentMonth]} ${day}, ${currentYear}${booked ? ' - Booked' : ''}`}
      >
        {day}
      </button>
    );
  }

  return (
    <div className="glass-card max-w-md mx-auto" id="date-checker">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={prevMonth}
          className="w-9 h-9 rounded-full border border-gold/20 flex items-center justify-center text-gold hover:bg-gold/10 transition-colors"
          aria-label="Previous month"
        >
          ←
        </button>
        <h3 className="text-lg font-semibold text-cream" style={{ fontFamily: 'var(--font-heading)' }}>
          {MONTHS[currentMonth]} {currentYear}
        </h3>
        <button
          onClick={nextMonth}
          className="w-9 h-9 rounded-full border border-gold/20 flex items-center justify-center text-gold hover:bg-gold/10 transition-colors"
          aria-label="Next month"
        >
          →
        </button>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {DAYS.map((d) => (
          <div key={d} className="text-center text-xs text-gold/60 font-medium uppercase tracking-wider py-1">
            {d}
          </div>
        ))}
      </div>

      {/* Days grid */}
      <div className="grid grid-cols-7 gap-1">
        {days}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 mt-6 pt-4 border-t border-gold/10">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-sm bg-gold/20 border border-gold/40" />
          <span className="text-xs text-cream/50">Today</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-sm bg-rose/20" />
          <span className="text-xs text-cream/50">Booked</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-sm bg-gold" />
          <span className="text-xs text-cream/50">Selected</span>
        </div>
      </div>

      {selectedDate && (
        <div className="mt-4 text-center">
          <p className="text-gold text-sm font-medium">
            ✓ {MONTHS[currentMonth]} {parseInt(selectedDate.split('-')[2])}, {currentYear} is available!
          </p>
        </div>
      )}
    </div>
  );
}
