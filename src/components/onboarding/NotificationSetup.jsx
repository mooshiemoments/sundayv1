import React, { useState } from 'react';
import { ChevronLeft, Bell } from 'lucide-react';
import { COLORS, MASCOTS } from '../../constants';

// =====================================================
// NOTIFICATION SETUP SCREEN
// Schedule reminders for playtime
// =====================================================

const TIME_OPTIONS = [
  { value: '07:00', label: '7:00 AM - Early bird' },
  { value: '08:00', label: '8:00 AM - Morning' },
  { value: '09:00', label: '9:00 AM - After breakfast' },
  { value: '10:00', label: '10:00 AM - Mid-morning' },
  { value: '12:00', label: '12:00 PM - Lunchtime' },
  { value: '14:00', label: '2:00 PM - After nap' },
  { value: '15:00', label: '3:00 PM - Afternoon' },
  { value: '16:00', label: '4:00 PM - Pre-dinner' },
  { value: '17:00', label: '5:00 PM - Evening' },
  { value: '17:30', label: '5:30 PM - After nursery' },
  { value: '18:00', label: '6:00 PM - Wind-down' },
  { value: '19:00', label: '7:00 PM - Before bed' },
];

const DAY_LABELS = [
  { key: 'mon', label: 'M' },
  { key: 'tue', label: 'T' },
  { key: 'wed', label: 'W' },
  { key: 'thu', label: 'T' },
  { key: 'fri', label: 'F' },
  { key: 'sat', label: 'S' },
  { key: 'sun', label: 'S' },
];

// =====================================================
// V2 SPARK SCHEDULE SCREEN
// =====================================================

