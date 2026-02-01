import React from 'react';
import { ChevronLeft, Heart, Package, Check, MessageCircle, Brain, Star, Lock } from 'lucide-react';
import { COLORS, TOPIC_ICONS, SEASON_ICONS } from '../../constants';

// Repeat benefits messaging
const REPEAT_BENEFITS = {
  'Science & Physics': "Repetition builds scientific intuition! Watch how they predict outcomes now.",
  'Math & Logic': "Math concepts solidify through practice. Notice their counting confidence!",
  'Gross Motor': "Bodies learn through repetition. Their coordination has grown!",
  'Fine Motor': "Fine motor skills need lots of practice. See how much steadier their hands are!",
  'Music & Rhythm': "Musical memory develops through repetition. They might remember the songs!",
  'Social & Emotional': "Emotional skills deepen with practice. Watch their empathy grow!",
  'Sensory Exploration': "Sensory pathways strengthen through repeated exposure.",
  'Language & Storytelling': "Language explodes with repetition! Listen for new words!",
  'default': "Repetition isn't boring—it's how mastery is built!"
};

const ActivityDetail = ({
  activity,
  profile,
  isPremium,
  onComplete,
  onSkip,
  onBack,
  onShowPaywall,
  isFavorite,
  onToggleFavorite,
  repeatInfo
}) => {
  if (!activity) return null;

  const t = TOPIC_ICONS[activity.topic] || { icon: '🎯', color: COLORS.purple };
  const hasEinsteinExtension = activity.einstein_extension;
  const isToyActivity = activity.topic === 'Toys';
  const isSeasonalActivity = activity.topic === 'Seasonal';
  const isDIYToyLab = activity.topic === 'DIY Toy Lab';

  // Check if this is a repeat activity
  const isRepeat = repeatInfo?.isRepeatReady;
  const topicBenefit = REPEAT_BENEFITS[activity.topic] || REPEAT_BENEFITS.default;

  return (
    <div className="min-h-screen pb-8" style={{ backgroundColor: COLORS.cream }}>
      <div className="p-6">
        {/* Header with Back and Favorite */}
        <div className="flex justify-between mb-6">
          <button 
            onClick={onBack} 
            className="flex items-center" 
            style={{ color: COLORS.text }}
          >
            <ChevronLeft className="w-5 h-5" />Back
          </button>
          <button 
            onClick={onToggleFavorite} 
            style={{ color: isFavorite ? COLORS.coral : COLORS.text }}
          >
            <Heart className={`w-6 h-6 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Activity Header */}
        <div className="text-center mb-6">
          <div 
            className="w-20 h-20 rounded-2xl mx-auto mb-4 flex items-center justify-center text-4xl" 
            style={{ backgroundColor: `${t.color}20` }}
          >
            {t.icon}
          </div>
          <h1 className="text-2xl font-black mb-2" style={{ color: COLORS.purple }}>
            {activity.title}
          </h1>
          <div className="flex justify-center gap-2 text-sm flex-wrap">
            <span className="px-3 py-1 rounded-full" style={{ backgroundColor: 'white', color: COLORS.text }}>
              {activity.age_band}
            </span>
            <span className="px-3 py-1 rounded-full" style={{ backgroundColor: 'white', color: COLORS.text }}>
              ⏱️ {activity.duration}
            </span>
            {activity.prep_time && (
              <span className="px-3 py-1 rounded-full" style={{ backgroundColor: `${COLORS.coral}15`, color: COLORS.coral }}>
                🎯 {activity.prep_time}
              </span>
            )}
            {activity.mess_level && (
              <span className="px-3 py-1 rounded-full" style={{ backgroundColor: `${COLORS.purple}15`, color: COLORS.purple }}>
                {activity.mess_level.includes('Very') ? '🎨' : activity.mess_level.includes('Messy') ? '💦' : '✨'} {activity.mess_level}
              </span>
            )}
            {activity.best_time && (
              <span className="px-3 py-1 rounded-full" style={{ backgroundColor: `${COLORS.gold}20`, color: COLORS.text }}>
                🌟 {activity.best_time}
              </span>
            )}
            {isSeasonalActivity && SEASON_ICONS[activity.season] && (
              <span 
                className="px-3 py-1 rounded-full" 
                style={{ 
                  backgroundColor: `${SEASON_ICONS[activity.season]?.color}20`, 
                  color: SEASON_ICONS[activity.season]?.color 
                }}
              >
                {SEASON_ICONS[activity.season]?.icon} {activity.season}
              </span>
            )}
          </div>
        </div>

        {/* REPEAT INFO CARD - Shows when activity was done before */}
        {isRepeat && repeatInfo && (
          <div className="rounded-xl p-4 mb-4 border-2" style={{ backgroundColor: `${COLORS.gold}10`, borderColor: COLORS.gold }}>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🔄</span>
              <div>
                <h3 className="font-bold" style={{ color: COLORS.purple }}>Play Again!</h3>
                <p className="text-xs" style={{ color: COLORS.text }}>
                  {profile.childName} did this {repeatInfo.daysSince} days ago 
                  {repeatInfo.lastReaction && ` and ${repeatInfo.lastReaction === '😍' ? 'LOVED' : repeatInfo.lastReaction === '😊' ? 'liked' : 'tried'} it!`}
                </p>
              </div>
            </div>

            <div className="rounded-lg p-3 mb-3" style={{ backgroundColor: 'white' }}>
              <p className="text-sm font-medium mb-1" style={{ color: COLORS.purple }}>💡 Why repeat?</p>
              <p className="text-sm" style={{ color: COLORS.text }}>{topicBenefit}</p>
            </div>

            {/* Show last memory if exists */}
            {repeatInfo.lastMemory && (
              <div className="rounded-lg p-3 mb-3" style={{ backgroundColor: 'white' }}>
                <p className="text-xs font-medium mb-1" style={{ color: COLORS.coral }}>📝 Last time you wrote:</p>
                <p className="text-sm italic" style={{ color: COLORS.text }}>"{repeatInfo.lastMemory}"</p>
              </div>
            )}

            <div className="rounded-lg p-3" style={{ backgroundColor: `${COLORS.purple}10` }}>
              <p className="text-sm font-medium" style={{ color: COLORS.purple }}>
                ✨ Watch for growth: What can {profile.childName} do now that they couldn't {Math.floor(repeatInfo.daysSince / 30)} months ago?
              </p>
            </div>
          </div>
        )}

        <div className="space-y-4">
          {/* DIY Toy Lab: Montessori Concept & Build Info */}
          {isDIYToyLab && (
            <div className="rounded-xl p-4 border-2" style={{ backgroundColor: `#FF6B3510`, borderColor: '#FF6B35' }}>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">🔧</span>
                <div>
                  <h3 className="font-bold" style={{ color: COLORS.purple }}>Montessori Concept</h3>
                  <p className="text-sm" style={{ color: COLORS.text }}>{activity.montessori_concept}</p>
                </div>
              </div>
              <div className="flex gap-4 text-sm">
                <span className="px-3 py-1 rounded-full bg-white" style={{ color: COLORS.text }}>🛠️ Build: {activity.build_time}</span>
                <span className="px-3 py-1 rounded-full bg-white" style={{ color: COLORS.text }}>▶️ Activity: {activity.activity_time}</span>
                <span className="px-3 py-1 rounded-full bg-white" style={{ color: COLORS.text }}>📊 {activity.difficulty}</span>
              </div>
            </div>
          )}

          {/* WHAT TO DO - Quick overview */}
          {activity.what_to_do && (
            <div className="rounded-xl p-4 border-2" style={{ backgroundColor: `${COLORS.purple}08`, borderColor: `${COLORS.purple}30` }}>
              <h3 className="font-bold mb-2 flex items-center gap-2" style={{ color: COLORS.purple }}>
                🎯 What To Do
                {activity.is_hero && (
                  <span className="text-xs px-2 py-0.5 rounded-full ml-2" style={{ backgroundColor: COLORS.gold, color: COLORS.purple }}>
                    ⭐ Hero Activity
                  </span>
                )}
              </h3>
              <p style={{ color: COLORS.text, lineHeight: 1.6 }}>{activity.what_to_do}</p>
            </div>
          )}

          {/* Materials / You'll Need */}
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="font-bold mb-2 flex items-center gap-2" style={{ color: COLORS.purple }}>
              <Package className="w-5 h-5" style={{ color: COLORS.purple }} />
              {isDIYToyLab ? '🔧 Materials to Make It' : "You'll Need"}
            </h3>
            <ul className="space-y-1">
              {activity.household_items?.map((it, i) => (
                <li key={i} className="flex items-center gap-2" style={{ color: COLORS.text }}>
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS.purple }} />{it}
                </li>
              ))}
              {isToyActivity && activity.toys_required?.map((it, i) => (
                <li key={`toy-${i}`} className="flex items-center gap-2" style={{ color: COLORS.coral }}>
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS.gold }} />🧸 {it}
                </li>
              ))}
              {isDIYToyLab && activity.materials?.map((it, i) => (
                <li key={`mat-${i}`} className="flex items-center gap-2" style={{ color: '#FF6B35' }}>
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#FF6B35' }} />♻️ {it}
                </li>
              ))}
            </ul>
          </div>

          {/* Steps */}
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="font-bold mb-2" style={{ color: COLORS.purple }}>Steps</h3>
            <ol className="space-y-2">
              {activity.steps.map((s, i) => (
                <li key={i} className="flex gap-2">
                  <span 
                    className="w-6 h-6 rounded-full flex items-center justify-center text-sm flex-shrink-0" 
                    style={{ backgroundColor: `${COLORS.purple}20`, color: COLORS.purple }}
                  >
                    {i + 1}
                  </span>
                  <span style={{ color: COLORS.text }}>{s}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Magic Words */}
          {activity.genius_script && activity.genius_script.length > 0 && (
            <div className="rounded-xl p-4 border-2" style={{ backgroundColor: `${COLORS.gold}15`, borderColor: COLORS.gold }}>
              <h3 className="font-bold mb-3 flex items-center gap-2" style={{ color: COLORS.purple }}>
                <MessageCircle className="w-5 h-5" style={{ color: COLORS.gold }} />
                ✨ The Magic Words
                <span className="text-xs px-2 py-0.5 rounded-full ml-auto" style={{ backgroundColor: COLORS.gold, color: COLORS.purple }}>
                  Say This!
                </span>
              </h3>
              <div className="space-y-2">
                {activity.genius_script.map((script, i) => (
                  <div key={i} className="bg-white rounded-lg p-3 border" style={{ borderColor: `${COLORS.gold}50` }}>
                    <p className="italic" style={{ color: COLORS.text }}>"{script}"</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* The Mooshie Moment (Bonding Cues) */}
          <div className="rounded-xl p-4" style={{ backgroundColor: `${COLORS.coral}15` }}>
            <h3 className="font-bold mb-2 flex items-center gap-2" style={{ color: COLORS.coral }}>
              <Heart className="w-5 h-5" style={{ color: COLORS.coral }} />💜 The Mooshie Moment
            </h3>
            <p style={{ color: COLORS.text }}>{activity.bonding_cues}</p>
          </div>

          {/* The Spark Secret (Why It Matters) */}
          <div className="rounded-xl p-4" style={{ backgroundColor: `${COLORS.purple}10` }}>
            <h3 className="font-bold mb-2 flex items-center gap-2" style={{ color: COLORS.purple }}>
              <Brain className="w-5 h-5" style={{ color: COLORS.purple }} />🧠 The Spark Secret
            </h3>
            <p style={{ color: COLORS.text }}>{activity.why_it_matters}</p>
          </div>

          {/* Einstein Extension (Infinite Star) */}
          {hasEinsteinExtension && (
            <div 
              className="rounded-xl p-4 border-2" 
              style={{ 
                borderColor: isPremium ? COLORS.gold : '#E5E5E5', 
                background: isPremium 
                  ? `linear-gradient(135deg, ${COLORS.gold}15 0%, ${COLORS.coral}10 100%)` 
                  : '#F9F9F9' 
              }}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold flex items-center gap-2">
                  <Star 
                    className={`w-5 h-5 ${isPremium ? '' : 'opacity-40'}`} 
                    style={{ color: isPremium ? COLORS.gold : '#999' }} 
                    fill={isPremium ? COLORS.gold : 'none'} 
                  />
                  <span style={{ color: isPremium ? COLORS.purple : '#999' }}>⭐ The Infinite Star</span>
                </h3>
                {!isPremium && <Lock className="w-5 h-5 text-gray-400" />}
              </div>

              {isPremium ? (
                <div className="space-y-3">
                  <p className="text-sm font-semibold" style={{ color: COLORS.coral }}>
                    {activity.einstein_extension.title}
                  </p>
                  <p style={{ color: COLORS.text }}>{activity.einstein_extension.description}</p>
                  <div className="bg-white rounded-lg p-3 border" style={{ borderColor: COLORS.gold }}>
                    <p className="italic text-sm" style={{ color: COLORS.text }}>
                      💬 "{activity.einstein_extension.prompt}"
                    </p>
                  </div>
                  <div className="rounded-lg p-3" style={{ backgroundColor: `${COLORS.purple}10` }}>
                    <p className="text-sm" style={{ color: COLORS.purple }}>
                      <span className="font-semibold">🧠 Brain Boost:</span> {activity.einstein_extension.cognitive_boost}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-sm" style={{ color: COLORS.text }}>
                    Take this activity to the next level with the same materials!
                  </p>
                  <button 
                    onClick={onShowPaywall} 
                    className="w-full py-2 rounded-lg font-semibold text-sm" 
                    style={{ backgroundColor: COLORS.purple, color: 'white' }}
                  >
                    Unlock The Infinite Star ⭐
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Safety Note */}
          {activity.safety_note && (
            <div className="bg-red-50 rounded-xl p-4">
              <p className="text-red-800 text-sm">⚠️ {activity.safety_note}</p>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-8 space-y-3">
          <button 
            onClick={onComplete} 
            className="w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg" 
            style={{ backgroundColor: COLORS.gold, color: COLORS.purple }}
          >
            <Check className="w-5 h-5" />✨ Complete Spark!
          </button>
          <button 
            onClick={onSkip} 
            className="w-full bg-gray-100 py-4 rounded-xl font-medium" 
            style={{ color: COLORS.text }}
          >
            Skip for now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ActivityDetail;
