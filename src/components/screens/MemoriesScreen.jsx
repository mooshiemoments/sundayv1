import React from 'react';
import { BookOpen, Share2 } from 'lucide-react';
import { COLORS, REPORT_REQUIREMENTS, TOPIC_ICONS } from '../../constants';

/**
 * MemoriesScreen - Timeline view of completed activities and memories
 * 
 * Props:
 * - memories: Object of memory entries keyed by activityId
 * - stats: Object containing totalMoments, topicProgress, etc.
 * - profile: Object containing childName, ageBand, etc.
 * - onNavigate: Function to handle navigation (e.g., showing share card)
 * - allActivities: Array of all available activities (for activity lookup)
 */
const MemoriesScreen = ({ memories, stats, profile, onNavigate, allActivities = [] }) => {
  const memoryList = Object.values(memories).sort((a, b) => new Date(b.date) - new Date(a.date));
  
  // Calculate report status for Timeline
  const totalActivities = stats.totalMoments || 0;
  const topicsExplored = Object.keys(stats.topicProgress || {}).length;
  const reportReady = totalActivities >= REPORT_REQUIREMENTS.minActivities && topicsExplored >= REPORT_REQUIREMENTS.minTopics;
  const activitiesProgress = Math.min(100, (totalActivities / REPORT_REQUIREMENTS.minActivities) * 100);
  const topicsProgress = Math.min(100, (topicsExplored / REPORT_REQUIREMENTS.minTopics) * 100);
  
  const handleShowShareCard = () => {
    if (onNavigate) {
      onNavigate('showShareCard');
    }
  };
  
  return (
    <div className="min-h-screen pb-24" style={{ backgroundColor: COLORS.cream }}>
      <div className="p-6">
        <h1 className="text-2xl font-black mb-2" style={{ color: COLORS.purple }}>{profile.childName}'s Timeline</h1>
        <p className="mb-6" style={{ color: COLORS.text }}>{memoryList.length} moments captured</p>
        
        {/* Reflection Journal Card - Gentler Progress Report */}
        <div 
          className="rounded-2xl p-5 mb-6 border-2 transition-all"
          style={{ 
            backgroundColor: reportReady ? `${COLORS.gold}10` : 'white',
            borderColor: reportReady ? COLORS.gold : `${COLORS.purple}20`,
            cursor: reportReady ? 'pointer' : 'default'
          }}
          onClick={() => reportReady && handleShowShareCard()}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style={{ backgroundColor: reportReady ? COLORS.gold : `${COLORS.purple}10` }}>
              {reportReady ? '📖' : '✨'}
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-lg" style={{ color: COLORS.purple }}>
                {reportReady ? 'Your Reflection Journal' : 'Your Story is Building...'}
              </h3>
              <p className="text-sm" style={{ color: COLORS.text, opacity: 0.8 }}>
                {reportReady ? 'A beautiful summary of your journey together' : 'Every spark adds a chapter'}
              </p>
            </div>
          </div>
          
          {reportReady ? (
            <>
              <p className="text-sm mb-4" style={{ color: COLORS.text }}>
                You and {profile.childName} have created something special — {totalActivities} moments of connection across {topicsExplored} different ways of learning. Ready to celebrate? 💜
              </p>
              <button 
                className="w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2"
                style={{ backgroundColor: COLORS.gold, color: COLORS.purple }}
              >
                <Share2 className="w-5 h-5" />
                Create & Share Your Story
              </button>
            </>
          ) : (
            <>
              <p className="text-sm mb-4" style={{ color: COLORS.text }}>
                After {REPORT_REQUIREMENTS.minActivities} sparks across {REPORT_REQUIREMENTS.minTopics} topics, we'll create a special reflection of your journey together. No rush — enjoy each moment. 💜
              </p>
              
              {/* Gentle progress indicators */}
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span style={{ color: COLORS.text }}>Sparks lit</span>
                    <span style={{ color: COLORS.purple }}>{totalActivities} of {REPORT_REQUIREMENTS.minActivities}</span>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: `${COLORS.purple}15` }}>
                    <div 
                      className="h-full rounded-full transition-all"
                      style={{ width: `${activitiesProgress}%`, backgroundColor: COLORS.purple }}
                    />
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span style={{ color: COLORS.text }}>Topics explored</span>
                    <span style={{ color: COLORS.coral }}>{topicsExplored} of {REPORT_REQUIREMENTS.minTopics}</span>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: `${COLORS.coral}15` }}>
                    <div 
                      className="h-full rounded-full transition-all"
                      style={{ width: `${topicsProgress}%`, backgroundColor: COLORS.coral }}
                    />
                  </div>
                </div>
              </div>
              
              <p className="text-xs text-center mt-4 italic" style={{ color: COLORS.text, opacity: 0.6 }}>
                The best stories take time to write
              </p>
            </>
          )}
        </div>
        
        {memoryList.length === 0 ? (
          <div className="text-center py-16">
            <BookOpen className="w-12 h-12 mx-auto mb-4" style={{ color: COLORS.purple, opacity: 0.3 }} />
            <p style={{ color: COLORS.text }}>Complete activities to build the timeline!</p>
            <p className="text-sm mt-2" style={{ color: COLORS.text, opacity: 0.6 }}>Each spark becomes part of your memory book.</p>
          </div>
        ) : (
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-0.5" style={{ backgroundColor: `${COLORS.purple}30` }} />
            {memoryList.map((m) => {
              const topicInfo = TOPIC_ICONS[m.topic] || { icon: '🎯', color: COLORS.purple };
              const act = allActivities.find(a => a.id === m.activityId);
              return (
                <div key={m.activityId} className="relative pl-10 pb-6">
                  <div className="absolute left-2 w-5 h-5 rounded-full border-2 border-white shadow" style={{ backgroundColor: topicInfo.color }} />
                  <div className="bg-white rounded-xl p-4 shadow-sm border" style={{ borderColor: '#F0F0F0' }}>
                    {/* Header with topic and reaction */}
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{topicInfo.icon}</span>
                        <span className="text-sm font-medium" style={{ color: topicInfo.color }}>{m.topic || act?.topic}</span>
                      </div>
                      {m.reaction && (
                        <span className="text-2xl">{m.reaction}</span>
                      )}
                    </div>
                    
                    <p className="text-xs mb-1" style={{ color: COLORS.text, opacity: 0.6 }}>
                      {new Date(m.date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                    </p>
                    
                    <h4 className="font-bold" style={{ color: COLORS.text }}>{m.activityTitle || act?.title}</h4>
                    
                    {m.memory && (
                      <p className="italic mt-2 text-sm" style={{ color: COLORS.text }}>"{m.memory}"</p>
                    )}
                    
                    {/* Repeat badge */}
                    {m.wantsRepeat && (
                      <div className="flex items-center gap-1 mt-3 text-xs font-medium" style={{ color: COLORS.gold }}>
                        <span>🔁</span> Wants to do again!
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MemoriesScreen;
