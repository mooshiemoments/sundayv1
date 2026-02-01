import React from 'react';
import { Clock, Lock, Crown, Lightbulb, Star } from 'lucide-react';

// =====================================================
// HOME SCREEN - Mooshie Moments
// Extracted from App.jsx for better maintainability
// =====================================================

// These should be imported from your constants file:
// import { COLORS, MASCOTS, MASCOT_FALLBACKS, TOPIC_ICONS, AFFIRMATIONS, DISCOVERY_SECTIONS, FILTER_OPTIONS, MATERIALS_FILTER, GATING_RULES, MISSION_PACKS, SOCIAL_LINKS } from '../../constants';

// For now, including inline for drop-in compatibility:
const COLORS = {
  purple: '#7A3E9D',
  gold: '#FDC22D',
  coral: '#F47C47',
  cream: '#FFF9F0',
  text: '#4A4252',
};

const MASCOTS = {
  adultCelebrating: 'https://i.postimg.cc/grSjTWs2/mascot-adult-celebrating.png',
  adultThumbsup: 'https://i.postimg.cc/KR1jXHpv/mascot-adult-thumbsup.png',
  childWaving: 'https://i.postimg.cc/QHFCLyY9/mascot-child-waving.png',
  togetherHighfive: 'https://i.postimg.cc/4mYyCS2H/mascot-together-highfive.png',
};

const TOPIC_ICONS = {
  'Science & Physics': { icon: '🔬', color: '#7A3E9D' },
  'Math & Logic': { icon: '🔢', color: '#E85A4F' },
  'Gross Motor': { icon: '🏃', color: '#2EAD6D' },
  'Fine Motor': { icon: '🤲', color: '#FDC22D' },
  'Music & Rhythm': { icon: '🎵', color: '#E87FA0' },
  'Social & Emotional': { icon: '💙', color: '#5B8DEF' },
  'Sensory Exploration': { icon: '✨', color: '#20B2AA' },
  'Language & Storytelling': { icon: '📖', color: '#F47C47' },
};

// Weekly learning content based on age
const WEEKLY_LEARNING = {
  '0-6 months': {
    title: 'Tummy Time Foundations',
    tip: 'Even 3-5 minutes of tummy time helps strengthen neck and shoulder muscles.',
    activities: ['Face-to-face time', 'Gentle massage', 'High contrast cards']
  },
  '6-12 months': {
    title: 'Exploring Textures',
    tip: 'Let them touch different safe textures - smooth, bumpy, soft, rough.',
    activities: ['Texture board', 'Water play', 'Crinkle toys']
  },
  '1-2 years': {
    title: 'Naming Emotions',
    tip: 'When they feel frustrated, name it. This builds emotional literacy.',
    activities: ['Mirror faces', 'Feeling books', 'Calm down jar']
  },
  '2-3 years': {
    title: 'Asking Open Questions',
    tip: 'Instead of "Is that a dog?", try "What do you see?" to encourage thinking.',
    activities: ['Nature walk', 'Story time', 'Building blocks']
  },
  '3-4 years': {
    title: 'Problem Solving',
    tip: 'When they face challenges, ask "What could we try?" before jumping in.',
    activities: ['Puzzles', 'Sorting games', 'Simple science']
  },
};