export function SparkScheduleScreen({
  name = '',
  selectedDays = [5, 6],
  weekdayTime = '5:30 PM - After nursery',
  weekendTime = '9:00 AM - After breakfast',
  onToggleDay,
  onWeekdayTimeChange,
  onWeekendTimeChange,
  onContinue,
  onSkip,
}) {
  const dayLabels = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const weekdayTimeOptions = ['4:00 PM - After school', '5:00 PM - Early evening', '5:30 PM - After nursery', '6:00 PM - Before dinner', '6:30 PM - Dinner time', '7:00 PM - Before bed'];
  const weekendTimeOptions = ['7:00 AM - Early bird', '8:00 AM - Breakfast time', '9:00 AM - After breakfast', '10:00 AM - Mid-morning', '12:00 PM - Midday', '3:00 PM - After nap'];
  const hasWeekdays = selectedDays.some(d => d >= 0 && d <= 4);
  const hasWeekends = selectedDays.some(d => d === 5 || d === 6);
  
  const getScheduleSummary = () => {
    const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const selected = selectedDays.sort((a, b) => a - b).map(d => dayNames[d]);
    if (selected.length === 0) return 'No days selected';
    return selected.join(', ');
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden" style={{ backgroundColor: COLORS.cream }}>
      {/* Mascot - positioned to not overlap with content */}
      <div className="absolute -left-8 top-16 z-0 opacity-90">
        <img 
          src={MASCOTS.adultBell} 
          alt="Mooshie with bell"
          className="h-24 w-24 object-contain"
          style={{ filter: 'drop-shadow(0 5px 15px rgba(122, 62, 157, 0.15))' }}
          onError={(e) => { e.target.style.display = 'none'; }}
        />
      </div>
      
      <div className="flex-1 p-6 overflow-y-auto relative z-10">
        <div className="pl-16 mb-6">
          <h1 className="text-2xl font-black mb-1" style={{ color: COLORS.purple }}>Your Spark Schedule</h1>
          <p style={{ color: COLORS.text, opacity: 0.7 }}>Every family is different. When works for you?</p>
        </div>
        
        <div className="bg-white rounded-2xl p-5 mb-4 shadow-sm">
          <p className="font-bold mb-4" style={{ color: COLORS.text }}>Which days work for playtime?</p>
          <div className="flex justify-between mb-3">
            {dayLabels.map((day, i) => (
              <button 
                key={i} 
                onClick={() => onToggleDay(i)} 
                className="w-10 h-10 rounded-full font-bold text-sm transition-all" 
                style={{ 
                  backgroundColor: selectedDays.includes(i) ? COLORS.purple : '#F5F5F5', 
                  color: selectedDays.includes(i) ? 'white' : COLORS.text 
                }}
              >
                {day}
              </button>
            ))}
          </div>
          <p className="text-sm" style={{ color: COLORS.gold }}>💡 Tip: Select days {name} isn't at nursery</p>
        </div>
        
        {hasWeekdays && (
          <div className="bg-white rounded-2xl p-5 mb-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg">🌆</span>
              <p className="font-bold" style={{ color: COLORS.text }}>Weekday reminder</p>
            </div>
            <select 
              value={weekdayTime} 
              onChange={(e) => onWeekdayTimeChange(e.target.value)} 
              className="w-full p-4 rounded-xl border-2 focus:outline-none appearance-none bg-white" 
              style={{ borderColor: '#E5E5E5', color: COLORS.text }}
            >
              {weekdayTimeOptions.map(time => <option key={time} value={time}>{time}</option>)}
            </select>
          </div>
        )}
        
        {hasWeekends && (
          <div className="bg-white rounded-2xl p-5 mb-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg">☀️</span>
              <p className="font-bold" style={{ color: COLORS.text }}>Weekend reminder</p>
            </div>
            <select 
              value={weekendTime} 
              onChange={(e) => onWeekendTimeChange(e.target.value)} 
              className="w-full p-4 rounded-xl border-2 focus:outline-none appearance-none bg-white" 
              style={{ borderColor: '#E5E5E5', color: COLORS.text }}
            >
              {weekendTimeOptions.map(time => <option key={time} value={time}>{time}</option>)}
            </select>
          </div>
        )}
        
        <div className="rounded-2xl p-4 mb-4" style={{ backgroundColor: `${COLORS.purple}10` }}>
          <p className="text-sm" style={{ color: COLORS.text }}>
            <span className="font-bold" style={{ color: COLORS.purple }}>💜 No pressure promise:</span> Activities stay until you're ready. No guilt, no "you missed it!" messages. Life happens!
          </p>
        </div>
        
        {selectedDays.length > 0 && (
          <div className="rounded-2xl p-4 border-2 border-dashed" style={{ borderColor: COLORS.coral }}>
            <p className="font-bold text-sm mb-1" style={{ color: COLORS.coral }}>Your schedule:</p>
            <p style={{ color: COLORS.text }}>{getScheduleSummary()}</p>
          </div>
        )}
      </div>
      
      <div className="p-6">
        <button 
          onClick={onContinue} 
          className="w-full py-4 rounded-2xl font-bold text-lg" 
          style={{ backgroundColor: COLORS.purple, color: 'white' }}
        >
          Continue 🎉
        </button>
        <button 
          onClick={onSkip} 
          className="w-full py-3 mt-2 font-medium" 
          style={{ color: COLORS.text, opacity: 0.6 }}
        >
          Skip for now
        </button>
      </div>
    </div>
  );
}

// =====================================================
// LEGACY NOTIFICATION SETUP
// =====================================================

