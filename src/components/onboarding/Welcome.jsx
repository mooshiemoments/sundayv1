import React from 'react';
import { COLORS, MASCOTS, MASCOT_FALLBACKS, CAROUSEL_SLIDES } from '../../constants';

// =====================================================
// WELCOME CAROUSEL
// First screen users see - 3 slides showcasing the app
// =====================================================

export default function WelcomeCarousel({
  currentSlide = 0,
  onSlideChange,
  onSkip,
  onComplete,
}) {
  const slide = CAROUSEL_SLIDES[currentSlide];
  
  const handleNext = () => {
    if (currentSlide < CAROUSEL_SLIDES.length - 1) {
      onSlideChange(currentSlide + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden" style={{ backgroundColor: COLORS.cream }}>
      {/* Skip button */}
      <div className="absolute top-6 right-6 z-20">
        <button 
          onClick={onSkip} 
          className="text-sm font-medium px-4 py-2 rounded-full shadow-sm" 
          style={{ backgroundColor: 'white', color: COLORS.purple }}
        >
          Skip
        </button>
      </div>
      
      {/* Subtle gradient background */}
      <div 
        className="absolute top-0 left-0 right-0 h-40" 
        style={{ background: `linear-gradient(180deg, ${COLORS.purple}10 0%, transparent 100%)` }} 
      />
      
      {/* LARGE MASCOT */}
      <div className="flex-1 flex items-center justify-center py-4">
        <img 
          src={MASCOTS[slide.mascot]} 
          alt="Mooshie mascot"
          className="object-contain max-w-full"
          style={{ 
            height: '50vh',
            minHeight: '280px',
            maxHeight: '500px',
            imageRendering: '-webkit-optimize-contrast'
          }}
          onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
        />
        <span className="text-9xl hidden items-center justify-center">{MASCOT_FALLBACKS[slide.mascot]}</span>
      </div>
      
      {/* Content */}
      <div className="px-6 pb-4">
        <h1 className="text-2xl font-black text-center mb-3" style={{ color: COLORS.purple }}>
          {slide.headline}
        </h1>
        <p className="text-center text-base mb-6" style={{ color: COLORS.text, opacity: 0.8 }}>
          {slide.subtext}
        </p>
        
        {/* Dots */}
        <div className="flex justify-center gap-2 mb-6">
          {CAROUSEL_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => onSlideChange(i)}
              className="h-2 rounded-full transition-all duration-300"
              style={{ 
                backgroundColor: i === currentSlide ? COLORS.purple : '#D4D4D4',
                width: i === currentSlide ? 28 : 8
              }}
            />
          ))}
        </div>
      </div>
      
      {/* Button */}
      <div className="px-6 pb-8">
        <button
          onClick={handleNext}
          className="w-full py-4 rounded-2xl font-bold text-lg shadow-lg"
          style={{ backgroundColor: COLORS.purple, color: 'white' }}
        >
          {currentSlide < CAROUSEL_SLIDES.length - 1 ? 'Next' : 'Get Started'}
        </button>
      </div>
    </div>
  );
}
