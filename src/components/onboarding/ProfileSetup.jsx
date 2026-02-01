import React, { useState, useEffect } from 'react';
import { ChevronLeft } from 'lucide-react';
import { COLORS, MASCOTS, AGE_BANDS, DAYS_IN_MONTH, MONTHS, YEARS_FOR_BIRTHDAY } from '../../constants';

// =====================================================
// PROFILE SETUP / PERSONALIZE SCREEN
// Name + Birthday entry for child profile
// =====================================================

// Helper: Calculate age band from birthday
const calculateAgeBandFromBirthday = (day, month, year) => {
  if (!day || month === '' || !year) return '1-2 years';
  const today = new Date();
  const birthDate = new Date(year, month, day);
  const ageInMonths = (today.getFullYear() - birthDate.getFullYear()) * 12 + (today.getMonth() - birthDate.getMonth());
  if (ageInMonths < 12) return '6-12 months';
  if (ageInMonths < 24) return '1-2 years';
  if (ageInMonths < 36) return '2-3 years';
  return '3-4 years';
};

// =====================================================
// V2 PERSONALIZE SCREEN (with birthday)
// =====================================================

export function PersonalizeScreen({ 
  name = '',
  day = '',
  month = '',
  year = '',
  onNameChange,
  onDayChange,
  onMonthChange,
  onYearChange,
  onBack,
  onContinue,
}) {
  const [localName, setLocalName] = useState(name);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      if (localName !== name) {
        onNameChange(localName);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [localName, name, onNameChange]);
  
  const isBirthdayComplete = localName && day && month !== '' && year;
  const computedAgeBand = calculateAgeBandFromBirthday(day, month, year);
  
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden" style={{ backgroundColor: COLORS.cream }}>
      <div className="p-6 pb-0">
        <button onClick={onBack} className="flex items-center gap-1 mb-4" style={{ color: COLORS.text }}>
          <ChevronLeft className="w-5 h-5" /><span className="text-sm">Back</span>
        </button>
      </div>
      
      <div className="absolute -right-8 top-24">
        <img 
          src={MASCOTS.adultThinking} 
          alt="Mooshie thinking"
          className="h-36 w-36 object-contain drop-shadow-xl"
          style={{ filter: 'drop-shadow(0 8px 20px rgba(122, 62, 157, 0.15))' }}
          onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
        />
        <span className="text-6xl hidden items-center justify-center">🤔</span>
      </div>
      
      <div className="flex-1 p-6 pt-2">
        <h1 className="text-2xl font-black mb-2 pr-28" style={{ color: COLORS.purple }}>
          Let's meet your little one
        </h1>
        <p className="mb-8 pr-24" style={{ color: COLORS.text, opacity: 0.7 }}>
          We'll personalize everything just for them
        </p>
        
        <div className="mb-6">
          <label className="block text-sm font-bold mb-2" style={{ color: COLORS.text }}>Child's name</label>
          <input
            type="text"
            value={localName}
            onChange={(e) => setLocalName(e.target.value)}
            onBlur={(e) => onNameChange(e.target.value)}
            placeholder="Enter name..."
            className="w-full p-4 rounded-2xl text-lg border-2 focus:outline-none transition-all"
            style={{ borderColor: localName ? COLORS.purple : '#E5E5E5', color: COLORS.text, backgroundColor: 'white' }}
          />
        </div>
        
        <div className="mb-6">
          <label className="block text-sm font-bold mb-2" style={{ color: COLORS.text }}>Birthday</label>
          <div className="flex gap-3">
            <div className="flex-1">
              <select
                value={day}
                onChange={(e) => onDayChange(e.target.value)}
                className="w-full p-4 rounded-2xl border-2 focus:outline-none appearance-none bg-white text-center"
                style={{ borderColor: day ? COLORS.purple : '#E5E5E5', color: day ? COLORS.text : '#999' }}
              >
                <option value="">Day</option>
                {DAYS_IN_MONTH.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div className="flex-[1.5]">
              <select
                value={month}
                onChange={(e) => onMonthChange(e.target.value)}
                className="w-full p-4 rounded-2xl border-2 focus:outline-none appearance-none bg-white"
                style={{ borderColor: month !== '' ? COLORS.purple : '#E5E5E5', color: month !== '' ? COLORS.text : '#999' }}
              >
                <option value="">Month</option>
                {MONTHS.map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
              </select>
            </div>
            <div className="flex-1">
              <select
                value={year}
                onChange={(e) => onYearChange(e.target.value)}
                className="w-full p-4 rounded-2xl border-2 focus:outline-none appearance-none bg-white text-center"
                style={{ borderColor: year ? COLORS.purple : '#E5E5E5', color: year ? COLORS.text : '#999' }}
              >
                <option value="">Year</option>
                {YEARS_FOR_BIRTHDAY.map(y => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>
          </div>
        </div>
        
        {isBirthdayComplete && (
          <div className="p-4 rounded-2xl" style={{ backgroundColor: `${COLORS.gold}20` }}>
            <p className="text-base text-center" style={{ color: COLORS.text }}>
              🎉 <span className="font-bold">{localName}</span> is in the <span className="font-bold" style={{ color: COLORS.purple }}>{computedAgeBand}</span> stage
            </p>
          </div>
        )}
      </div>
      
      <div className="p-6">
        <button
          onClick={() => { 
            onNameChange(localName);
            onContinue(computedAgeBand); 
          }}
          disabled={!isBirthdayComplete}
          className="w-full py-4 rounded-2xl font-bold text-lg transition-all"
          style={{ backgroundColor: isBirthdayComplete ? COLORS.purple : '#E5E5E5', color: isBirthdayComplete ? 'white' : '#999' }}
        >
          Continue
        </button>
      </div>
    </div>
  );
}

// =====================================================
// LEGACY PROFILE SETUP (Simple name + age selection)
// =====================================================

export default function ProfileSetup({
  ageBands = AGE_BANDS,
  onComplete,
  onBack,
}) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');

  return (
    <div className="min-h-screen" style={{ backgroundColor: COLORS.cream }}>
      <div className="p-6 pb-0">
        <button onClick={onBack} className="flex items-center mb-4" style={{ color: COLORS.text }}>
          <ChevronLeft className="w-5 h-5" />
          <span className="text-sm">Back</span>
        </button>
        
        <div className="flex gap-2 mb-6">
          <div className="h-1.5 flex-1 rounded-full" style={{ backgroundColor: COLORS.purple }} />
          <div className="h-1.5 flex-1 rounded-full" style={{ backgroundColor: '#E5E5E5' }} />
        </div>
      </div>
      
      <div className="px-6">
        <h1 className="text-2xl font-black mb-2" style={{ color: COLORS.purple }}>Who's playing? 🌟</h1>
        <p className="mb-8" style={{ color: COLORS.text }}>We'll personalize activities just for them</p>
        
        <label className="block mb-6">
          <span className="text-sm font-medium mb-2 block" style={{ color: COLORS.text }}>Child's name</span>
          <input 
            type="text" 
            value={name} 
            onChange={e => setName(e.target.value)} 
            placeholder="Enter name" 
            className="w-full p-4 rounded-2xl border-2 text-lg focus:outline-none transition-all"
            style={{ 
              borderColor: name ? COLORS.purple : '#E5E5E5', 
              backgroundColor: 'white',
              boxShadow: name ? `0 0 0 3px ${COLORS.purple}20` : 'none'
            }} 
          />
        </label>
        
        <div className="mb-8">
          <span className="text-sm font-medium mb-3 block" style={{ color: COLORS.text }}>Age range</span>
          <div className="grid grid-cols-2 gap-3">
            {ageBands.map(b => (
              <button 
                key={b} 
                onClick={() => setAge(b)} 
                className="p-4 rounded-2xl border-2 text-left transition-all"
                style={{ 
                  borderColor: age === b ? COLORS.purple : '#E5E5E5', 
                  backgroundColor: age === b ? `${COLORS.purple}10` : 'white',
                  boxShadow: age === b ? `0 0 0 3px ${COLORS.purple}20` : 'none'
                }}
              >
                <span className="text-lg mb-1 block">
                  {b === '6-12 months' ? '👶' : '🧒'}
                </span>
                <span className="font-bold block" style={{ color: COLORS.text }}>{b}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-white via-white">
        <button 
          onClick={() => onComplete({ childName: name, ageBand: age })} 
          disabled={!name || !age} 
          className="w-full py-4 rounded-2xl font-bold text-lg transition-all"
          style={{ 
            backgroundColor: name && age ? COLORS.gold : '#E5E5E5', 
            color: name && age ? COLORS.purple : '#999' 
          }}
        >
          Continue →
        </button>
      </div>
    </div>
  );
}