export default function NotificationSetup({
  childName = '',
  onComplete,
  onSkip,
  onBack,
}) {
  const [days, setDays] = useState({
    mon: false, tue: false, wed: false, thu: false, fri: false, sat: true, sun: true
  });
  const [weekdayTime, setWeekdayTime] = useState('17:30');
  const [weekendTime, setWeekendTime] = useState('09:00');
  
  const hasWeekdays = days.mon || days.tue || days.wed || days.thu || days.fri;
  const hasWeekends = days.sat || days.sun;
  const anyDaysSelected = hasWeekdays || hasWeekends;

  return (
    <div className="min-h-screen p-6 pb-32" style={{ backgroundColor: COLORS.cream }}>
      <button onClick={onBack} className="flex items-center mb-6" style={{ color: COLORS.text }}>
        <ChevronLeft className="w-5 h-5" />Back
      </button>
      
      <div className="flex items-center gap-3 mb-2">
        <Bell className="w-7 h-7" style={{ color: COLORS.purple }} />
        <h1 className="text-2xl font-bold" style={{ color: COLORS.purple }}>Your Spark Schedule</h1>
      </div>
      <p className="mb-6" style={{ color: COLORS.text }}>
        Every family is different. When works for you?
      </p>
      
      <div className="bg-white rounded-2xl p-5 shadow-sm mb-4">
        <p className="text-sm font-semibold mb-3" style={{ color: COLORS.text }}>Which days work for playtime?</p>
        <div className="flex justify-between gap-1">
          {DAY_LABELS.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setDays(d => ({ ...d, [key]: !d[key] }))}
              className="w-10 h-10 rounded-full font-bold text-sm transition-all"
              style={{
                backgroundColor: days[key] ? COLORS.purple : '#F0F0F0',
                color: days[key] ? 'white' : COLORS.text
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="text-xs mt-3" style={{ color: COLORS.text, opacity: 0.6 }}>
          💡 Tip: Select days {childName} isn't at nursery
        </p>
      </div>
      
      {hasWeekdays && (
        <div className="bg-white rounded-2xl p-5 shadow-sm mb-4">
          <p className="text-sm font-semibold mb-3" style={{ color: COLORS.text }}>Weekday reminder time</p>
          <select
            value={weekdayTime}
            onChange={e => setWeekdayTime(e.target.value)}
            className="w-full p-3 rounded-xl border-2 text-base"
            style={{ borderColor: COLORS.purple + '40', color: COLORS.text }}
          >
            {TIME_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      )}
      
      {hasWeekends && (
        <div className="bg-white rounded-2xl p-5 shadow-sm mb-4">
          <p className="text-sm font-semibold mb-3" style={{ color: COLORS.text }}>Weekend reminder time</p>
          <select
            value={weekendTime}
            onChange={e => setWeekendTime(e.target.value)}
            className="w-full p-3 rounded-xl border-2 text-base"
            style={{ borderColor: COLORS.gold + '40', color: COLORS.text }}
          >
            {TIME_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      )}
      
      <div className="rounded-2xl p-4 mb-6" style={{ backgroundColor: `${COLORS.purple}10` }}>
        <p className="text-sm" style={{ color: COLORS.text }}>
          <span className="font-bold" style={{ color: COLORS.purple }}>💜 No pressure promise:</span> Activities stay until you're ready. No guilt, no "you missed it!" messages. Life happens!
        </p>
      </div>
      
      {anyDaysSelected && (
        <div className="rounded-2xl p-4 mb-6 border-2" style={{ backgroundColor: 'white', borderColor: COLORS.gold }}>
          <p className="text-sm font-semibold mb-2" style={{ color: COLORS.purple }}>Your schedule:</p>
          <p className="text-sm" style={{ color: COLORS.text }}>
            {hasWeekdays && `Weekdays at ${TIME_OPTIONS.find(t => t.value === weekdayTime)?.label.split(' - ')[0]}`}
            {hasWeekdays && hasWeekends && ' • '}
            {hasWeekends && `Weekends at ${TIME_OPTIONS.find(t => t.value === weekendTime)?.label.split(' - ')[0]}`}
          </p>
        </div>
      )}
      
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-white via-white" style={{ paddingBottom: '2rem' }}>
        <button
          onClick={() => onComplete({ 
            enabled: anyDaysSelected, 
            days, 
            weekdayTime, 
            weekendTime, 
            pausedUntil: null 
          })}
          className="w-full py-4 rounded-2xl font-bold text-lg mb-3 transition-all"
          style={{ backgroundColor: COLORS.gold, color: COLORS.purple }}
        >
          {anyDaysSelected ? 'Save My Schedule ✨' : 'Start Without Reminders'}
        </button>
        {anyDaysSelected && (
          <button
            onClick={onSkip}
            className="w-full py-3 text-sm"
            style={{ color: COLORS.text }}
          >
            Skip - I'll check the app myself
          </button>
        )}
        <p className="text-xs text-center mt-3" style={{ color: COLORS.text, opacity: 0.5 }}>
          You can change this anytime in Settings
        </p>
      </div>
    </div>
  );
}
