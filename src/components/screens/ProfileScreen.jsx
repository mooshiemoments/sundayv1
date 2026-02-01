import React from 'react';
import { Bell, ChevronRight, Check, Crown, Trash2 } from 'lucide-react';
import { COLORS, MASCOTS, AGE_BANDS, TOPIC_ICONS, SOCIAL_LINKS } from '../../constants';

/**
 * ProfileScreen Component
 * 
 * Props:
 * - profile: { childName, ageBand, notifications }
 * - setProfile: function to update profile
 * - stats: { topicReactions, ... }
 * - isPremium: boolean
 * - onShowPaywall: function to show paywall
 * - onResetData: function to show reset confirmation
 * - onNavigate: function(screen) to navigate to different screens
 * - activityData: { completed: [], favorites: [] }
 * - memoriesCount: number
 * - goldenTickets: array of ticket objects
 * - onShowGoldenTicketShare: function to show golden ticket share modal
 */
const ProfileScreen = ({
  profile,
  setProfile,
  stats,
  isPremium,
  onShowPaywall,
  onResetData,
  onNavigate,
  activityData,
  memoriesCount,
  goldenTickets,
  onShowGoldenTicketShare,
}) => {
  // Calculate insights from reactions
  const topicReactions = stats.topicReactions || {};
  
  // Find favorite topics (most loved reactions)
  const topicScores = Object.entries(topicReactions).map(([topic, reactions]) => ({
    topic,
    score: (reactions.loved * 3) + (reactions.liked * 2) + (reactions.meh * 0) + (reactions.tough * -1),
    total: reactions.loved + reactions.liked + reactions.meh + reactions.tough,
    lovedPercent: reactions.loved / (reactions.loved + reactions.liked + reactions.meh + reactions.tough) * 100 || 0
  })).sort((a, b) => b.score - a.score);

  const favoriteTopic = topicScores[0];
  const challengingTopic = topicScores.filter(t => t.score < 0)[0];
  
  // Count total reactions by type
  const totalReactions = Object.values(topicReactions).reduce((acc, r) => ({
    loved: acc.loved + (r.loved || 0),
    liked: acc.liked + (r.liked || 0),
    meh: acc.meh + (r.meh || 0),
    tough: acc.tough + (r.tough || 0)
  }), { loved: 0, liked: 0, meh: 0, tough: 0 });

  const hasInsights = Object.keys(topicReactions).length > 0;

  return (
    <div className="min-h-screen pb-24" style={{ backgroundColor: COLORS.cream }}>
      <div className="p-6">
        <h1 className="text-2xl font-black mb-6" style={{ color: COLORS.purple }}>Profile</h1>
        
        {/* Child Info Card */}
        <div className="bg-white rounded-xl p-4 mb-6 shadow-sm border" style={{ borderColor: '#F0F0F0' }}>
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ backgroundColor: COLORS.purple }}>
              <span className="text-2xl">🌟</span>
            </div>
            <div className="flex-1">
              <h3 className="font-bold" style={{ color: COLORS.text }}>{profile.childName}</h3>
              <p className="text-sm" style={{ color: COLORS.text, opacity: 0.6 }}>{profile.ageBand}</p>
            </div>
            {isPremium && (
              <span className="px-3 py-1 text-xs font-bold rounded-full" style={{ backgroundColor: COLORS.gold, color: COLORS.purple }}>
                ⭐ PREMIUM
              </span>
            )}
          </div>
        </div>
        
        {/* Stats Card */}
        <div className="bg-white rounded-xl p-4 mb-6 shadow-sm border" style={{ borderColor: '#F0F0F0' }}>
          <h3 className="font-bold mb-3" style={{ color: COLORS.purple }}>✨ Spark Stats</h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl font-black" style={{ color: COLORS.purple }}>{activityData.completed.length}</p>
              <p className="text-xs" style={{ color: COLORS.text }}>Completed</p>
            </div>
            <div>
              <p className="text-2xl font-black" style={{ color: COLORS.gold }}>{activityData.favorites.length}</p>
              <p className="text-xs" style={{ color: COLORS.text }}>Favorites</p>
            </div>
            <div>
              <p className="text-2xl font-black" style={{ color: COLORS.coral }}>{memoriesCount}</p>
              <p className="text-xs" style={{ color: COLORS.text }}>Memories</p>
            </div>
          </div>
        </div>

        {/* Golden Tickets - Premium Only */}
        {isPremium && goldenTickets && (
          <div className="rounded-xl p-4 mb-6 border-2" style={{ backgroundColor: `${COLORS.gold}08`, borderColor: COLORS.gold }}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold" style={{ color: COLORS.purple }}>🎫 Golden Tickets</h3>
              <span className="text-xs px-2 py-1 rounded-full font-medium" style={{ backgroundColor: `${COLORS.gold}20`, color: COLORS.gold }}>
                {goldenTickets.filter(t => t.status === 'available').length} left
              </span>
            </div>
            
            {/* Visual ticket display */}
            <div className="flex justify-center gap-3 mb-4">
              {goldenTickets.map((ticket, index) => (
                <div 
                  key={ticket.id}
                  className="relative"
                >
                  <span 
                    className="text-4xl transition-all"
                    style={{ 
                      opacity: ticket.status === 'available' ? 1 : 0.3,
                      filter: ticket.status === 'available' ? 'none' : 'grayscale(100%)'
                    }}
                  >
                    🎫
                  </span>
                  {ticket.status === 'claimed' && ticket.claimedBy && (
                    <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 bg-white rounded-full px-1 text-xs whitespace-nowrap shadow-sm" style={{ fontSize: '8px' }}>
                      {ticket.claimedBy}
                    </div>
                  )}
                  {ticket.status === 'shared' && (
                    <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2">
                      <span className="text-xs">✨</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
            
            <p className="text-xs text-center mb-3" style={{ color: COLORS.text }}>
              Give friends <span className="font-bold">1 month Premium free</span>
            </p>
            
            {goldenTickets.filter(t => t.status === 'available').length > 0 && (
              <button
                onClick={onShowGoldenTicketShare}
                className="w-full py-3 rounded-xl font-bold"
                style={{ backgroundColor: COLORS.gold, color: COLORS.purple }}
              >
                Share a Ticket 💜
              </button>
            )}
            
            {goldenTickets.filter(t => t.status === 'available').length === 0 && (
              <p className="text-xs text-center" style={{ color: COLORS.text, opacity: 0.6 }}>
                All tickets shared! Thanks for spreading the love 💜
              </p>
            )}
          </div>
        )}

        {/* Reaction Summary */}
        {hasInsights && (
          <div className="bg-white rounded-xl p-4 mb-6 shadow-sm border" style={{ borderColor: '#F0F0F0' }}>
            <h3 className="font-bold mb-3" style={{ color: COLORS.purple }}>🎭 Reaction Summary</h3>
            <div className="flex justify-around">
              <div className="text-center">
                <span className="text-2xl">😍</span>
                <p className="font-bold" style={{ color: COLORS.text }}>{totalReactions.loved}</p>
              </div>
              <div className="text-center">
                <span className="text-2xl">😊</span>
                <p className="font-bold" style={{ color: COLORS.text }}>{totalReactions.liked}</p>
              </div>
              <div className="text-center">
                <span className="text-2xl">😐</span>
                <p className="font-bold" style={{ color: COLORS.text }}>{totalReactions.meh}</p>
              </div>
              <div className="text-center">
                <span className="text-2xl">😫</span>
                <p className="font-bold" style={{ color: COLORS.text }}>{totalReactions.tough}</p>
              </div>
            </div>
          </div>
        )}

        {/* Insights Card */}
        {hasInsights && (
          <div className="bg-white rounded-xl p-4 mb-6 shadow-sm border" style={{ borderColor: '#F0F0F0' }}>
            <h3 className="font-bold mb-3" style={{ color: COLORS.purple }}>🧠 {profile.childName}'s Insights</h3>
            
            {favoriteTopic && favoriteTopic.score > 0 && (
              <div className="flex items-center gap-3 p-3 rounded-lg mb-2" style={{ backgroundColor: `${COLORS.gold}15` }}>
                <span className="text-2xl">{TOPIC_ICONS[favoriteTopic.topic]?.icon || '⭐'}</span>
                <div className="flex-1">
                  <p className="text-sm font-bold" style={{ color: COLORS.text }}>Loves {favoriteTopic.topic}!</p>
                  <p className="text-xs" style={{ color: COLORS.text, opacity: 0.7 }}>
                    {Math.round(favoriteTopic.lovedPercent)}% loved reactions
                  </p>
                </div>
                <span className="text-xl">😍</span>
              </div>
            )}

            {challengingTopic && (
              <div className="flex items-center gap-3 p-3 rounded-lg" style={{ backgroundColor: `${COLORS.coral}10` }}>
                <span className="text-2xl">{TOPIC_ICONS[challengingTopic.topic]?.icon || '🎯'}</span>
                <div className="flex-1">
                  <p className="text-sm font-bold" style={{ color: COLORS.text }}>{challengingTopic.topic} is challenging</p>
                  <p className="text-xs" style={{ color: COLORS.text, opacity: 0.7 }}>
                    That's normal! We'll adjust recommendations.
                  </p>
                </div>
                <span className="text-xl">💪</span>
              </div>
            )}

            {!favoriteTopic && (
              <p className="text-sm text-center py-4" style={{ color: COLORS.text, opacity: 0.6 }}>
                Complete more activities to unlock insights!
              </p>
            )}
          </div>
        )}

        {/* Premium Upsell */}
        {!isPremium && (
          <button 
            onClick={onShowPaywall} 
            className="w-full rounded-xl p-4 mb-6"
            style={{ background: `linear-gradient(135deg, ${COLORS.purple} 0%, ${COLORS.coral} 100%)` }}
          >
            <div className="flex items-center gap-2 text-white">
              <Crown className="w-6 h-6" style={{ color: COLORS.gold }} />
              <span className="font-bold">Upgrade to Premium</span>
            </div>
          </button>
        )}

        {/* Notification Settings */}
        <button 
          onClick={() => onNavigate('notificationSettings')} 
          className="w-full bg-white rounded-xl p-4 mb-6 shadow-sm border text-left"
          style={{ borderColor: '#F0F0F0' }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: `${COLORS.purple}15` }}>
              <Bell className="w-5 h-5" style={{ color: COLORS.purple }} />
            </div>
            <div className="flex-1">
              <p className="font-bold" style={{ color: COLORS.text }}>Spark Schedule</p>
              <p className="text-sm" style={{ color: COLORS.text, opacity: 0.6 }}>
                {profile.notifications?.enabled 
                  ? `${Object.values(profile.notifications?.days || {}).filter(Boolean).length} days active`
                  : 'Not set up'
                }
              </p>
            </div>
            <ChevronRight className="w-5 h-5" style={{ color: COLORS.text, opacity: 0.4 }} />
          </div>
        </button>
        
        {/* Auto-save indicator */}
        <div className="rounded-xl p-4 mb-6" style={{ backgroundColor: '#ECFDF5' }}>
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5" style={{ color: '#2EAD6D' }} />
            <span className="text-sm" style={{ color: '#2EAD6D' }}>Data saves automatically to your device</span>
          </div>
        </div>
        
        {/* Our Mission Card */}
        <div className="bg-white rounded-xl p-4 mb-6 shadow-sm border" style={{ borderColor: '#F0F0F0' }}>
          <h3 className="font-bold mb-3" style={{ color: COLORS.purple }}>🌍 Our Mission</h3>
          <p className="text-sm mb-4" style={{ color: COLORS.text }}>
            Help us reach 1 million parents and put down screens to pick up moments.
          </p>
          <button 
            onClick={() => onNavigate('mission')}
            className="w-full py-3 rounded-xl font-bold text-sm"
            style={{ backgroundColor: COLORS.purple, color: 'white' }}
          >
            Join the Mission
          </button>
        </div>
        
        {/* Social Links */}
        <div className="bg-white rounded-xl p-4 mb-6 shadow-sm border" style={{ borderColor: '#F0F0F0' }}>
          <h3 className="font-bold mb-3" style={{ color: COLORS.purple }}>📱 Follow Us</h3>
          <div className="flex gap-3">
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="flex-1 py-3 rounded-xl text-center text-sm font-medium" style={{ backgroundColor: '#E1306C15', color: '#E1306C' }}>
              Instagram
            </a>
            <a href={SOCIAL_LINKS.tiktok} target="_blank" rel="noopener noreferrer" className="flex-1 py-3 rounded-xl text-center text-sm font-medium" style={{ backgroundColor: '#00000010', color: '#000' }}>
              TikTok
            </a>
            <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" className="flex-1 py-3 rounded-xl text-center text-sm font-medium" style={{ backgroundColor: '#1877F215', color: '#1877F2' }}>
              Facebook
            </a>
          </div>
        </div>
        
        {/* Reset Button */}
        <button 
          onClick={onResetData} 
          className="w-full border rounded-xl p-4"
          style={{ borderColor: '#FCA5A5' }}
        >
          <div className="flex items-center gap-2" style={{ color: '#EF4444' }}>
            <Trash2 className="w-5 h-5" />
            <span>Reset All Data</span>
          </div>
        </button>
      </div>
    </div>
  );
};

export default ProfileScreen;
