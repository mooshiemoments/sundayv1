import React from 'react';
import { ChevronLeft } from 'lucide-react';
import { COLORS, TOPIC_ICONS, SEASON_ICONS } from '../../constants';

// Local constants for material/discovery browsing
const JUNK_DRAWER_ITEMS = [
  { name: 'Paper', icon: '📄', keywords: ['paper', 'newspaper', 'magazine', 'tissue'] },
  { name: 'Water', icon: '💧', keywords: ['water', 'splash', 'pour'] },
  { name: 'Cups', icon: '🥤', keywords: ['cup', 'cups', 'plastic cup'] },
  { name: 'Boxes', icon: '📦', keywords: ['box', 'boxes', 'shoebox'] },
  { name: 'Blankets', icon: '🛏️', keywords: ['blanket', 'blankets', 'towel', 'sheet'] },
  { name: 'Books', icon: '📚', keywords: ['book', 'books', 'reading'] },
  { name: 'Tape', icon: '📎', keywords: ['tape', 'masking tape', 'painter'] },
  { name: 'Cardboard', icon: '📦', keywords: ['cardboard', 'cardboard box'] },
  { name: 'Spoons', icon: '🥄', keywords: ['spoon', 'spoons', 'wooden spoon'] },
  { name: 'Bottles', icon: '🍼', keywords: ['bottle', 'bottles', 'plastic bottle'] },
  { name: 'Socks', icon: '🧦', keywords: ['sock', 'socks'] },
  { name: 'Fabric', icon: '🧵', keywords: ['fabric', 'cloth', 'scarf'] },
  { name: 'Stuffed Animals', icon: '🧸', keywords: ['stuffed animal', 'teddy', 'plush', 'soft toy'] },
  { name: 'Toy Cars', icon: '🚗', keywords: ['toy car', 'car', 'vehicle', 'truck'] },
  { name: 'Blocks', icon: '🧱', keywords: ['block', 'blocks', 'lego', 'duplo', 'building'] },
  { name: 'Balls', icon: '⚽', keywords: ['ball', 'balls'] },
  { name: 'Playdough', icon: '🎨', keywords: ['playdough', 'play dough', 'play-doh', 'dough'] },
  { name: 'Balloons', icon: '🎈', keywords: ['balloon', 'balloons'] },
  { name: 'Crayons', icon: '🖍️', keywords: ['crayon', 'crayons', 'pencil', 'marker'] },
];

const DISCOVERY_ROWS = [
  { id: 'materials', icon: '📦', items: [
    { keyword: 'cardboard', name: 'Cardboard' },
    { keyword: 'paper', name: 'Paper' },
    { keyword: 'bottle', name: 'Bottles' },
  ]},
  { id: 'skills', icon: '🧠', items: [
    { keyword: 'gross motor', name: 'Gross Motor' },
    { keyword: 'fine motor', name: 'Fine Motor' },
    { keyword: 'language', name: 'Language' },
    { keyword: 'sensory', name: 'Sensory' },
  ]},
  { id: 'fundamentals', icon: '🎯', items: [
    { keyword: 'color', name: 'Colors' },
    { keyword: 'number', name: 'Numbers' },
    { keyword: 'shape', name: 'Shapes' },
  ]},
];

/**
 * TopicBrowseScreen - Browse activities by topic/category
 * 
 * Props:
 * - selectedTopic: string (topic name or special format like 'material:Cardboard')
 * - selectedSeason: string (for seasonal activities)
 * - profile: { ageBand, childName }
 * - allActivities: array of all activities
 * - activitiesData: main activities array
 * - toysActivities, seasonalActivities, etc. - specialized arrays
 * - onSelectActivity: function(activity) to view activity detail
 * - onSelectSeason: function(season) to filter by season
 * - onBack: function to navigate back
 */
