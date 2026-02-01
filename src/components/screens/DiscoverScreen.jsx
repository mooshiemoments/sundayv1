import React, { useState } from 'react';
import { COLORS } from '../../constants';

// =====================================================
// MOOSHIE MOMENTS - Discover Screen V5
// Phosphor-style duotone inline SVG icons
// NO EMOJIS - Professional icons only
// =====================================================

// =====================================================
// PHOSPHOR ICONS (Inline SVGs - duotone style)
// =====================================================

const Icons = {
  // Navigation & UI
  MagnifyingGlass: ({ size = 24, color = 'currentColor' }) => (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none">
      <circle cx="116" cy="116" r="84" stroke={color} strokeWidth="16" fill="none"/>
      <line x1="175.39" y1="175.39" x2="224" y2="224" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  
  X: ({ size = 24, color = 'currentColor' }) => (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none">
      <line x1="200" y1="56" x2="56" y2="200" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round"/>
      <line x1="200" y1="200" x2="56" y2="56" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  
  Check: ({ size = 24, color = 'currentColor' }) => (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none">
      <polyline points="40 144 96 200 224 72" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  ),
  
  CaretDown: ({ size = 24, color = 'currentColor' }) => (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none">
      <polyline points="208 96 128 176 48 96" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  ),
  
  CaretRight: ({ size = 24, color = 'currentColor' }) => (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none">
      <polyline points="96 48 176 128 96 208" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  ),
  
  // Filter icons
  Timer: ({ size = 24, color = 'currentColor', weight = 'regular' }) => (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none">
      {weight === 'duotone' && <circle cx="128" cy="140" r="80" fill={color} opacity="0.2"/>}
      <circle cx="128" cy="140" r="80" stroke={color} strokeWidth="16" fill="none"/>
      <line x1="128" y1="140" x2="128" y2="100" stroke={color} strokeWidth="16" strokeLinecap="round"/>
      <line x1="104" y1="12" x2="152" y2="12" stroke={color} strokeWidth="16" strokeLinecap="round"/>
      <line x1="128" y1="12" x2="128" y2="60" stroke={color} strokeWidth="16" strokeLinecap="round"/>
    </svg>
  ),
  
  Lightning: ({ size = 24, color = 'currentColor', weight = 'regular' }) => (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none">
      {weight === 'duotone' && <polygon points="160 16 144 96 208 120 96 240 112 160 48 136 160 16" fill={color} opacity="0.2"/>}
      <polygon points="160 16 144 96 208 120 96 240 112 160 48 136 160 16" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  ),
  
  Clock: ({ size = 24, color = 'currentColor', weight = 'regular' }) => (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none">
      {weight === 'duotone' && <circle cx="128" cy="128" r="88" fill={color} opacity="0.2"/>}
      <circle cx="128" cy="128" r="88" stroke={color} strokeWidth="16" fill="none"/>
      <polyline points="128 72 128 128 176 128" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  ),
  
  Broom: ({ size = 24, color = 'currentColor', weight = 'regular' }) => (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none">
      {weight === 'duotone' && <path d="M136,172l-61.66,61.66a8,8,0,0,1-11.31,0L34.34,205a8,8,0,0,1,0-11.31L96,132Z" fill={color} opacity="0.2"/>}
      <line x1="40" y1="216" x2="136" y2="120" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M136,120l68-68a28,28,0,0,0-40-40l-68,68" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  ),
  
  Eye: ({ size = 24, color = 'currentColor', weight = 'regular' }) => (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none">
      {weight === 'duotone' && <path d="M128,56C48,56,16,128,16,128s32,72,112,72,112-72,112-72S208,56,128,56Zm0,112a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z" fill={color} opacity="0.2"/>}
      <path d="M128,56C48,56,16,128,16,128s32,72,112,72,112-72,112-72S208,56,128,56Z" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <circle cx="128" cy="128" r="40" stroke={color} strokeWidth="16" fill="none"/>
    </svg>
  ),
  
  Handshake: ({ size = 24, color = 'currentColor', weight = 'regular' }) => (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none">
      {weight === 'duotone' && <path d="M128,128,80,176l-20.69-20.69a8,8,0,0,1,0-11.31L100,103.31a8,8,0,0,1,11.32,0Z" fill={color} opacity="0.2"/>}
      <path d="M128,128,80,176l-20.69-20.69a8,8,0,0,1,0-11.31L100,103.31a8,8,0,0,1,11.32,0Z" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <path d="M176,176l-48-48,28.69-28.69a8,8,0,0,1,11.31,0L196.69,128a8,8,0,0,1,0,11.31Z" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  ),
  
  // Section icons
  Package: ({ size = 24, color = 'currentColor', weight = 'regular' }) => (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none">
      {weight === 'duotone' && <path d="M224,177.32V78.68a8,8,0,0,0-4.08-7l-88-49.5a8,8,0,0,0-7.84,0l-88,49.5a8,8,0,0,0-4.08,7v98.64a8,8,0,0,0,4.08,7l88,49.5a8,8,0,0,0,7.84,0l88-49.5A8,8,0,0,0,224,177.32Z" fill={color} opacity="0.2"/>}
      <path d="M224,177.32V78.68a8,8,0,0,0-4.08-7l-88-49.5a8,8,0,0,0-7.84,0l-88,49.5a8,8,0,0,0-4.08,7v98.64a8,8,0,0,0,4.08,7l88,49.5a8,8,0,0,0,7.84,0l88-49.5A8,8,0,0,0,224,177.32Z" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <polyline points="222.9 74.6 128.9 128 33.1 74.6" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <line x1="128.88" y1="128" x2="128.88" y2="234.8" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  
  Brain: ({ size = 24, color = 'currentColor', weight = 'regular' }) => (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none">
      {weight === 'duotone' && <path d="M128,40V216a88,88,0,0,1,0-176Z" fill={color} opacity="0.2"/>}
      <path d="M128,40a88,88,0,0,1,60,152" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <path d="M128,40a88,88,0,0,0-60,152" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <line x1="128" y1="40" x2="128" y2="216" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M88,88a40,40,0,0,1,40,40" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <path d="M168,88a40,40,0,0,0-40,40" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  ),
  
  Target: ({ size = 24, color = 'currentColor', weight = 'regular' }) => (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none">
      {weight === 'duotone' && <circle cx="128" cy="128" r="88" fill={color} opacity="0.2"/>}
      <circle cx="128" cy="128" r="88" stroke={color} strokeWidth="16" fill="none"/>
      <circle cx="128" cy="128" r="48" stroke={color} strokeWidth="16" fill="none"/>
      <circle cx="128" cy="128" r="12" fill={color}/>
    </svg>
  ),
  
  Heart: ({ size = 24, color = 'currentColor', weight = 'regular' }) => (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none">
      {weight === 'fill' && <path d="M240,98a57.63,57.63,0,0,1-17,41L128,234,33,139a58,58,0,0,1,82-82.1A58,58,0,0,1,240,98Z" fill={color}/>}
      {weight === 'duotone' && <path d="M128,216S24,160,24,94A54,54,0,0,1,78,40c22.59,0,41.94,12.31,50,32,8.06-19.69,27.41-32,50-32a54,54,0,0,1,54,54C232,160,128,216,128,216Z" fill={color} opacity="0.2"/>}
      {weight !== 'fill' && <path d="M128,216S24,160,24,94A54,54,0,0,1,78,40c22.59,0,41.94,12.31,50,32,8.06-19.69,27.41-32,50-32a54,54,0,0,1,54,54C232,160,128,216,128,216Z" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>}
    </svg>
  ),
  
  TeddyBear: ({ size = 24, color = 'currentColor', weight = 'regular' }) => (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none">
      {weight === 'duotone' && <circle cx="128" cy="144" r="80" fill={color} opacity="0.2"/>}
      <circle cx="128" cy="144" r="80" stroke={color} strokeWidth="16" fill="none"/>
      <circle cx="84" cy="132" r="12" fill={color}/>
      <circle cx="172" cy="132" r="12" fill={color}/>
      <circle cx="128" cy="160" r="8" fill={color}/>
      <circle cx="64" cy="68" r="28" stroke={color} strokeWidth="16" fill="none"/>
      <circle cx="192" cy="68" r="28" stroke={color} strokeWidth="16" fill="none"/>
    </svg>
  ),
  
  Palette: ({ size = 24, color = 'currentColor', weight = 'regular' }) => (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none">
      {weight === 'duotone' && <path d="M200.77,53.89A103.27,103.27,0,0,0,128,24h-1.07A104,104,0,0,0,24,128c0,43,26.58,79.06,69.36,94.17A32,32,0,0,0,136,192a32,32,0,0,1,32-32h46.21a31.81,31.81,0,0,0,31.2-24.88,104.43,104.43,0,0,0,2.59-24A103.28,103.28,0,0,0,200.77,53.89Z" fill={color} opacity="0.2"/>}
      <path d="M200.77,53.89A103.27,103.27,0,0,0,128,24h-1.07A104,104,0,0,0,24,128c0,43,26.58,79.06,69.36,94.17A32,32,0,0,0,136,192a32,32,0,0,1,32-32h46.21a31.81,31.81,0,0,0,31.2-24.88,104.43,104.43,0,0,0,2.59-24A103.28,103.28,0,0,0,200.77,53.89Z" stroke={color} strokeWidth="16" fill="none"/>
      <circle cx="128" cy="76" r="12" fill={color}/>
      <circle cx="80" cy="116" r="12" fill={color}/>
      <circle cx="176" cy="76" r="12" fill={color}/>
      <circle cx="80" cy="164" r="12" fill={color}/>
    </svg>
  ),
  
  Leaf: ({ size = 24, color = 'currentColor', weight = 'regular' }) => (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none">
      {weight === 'duotone' && <path d="M216,40S136,48,96,128c-28.29,56.59-7.78,91.7,8,107.48A95.93,95.93,0,0,0,216,136V40Z" fill={color} opacity="0.2"/>}
      <path d="M216,40S136,48,96,128c-28.29,56.59-7.78,91.7,8,107.48A95.93,95.93,0,0,0,216,136V40Z" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <line x1="40" y1="216" x2="120" y2="136" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  
  ChatCircle: ({ size = 24, color = 'currentColor', weight = 'regular' }) => (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none">
      {weight === 'duotone' && <path d="M45.42,176.1A95.95,95.95,0,1,1,79.9,210.58l-36.84,12.29a8,8,0,0,1-9.93-9.93Z" fill={color} opacity="0.2"/>}
      <path d="M45.42,176.1A95.95,95.95,0,1,1,79.9,210.58l-36.84,12.29a8,8,0,0,1-9.93-9.93Z" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  ),
  
  Microphone: ({ size = 24, color = 'currentColor', weight = 'regular' }) => (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none">
      {weight === 'duotone' && <rect x="88" y="24" width="80" height="144" rx="40" fill={color} opacity="0.2"/>}
      <rect x="88" y="24" width="80" height="144" rx="40" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <line x1="128" y1="208" x2="128" y2="240" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M200,128a72,72,0,0,1-144,0" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  ),
  
  Airplane: ({ size = 24, color = 'currentColor', weight = 'regular' }) => (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none">
      {weight === 'duotone' && <path d="M128,216,88,232V200l16-16V152L24,168V136l80-48V40a24,24,0,0,1,48,0V88l80,48v32l-80-16v32L168,200v32Z" fill={color} opacity="0.2"/>}
      <path d="M128,216,88,232V200l16-16V152L24,168V136l80-48V40a24,24,0,0,1,48,0V88l80,48v32l-80-16v32L168,200v32Z" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  ),
  
  Sparkle: ({ size = 24, color = 'currentColor', weight = 'regular' }) => (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none">
      {weight === 'fill' && <path d="M208,144a15.78,15.78,0,0,1-10.42,14.94l-51.65,19-19,51.61a15.92,15.92,0,0,1-29.88,0L78,178l-51.62-19a15.92,15.92,0,0,1,0-29.88l51.65-19,19-51.61a15.92,15.92,0,0,1,29.88,0l19,51.65,51.61,19A15.78,15.78,0,0,1,208,144ZM152,48h16V64a8,8,0,0,0,16,0V48h16a8,8,0,0,0,0-16H184V16a8,8,0,0,0-16,0V32H152a8,8,0,0,0,0,16Zm88,32h-8V72a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0V96h8a8,8,0,0,0,0-16Z" fill={color}/>}
      {weight !== 'fill' && <>
        <path d="M80,176,26.34,155.14a8,8,0,0,1,0-15L80,120,100.86,66.34a8,8,0,0,1,15,0L136,120l53.66,20.14a8,8,0,0,1,0,15L136,176l-20.14,53.66a8,8,0,0,1-15,0Z" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <line x1="176" y1="16" x2="176" y2="64" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round"/>
        <line x1="200" y1="40" x2="152" y2="40" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round"/>
        <line x1="224" y1="72" x2="224" y2="104" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round"/>
        <line x1="240" y1="88" x2="208" y2="88" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round"/>
      </>}
    </svg>
  ),
  
  Lock: ({ size = 24, color = 'currentColor', weight = 'regular' }) => (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none">
      {weight === 'duotone' && <rect x="40" y="88" width="176" height="128" rx="8" fill={color} opacity="0.2"/>}
      <rect x="40" y="88" width="176" height="128" rx="8" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <path d="M88,88V56a40,40,0,0,1,80,0V88" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <circle cx="128" cy="152" r="12" fill={color}/>
    </svg>
  ),
  
  Crown: ({ size = 24, color = 'currentColor', weight = 'regular' }) => (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none">
      {weight === 'fill' && <path d="M248,80a28,28,0,1,0-51.12,15.77l-26.79,33L146,73.4a28,28,0,1,0-36.06,0l-24,55.32-26.79-33a28,28,0,1,0-26.6,12L47,194.63A16,16,0,0,0,62.78,208H193.22A16,16,0,0,0,209,194.63l14.47-86.85A28,28,0,0,0,248,80Z" fill={color}/>}
      {weight !== 'fill' && <>
        <path d="M53.27,197.13,40,128,96,160l32-72,32,72,56-32-13.27,69.13A8,8,0,0,1,195,204H61A8,8,0,0,1,53.27,197.13Z" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <circle cx="40" cy="108" r="20" stroke={color} strokeWidth="16" fill="none"/>
        <circle cx="128" cy="68" r="20" stroke={color} strokeWidth="16" fill="none"/>
        <circle cx="216" cy="108" r="20" stroke={color} strokeWidth="16" fill="none"/>
      </>}
    </svg>
  ),
  
  BookOpen: ({ size = 24, color = 'currentColor', weight = 'regular' }) => (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none">
      {weight === 'duotone' && <>
        <path d="M128,88a32,32,0,0,0-32-32H40V192H96a32,32,0,0,1,32,32Z" fill={color} opacity="0.2"/>
        <path d="M128,88a32,32,0,0,1,32-32h56V192H160a32,32,0,0,0-32,32Z" fill={color} opacity="0.2"/>
      </>}
      <path d="M128,88a32,32,0,0,0-32-32H40V192H96a32,32,0,0,1,32,32" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <path d="M128,88a32,32,0,0,1,32-32h56V192H160a32,32,0,0,0-32,32" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  ),
  
  Flask: ({ size = 24, color = 'currentColor', weight = 'regular' }) => (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none">
      {weight === 'duotone' && <path d="M160,24V104l58.78,98A16,16,0,0,1,205.06,224H50.94a16,16,0,0,1-13.72-22L96,104V24Z" fill={color} opacity="0.2"/>}
      <line x1="88" y1="24" x2="168" y2="24" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M160,24V104l58.78,98A16,16,0,0,1,205.06,224H50.94a16,16,0,0,1-13.72-22L96,104V24" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  ),
};

// =====================================================
// CONFIGURATION
// =====================================================

const GATING_RULES = {
  'Everyday Items': { freePerTopicPerAge: 8 },
  'Skills': { freePerTopicPerAge: 8 },
  'Fundamentals': { freePerTopicPerAge: 8 },
  'Life Skills': { freePerTopicPerAge: 2 },
  'Toys': { freePerTopicPerAge: 2 },
  'Making Things': { freePerTopicPerAge: 2 },
  'Seasonal': { freePerTopicPerAge: 4 },
  'Conversations': { freePerTopicPerAge: 8 },
  'Verbal Games': { freePerTopicPerAge: 8 },
  'Travel Pack': { freePerTopicPerAge: 0 },
};

const FILTER_OPTIONS = {
  time: [
    { label: 'Any time', value: 'any', icon: 'Timer' },
    { label: '5 min', value: '5', icon: 'Lightning' },
    { label: '10 min', value: '10', icon: 'Timer' },
    { label: '15 min', value: '15', icon: 'Timer' },
    { label: '20+ min', value: '20+', icon: 'Clock' },
  ],
  mess: [
    { label: 'Any mess', value: 'any', icon: 'Palette' },
    { label: 'Clean', value: 'clean', icon: 'Sparkle' },
    { label: 'Low mess', value: 'low', icon: 'Broom' },
    { label: 'Messy', value: 'messy', icon: 'Palette' },
  ],
  supervision: [
    { label: 'Any level', value: 'any', icon: 'Eye' },
    { label: 'Independent', value: 'independent', icon: 'Target' },
    { label: 'Guided', value: 'guided', icon: 'Eye' },
    { label: 'Hands-on', value: 'hands-on', icon: 'Handshake' },
  ],
};

const DISCOVERY_SECTIONS = [
  { 
    id: 'everyday', 
    name: 'Everyday Items', 
    icon: 'Package', 
    premium: false,
    filterType: 'material',
    items: [
      { name: 'Paper', keyword: 'Paper', count: 278, image: 'https://images.unsplash.com/photo-1517697471339-4aa32003c11a?w=300&h=200&fit=crop' },
      { name: 'Water', keyword: 'Water', count: 178, image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=300&h=200&fit=crop' },
      { name: 'Cups', keyword: 'Cups', count: 86, image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=300&h=200&fit=crop' },
      { name: 'Boxes', keyword: 'Boxes', count: 84, image: 'https://images.unsplash.com/photo-1607166452427-7e4477079cb9?w=300&h=200&fit=crop' },
      { name: 'Blankets', keyword: 'Blankets', count: 93, image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&h=200&fit=crop' },
      { name: 'Books', keyword: 'Books', count: 104, image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=200&fit=crop' },
      { name: 'Tape', keyword: 'Tape', count: 59, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop' },
      { name: 'Cardboard', keyword: 'Cardboard', count: 38, image: 'https://images.unsplash.com/photo-1530982011887-3cc11cc85693?w=300&h=200&fit=crop' },
      { name: 'Spoons', keyword: 'Spoons', count: 66, image: 'https://images.unsplash.com/photo-1592914610354-fd354ea45e48?w=300&h=200&fit=crop' },
    ]
  },
  { 
    id: 'skills', 
    name: 'Skills', 
    icon: 'Brain', 
    premium: false,
    filterType: 'topic',
    items: [
      { name: 'Movement', keyword: 'Gross Motor', count: 200, image: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=300&h=200&fit=crop' },
      { name: 'Hand Skills', keyword: 'Fine Motor', count: 200, image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=300&h=200&fit=crop' },
      { name: 'Talking & Words', keyword: 'Language & Literacy', count: 150, image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=300&h=200&fit=crop' },
      { name: 'Numbers & Patterns', keyword: 'Math & Logic', count: 100, image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=300&h=200&fit=crop' },
      { name: 'Music & Sounds', keyword: 'Music & Rhythm', count: 100, image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=200&fit=crop' },
      { name: 'Science Fun', keyword: 'Science & Physics', count: 90, image: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=300&h=200&fit=crop' },
      { name: 'Senses & Discovery', keyword: 'Sensory Exploration', count: 140, image: 'https://images.unsplash.com/photo-1560969184-10fe8719e047?w=300&h=200&fit=crop' },
      { name: 'Feelings & Calm', keyword: 'Social & Emotional', count: 80, image: 'https://images.unsplash.com/photo-1491013516836-7db643ee125a?w=300&h=200&fit=crop' },
    ]
  },
  { 
    id: 'fundamentals', 
    name: 'Fundamentals', 
    icon: 'Target', 
    premium: false,
    filterType: 'discover',
    items: [
      { name: 'Colors', keyword: 'color', count: 48, image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=300&h=200&fit=crop' },
      { name: 'Numbers', keyword: 'number', count: 56, image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=300&h=200&fit=crop' },
      { name: 'Letters', keyword: 'letter', count: 62, image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=300&h=200&fit=crop' },
      { name: 'Shapes', keyword: 'shape', count: 41, image: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=300&h=200&fit=crop' },
    ]
  },
  { 
    id: 'lifeskills', 
    name: 'Life Skills', 
    icon: 'Heart', 
    premium: true,
    filterType: 'pack',
    items: [
      { name: 'Kindness', keyword: 'Kindness Pack', count: 30, image: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=300&h=200&fit=crop' },
      { name: 'Manners', keyword: 'Manners Pack', count: 28, image: 'https://images.unsplash.com/photo-1476703993599-0035a21b17a9?w=300&h=200&fit=crop' },
      { name: 'Sharing', keyword: 'Sharing & Turns Pack', count: 25, image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=300&h=200&fit=crop' },
      { name: 'Helping', keyword: 'Little Helper Pack', count: 32, image: 'https://images.unsplash.com/photo-1527515545081-5db817172677?w=300&h=200&fit=crop' },
      { name: 'Gratitude', keyword: 'Gratitude Pack', count: 24, image: 'https://images.unsplash.com/photo-1506784365847-bbad939e9335?w=300&h=200&fit=crop' },
    ]
  },
  { 
    id: 'toys', 
    name: 'Toys', 
    icon: 'TeddyBear', 
    premium: true,
    filterType: 'material',
    items: [
      { name: 'Stuffed Animals', keyword: 'Stuffed Animals', count: 57, image: 'https://images.unsplash.com/photo-1558637845-c8b7ead71a3e?w=300&h=200&fit=crop' },
      { name: 'Toy Cars', keyword: 'Toy Cars', count: 127, image: 'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=300&h=200&fit=crop' },
      { name: 'Blocks', keyword: 'Blocks', count: 59, image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=300&h=200&fit=crop' },
      { name: 'Balls', keyword: 'Balls', count: 114, image: 'https://images.unsplash.com/photo-1519638399535-1b036603ac77?w=300&h=200&fit=crop' },
      { name: 'Playdough', keyword: 'Playdough', count: 17, image: 'https://images.unsplash.com/photo-1596309631022-cbcb7a8a43e5?w=300&h=200&fit=crop' },
      { name: 'Balloons', keyword: 'Balloons', count: 17, image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=300&h=200&fit=crop' },
      { name: 'Crayons', keyword: 'Crayons', count: 89, image: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=300&h=200&fit=crop' },
    ]
  },
  { 
    id: 'making', 
    name: 'Making Things', 
    icon: 'Palette', 
    premium: true,
    filterType: 'section',
    items: [
      { name: 'Paper Crafts', keyword: 'Crafts (Premium)', count: 78, image: 'https://images.unsplash.com/photo-1560421683-6856ea585c78?w=300&h=200&fit=crop' },
      { name: 'Painting', keyword: 'Crafts (Premium)', count: 85, image: 'https://images.unsplash.com/photo-1596309631022-cbcb7a8a43e5?w=300&h=200&fit=crop' },
      { name: 'DIY Toys', keyword: 'DIY Toy Lab', count: 60, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop' },
      { name: 'Sensory Bins', keyword: 'Sensory Scientist', count: 50, image: 'https://images.unsplash.com/photo-1560969184-10fe8719e047?w=300&h=200&fit=crop' },
    ]
  },
  { 
    id: 'seasonal', 
    name: 'Seasonal', 
    icon: 'Leaf', 
    premium: false,
    partialPremium: true,
    filterType: 'season',
    items: [
      { name: 'Winter', keyword: 'Winter', count: 45, image: 'https://images.unsplash.com/photo-1457269449834-928af64c684d?w=300&h=200&fit=crop' },
      { name: 'Spring', keyword: 'Spring', count: 52, image: 'https://images.unsplash.com/photo-1462275646964-a0e3571f4f83?w=300&h=200&fit=crop' },
      { name: 'Summer', keyword: 'Summer', count: 67, image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=300&h=200&fit=crop' },
      { name: 'Autumn', keyword: 'Autumn', count: 38, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop' },
    ]
  },
  { 
    id: 'conversations', 
    name: 'Conversations', 
    icon: 'ChatCircle', 
    premium: false,
    filterType: 'discover',
    items: [
      { name: 'Would You Rather', keyword: 'would you rather', count: 50, image: 'https://images.unsplash.com/photo-1476703993599-0035a21b17a9?w=300&h=200&fit=crop' },
      { name: 'Feelings Talk', keyword: 'feelings', count: 40, image: 'https://images.unsplash.com/photo-1491013516836-7db643ee125a?w=300&h=200&fit=crop' },
      { name: 'Story Starters', keyword: 'story', count: 45, image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=200&fit=crop' },
    ]
  },
  { 
    id: 'verbal', 
    name: 'Verbal Games', 
    icon: 'Microphone', 
    premium: false,
    filterType: 'discover',
    items: [
      { name: 'Rhyming', keyword: 'rhyme', count: 30, image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=300&h=200&fit=crop' },
      { name: 'I Spy', keyword: 'i spy', count: 25, image: 'https://images.unsplash.com/photo-1494253109108-2e30c049369b?w=300&h=200&fit=crop' },
      { name: 'Word Games', keyword: 'word', count: 40, image: 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=300&h=200&fit=crop' },
    ]
  },
  { 
    id: 'travel', 
    name: 'Travel Pack', 
    icon: 'Airplane', 
    premium: true,
    comingSoon: true,
    items: []
  },
];

// =====================================================
// UI COMPONENTS
// =====================================================

const FilterPill = ({ label, iconName, active, onClick }) => {
  const IconComponent = Icons[iconName];
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap"
      style={{
        backgroundColor: active ? COLORS.purple : 'white',
        color: active ? 'white' : COLORS.text,
        border: `1.5px solid ${active ? COLORS.purple : '#E5E5E5'}`,
      }}
    >
      {IconComponent && <IconComponent size={16} color={active ? 'white' : COLORS.text} weight="duotone" />}
      <span>{label}</span>
      <Icons.CaretDown size={12} color={active ? 'white' : COLORS.text} />
    </button>
  );
};

const ShuffleButton = ({ shufflesRemaining, isPremium, onClick }) => {
  const isDisabled = !isPremium && shufflesRemaining <= 0;
  return (
    <button
      onClick={onClick}
      disabled={isDisabled}
      className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-base transition-all"
      style={{
        backgroundColor: isDisabled ? '#E5E5E5' : COLORS.gold,
        color: isDisabled ? '#999' : COLORS.purple,
        opacity: isDisabled ? 0.7 : 1,
      }}
    >
      <Icons.Sparkle size={20} color={isDisabled ? '#999' : COLORS.purple} weight="fill" />
      <span>Surprise Me!</span>
      {!isPremium && (
        <span 
          className="ml-1 px-2 py-0.5 rounded-full text-xs font-bold"
          style={{ backgroundColor: 'rgba(122, 62, 157, 0.15)', color: COLORS.purple }}
        >
          {shufflesRemaining}/3
        </span>
      )}
    </button>
  );
};

const SectionHeader = ({ iconName, name, premium, partialPremium, comingSoon, onSeeAll }) => {
  const IconComponent = Icons[iconName];
  return (
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center gap-2">
        {IconComponent && (
          <div 
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: premium ? `${COLORS.gold}20` : `${COLORS.purple}15` }}
          >
            <IconComponent size={18} color={premium ? COLORS.gold : COLORS.purple} weight="duotone" />
          </div>
        )}
        <h3 className="font-bold text-base" style={{ color: COLORS.text }}>{name}</h3>
        {premium && !comingSoon && (
          <span 
            className="px-2 py-0.5 rounded-full text-xs font-medium flex items-center gap-1"
            style={{ backgroundColor: `${COLORS.gold}20`, color: COLORS.gold }}
          >
            <Icons.Crown size={10} color={COLORS.gold} weight="fill" />
            Premium
          </span>
        )}
        {partialPremium && (
          <span 
            className="px-2 py-0.5 rounded-full text-xs font-medium"
            style={{ backgroundColor: `${COLORS.purple}15`, color: COLORS.purple }}
          >
            4 free
          </span>
        )}
        {comingSoon && (
          <span 
            className="px-2 py-0.5 rounded-full text-xs font-medium"
            style={{ backgroundColor: '#E5E5E5', color: COLORS.text }}
          >
            Coming Soon
          </span>
        )}
      </div>
      {!comingSoon && (
        <button onClick={onSeeAll} className="flex items-center gap-1 text-sm font-medium" style={{ color: COLORS.purple }}>
          See all <Icons.CaretRight size={14} color={COLORS.purple} />
        </button>
      )}
    </div>
  );
};

const CategoryCard = ({ name, count, image, isLocked, onClick }) => (
  <button
    onClick={onClick}
    className="flex-shrink-0 w-28 rounded-xl overflow-hidden bg-white shadow-sm relative transition-transform active:scale-95"
    style={{ border: '1px solid #F0F0F0' }}
  >
    <div className="h-20 relative overflow-hidden">
      {image ? (
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover"
          style={{ filter: isLocked ? 'blur(3px) grayscale(50%)' : 'none' }}
        />
      ) : (
        <div 
          className="w-full h-full flex items-center justify-center"
          style={{ backgroundColor: isLocked ? '#F5F5F5' : `${COLORS.purple}08` }}
        >
          <span className="text-2xl font-bold" style={{ color: COLORS.purple }}>{count}</span>
        </div>
      )}
      {isLocked && (
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
          <Icons.Lock size={24} color="white" weight="duotone" />
        </div>
      )}
    </div>
    <div className="p-2">
      <p className="text-xs font-medium text-center truncate" style={{ color: isLocked ? '#999' : COLORS.text }}>
        {name}
      </p>
      {!isLocked && (
        <p className="text-xs text-center" style={{ color: COLORS.purple, opacity: 0.7 }}>
          {count} ideas
        </p>
      )}
    </div>
  </button>
);

const FilterDropdown = ({ title, options, selected, onSelect, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-end justify-center" onClick={onClose}>
    <div className="absolute inset-0 bg-black/40" />
    <div 
      className="relative w-full max-w-lg bg-white rounded-t-3xl p-6 pb-8"
      onClick={e => e.stopPropagation()}
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold" style={{ color: COLORS.text }}>{title}</h3>
        <button onClick={onClose} className="p-2 rounded-full" style={{ backgroundColor: '#F5F5F5' }}>
          <Icons.X size={20} color={COLORS.text} />
        </button>
      </div>
      <div className="space-y-2">
        {options.map(opt => {
          const IconComponent = Icons[opt.icon];
          const isSelected = selected === opt.value;
          return (
            <button
              key={opt.value}
              onClick={() => { onSelect(opt.value); onClose(); }}
              className="w-full flex items-center gap-3 p-4 rounded-xl transition-all"
              style={{
                backgroundColor: isSelected ? `${COLORS.purple}10` : '#F8F8F8',
                border: `2px solid ${isSelected ? COLORS.purple : 'transparent'}`,
              }}
            >
              {IconComponent && <IconComponent size={20} color={isSelected ? COLORS.purple : COLORS.text} weight="duotone" />}
              <span className="flex-1 text-left font-medium" style={{ color: COLORS.text }}>{opt.label}</span>
              {isSelected && <Icons.Check size={20} color={COLORS.purple} />}
            </button>
          );
        })}
      </div>
    </div>
  </div>
);

const ShuffleResultModal = ({ activity, onClose, onStart, onReshuffle, shufflesRemaining, isPremium }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-6" onClick={onClose}>
    <div className="absolute inset-0 bg-black/50" />
    <div 
      className="relative w-full max-w-sm bg-white rounded-3xl p-6 text-center"
      onClick={e => e.stopPropagation()}
    >
      <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-full" style={{ backgroundColor: '#F5F5F5' }}>
        <Icons.X size={20} color={COLORS.text} />
      </button>
      
      <div className="mb-4">
        <Icons.Sparkle size={32} color={COLORS.gold} weight="fill" />
      </div>
      
      <h3 className="text-xl font-bold mb-2" style={{ color: COLORS.purple }}>Your Perfect Match!</h3>
      
      <div className="bg-gray-100 rounded-2xl p-4 mb-4">
        <h4 className="font-bold text-lg mb-1" style={{ color: COLORS.text }}>{activity?.title || 'Activity'}</h4>
        <p className="text-sm" style={{ color: COLORS.text, opacity: 0.7 }}>
          {activity?.topic} {activity?.duration && `• ${activity.duration}`}
        </p>
      </div>
      
      <button
        onClick={onStart}
        className="w-full py-4 rounded-2xl font-bold text-base mb-3"
        style={{ backgroundColor: COLORS.purple, color: 'white' }}
      >
        Let's Do This!
      </button>
      
      <button
        onClick={onReshuffle}
        disabled={!isPremium && shufflesRemaining <= 0}
        className="w-full py-3 rounded-full font-medium text-sm flex items-center justify-center gap-2"
        style={{ 
          backgroundColor: '#F5F5F5', 
          color: (!isPremium && shufflesRemaining <= 0) ? '#999' : COLORS.text,
          opacity: (!isPremium && shufflesRemaining <= 0) ? 0.6 : 1,
        }}
      >
        <Icons.Sparkle size={16} color={COLORS.gold} weight="fill" />
        Shuffle Again {!isPremium && `(${shufflesRemaining}/3)`}
      </button>
    </div>
  </div>
);

const PaywallModal = ({ trigger, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-6" onClick={onClose}>
    <div className="absolute inset-0 bg-black/50" />
    <div 
      className="relative w-full max-w-sm bg-white rounded-3xl p-6 text-center"
      onClick={e => e.stopPropagation()}
    >
      <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-full" style={{ backgroundColor: '#F5F5F5' }}>
        <Icons.X size={20} color={COLORS.text} />
      </button>
      
      <div className="mb-4">
        <Icons.Crown size={40} color={COLORS.gold} weight="fill" />
      </div>
      
      <h3 className="text-xl font-bold mb-2" style={{ color: COLORS.purple }}>
        {trigger === 'shuffle' ? 'Need More Magic?' : 'Unlock Premium'}
      </h3>
      
      <p className="text-sm mb-6" style={{ color: COLORS.text, opacity: 0.7 }}>
        {trigger === 'shuffle' 
          ? "You've used your 3 free shuffles today. Upgrade for unlimited magic!"
          : "Upgrade to unlock all 1,900+ activities and premium features."
        }
      </p>
      
      <div className="space-y-2 mb-6">
        {[
          { text: 'All 1,900+ activities', icon: 'BookOpen' },
          { text: 'Premium categories', icon: 'Crown' },
          { text: 'Unlimited Shuffle', icon: 'Sparkle' },
        ].map((item, i) => {
          const IconComponent = Icons[item.icon];
          return (
            <div key={i} className="flex items-center gap-3 p-3 rounded-xl" style={{ backgroundColor: '#F8F8F8' }}>
              {IconComponent && <IconComponent size={18} color={COLORS.purple} weight="duotone" />}
              <span className="text-sm font-medium" style={{ color: COLORS.text }}>{item.text}</span>
            </div>
          );
        })}
      </div>
      
      <button
        onClick={onClose}
        className="w-full py-4 rounded-2xl font-bold text-base"
        style={{ backgroundColor: COLORS.gold, color: COLORS.purple }}
      >
        Upgrade Now
      </button>
    </div>
  </div>
);

// =====================================================
// MAIN COMPONENT
// =====================================================

const DiscoverScreen = ({
  profile = {},
  isPremium = false,
  activitiesData = [],
  allActivities = [],
  onSelectTopic,
  onSelectSeason,
  onSelectActivity,
  onShowPaywall,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [filters, setFilters] = useState({ time: 'any', mess: 'any', supervision: 'any' });
  const [shufflesRemaining, setShufflesRemaining] = useState(3);
  const [shuffleResult, setShuffleResult] = useState(null);
  const [showPaywall, setShowPaywall] = useState(false);
  const [paywallTrigger, setPaywallTrigger] = useState(null);

  const searchableActivities = allActivities.length > 0 ? allActivities : activitiesData;

  const searchResults = searchQuery.trim() 
    ? searchableActivities.filter(a => 
        a.age_band === profile?.ageBand && (
          a.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          a.topic?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          a.skills?.some?.(s => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
          a.household_items?.some?.(h => h.toLowerCase().includes(searchQuery.toLowerCase()))
        )
      ).slice(0, 20)
    : [];

  const handleShuffle = () => {
    if (!isPremium && shufflesRemaining <= 0) {
      setPaywallTrigger('shuffle');
      setShowPaywall(true);
      return;
    }

    const available = searchableActivities.filter(a => a.age_band === profile?.ageBand);
    if (available.length === 0) return;

    const result = available[Math.floor(Math.random() * available.length)];
    setShuffleResult(result);
    if (!isPremium) setShufflesRemaining(prev => prev - 1);
  };

  const handleCategoryClick = (section, item, index) => {
    const rule = GATING_RULES[section.name] || { freePerTopicPerAge: 2 };
    const isLocked = section.premium && !isPremium && index >= rule.freePerTopicPerAge;

    if (isLocked) {
      setPaywallTrigger('activity');
      setShowPaywall(true);
      return;
    }

    // Special handling for seasonal items
    if (section.filterType === 'season') {
      if (onSelectSeason) {
        onSelectSeason(item.keyword);
      }
      return;
    }

    if (onSelectTopic) {
      // Generate correct format based on filterType
      let topicString;
      
      switch (section.filterType) {
        case 'material':
          // Format: material:Paper
          topicString = `material:${item.keyword}`;
          break;
        case 'topic':
          // Direct topic name: Fine Motor, Gross Motor, etc.
          topicString = item.keyword;
          break;
        case 'discover':
          // Format: discover:fundamentals:color
          topicString = `discover:${section.id}:${item.keyword}`;
          break;
        case 'pack':
          // Direct pack name: Kindness Pack, etc.
          topicString = item.keyword;
          break;
        case 'section':
          // Direct section name: DIY Toy Lab, Crafts (Premium), etc.
          topicString = item.keyword;
          break;
        default:
          topicString = item.keyword;
      }
      
      onSelectTopic(topicString);
    }
  };

  const handleSelectFilter = (type, value) => {
    setFilters(prev => ({ ...prev, [type]: value }));
  };

  const getFilterLabel = (type) => {
    const option = FILTER_OPTIONS[type]?.find(o => o.value === filters[type]);
    return option?.label?.replace(' or less', '').replace('Any ', '') || type;
  };

  const hasActiveFilters = filters.time !== 'any' || filters.mess !== 'any' || filters.supervision !== 'any';

  return (
    <div className="min-h-screen pb-24" style={{ backgroundColor: COLORS.cream }}>
      <div className="p-6 pb-0">
        <h1 className="text-2xl font-black mb-1" style={{ color: COLORS.purple }}>Discover</h1>
        <p className="text-sm mb-4" style={{ color: COLORS.text, opacity: 0.7 }}>
          Find the perfect activity for {profile?.childName || 'your little one'}
        </p>

        <div className="relative mb-4">
          <div style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)' }}>
            <Icons.MagnifyingGlass size={20} color={COLORS.text} />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search activities, materials, skills..."
            className="w-full pl-12 pr-10 py-3 rounded-xl border-2 focus:outline-none text-base"
            style={{ 
              borderColor: searchQuery ? COLORS.purple : '#E5E5E5', 
              backgroundColor: 'white',
              color: COLORS.text,
            }}
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')} 
              className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1"
            >
              <Icons.X size={18} color={COLORS.text} />
            </button>
          )}
        </div>

        <div className="flex gap-2 overflow-x-auto pb-4 -mx-6 px-6" style={{ scrollbarWidth: 'none' }}>
          <FilterPill
            label={getFilterLabel('time')}
            iconName="Timer"
            active={filters.time !== 'any'}
            onClick={() => setActiveDropdown('time')}
          />
          <FilterPill
            label={getFilterLabel('mess')}
            iconName="Broom"
            active={filters.mess !== 'any'}
            onClick={() => setActiveDropdown('mess')}
          />
          <FilterPill
            label={getFilterLabel('supervision')}
            iconName="Eye"
            active={filters.supervision !== 'any'}
            onClick={() => setActiveDropdown('supervision')}
          />
          {hasActiveFilters && (
            <button
              onClick={() => setFilters({ time: 'any', mess: 'any', supervision: 'any' })}
              className="px-3 py-2 rounded-full text-sm font-medium"
              style={{ backgroundColor: `${COLORS.coral}15`, color: COLORS.coral }}
            >
              Clear
            </button>
          )}
        </div>
      </div>

      <div className="px-6">
        {searchQuery.trim() ? (
          <div className="mb-6">
            <p className="text-sm font-medium mb-3" style={{ color: COLORS.text }}>
              {searchResults.length} results for "{searchQuery}"
            </p>
            {searchResults.length === 0 ? (
              <div className="text-center py-8">
                <div style={{ margin: '0 auto 12px', opacity: 0.3 }}>
                  <Icons.MagnifyingGlass size={32} color={COLORS.text} />
                </div>
                <p style={{ color: COLORS.text, opacity: 0.6 }}>No activities found</p>
              </div>
            ) : (
              searchResults.map(activity => (
                <button
                  key={activity.id}
                  onClick={() => onSelectActivity && onSelectActivity(activity)}
                  className="w-full bg-white rounded-xl p-4 mb-2 text-left border"
                  style={{ borderColor: '#F0F0F0' }}
                >
                  <p className="font-bold" style={{ color: COLORS.text }}>{activity.title}</p>
                  <p className="text-sm" style={{ color: COLORS.text, opacity: 0.6 }}>
                    {activity.topic} {activity.duration && `• ${activity.duration}`}
                  </p>
                </button>
              ))
            )}
          </div>
        ) : (
          <>
            {/* Mooshie Labs Hero Banner */}
            <button
              onClick={() => onSelectTopic && onSelectTopic('MooshieLabs')}
              className="w-full mb-6 rounded-2xl overflow-hidden relative"
              style={{ height: 160 }}
            >
              <img 
                src="https://i.postimg.cc/51mG4MQM/mooshielabshero.png"
                alt="Mooshie Labs"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-purple-900/60 to-transparent flex items-center">
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-1">
                    <Icons.Flask size={20} color="white" weight="duotone" />
                    <span className="text-white/80 text-xs font-medium uppercase tracking-wider">Premium</span>
                  </div>
                  <h3 className="text-white text-xl font-black mb-1">Mooshie Labs</h3>
                  <p className="text-white/80 text-sm">200+ parent-submitted ideas</p>
                </div>
              </div>
            </button>

            {/* Shuffle Button */}
            <div className="mb-6">
              <ShuffleButton
                shufflesRemaining={shufflesRemaining}
                isPremium={isPremium}
                onClick={handleShuffle}
              />
            </div>

            {DISCOVERY_SECTIONS.map((section) => (
              <div key={section.id} className="mb-6">
                <SectionHeader
                  iconName={section.icon}
                  name={section.name}
                  premium={section.premium}
                  partialPremium={section.partialPremium}
                  comingSoon={section.comingSoon}
                  onSeeAll={() => onSelectTopic && onSelectTopic(`section:${section.id}`)}
                />
                {!section.comingSoon && (
                  <div className="flex gap-3 overflow-x-auto pb-2 -mx-6 px-6" style={{ scrollbarWidth: 'none' }}>
                    {section.items.map((item, i) => {
                      const rule = GATING_RULES[section.name] || { freePerTopicPerAge: 2 };
                      const isLocked = section.premium && !isPremium && i >= rule.freePerTopicPerAge;
                      
                      return (
                        <CategoryCard
                          key={item.name}
                          name={item.name}
                          count={item.count}
                          image={item.image}
                          isLocked={isLocked}
                          onClick={() => handleCategoryClick(section, item, i)}
                        />
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </>
        )}
      </div>

      {activeDropdown === 'time' && (
        <FilterDropdown
          title="How much time do you have?"
          options={FILTER_OPTIONS.time}
          selected={filters.time}
          onSelect={(v) => handleSelectFilter('time', v)}
          onClose={() => setActiveDropdown(null)}
        />
      )}
      {activeDropdown === 'mess' && (
        <FilterDropdown
          title="Mess level preference"
          options={FILTER_OPTIONS.mess}
          selected={filters.mess}
          onSelect={(v) => handleSelectFilter('mess', v)}
          onClose={() => setActiveDropdown(null)}
        />
      )}
      {activeDropdown === 'supervision' && (
        <FilterDropdown
          title="How involved do you want to be?"
          options={FILTER_OPTIONS.supervision}
          selected={filters.supervision}
          onSelect={(v) => handleSelectFilter('supervision', v)}
          onClose={() => setActiveDropdown(null)}
        />
      )}
      
      {showPaywall && (
        <PaywallModal
          trigger={paywallTrigger}
          onClose={() => setShowPaywall(false)}
        />
      )}
      
      {shuffleResult && (
        <ShuffleResultModal
          activity={shuffleResult}
          shufflesRemaining={shufflesRemaining}
          isPremium={isPremium}
          onClose={() => setShuffleResult(null)}
          onStart={() => {
            if (onSelectActivity) onSelectActivity(shuffleResult);
            setShuffleResult(null);
          }}
          onReshuffle={handleShuffle}
        />
      )}

      <style>{`
        div::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
};

export default DiscoverScreen;
