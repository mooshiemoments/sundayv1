import React, { useState, useEffect } from 'react';
import { Loader2, ChevronLeft, Check } from 'lucide-react';

// =====================================================
// MOOSHIE MOMENTS - Complete App.jsx
// =====================================================

// Import constants
import { 
  COLORS, 
  MASCOTS, 
  MASCOT_FALLBACKS,
  LOGO_URL,
  AFFIRMATIONS,
  PLAY_PULSE_QUESTIONS,
  DISCOVERY_SECTIONS,
  TOPIC_ICONS,
  REPORT_REQUIREMENTS,
  AGE_PROGRESSION,
  MISSION_PACKS,
  SOCIAL_LINKS,
  STORAGE_KEY,
  COMMUNITY_KEY,
  MISSION_KEY,
  defaultProfile,
  defaultActivityData,
  defaultMemories,
  defaultStats,
  defaultMission,
} from './constants';

// Import hooks
import { useActivities, loadActivitiesFromJSON } from './hooks/useActivities';

// Import screen components
import { WelcomeCarousel, PersonalizeScreen, SparkScheduleScreen } from './components/onboarding';
import HomeScreen from './components/screens/HomeScreen';
import DiscoverScreen from './components/screens/DiscoverScreen';
import ActivityDetail from './components/screens/ActivityDetail';
import ProfileScreen from './components/screens/ProfileScreen';
import MemoriesScreen from './components/screens/MemoriesScreen';
import MissionScreen from './components/screens/MissionScreen';
import MooshieLabsScreen from './components/screens/MooshieLabsScreen';
import TopicBrowseScreen from './components/screens/TopicBrowseScreen';
import NotificationSettings from './components/screens/NotificationSettings';

// Import common components
import { TabNav, Confetti, MascotImage } from './components/common';

// Import modals
import { 
  Paywall, 
  FeedbackModal, 
  MemoryModal, 
  MilestoneModal, 
  ShareModal,
  ResetConfirmModal,
  AgeProgressionModal,
  EinsteinShareCard,
  GoldenTicketUnlockModal,
  GoldenTicketShareModal,
} from './components/modals';

// =====================================================
// MAIN APP COMPONENT
// =====================================================