const TopicBrowseScreen = ({ 
  selectedTopic,
  selectedSeason,
  profile,
  allActivities = [],
  activitiesData = [],
  toysActivities = [],
  seasonalActivities = [],
  diyToyLabActivities = [],
  tinyFixerActivities = [],
  sensoryScienceActivities = [],
  regulationStationActivities = [],
  speechSparkActivities = [],
  heuristicHamperActivities = [],
  kindnessPackActivities = [],
  mannersPackActivities = [],
  sharingPackActivities = [],
  helperPackActivities = [],
  gratitudePackActivities = [],
  onSelectActivity,
  onSelectSeason,
  onBack
}) => {
  const topicIcons = TOPIC_ICONS || {};
  const seasonIcons = SEASON_ICONS || {
    Spring: { icon: '🌸', color: '#EC4899' },
    Summer: { icon: '☀️', color: '#F59E0B' },
    Autumn: { icon: '🍂', color: '#D97706' },
    Winter: { icon: '❄️', color: '#3B82F6' },
  };

  // Handle the new energy-based topic names
  let displayName = selectedTopic;
  let displayIcon = topicIcons[selectedTopic]?.icon;
  let displayColor = topicIcons[selectedTopic]?.color || COLORS.purple;
  
  let acts = [];
  
  // V2: Handle material-based browsing from Junk Drawer (e.g., "material:Cardboard")
  if (selectedTopic?.startsWith('material:')) {
    const materialName = selectedTopic.replace('material:', '');
    const item = JUNK_DRAWER_ITEMS?.find(i => i.name === materialName);
    displayName = materialName;
    displayIcon = item?.icon || '📦';
    displayColor = COLORS.coral;
    
    if (item?.keywords) {
      // Use predefined keywords
      acts = activitiesData.filter(a => 
        a.age_band === profile.ageBand && 
        item.keywords.some(k => 
          a.household_items?.some(h => h.toLowerCase().includes(k)) ||
          a.title?.toLowerCase().includes(k) ||
          a.what_to_do?.toLowerCase().includes(k)
        )
      );
    } else {
      // Fall back to generic search using materialName
      const searchTerm = materialName.toLowerCase();
      acts = activitiesData.filter(a => 
        a.age_band === profile.ageBand && (
          a.household_items?.some(h => h.toLowerCase().includes(searchTerm)) ||
          a.title?.toLowerCase().includes(searchTerm) ||
          a.what_to_do?.toLowerCase().includes(searchTerm)
        )
      );
    }
  }
  // V2: Handle discovery row navigation (e.g., "discover:skills:gross motor")
  else if (selectedTopic?.startsWith('discover:')) {
    const parts = selectedTopic.split(':');
    const rowId = parts[1];
    const keyword = parts[2];
    const row = DISCOVERY_ROWS?.find(r => r.id === rowId);
    const item = row?.items?.find(i => i.keyword === keyword);
    
    displayName = item?.name || keyword;
    displayIcon = row?.icon || '🔍';
    displayColor = COLORS.purple;
    
    acts = activitiesData.filter(a => 
      a.age_band === profile.ageBand && (
        a.topic?.toLowerCase().includes(keyword) ||
        a.title?.toLowerCase().includes(keyword) ||
        a.what_to_do?.toLowerCase().includes(keyword) ||
        a.skills?.some(s => s.toLowerCase().includes(keyword)) ||
        a.household_items?.some(h => h.toLowerCase().includes(keyword))
      )
    );
  }
  // Energy-filtered topics
  else if (selectedTopic === 'Music - Active') {
    acts = activitiesData.filter(a => a.topic === 'Music & Rhythm' && a.energy === 'active' && a.age_band === profile.ageBand);
    displayName = 'Music';
    displayIcon = '🎵';
    displayColor = COLORS.coral;
  } else if (selectedTopic === 'Rhythm - Calm') {
    acts = activitiesData.filter(a => a.topic === 'Music & Rhythm' && a.energy === 'calm' && a.age_band === profile.ageBand);
    displayName = 'Rhythm';
    displayIcon = '🎶';
    displayColor = COLORS.purple;
  } else if (selectedTopic === 'Sensory - Active') {
    acts = activitiesData.filter(a => a.topic === 'Sensory Exploration' && a.energy === 'active' && a.age_band === profile.ageBand);
    displayName = 'Sensory Play';
    displayIcon = '💦';
    displayColor = COLORS.coral;
  } else if (selectedTopic === 'Sensory - Calm') {
    acts = activitiesData.filter(a => a.topic === 'Sensory Exploration' && a.energy === 'calm' && a.age_band === profile.ageBand);
    displayName = 'Sensory Calm';
    displayIcon = '🧘';
    displayColor = COLORS.purple;
  } else if (selectedTopic === 'Toys') {
    acts = toysActivities.filter(a => a.age_band === profile.ageBand);
  } else if (selectedTopic === 'DIY Toy Lab') {
    acts = diyToyLabActivities.filter(a => a.age_band === profile.ageBand);
  } else if (selectedTopic === 'Seasonal') {
    acts = selectedSeason 
      ? seasonalActivities.filter(a => a.age_band === profile.ageBand && a.season === selectedSeason) 
      : seasonalActivities.filter(a => a.age_band === profile.ageBand);
  } else if (selectedTopic === 'Tiny Fixer') {
    acts = tinyFixerActivities.filter(a => a.age_band === profile.ageBand);
  } else if (selectedTopic === 'Sensory Scientist') {
    acts = sensoryScienceActivities.filter(a => a.age_band === profile.ageBand);
  } else if (selectedTopic === 'Regulation Station') {
    acts = regulationStationActivities.filter(a => a.age_band === profile.ageBand);
  } else if (selectedTopic === 'Speech Spark') {
    acts = speechSparkActivities.filter(a => a.age_band === profile.ageBand);
  } else if (selectedTopic === 'Heuristic Hamper') {
    acts = heuristicHamperActivities.filter(a => a.age_band === profile.ageBand);
  } else if (selectedTopic === 'Kindness Pack') {
    acts = kindnessPackActivities.filter(a => a.age_band === profile.ageBand);
  } else if (selectedTopic === 'Manners Pack') {
    acts = mannersPackActivities.filter(a => a.age_band === profile.ageBand);
  } else if (selectedTopic === 'Sharing & Turns Pack') {
    acts = sharingPackActivities.filter(a => a.age_band === profile.ageBand);
  } else if (selectedTopic === 'Little Helper Pack') {
    acts = helperPackActivities.filter(a => a.age_band === profile.ageBand);
  } else if (selectedTopic === 'Gratitude Pack') {
    acts = gratitudePackActivities.filter(a => a.age_band === profile.ageBand);
  } else {
    // Default: filter by topic from main activities or all activities
    acts = (activitiesData.length > 0 ? activitiesData : allActivities)
      .filter(a => a.topic === selectedTopic && a.age_band === profile.ageBand);
  }
  
  const info = topicIcons[selectedTopic];
  
  const handleBack = () => {
    if (onBack) onBack();
  };
  
  const handleSelectActivity = (activity) => {
    if (onSelectActivity) onSelectActivity(activity);
  };
  
  const handleSelectSeason = (season) => {
    if (onSelectSeason) onSelectSeason(season);
  };
  
  return (
    <div className="min-h-screen pb-24" style={{ backgroundColor: COLORS.cream }}>
      <div className="p-6">
        <button onClick={handleBack} className="flex items-center mb-6" style={{ color: COLORS.text }}>
          <ChevronLeft className="w-5 h-5" />Back
        </button>
        
        <div className="flex items-center gap-3 mb-6">
          <div 
            className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" 
            style={{ backgroundColor: `${displayColor}15` }}
          >
            {displayIcon || info?.icon}
          </div>
          <div>
            <h1 className="text-xl font-black" style={{ color: COLORS.purple }}>
              {selectedSeason || displayName}
            </h1>
            <p className="text-sm" style={{ color: COLORS.text }}>
              {acts?.length || 0} activities
            </p>
          </div>
        </div>
        
        {/* Season Filter (for Seasonal topic) */}
        {selectedTopic === 'Seasonal' && !selectedSeason && (
          <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
            {Object.entries(seasonIcons).map(([season, sInfo]) => (
              <button 
                key={season} 
                onClick={() => handleSelectSeason(season)} 
                className="flex-shrink-0 px-3 py-2 rounded-lg flex items-center gap-1" 
                style={{ backgroundColor: `${sInfo.color}15`, border: `1px solid ${sInfo.color}` }}
              >
                <span>{sInfo.icon}</span>
                <span className="text-sm font-medium" style={{ color: sInfo.color }}>{season}</span>
              </button>
            ))}
          </div>
        )}
        
        {/* Activity List */}
        {acts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-4xl mb-4">🔍</p>
            <p style={{ color: COLORS.text }}>No activities found for this category.</p>
            <p className="text-sm mt-2" style={{ color: COLORS.text, opacity: 0.6 }}>
              Try a different age band or check back later!
            </p>
          </div>
        ) : (
          acts.map(act => (
            <button 
              key={act.id} 
              onClick={() => handleSelectActivity(act)} 
              className="w-full bg-white rounded-xl p-4 mb-3 text-left shadow-sm border transition-all hover:shadow-md" 
              style={{ borderColor: '#F0F0F0' }}
            >
              <div className="flex justify-between items-center">
                <div className="flex-1">
                  <h3 className="font-bold" style={{ color: COLORS.text }}>{act.title}</h3>
                  <div className="flex items-center gap-2 flex-wrap" style={{ color: COLORS.text, opacity: 0.6 }}>
                    <span className="text-sm">⏱️ {act.duration}</span>
                    {act.prep_time && (
                      <span className="text-sm">
                        • 🎯 {act.prep_time
                          .replace(' (0 min)', '')
                          .replace(' (1-2 min)', '')
                          .replace(' (5 min)', '')
                          .replace(' (10+ min)', '')}
                      </span>
                    )}
                    {act.mess_level && (
                      <span className="text-sm">
                        • {act.mess_level.includes('Very') ? '🎨' : act.mess_level.includes('Messy') ? '💦' : '✨'} {act.mess_level.split(' ')[0]}
                      </span>
                    )}
                  </div>
                </div>
                {act.season && <span className="text-xl">{seasonIcons[act.season]?.icon}</span>}
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
};

export default TopicBrowseScreen;