export default function HomeScreen({
  // Required props
  profile,
  dailyActivities,
  activitiesData = [],
  isPremium = false,
  // Callbacks
  onSelectActivity,
  onNavigate,
  onShowPaywall,
}) {
  // Get time-based greeting
  const getTimeContext = () => {
    const hour = new Date().getHours();
    if (hour < 12) return { greeting: 'Good morning', period: 'Morning', context: 'Morning Calm' };
    if (hour < 17) return { greeting: 'Good afternoon', period: 'Afternoon', context: 'Mid-day Play' };
    if (hour < 20) return { greeting: 'Good evening', period: 'Evening', context: 'Evening Wind-Down' };
    return { greeting: 'Goodnight', period: 'Night', context: 'Bedtime Routine' };
  };
  const timeContext = getTimeContext();
  
  // Get the hero activity - always pick first available with fallback
  const fallbackActivity = {
    id: 'fallback-1',
    title: 'Sensory Bottle Exploration',
    topic: 'Sensory Exploration',
    age_band: profile.ageBand || '1-2 years',
    duration: '15 min',
    prep_time: '5 min',
    activity_time: '15 min',
    household_items: ['Water bottle', 'Glitter', 'Oil'],
    description: 'Create a calming sensory bottle together!'
  };
  
  const heroActivity = dailyActivities?.activities?.[0] 
    || activitiesData.find(a => a.age_band === profile.ageBand) 
    || fallbackActivity;
  
  const heroTopic = heroActivity 
    ? (TOPIC_ICONS[heroActivity.topic] || { icon: '🌟', color: COLORS.purple }) 
    : { icon: '🌟', color: COLORS.purple };
  
  // Get daily path activities with fallbacks
  const fallbackPath = [
    { id: 'fb-morning', title: 'Mirror Faces', topic: 'Social & Emotional', duration: '10 min', prep_time: '0 min', age_band: profile.ageBand },
    { id: 'fb-midday', title: 'Ball Rolling Fun', topic: 'Gross Motor', duration: '15 min', prep_time: '2 min', age_band: profile.ageBand },
    { id: 'fb-premium', title: 'DIY Sensory Bin', topic: 'Sensory Exploration', duration: '20 min', prep_time: '5 min', age_band: profile.ageBand, category: 'premium' },
  ];
  
  const pathActivities = dailyActivities?.activities?.length > 1 
    ? dailyActivities.activities.slice(1, 4) 
    : activitiesData.filter(a => a.age_band === profile.ageBand).slice(0, 3).length > 0
      ? activitiesData.filter(a => a.age_band === profile.ageBand).slice(0, 3)
      : fallbackPath;
  
  // Get materials needed for hero activity
  const getNeeds = (activity) => {
    if (!activity) return 'Just you!';
    if (activity.household_items && activity.household_items.length > 0) {
      const items = activity.household_items.slice(0, 3);
      if (items.length === 1) return items[0];
      if (items.length === 2) return `${items[0]} & ${items[1]}`;
      return `${items[0]}, ${items[1]}, & more`;
    }
    return 'Just you!';
  };
  
  const currentLearning = WEEKLY_LEARNING[profile.ageBand] || WEEKLY_LEARNING['1-2 years'];
  
  // Get related activities for weekly learning
  const getRelatedActivities = () => {
    const keywords = currentLearning.activities.join(' ').toLowerCase().split(' ');
    return activitiesData.filter(a => 
      a.age_band === profile.ageBand && 
      keywords.some(k => a.title?.toLowerCase().includes(k) || a.topic?.toLowerCase().includes(k))
    ).slice(0, 3);
  };
  const relatedActivities = getRelatedActivities();

  // Handle activity selection
  const handleSelectActivity = (activity) => {
    if (onSelectActivity) {
      onSelectActivity(activity);
    }
  };

  // Handle navigation
  const handleNavigate = (screen) => {
    if (onNavigate) {
      onNavigate(screen);
    }
  };

  return (
    <div className="min-h-screen pb-24" style={{ backgroundColor: '#FDF8F3' }}>
      {/* Decorative stars background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-8 w-1 h-1 rounded-full" style={{ backgroundColor: '#D4C4A8' }} />
        <div className="absolute top-32 right-12 w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#E8DCC8' }} />
        <div className="absolute top-48 left-16 w-1 h-1 rounded-full" style={{ backgroundColor: '#D4C4A8' }} />
      </div>
      
      {/* ===== HEADER ===== */}
      <div className="relative px-5 pt-4 pb-2">
        {/* Top bar - Menu and Settings */}
        <div className="flex items-center justify-between mb-3">
          <button className="w-10 h-10 flex flex-col justify-center items-center gap-1.5">
            <div className="w-5 h-0.5 rounded-full" style={{ backgroundColor: COLORS.text }} />
            <div className="w-5 h-0.5 rounded-full" style={{ backgroundColor: COLORS.text }} />
            <div className="w-5 h-0.5 rounded-full" style={{ backgroundColor: COLORS.text }} />
          </button>
          
          <button onClick={() => handleNavigate('profile')} className="w-10 h-10 flex items-center justify-center">
            <Lock className="w-5 h-5" style={{ color: COLORS.text, opacity: 0.5 }} />
          </button>
        </div>
        
        {/* Greeting - Centered */}
        <div className="text-center">
          <h1 className="text-xl font-bold mb-2" style={{ color: COLORS.purple }}>
            {timeContext.greeting}, {profile.childName}'s Family
          </h1>
          <p className="text-sm leading-relaxed" style={{ color: '#6B5A6B' }}>
            Here are your personalised activities for {profile.childName} today.
            <br />
            <span style={{ color: '#8B7A8B' }}>Don't worry, you can come back to them anytime.</span>
          </p>
        </div>
      </div>
      
      {/* ===== MASCOTS ON CLOUDS ===== */}
      <div className="flex justify-center py-4">
        <div className="relative">
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-40 h-12 rounded-full" style={{ backgroundColor: 'white', filter: 'blur(8px)', opacity: 0.8 }} />
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-10 rounded-full bg-white" />
          <img 
            src={MASCOTS.togetherHighfive} 
            alt="Mooshie family" 
            className="h-24 object-contain relative z-10" 
            style={{ imageRendering: '-webkit-optimize-contrast' }} 
            onError={(e) => { e.target.style.display = 'none'; }} 
          />
        </div>
      </div>
      
      {/* ===== HERO ACTIVITY CARD ===== */}
      <div className="px-5 mb-5">
        <div 
          className="rounded-3xl overflow-hidden" 
          style={{ 
            backgroundColor: 'white', 
            border: '3px solid', 
            borderColor: COLORS.purple + '40', 
            boxShadow: '0 4px 20px rgba(122, 62, 157, 0.1)' 
          }}
        >
          {/* Image Area */}
          <div className="relative h-44 overflow-hidden" style={{ backgroundColor: '#F5EFE7' }}>
            <div 
              className="absolute inset-0" 
              style={{ 
                background: `linear-gradient(135deg, ${COLORS.purple}15 0%, ${COLORS.coral}10 50%, ${COLORS.gold}15 100%)` 
              }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div 
                    className="w-20 h-20 rounded-2xl mx-auto flex items-center justify-center" 
                    style={{ backgroundColor: 'white', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  >
                    <span className="text-4xl">{heroTopic?.icon || '🌟'}</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Time Badges */}
            <div className="absolute bottom-3 left-3 flex gap-2">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white shadow-md">
                <Clock className="w-3.5 h-3.5" style={{ color: COLORS.purple }} />
                <span className="text-xs font-semibold" style={{ color: COLORS.text }}>
                  Prep: {heroActivity?.prep_time || '1 min'}
                </span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white shadow-md">
                <Clock className="w-3.5 h-3.5" style={{ color: COLORS.coral }} />
                <span className="text-xs font-semibold" style={{ color: COLORS.text }}>
                  Play: {heroActivity?.duration || heroActivity?.activity_time || '15 min'}
                </span>
              </div>
            </div>
          </div>
          
          {/* Card Content - Shows Activity Title */}
          <div className="p-5 text-center">
            <p className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: COLORS.purple }}>
              {timeContext.context}
            </p>
            <h2 className="text-xl font-bold mb-1" style={{ color: COLORS.text }}>
              {heroActivity?.title || 'Activity Time!'}
            </h2>
            <p className="text-sm mb-4" style={{ color: '#7A6B5A' }}>
              Needs: {getNeeds(heroActivity)}
            </p>
            
            <button 
              onClick={() => handleSelectActivity(heroActivity)} 
              className="w-full py-3.5 rounded-full font-bold text-sm uppercase tracking-wide transition-all active:scale-98" 
              style={{ backgroundColor: COLORS.purple, color: 'white' }}
            >
              Start Activity
            </button>
          </div>
        </div>
      </div>
      
      {/* ===== DAILY PATH ===== */}
      <div className="px-5 mb-5">
        <h3 className="text-base font-bold mb-3" style={{ color: COLORS.text }}>Daily Path</h3>
        
        <div className="flex gap-3">
          {/* Morning Calm */}
          <button 
            onClick={() => { if (pathActivities[0]) handleSelectActivity(pathActivities[0]); }} 
            className="flex-1 rounded-2xl p-3 text-center bg-white" 
            style={{ border: '1px solid #E8E0D5' }}
          >
            <div className="w-12 h-12 mx-auto mb-2 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#F0E8FF' }}>
              <img 
                src={MASCOTS.childWaving} 
                alt="Morning" 
                className="w-8 h-8 object-contain" 
                onError={(e) => { e.target.style.display = 'none'; }} 
              />
            </div>
            <p className="text-xs font-semibold mb-1" style={{ color: COLORS.text }}>Morning Calm</p>
            <p className="text-xs mb-2 leading-tight truncate" style={{ color: COLORS.purple }}>
              {pathActivities[0]?.title || 'Gentle Start'}
            </p>
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-center gap-1 px-2 py-1 rounded-full" style={{ backgroundColor: COLORS.purple + '10' }}>
                <Clock className="w-2.5 h-2.5" style={{ color: COLORS.purple }} />
                <span className="text-xs font-medium" style={{ color: COLORS.purple }}>
                  Prep: {pathActivities[0]?.prep_time || '0 min'}
                </span>
              </div>
              <div className="flex items-center justify-center gap-1 px-2 py-1 rounded-full" style={{ backgroundColor: COLORS.coral + '10' }}>
                <Clock className="w-2.5 h-2.5" style={{ color: COLORS.coral }} />
                <span className="text-xs font-medium" style={{ color: COLORS.coral }}>
                  Play: {pathActivities[0]?.duration || pathActivities[0]?.activity_time || '10 min'}
                </span>
              </div>
            </div>
          </button>
          
          {/* Mid-day Play */}
          <button 
            onClick={() => { if (pathActivities[1]) handleSelectActivity(pathActivities[1]); }} 
            className="flex-1 rounded-2xl p-3 text-center bg-white" 
            style={{ border: '1px solid #E8E0D5' }}
          >
            <div className="w-12 h-12 mx-auto mb-2 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#FFE8F0' }}>
              <img 
                src={MASCOTS.adultCelebrating} 
                alt="Play" 
                className="w-8 h-8 object-contain" 
                onError={(e) => { e.target.style.display = 'none'; }} 
              />
            </div>
            <p className="text-xs font-semibold mb-1" style={{ color: COLORS.text }}>Mid-day Play</p>
            <p className="text-xs mb-2 leading-tight truncate" style={{ color: COLORS.coral }}>
              {pathActivities[1]?.title || 'Active Fun'}
            </p>
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-center gap-1 px-2 py-1 rounded-full" style={{ backgroundColor: COLORS.purple + '10' }}>
                <Clock className="w-2.5 h-2.5" style={{ color: COLORS.purple }} />
                <span className="text-xs font-medium" style={{ color: COLORS.purple }}>
                  Prep: {pathActivities[1]?.prep_time || '2 min'}
                </span>
              </div>
              <div className="flex items-center justify-center gap-1 px-2 py-1 rounded-full" style={{ backgroundColor: COLORS.coral + '10' }}>
                <Clock className="w-2.5 h-2.5" style={{ color: COLORS.coral }} />
                <span className="text-xs font-medium" style={{ color: COLORS.coral }}>
                  Play: {pathActivities[1]?.duration || pathActivities[1]?.activity_time || '15 min'}
                </span>
              </div>
            </div>
          </button>
          
          {/* Premium Card */}
          <button 
            onClick={() => { 
              if (!isPremium) { 
                if (onShowPaywall) onShowPaywall(); 
                return; 
              } 
              if (pathActivities[2]) handleSelectActivity(pathActivities[2]); 
            }} 
            className="flex-1 rounded-2xl p-3 text-center relative overflow-hidden" 
            style={{ backgroundColor: '#F5EAD6', border: '1px solid #E8D5B5' }}
          >
            {!isPremium && (
              <div className="absolute top-2 right-2">
                <Lock className="w-4 h-4" style={{ color: '#BFA87A' }} />
              </div>
            )}
            <div className="w-12 h-12 mx-auto mb-2 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#EBD9B8' }}>
              <Crown className="w-5 h-5" style={{ color: '#A89060' }} />
            </div>
            <p className="text-xs font-bold uppercase mb-1" style={{ color: '#A89060' }}>Premium</p>
            <p className="text-xs mb-2" style={{ color: '#BFA87A' }}>New Adventures</p>
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-center gap-1 px-2 py-1 rounded-full" style={{ backgroundColor: '#A8906020' }}>
                <Clock className="w-2.5 h-2.5" style={{ color: '#A89060' }} />
                <span className="text-xs font-medium" style={{ color: '#A89060' }}>Prep: 5 min</span>
              </div>
              <div className="flex items-center justify-center gap-1 px-2 py-1 rounded-full" style={{ backgroundColor: '#A8906020' }}>
                <Clock className="w-2.5 h-2.5" style={{ color: '#A89060' }} />
                <span className="text-xs font-medium" style={{ color: '#A89060' }}>Play: 15 min</span>
              </div>
            </div>
          </button>
        </div>
      </div>
      
      {/* ===== THIS WEEK'S FOCUS (Age-based) ===== */}
      <div className="px-5 mb-5">
        <h3 className="text-base font-bold mb-3" style={{ color: COLORS.text }}>This Week's Focus</h3>
        
        {/* Tip Card */}
        <div className="rounded-2xl p-4 mb-3" style={{ backgroundColor: COLORS.purple + '08' }}>
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: COLORS.purple + '15' }}>
              <Lightbulb className="w-5 h-5" style={{ color: COLORS.purple }} />
            </div>
            <div className="flex-1">
              <p className="text-xs font-semibold uppercase tracking-wide mb-0.5" style={{ color: COLORS.purple }}>
                For {profile.ageBand}
              </p>
              <p className="text-sm font-bold mb-1" style={{ color: COLORS.text }}>{currentLearning.title}</p>
              <p className="text-xs" style={{ color: '#7A6B5A' }}>{currentLearning.tip}</p>
            </div>
          </div>
        </div>
        
        {/* Related Activities */}
        <p className="text-xs font-semibold mb-2" style={{ color: '#8B7A8B' }}>Try these activities:</p>
        <div className="flex gap-2 overflow-x-auto pb-2" style={{ scrollbarWidth: 'none' }}>
          {relatedActivities.length > 0 ? relatedActivities.map((activity, i) => {
            const t = TOPIC_ICONS[activity.topic] || { icon: null, color: COLORS.purple };
            return (
              <button 
                key={activity.id || i} 
                onClick={() => handleSelectActivity(activity)} 
                className="flex-shrink-0 w-36 rounded-xl p-3 text-left bg-white" 
                style={{ border: '1px solid #E8E0D5' }}
              >
                <div 
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-lg mb-2" 
                  style={{ backgroundColor: (t.color || COLORS.purple) + '15' }}
                >
                  {t.icon || ''}
                </div>
                <p className="text-xs font-semibold leading-tight mb-2" style={{ color: COLORS.text }}>
                  {activity.title}
                </p>
                <div className="flex gap-1 flex-wrap">
                  <div className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-full" style={{ backgroundColor: COLORS.purple + '10' }}>
                    <Clock className="w-2 h-2" style={{ color: COLORS.purple }} />
                    <span className="text-xs" style={{ color: COLORS.purple, fontSize: '9px' }}>
                      Prep: {activity.prep_time || '0'}
                    </span>
                  </div>
                  <div className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-full" style={{ backgroundColor: COLORS.coral + '10' }}>
                    <Clock className="w-2 h-2" style={{ color: COLORS.coral }} />
                    <span className="text-xs" style={{ color: COLORS.coral, fontSize: '9px' }}>
                      Play: {activity.duration || activity.activity_time || '10 min'}
                    </span>
                  </div>
                </div>
              </button>
            );
          }) : currentLearning.activities.map((name, i) => (
            <div 
              key={i} 
              className="flex-shrink-0 w-36 rounded-xl p-3 text-left bg-white" 
              style={{ border: '1px solid #E8E0D5' }}
            >
              <div 
                className="w-8 h-8 rounded-lg flex items-center justify-center text-lg mb-2" 
                style={{ backgroundColor: COLORS.purple + '15' }}
              >
                <Star className="w-4 h-4" style={{ color: COLORS.purple }} />
              </div>
              <p className="text-xs font-semibold leading-tight mb-2" style={{ color: COLORS.text }}>{name}</p>
              <div className="flex gap-1 flex-wrap">
                <div className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-full" style={{ backgroundColor: COLORS.purple + '10' }}>
                  <Clock className="w-2 h-2" style={{ color: COLORS.purple }} />
                  <span className="text-xs" style={{ color: COLORS.purple, fontSize: '9px' }}>Prep: 0</span>
                </div>
                <div className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-full" style={{ backgroundColor: COLORS.coral + '10' }}>
                  <Clock className="w-2 h-2" style={{ color: COLORS.coral }} />
                  <span className="text-xs" style={{ color: COLORS.coral, fontSize: '9px' }}>Play: 10 min</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* ===== PARENT ENCOURAGEMENT ===== */}
      <div className="px-5 mb-6">
        <div className="rounded-2xl p-4 flex items-center gap-3" style={{ backgroundColor: COLORS.gold + '10' }}>
          <img 
            src={MASCOTS.adultThumbsup} 
            alt="Encouragement" 
            className="h-14 w-14 object-contain flex-shrink-0" 
            style={{ imageRendering: '-webkit-optimize-contrast' }} 
            onError={(e) => { e.target.style.display = 'none'; }} 
          />
          <div>
            <p className="font-bold text-sm" style={{ color: COLORS.purple }}>You're doing amazing!</p>
            <p className="text-xs" style={{ color: '#8B7A8B' }}>Small moments create big memories.</p>
          </div>
        </div>
      </div>
      
      <div className="h-4" />
      
      <style>{`
        div::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
}

// =====================================================
// HOW TO USE IN App.jsx:
// 
// 1. Save this file as src/components/screens/HomeScreen.jsx
// 
// 2. Import at top of App.jsx:
//    import HomeScreen from './components/screens/HomeScreen';
// 
// 3. Replace the HomeScreen usage in render:
//    {screen === 'main' && (
//      <>
//        <HomeScreen 
//          profile={profile}
//          dailyActivities={dailyActivities}
//          activitiesData={activitiesData}
//          isPremium={isPremium}
//          onSelectActivity={(act) => { setSelectedActivity(act); setScreen('activity'); }}
//          onNavigate={(s) => setScreen(s)}
//          onShowPaywall={() => setShowPaywall(true)}
//        />
//        <TabNav />
//      </>
//    )}
// 
// 4. Delete the old HomeScreen function from App.jsx (lines ~2582-2902)
// =====================================================