export default function MooshieMomentsApp() {
  // =====================================================
  // STATE
  // =====================================================
  const [isLoading, setIsLoading] = useState(true);
  const [activitiesLoaded, setActivitiesLoaded] = useState(false);
  const [screen, setScreen] = useState('welcome');
  const [activeTab, setActiveTab] = useState('home');
  
  // Selection
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState(null);
  
  // Modals
  const [showMemoryModal, setShowMemoryModal] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [showPaywall, setShowPaywall] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showShareCard, setShowShareCard] = useState(false);
  const [showMilestoneModal, setShowMilestoneModal] = useState(false);
  const [showAgeProgressionModal, setShowAgeProgressionModal] = useState(false);
  const [showGoldenTicketUnlock, setShowGoldenTicketUnlock] = useState(false);
  const [showGoldenTicketShare, setShowGoldenTicketShare] = useState(false);
  
  // Completion Flow
  const [currentFeedback, setCurrentFeedback] = useState(null);
  const [completedActivity, setCompletedActivity] = useState(null);
  const [milestoneType, setMilestoneType] = useState(null);
  
  // Onboarding - using phase-based flow
  const [onboardingPhase, setOnboardingPhase] = useState('carousel');
  const [onboardingSlide, setOnboardingSlide] = useState(0);
  const [onboardingName, setOnboardingName] = useState('');
  const [onboardingDay, setOnboardingDay] = useState('');
  const [onboardingMonth, setOnboardingMonth] = useState('');
  const [onboardingYear, setOnboardingYear] = useState('');
  const [onboardingAge, setOnboardingAge] = useState('');
  const [playPulseQuestion, setPlayPulseQuestion] = useState(0);
  const [playPulseAnswers, setPlayPulseAnswers] = useState([]);
  const [selectedDays, setSelectedDays] = useState([5, 6]);
  const [weekdayTime, setWeekdayTime] = useState('5:30 PM - After nursery');
  const [weekendTime, setWeekendTime] = useState('9:00 AM - After breakfast');
  const [personalizingStep, setPersonalizingStep] = useState(0);
  
  // Data
  const [profile, setProfile] = useState(defaultProfile);
  const [activityData, setActivityData] = useState(defaultActivityData);
  const [memories, setMemories] = useState(defaultMemories);
  const [stats, setStats] = useState(defaultStats);
  const [isPremium, setIsPremium] = useState(false);
  const [mission, setMission] = useState(defaultMission);
  const [goldenTickets, setGoldenTickets] = useState([
    { id: 1, status: 'available' },
    { id: 2, status: 'available' },
    { id: 3, status: 'available' },
  ]);
  
  // Get activities from hook
  const { 
    activitiesData, 
    allActivities,
    toysActivities, 
    diyToyLabActivities, 
    seasonalActivities,
    craftsActivities,
    outdoorActivities,
  } = useActivities();

  // =====================================================
  // INITIALIZATION
  // =====================================================
  useEffect(() => {
    const init = async () => {
      try {
        await loadActivitiesFromJSON();
        setActivitiesLoaded(true);
        
        // Load saved data
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const data = JSON.parse(saved);
          if (data.profile) setProfile(data.profile);
          if (data.activityData) setActivityData(data.activityData);
          if (data.memories) setMemories(data.memories);
          if (data.stats) setStats(data.stats);
          if (data.isPremium) setIsPremium(data.isPremium);
          if (data.goldenTickets) setGoldenTickets(data.goldenTickets);
          
          // Skip onboarding if profile exists
          if (data.profile?.childName && data.profile?.ageBand) {
            setScreen('main');
          }
        }
        
        const missionSaved = localStorage.getItem(MISSION_KEY);
        if (missionSaved) setMission(JSON.parse(missionSaved));
        
      } catch (e) {
        console.error('Init error:', e);
      } finally {
        setIsLoading(false);
      }
    };
    init();
  }, []);

  // Save data when it changes
  useEffect(() => {
    if (!isLoading && profile.childName) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ profile, activityData, memories, stats, isPremium, goldenTickets }));
    }
  }, [profile, activityData, memories, stats, isPremium, goldenTickets, isLoading]);

  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem(MISSION_KEY, JSON.stringify(mission));
    }
  }, [mission, isLoading]);

  // Personalizing phase animation
  useEffect(() => {
    if (onboardingPhase === 'personalizing') {
      const totalSteps = 5; // Must match loadingSteps.length in render
      if (personalizingStep < totalSteps) {
        const timer = setTimeout(() => {
          setPersonalizingStep(prev => prev + 1);
        }, 600);
        return () => clearTimeout(timer);
      } else {
        // All steps done, move to next phase after a short delay
        const timer = setTimeout(() => {
          setOnboardingPhase('sparkSchedule');
          setPersonalizingStep(0); // Reset for potential re-use
        }, 800);
        return () => clearTimeout(timer);
      }
    }
  }, [onboardingPhase, personalizingStep]);

  // =====================================================
  // HANDLERS
  // =====================================================
  const toggleDay = (day) => {
    setSelectedDays(prev => prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]);
  };

  const handlePlayPulseAnswer = (answer) => {
    const newAnswers = [...playPulseAnswers, answer];
    setPlayPulseAnswers(newAnswers);
    const questions = PLAY_PULSE_QUESTIONS[onboardingAge] || [];
    if (playPulseQuestion < questions.length - 1) {
      setPlayPulseQuestion(playPulseQuestion + 1);
    } else {
      // Move to personalizing phase - useEffect will handle the animation
      setOnboardingPhase('personalizing');
    }
  };

  const finishOnboarding = () => {
    const sparkSchedule = { selectedDays, weekdayTime, weekendTime };
    setProfile(p => ({ 
      ...p, 
      childName: onboardingName, 
      ageBand: onboardingAge,
      birthday: onboardingDay && onboardingMonth !== '' && onboardingYear ? { day: onboardingDay, month: onboardingMonth, year: onboardingYear } : null,
      playPulseAnswers,
      sparkSchedule,
      ageBandSetDate: new Date().toISOString(),
    }));
    setScreen('main');
  };

  const handlePurchase = () => {
    setIsPremium(true);
    setShowGoldenTicketUnlock(true);
    finishOnboarding();
  };

  const finishCompletionFlow = () => { 
    setCompletedActivity(null); 
    setCurrentFeedback(null); 
    setSelectedActivity(null); 
    setScreen('main'); 
  };

  const handleSelectActivity = (a) => { 
    setSelectedActivity(a); 
    setScreen('activity'); 
  };

  const handleTabNavigate = (tabId, screenName) => { 
    setActiveTab(tabId); 
    setScreen(screenName); 
  };

  const handleBack = () => { 
    setScreen('main'); 
    setActiveTab('home'); 
  };

  const handleResetData = () => { 
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(MISSION_KEY);
    setProfile(defaultProfile); 
    setActivityData(defaultActivityData); 
    setMemories(defaultMemories); 
    setStats(defaultStats); 
    setIsPremium(false); 
    setMission(defaultMission); 
    setOnboardingPhase('carousel');
    setScreen('welcome'); 
    setShowResetConfirm(false); 
  };

  const handleActivityComplete = (activity, feedback) => {
    setCompletedActivity(activity);
    setCurrentFeedback(feedback);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);
    
    // Update stats
    setActivityData(prev => ({
      ...prev,
      completed: [...(prev.completed || []), activity.id],
    }));
    setStats(prev => ({
      ...prev,
      totalMoments: (prev.totalMoments || 0) + 1,
    }));
  };

  // =====================================================
  // LOADING SCREEN
  // =====================================================
  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center" style={{ backgroundColor: COLORS.cream }}>
        <img src={LOGO_URL} alt="Mooshie" className="w-24 h-24 mb-4" onError={(e) => e.target.style.display = 'none'} />
        <Loader2 className="w-8 h-8 animate-spin" style={{ color: COLORS.purple }} />
        <p className="mt-4 text-sm" style={{ color: COLORS.text }}>Loading activities...</p>
      </div>
    );
  }

  // =====================================================
  // ONBOARDING FLOW
  // =====================================================
  if (screen === 'welcome') {
    const questions = PLAY_PULSE_QUESTIONS[onboardingAge] || [];
    
    // Phase 1: Carousel
    if (onboardingPhase === 'carousel') {
      return (
        <WelcomeCarousel
          currentSlide={onboardingSlide}
          onSlideChange={setOnboardingSlide}
          onSkip={() => setOnboardingPhase('personalize')}
          onComplete={() => setOnboardingPhase('personalize')}
        />
      );
    }
    
    // Phase 2: Personalize (name + birthday)
    if (onboardingPhase === 'personalize') {
      return (
        <PersonalizeScreen
          name={onboardingName}
          day={onboardingDay}
          month={onboardingMonth}
          year={onboardingYear}
          onNameChange={setOnboardingName}
          onDayChange={setOnboardingDay}
          onMonthChange={setOnboardingMonth}
          onYearChange={setOnboardingYear}
          onBack={() => setOnboardingPhase('carousel')}
          onContinue={(ageBand) => { 
            setOnboardingAge(ageBand); 
            setOnboardingPhase('playPulse'); 
          }}
        />
      );
    }
    
    // Phase 3: Play Pulse Questions
    if (onboardingPhase === 'playPulse') {
      const q = questions[playPulseQuestion];
      const questionText = q?.question.replace('[NAME]', onboardingName);
      
      return (
        <div className="min-h-screen flex flex-col" style={{ backgroundColor: COLORS.cream }}>
          <div className="p-6 pb-0">
            <div className="flex gap-2 mb-2">
              {questions.map((_, i) => (
                <div key={i} className="flex-1 h-2 rounded-full transition-all" style={{ backgroundColor: i <= playPulseQuestion ? COLORS.purple : '#E5E5E5' }} />
              ))}
            </div>
            <p className="text-sm" style={{ color: COLORS.text, opacity: 0.6 }}>Quick check {playPulseQuestion + 1} of {questions.length}</p>
          </div>

          <div className="flex-1 flex items-center justify-center">
            <img 
              src={MASCOTS.adultQuestion} 
              alt="Mooshie asking"
              className="object-contain max-w-full"
              style={{ height: '40vh', minHeight: '250px', maxHeight: '400px' }}
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          </div>

          <div className="px-6 pb-8">
            <h1 className="text-2xl font-bold text-center mb-8" style={{ color: COLORS.purple }}>{questionText}</h1>
            <div className="space-y-3 max-w-sm mx-auto">
              <button
                onClick={() => handlePlayPulseAnswer('yes')}
                className="w-full py-4 rounded-2xl font-bold text-lg border-2"
                style={{ backgroundColor: `${COLORS.gold}15`, borderColor: COLORS.gold, color: COLORS.text }}
              >
                Yes
              </button>
              <button
                onClick={() => handlePlayPulseAnswer('notyet')}
                className="w-full py-4 rounded-2xl font-bold text-lg border-2 bg-white"
                style={{ borderColor: '#E5E5E5', color: COLORS.text }}
              >
                Not yet
              </button>
            </div>
            <p className="text-sm text-center mt-6" style={{ color: COLORS.text, opacity: 0.5 }}>No right or wrong answers — just helps us personalize!</p>
          </div>
        </div>
      );
    }
    
    // Phase 4: Personalizing (loading animation)
    if (onboardingPhase === 'personalizing') {
      const loadingSteps = [
        'Analyzing play preferences...',
        'Matching sensory activities...',
        'Identifying household items...',
        'Calibrating skill levels...',
        'Building your personalized plan...',
      ];
      
      return (
        <div className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden" style={{ backgroundColor: COLORS.purple }}>
          <div className="absolute top-16 left-8 w-32 h-32 rounded-full bg-white opacity-5" />
          <div className="absolute bottom-24 right-4 w-48 h-48 rounded-full bg-white opacity-5" />
          <div className="absolute top-1/3 right-8 w-20 h-20 rounded-full bg-white opacity-5" />
          
          <img 
            src={MASCOTS.adultSearching} 
            alt="Mooshie searching"
            className="object-contain mb-6 max-w-full"
            style={{ height: '35vh', minHeight: '200px', maxHeight: '350px' }}
            onError={(e) => { e.target.style.display = 'none'; }}
          />
          
          <h1 className="text-2xl font-black text-white text-center mb-2">Personalizing for {onboardingName}...</h1>
          <p className="text-white/70 text-center text-lg mb-8">Finding the perfect activities</p>
          
          {/* Animated checklist */}
          <div className="space-y-3 mb-8 w-full max-w-xs">
            {loadingSteps.map((step, i) => (
              <div 
                key={i} 
                className="flex items-center gap-3 text-base transition-all duration-300"
                style={{ 
                  opacity: i < personalizingStep ? 1 : i === personalizingStep ? 0.7 : 0.3,
                  transform: i <= personalizingStep ? 'translateX(0)' : 'translateX(-10px)',
                  color: i < personalizingStep ? 'white' : 'rgba(255,255,255,0.5)'
                }}
              >
                {i < personalizingStep ? (
                  <span className="text-lg">✓</span>
                ) : i === personalizingStep ? (
                  <div className="w-4 h-4 border-2 border-white/50 border-t-white rounded-full animate-spin" />
                ) : (
                  <span className="w-4 h-4 rounded-full border border-white/30" />
                )}
                <span>{step}</span>
              </div>
            ))}
          </div>
          
          {/* Progress bar */}
          <div className="w-full max-w-xs h-2 bg-white/20 rounded-full overflow-hidden">
            <div 
              className="h-full rounded-full transition-all duration-500"
              style={{ 
                width: `${(personalizingStep / loadingSteps.length) * 100}%`,
                backgroundColor: COLORS.gold 
              }}
            />
          </div>
        </div>
      );
    }
    
    // Phase 5: Spark Schedule
    if (onboardingPhase === 'sparkSchedule') {
      return (
        <SparkScheduleScreen
          name={onboardingName}
          selectedDays={selectedDays}
          weekdayTime={weekdayTime}
          weekendTime={weekendTime}
          onToggleDay={toggleDay}
          onWeekdayTimeChange={setWeekdayTime}
          onWeekendTimeChange={setWeekendTime}
          onContinue={() => setOnboardingPhase('paywall')}
          onSkip={() => setOnboardingPhase('paywall')}
        />
      );
    }
    
    // Phase 6: Paywall
    if (onboardingPhase === 'paywall') {
      return (
        <div className="min-h-screen flex flex-col" style={{ background: `linear-gradient(180deg, ${COLORS.purple} 0%, #8B5FBF 100%)` }}>
          <div className="p-6 pb-0 flex justify-between items-center">
            <button onClick={() => setOnboardingPhase('sparkSchedule')} className="flex items-center text-white/70">
              <ChevronLeft className="w-5 h-5" /><span className="text-sm">Back</span>
            </button>
            <button onClick={finishOnboarding} className="text-white/70 text-sm px-4 py-2 rounded-full bg-white/10">Skip</button>
          </div>
          
          <div className="flex-1 px-6 overflow-y-auto pb-8">
            <div className="text-center mb-6 pt-4">
              <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 overflow-hidden" style={{ backgroundColor: COLORS.gold }}>
                <MascotImage type="adultCrown" size="w-16 h-16" />
              </div>
              <h1 className="text-3xl font-black text-white mb-2">One Payment.</h1>
              <h2 className="text-3xl font-black mb-4" style={{ color: COLORS.gold }}>A Lifetime of Play.</h2>
              <p className="text-white/80 text-lg leading-relaxed max-w-sm mx-auto">Join as a Founding Member. One payment, no subscriptions, and zero pressure.</p>
            </div>
            
            <div className="bg-white rounded-3xl p-6 mb-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 px-4 py-2 rounded-bl-2xl font-bold text-sm" style={{ backgroundColor: COLORS.coral, color: 'white' }}>75% OFF</div>
              <div className="text-center mb-6">
                <p className="text-lg line-through text-gray-400 mb-1">$199</p>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-5xl font-black" style={{ color: COLORS.purple }}>$49</span>
                  <span className="text-sm" style={{ color: COLORS.text }}>one-time</span>
                </div>
                <p className="font-bold mt-2" style={{ color: COLORS.coral }}>Founding Member Special</p>
              </div>
              <div className="space-y-4">
                {[
                  { t: 'Lifetime Access', d: 'No recurring bills, hidden fees, or ADS' }, 
                  { t: 'Unlimited Library', d: 'All 1,900+ activities (and all future ones)' }, 
                  { t: 'Zero Guilt', d: "No streaks or 'missed days.'" }, 
                  { t: 'Memory Book', d: `Save ${onboardingName}'s favorite moments forever` }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ backgroundColor: `${COLORS.purple}15` }}>
                      <Check className="w-4 h-4" style={{ color: COLORS.purple }} />
                    </div>
                    <div>
                      <p className="font-bold" style={{ color: COLORS.purple }}>{item.t}</p>
                      <p className="text-sm" style={{ color: COLORS.text }}>{item.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <button onClick={handlePurchase} className="w-full py-4 rounded-2xl font-bold text-lg shadow-xl mb-4" style={{ backgroundColor: COLORS.gold, color: COLORS.purple }}>
              Unlock Lifetime Access - $49
            </button>
            <div className="flex justify-center gap-4 text-white/60 text-xs">
              <span>🔒 Secure payment</span><span>•</span><span>💯 30-day guarantee</span>
            </div>
            <button onClick={finishOnboarding} className="w-full py-4 text-center text-white/50 text-sm mt-4">
              Continue with free version
            </button>
          </div>
        </div>
      );
    }
    
    return null;
  }

  // =====================================================
  // MAIN APP SCREENS
  // =====================================================
  return (
    <div className="min-h-screen" style={{ backgroundColor: COLORS.cream }}>
      {showConfetti && <Confetti />}
      
      {/* Main Screen */}
      {screen === 'main' && activeTab === 'home' && (
        <HomeScreen
          profile={profile}
          stats={stats}
          activityData={activityData}
          activitiesData={activitiesData}
          isPremium={isPremium}
          onSelectActivity={handleSelectActivity}
          onShowPaywall={() => setShowPaywall(true)}
        />
      )}
      
      {/* Discover Screen */}
      {screen === 'main' && activeTab === 'discover' && (
        <DiscoverScreen
          profile={profile}
          isPremium={isPremium}
          activitiesData={activitiesData}
          allActivities={allActivities}
          onSelectTopic={(topic) => { 
            if (topic === 'MooshieLabs') {
              setScreen('labs');
            } else {
              setSelectedTopic(topic); 
              setScreen('topicBrowse'); 
            }
          }}
          onSelectSeason={(season) => {
            setSelectedTopic('Seasonal');
            setSelectedSeason(season);
            setScreen('topicBrowse');
          }}
          onSelectActivity={handleSelectActivity}
          onShowPaywall={() => setShowPaywall(true)}
          onNavigateToLabs={() => setScreen('labs')}
        />
      )}
      
      {/* Topic Browse */}
      {screen === 'topicBrowse' && (
        <TopicBrowseScreen
          selectedTopic={selectedTopic}
          selectedSeason={selectedSeason}
          profile={profile}
          isPremium={isPremium}
          activitiesData={activitiesData}
          allActivities={allActivities}
          toysActivities={toysActivities}
          diyToyLabActivities={diyToyLabActivities}
          seasonalActivities={seasonalActivities}
          craftsActivities={craftsActivities}
          outdoorActivities={outdoorActivities}
          activityData={activityData}
          onSelectActivity={handleSelectActivity}
          onSelectSeason={setSelectedSeason}
          onBack={() => { setScreen('main'); setActiveTab('discover'); setSelectedTopic(null); }}
          onShowPaywall={() => setShowPaywall(true)}
        />
      )}
      
      {/* Activity Detail */}
      {screen === 'activity' && selectedActivity && (
        <ActivityDetail
          activity={selectedActivity}
          profile={profile}
          isPremium={isPremium}
          isFavorite={activityData.favorites?.includes(selectedActivity.id)}
          repeatInfo={activityData.completed?.includes(selectedActivity.id) ? {
            isRepeatReady: true,
            daysSince: 7,
            lastReaction: activityData.reactions?.[selectedActivity.id],
            lastMemory: memories?.[selectedActivity.id]?.note
          } : null}
          onBack={handleBack}
          onComplete={(feedback) => handleActivityComplete(selectedActivity, feedback)}
          onToggleFavorite={() => {
            setActivityData(prev => ({
              ...prev,
              favorites: prev.favorites?.includes(selectedActivity.id)
                ? prev.favorites.filter(id => id !== selectedActivity.id)
                : [...(prev.favorites || []), selectedActivity.id]
            }));
          }}
          onShowPaywall={() => setShowPaywall(true)}
        />
      )}
      
      {/* Memories Screen */}
      {screen === 'main' && activeTab === 'memories' && (
        <MemoriesScreen
          profile={profile}
          memories={memories}
          stats={stats}
          activityData={activityData}
          activitiesData={activitiesData}
          isPremium={isPremium}
          onShowPaywall={() => setShowPaywall(true)}
        />
      )}
      
      {/* Profile Screen */}
      {screen === 'main' && activeTab === 'profile' && (
        <ProfileScreen
          profile={profile}
          setProfile={setProfile}
          stats={stats}
          isPremium={isPremium}
          goldenTickets={goldenTickets}
          activityData={activityData}
          activitiesData={activitiesData}
          onNavigateToMission={() => setScreen('mission')}
          onNavigateToLabs={() => setScreen('labs')}
          onNavigateToNotifications={() => setScreen('notificationSettings')}
          onShowPaywall={() => setShowPaywall(true)}
          onShowResetConfirm={() => setShowResetConfirm(true)}
          onShowGoldenTicketShare={() => setShowGoldenTicketShare(true)}
        />
      )}
      
      {/* Mission Screen */}
      {screen === 'mission' && (
        <MissionScreen
          profile={profile}
          mission={mission}
          setMission={setMission}
          isPremium={isPremium}
          activitiesData={activitiesData}
          onBack={() => { setScreen('main'); setActiveTab('profile'); }}
          onShowPaywall={() => setShowPaywall(true)}
        />
      )}
      
      {/* Labs Screen */}
      {screen === 'labs' && (
        <MooshieLabsScreen
          profile={profile}
          isPremium={isPremium}
          onBack={() => { setScreen('main'); setActiveTab('profile'); }}
          onShowPaywall={() => setShowPaywall(true)}
        />
      )}
      
      {/* Notification Settings */}
      {screen === 'notificationSettings' && (
        <NotificationSettings
          profile={profile}
          setProfile={setProfile}
          onBack={() => { setScreen('main'); setActiveTab('profile'); }}
        />
      )}
      
      {/* Tab Navigation */}
      {screen === 'main' && (
        <TabNav activeTab={activeTab} onNavigate={handleTabNavigate} />
      )}
      
      {/* ==================== MODALS ==================== */}
      
      {showPaywall && (
        <Paywall
          profile={profile}
          onPurchase={() => { setIsPremium(true); setShowPaywall(false); setShowGoldenTicketUnlock(true); }}
          onClose={() => setShowPaywall(false)}
        />
      )}
      
      {showFeedbackModal && (
        <FeedbackModal
          activity={selectedActivity}
          onSubmit={(feedback) => { handleActivityComplete(selectedActivity, feedback); setShowFeedbackModal(false); }}
          onClose={() => setShowFeedbackModal(false)}
        />
      )}
      
      {showMemoryModal && completedActivity && (
        <MemoryModal
          activity={completedActivity}
          onSave={(memory) => { 
            setMemories(prev => ({ ...prev, [completedActivity.id]: memory }));
            setShowMemoryModal(false);
            finishCompletionFlow();
          }}
          onSkip={() => { setShowMemoryModal(false); finishCompletionFlow(); }}
        />
      )}
      
      {showMilestoneModal && (
        <MilestoneModal
          type={milestoneType}
          stats={stats}
          profile={profile}
          onClose={() => setShowMilestoneModal(false)}
          onShare={() => { setShowMilestoneModal(false); setShowShareCard(true); }}
        />
      )}
      
      {showShareModal && (
        <ShareModal
          activity={selectedActivity}
          onClose={() => setShowShareModal(false)}
        />
      )}
      
      {showResetConfirm && (
        <ResetConfirmModal
          onConfirm={handleResetData}
          onCancel={() => setShowResetConfirm(false)}
        />
      )}
      
      {showAgeProgressionModal && (
        <AgeProgressionModal
          profile={profile}
          activitiesData={activitiesData}
          onUpdateAge={(newAge) => { setProfile(p => ({ ...p, ageBand: newAge })); setShowAgeProgressionModal(false); }}
          onDismiss={() => { setProfile(p => ({ ...p, dismissedAgePrompt: true })); setShowAgeProgressionModal(false); }}
          onClose={() => setShowAgeProgressionModal(false)}
        />
      )}
      
      {showShareCard && completedActivity && (
        <EinsteinShareCard
          profile={profile}
          stats={stats}
          activityData={activityData}
          completedActivity={completedActivity}
          onClose={() => setShowShareCard(false)}
          onFinishCompletionFlow={finishCompletionFlow}
        />
      )}
      
      {showGoldenTicketUnlock && (
        <GoldenTicketUnlockModal
          goldenTickets={goldenTickets}
          onShareTicket={() => { setShowGoldenTicketUnlock(false); setShowGoldenTicketShare(true); }}
          onClose={() => setShowGoldenTicketUnlock(false)}
        />
      )}
      
      {showGoldenTicketShare && (
        <GoldenTicketShareModal
          profile={profile}
          goldenTickets={goldenTickets}
          setGoldenTickets={setGoldenTickets}
          onClose={() => setShowGoldenTicketShare(false)}
        />
      )}
    </div>
  );
}
