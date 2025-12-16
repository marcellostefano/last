// ============================================
// CIVIC GUARDIAN - Complete React Application
// Version: 1.0.0
// Design System: Neeeda v4.0
// All 12 Screens Included
// ============================================

import React, { useState, useEffect, useRef, createContext, useContext, useReducer } from 'react';

// ============================================
// BRAND COLORS & GRADIENTS
// ============================================

const brandColors = {
  orange: '#F99B35',
  pink: '#FC67B2',
  blue: '#8B97EA',
  purple: '#A78BDC',
  success: '#22C55E',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',
};

const gradients = {
  primary: 'linear-gradient(90deg, #F99B35, #FC67B2, #8B97EA)',
  premium: 'linear-gradient(135deg, rgba(167, 139, 220, 0.15), rgba(252, 103, 178, 0.15))',
};

// ============================================
// CONTEXT & STATE MANAGEMENT
// ============================================

const AppContext = createContext();
export const useApp = () => useContext(AppContext);

const initialState = {
  theme: 'dark',
  screen: 'splash',
  user: null,
  isAuthenticated: false,
  testAnswers: {},
  testResults: null,
  selectedPolitician: null,
  notifications: 3,
  savedResults: [],
  isWatcher: false
};

const appReducer = (state, action) => {
  switch (action.type) {
    case 'SET_SCREEN': return { ...state, screen: action.payload };
    case 'TOGGLE_THEME':
      const newTheme = state.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      return { ...state, theme: newTheme };
    case 'LOGIN': return { ...state, user: action.payload, isAuthenticated: true };
    case 'LOGOUT': return { ...state, user: null, isAuthenticated: false, testResults: null, isWatcher: false };
    case 'SET_TEST_RESULTS': return { ...state, testResults: action.payload };
    case 'SELECT_POLITICIAN': return { ...state, selectedPolitician: action.payload };
    case 'SAVE_RESULTS': return { ...state, savedResults: [...state.savedResults, action.payload] };
    case 'SET_WATCHER': return { ...state, isWatcher: action.payload };
    default: return state;
  }
};

// ============================================
// ICONS
// ============================================

export const Icons = {
  Shield: ({ size = 24, color = "currentColor", filled = false, gradient = false }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={filled || gradient ? "url(#shieldIconGrad)" : "none"} stroke={!filled && !gradient ? color : "none"} strokeWidth="2">
      <defs><linearGradient id="shieldIconGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#F99B35" /><stop offset="50%" stopColor="#FC67B2" /><stop offset="100%" stopColor="#8B97EA" /></linearGradient></defs>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
  ),
  Bell: ({ size = 24, color = "currentColor", badge = 0 }) => (
    <div style={{ position: 'relative' }}>
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
      {badge > 0 && <div style={{ position: 'absolute', top: -2, right: -2, width: 16, height: 16, borderRadius: '50%', background: '#EF4444', border: '2px solid var(--bg-primary)', fontSize: 9, fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{badge}</div>}
    </div>
  ),
  Sun: ({ size = 14, color = "#F99B35" }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>),
  Moon: ({ size = 14, color = "#171717" }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>),
  ArrowRight: ({ size = 20, color = "currentColor" }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>),
  ArrowLeft: ({ size = 20, color = "currentColor" }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>),
  X: ({ size = 20, color = "currentColor" }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>),
  Check: ({ size = 20, color = "currentColor" }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>),
  Home: ({ size = 24, color = "currentColor", active = false }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill={active ? "url(#navGrad)" : "none"} stroke={!active ? color : "none"} strokeWidth="2"><defs><linearGradient id="navGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#F99B35"/><stop offset="50%" stopColor="#FC67B2"/><stop offset="100%" stopColor="#8B97EA"/></linearGradient></defs><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>),
  Clipboard: ({ size = 24, color = "currentColor", active = false }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill={active ? "url(#navGrad)" : "none"} stroke={!active ? color : "none"} strokeWidth="2"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></svg>),
  Users: ({ size = 24, color = "currentColor", active = false }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill={active ? "url(#navGrad)" : "none"} stroke={!active ? color : "none"} strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>),
  Eye: ({ size = 24, color = "currentColor", active = false }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill={active ? "url(#navGrad)" : "none"} stroke={!active ? color : "none"} strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>),
  User: ({ size = 24, color = "currentColor", active = false }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill={active ? "url(#navGrad)" : "none"} stroke={!active ? color : "none"} strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>),
  Mail: ({ size = 20, color = "currentColor" }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>),
  Lock: ({ size = 20, color = "currentColor" }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>),
  EyeOff: ({ size = 20, color = "currentColor" }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>),
  EyeOn: ({ size = 20, color = "currentColor" }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>),
  Heart: ({ size = 24, color = "currentColor" }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>),
  ExternalLink: ({ size = 14, color = "currentColor" }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>),
  ChevronRight: ({ size = 20, color = "currentColor" }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>),
  Loader: ({ size = 24, color = "currentColor" }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" style={{ animation: 'spin 1s linear infinite' }}><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/></svg>),
  LogOut: ({ size = 24, color = "currentColor" }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>),
  Share: ({ size = 20, color = "currentColor" }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>),
  Leaf: ({ size = 24, color = "#22C55E" }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>),
  Briefcase: ({ size = 24, color = "#F99B35" }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>),
  HeartPulse: ({ size = 24, color = "#FC67B2" }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/></svg>),
  Coins: ({ size = 24, color = "#F59E0B" }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/></svg>),
  ShieldAlert: ({ size = 24, color = "#8B97EA" }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>),
  Globe: ({ size = 24, color = "#A78BDC" }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>),
};

// ============================================
// SVG ILLUSTRATIONS
// ============================================

export const AnxietyIllustration = ({ isActive }) => (
  <svg width="260" height="260" viewBox="0 0 280 280" fill="none" style={{ animation: isActive ? 'scaleIn 0.8s ease-out' : 'none' }}>
    <defs>
      <linearGradient id="personGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#F99B35" /><stop offset="100%" stopColor="#FC67B2" /></linearGradient>
      <linearGradient id="chaosGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#F99B35" stopOpacity="0.6" /><stop offset="50%" stopColor="#FC67B2" stopOpacity="0.4" /><stop offset="100%" stopColor="#8B97EA" stopOpacity="0.6" /></linearGradient>
      <filter id="glow"><feGaussianBlur stdDeviation="3" result="coloredBlur"/><feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <g style={{ animation: isActive ? 'rotate 20s linear infinite' : 'none', transformOrigin: '140px 140px' }}>
      <circle cx="140" cy="140" r="120" stroke="url(#chaosGrad)" strokeWidth="1" fill="none" strokeDasharray="8 12" opacity="0.3" />
      <circle cx="140" cy="140" r="100" stroke="url(#chaosGrad)" strokeWidth="1" fill="none" strokeDasharray="4 8" opacity="0.4" style={{ animation: isActive ? 'rotate 15s linear infinite reverse' : 'none', transformOrigin: '140px 140px' }} />
      <circle cx="140" cy="140" r="80" stroke="url(#chaosGrad)" strokeWidth="1" fill="none" strokeDasharray="6 10" opacity="0.5" />
    </g>
    <g style={{ animation: isActive ? 'float 3s ease-in-out infinite' : 'none' }}>
      <text x="60" y="80" fill="#F99B35" fontSize="24" fontWeight="bold" opacity="0.7" style={{ animation: isActive ? 'particleFloat 4s ease-in-out infinite' : 'none' }}>?</text>
      <text x="200" y="70" fill="#FC67B2" fontSize="20" fontWeight="bold" opacity="0.6" style={{ animation: isActive ? 'particleFloat 5s ease-in-out infinite 0.5s' : 'none' }}>?</text>
      <text x="230" y="130" fill="#8B97EA" fontSize="18" fontWeight="bold" opacity="0.5" style={{ animation: isActive ? 'particleFloat 4.5s ease-in-out infinite 1s' : 'none' }}>!</text>
      <text x="45" y="160" fill="#A78BDC" fontSize="22" fontWeight="bold" opacity="0.6" style={{ animation: isActive ? 'particleFloat 3.5s ease-in-out infinite 0.3s' : 'none' }}>%</text>
      <text x="220" y="200" fill="#F99B35" fontSize="16" fontWeight="bold" opacity="0.5" style={{ animation: isActive ? 'particleFloat 4s ease-in-out infinite 0.8s' : 'none' }}>€</text>
    </g>
    <g filter="url(#glow)">
      <ellipse cx="140" cy="200" rx="35" ry="45" fill="url(#personGrad)" opacity="0.9" />
      <circle cx="140" cy="130" r="35" fill="url(#personGrad)" />
      <g style={{ animation: isActive ? 'shake 2s ease-in-out infinite' : 'none', transformOrigin: '140px 130px' }}>
        <ellipse cx="125" cy="125" rx="6" ry="8" fill="#000" opacity="0.8" />
        <ellipse cx="155" cy="125" rx="6" ry="8" fill="#000" opacity="0.8" />
        <path d="M115 115 L133 120" stroke="#000" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
        <path d="M165 115 L147 120" stroke="#000" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
        <path d="M128 145 Q140 140 152 145" stroke="#000" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.6" />
      </g>
    </g>
    <circle cx="140" cy="140" r="60" stroke="#EF4444" strokeWidth="2" fill="none" opacity="0.3" style={{ animation: isActive ? 'ripple 2s ease-out infinite' : 'none' }} />
    <circle cx="140" cy="140" r="60" stroke="#EF4444" strokeWidth="2" fill="none" opacity="0.3" style={{ animation: isActive ? 'ripple 2s ease-out infinite 0.5s' : 'none' }} />
    <circle cx="140" cy="140" r="60" stroke="#EF4444" strokeWidth="2" fill="none" opacity="0.3" style={{ animation: isActive ? 'ripple 2s ease-out infinite 1s' : 'none' }} />
  </svg>
);

export const ShieldIllustration = ({ isActive }) => (
  <svg width="260" height="260" viewBox="0 0 280 280" fill="none" style={{ animation: isActive ? 'scaleIn 0.8s ease-out' : 'none' }}>
    <defs>
      <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#F99B35" /><stop offset="50%" stopColor="#FC67B2" /><stop offset="100%" stopColor="#8B97EA" /></linearGradient>
      <linearGradient id="glowGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#F99B35" stopOpacity="0.8" /><stop offset="100%" stopColor="#8B97EA" stopOpacity="0.8" /></linearGradient>
      <filter id="shieldGlow"><feGaussianBlur stdDeviation="8" result="coloredBlur"/><feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <g style={{ animation: isActive ? 'rotate 30s linear infinite' : 'none', transformOrigin: '140px 140px' }}>
      {[...Array(12)].map((_, i) => (<line key={i} x1="140" y1="140" x2={140 + Math.cos(i * 30 * Math.PI / 180) * 130} y2={140 + Math.sin(i * 30 * Math.PI / 180) * 130} stroke="url(#glowGrad)" strokeWidth="1" opacity="0.2" />))}
    </g>
    <circle cx="140" cy="145" r="70" fill="url(#shieldGrad)" opacity="0.15" style={{ animation: isActive ? 'pulse 2s ease-in-out infinite' : 'none' }} />
    <g filter="url(#shieldGlow)" style={{ animation: isActive ? 'float 3s ease-in-out infinite' : 'none' }}>
      <path d="M140 50 L200 80 L200 150 C200 190 170 220 140 240 C110 220 80 190 80 150 L80 80 Z" fill="url(#shieldGrad)" style={{ animation: isActive ? 'glow 2s ease-in-out infinite' : 'none' }} />
      <path d="M140 70 L180 92 L180 148 C180 178 158 200 140 215 C122 200 100 178 100 148 L100 92 Z" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
      <path d="M115 140 L132 158 L170 115" stroke="#000" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" strokeDasharray="100" style={{ animation: isActive ? 'dash 0.8s ease-out 0.5s forwards' : 'none', strokeDashoffset: isActive ? 0 : 100 }} />
    </g>
    <g>
      <text x="50" y="100" fill="#EF4444" fontSize="14" fontWeight="bold" opacity="0.5" style={{ animation: isActive ? 'particleFloat 3s ease-in-out infinite reverse' : 'none' }}>FAKE</text>
      <text x="200" y="90" fill="#EF4444" fontSize="12" fontWeight="bold" opacity="0.4" style={{ animation: isActive ? 'particleFloat 4s ease-in-out infinite 0.5s reverse' : 'none' }}>LIES</text>
      <text x="30" y="180" fill="#EF4444" fontSize="10" fontWeight="bold" opacity="0.3" style={{ animation: isActive ? 'particleFloat 3.5s ease-in-out infinite 0.3s reverse' : 'none' }}>SPIN</text>
      <text x="220" y="200" fill="#EF4444" fontSize="11" fontWeight="bold" opacity="0.4" style={{ animation: isActive ? 'particleFloat 4.5s ease-in-out infinite 0.8s reverse' : 'none' }}>NOISE</text>
    </g>
    <circle cx="140" cy="145" r="100" stroke="url(#shieldGrad)" strokeWidth="2" fill="none" opacity="0.3" strokeDasharray="10 5" style={{ animation: isActive ? 'rotate 10s linear infinite' : 'none', transformOrigin: '140px 145px' }} />
  </svg>
);

export const ChoiceIllustration = ({ isActive }) => (
  <svg width="260" height="260" viewBox="0 0 280 280" fill="none" style={{ animation: isActive ? 'scaleIn 0.8s ease-out' : 'none' }}>
    <defs>
      <linearGradient id="pathGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#F99B35" /><stop offset="50%" stopColor="#FC67B2" /><stop offset="100%" stopColor="#8B97EA" /></linearGradient>
      <linearGradient id="lightGrad" x1="0%" y1="100%" x2="0%" y2="0%"><stop offset="0%" stopColor="#F99B35" stopOpacity="0" /><stop offset="100%" stopColor="#F99B35" stopOpacity="0.6" /></linearGradient>
      <filter id="pathGlow"><feGaussianBlur stdDeviation="4" result="coloredBlur"/><feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <g>{[...Array(20)].map((_, i) => (<circle key={i} cx={30 + Math.random() * 220} cy={30 + Math.random() * 100} r={1 + Math.random() * 2} fill="#FFFFFF" opacity={0.3 + Math.random() * 0.4} style={{ animation: isActive ? `pulse ${2 + Math.random() * 2}s ease-in-out infinite ${Math.random()}s` : 'none' }} />))}</g>
    <path d="M100 0 L140 120 L180 0" fill="url(#lightGrad)" opacity="0.4" style={{ animation: isActive ? 'pulse 3s ease-in-out infinite' : 'none' }} />
    <g filter="url(#pathGlow)">
      <path d="M60 280 Q80 220 70 180 Q60 140 40 120" stroke="#747474" strokeWidth="20" strokeLinecap="round" fill="none" opacity="0.3" />
      <path d="M220 280 Q200 220 210 180 Q220 140 240 120" stroke="#747474" strokeWidth="20" strokeLinecap="round" fill="none" opacity="0.3" />
      <path d="M140 280 Q140 220 140 180 Q140 140 140 120" stroke="url(#pathGrad)" strokeWidth="24" strokeLinecap="round" fill="none" style={{ animation: isActive ? 'glow 2s ease-in-out infinite' : 'none' }} />
    </g>
    <g style={{ animation: isActive ? 'float 3s ease-in-out infinite' : 'none' }}>
      <ellipse cx="140" cy="220" rx="20" ry="30" fill="url(#pathGrad)" />
      <circle cx="140" cy="175" r="22" fill="url(#pathGrad)" />
      <circle cx="132" cy="172" r="4" fill="#000" opacity="0.8" />
      <circle cx="148" cy="172" r="4" fill="#000" opacity="0.8" />
      <path d="M133 183 Q140 188 147 183" stroke="#000" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.6" />
    </g>
    <g style={{ animation: isActive ? 'fadeIn 1s ease-out 0.5s both' : 'none' }}>
      <rect x="185" y="130" width="6" height="80" fill="#A78BDC" rx="2" />
      <rect x="175" y="135" width="50" height="18" rx="4" fill="#22C55E" />
      <text x="200" y="148" fill="#000" fontSize="8" fontWeight="bold" textAnchor="middle">VERITÀ</text>
      <rect x="175" y="158" width="50" height="18" rx="4" fill="#F59E0B" />
      <text x="200" y="171" fill="#000" fontSize="8" fontWeight="bold" textAnchor="middle">SCELTA</text>
    </g>
    <g style={{ animation: isActive ? 'rotate 20s linear infinite' : 'none', transformOrigin: '140px 260px' }}>
      <circle cx="140" cy="260" r="15" stroke="url(#pathGrad)" strokeWidth="1" fill="none" opacity="0.5" />
      <path d="M140 248 L143 260 L140 272 L137 260 Z" fill="#F99B35" opacity="0.6" />
      <path d="M128 260 L140 257 L152 260 L140 263 Z" fill="#8B97EA" opacity="0.6" />
    </g>
  </svg>
);

export const CommunityIllustration = ({ isActive }) => (
  <svg width="260" height="260" viewBox="0 0 280 280" fill="none" style={{ animation: isActive ? 'scaleIn 0.8s ease-out' : 'none' }}>
    <defs><linearGradient id="communityGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#F99B35" /><stop offset="50%" stopColor="#FC67B2" /><stop offset="100%" stopColor="#8B97EA" /></linearGradient></defs>
    <g opacity="0.3">
      <line x1="140" y1="100" x2="80" y2="160" stroke="url(#communityGrad)" strokeWidth="2" strokeDasharray="4 4" style={{ animation: isActive ? 'dash 2s linear infinite' : 'none' }} />
      <line x1="140" y1="100" x2="200" y2="160" stroke="url(#communityGrad)" strokeWidth="2" strokeDasharray="4 4" style={{ animation: isActive ? 'dash 2s linear infinite 0.3s' : 'none' }} />
      <line x1="80" y1="160" x2="200" y2="160" stroke="url(#communityGrad)" strokeWidth="2" strokeDasharray="4 4" style={{ animation: isActive ? 'dash 2s linear infinite 0.6s' : 'none' }} />
      <line x1="80" y1="160" x2="60" y2="220" stroke="url(#communityGrad)" strokeWidth="2" strokeDasharray="4 4" style={{ animation: isActive ? 'dash 2s linear infinite 0.9s' : 'none' }} />
      <line x1="200" y1="160" x2="220" y2="220" stroke="url(#communityGrad)" strokeWidth="2" strokeDasharray="4 4" style={{ animation: isActive ? 'dash 2s linear infinite 1.2s' : 'none' }} />
      <line x1="140" y1="100" x2="140" y2="220" stroke="url(#communityGrad)" strokeWidth="2" strokeDasharray="4 4" style={{ animation: isActive ? 'dash 2s linear infinite 1.5s' : 'none' }} />
    </g>
    <g style={{ animation: isActive ? 'float 3s ease-in-out infinite' : 'none' }}>
      <circle cx="140" cy="85" r="25" fill="url(#communityGrad)" />
      <ellipse cx="140" cy="125" rx="18" ry="25" fill="url(#communityGrad)" />
      <path d="M125 55 L140 45 L155 55 L150 65 L140 60 L130 65 Z" fill="#F99B35" style={{ animation: isActive ? 'pulse 2s ease-in-out infinite' : 'none' }} />
    </g>
    <g style={{ animation: isActive ? 'float 3s ease-in-out infinite 0.3s' : 'none' }}><circle cx="80" cy="150" r="20" fill="#FC67B2" opacity="0.8" /><ellipse cx="80" cy="185" rx="14" ry="20" fill="#FC67B2" opacity="0.8" /></g>
    <g style={{ animation: isActive ? 'float 3s ease-in-out infinite 0.6s' : 'none' }}><circle cx="200" cy="150" r="20" fill="#8B97EA" opacity="0.8" /><ellipse cx="200" cy="185" rx="14" ry="20" fill="#8B97EA" opacity="0.8" /></g>
    <g style={{ animation: isActive ? 'float 3s ease-in-out infinite 0.9s' : 'none' }}><circle cx="60" cy="215" r="16" fill="#A78BDC" opacity="0.7" /><ellipse cx="60" cy="242" rx="11" ry="16" fill="#A78BDC" opacity="0.7" /></g>
    <g style={{ animation: isActive ? 'float 3s ease-in-out infinite 1.2s' : 'none' }}><circle cx="220" cy="215" r="16" fill="#F99B35" opacity="0.7" /><ellipse cx="220" cy="242" rx="11" ry="16" fill="#F99B35" opacity="0.7" /></g>
    <g style={{ animation: isActive ? 'float 3s ease-in-out infinite 1.5s' : 'none' }}><circle cx="140" cy="215" r="18" fill="#22C55E" opacity="0.8" /><ellipse cx="140" cy="247" rx="13" ry="18" fill="#22C55E" opacity="0.8" /></g>
    <circle cx="140" cy="165" r="110" stroke="url(#communityGrad)" strokeWidth="2" fill="none" opacity="0.3" strokeDasharray="15 10" style={{ animation: isActive ? 'rotate 30s linear infinite' : 'none', transformOrigin: '140px 165px' }} />
    <path d="M140 165 C140 155 130 145 120 145 C105 145 105 165 105 165 C105 180 140 200 140 200 C140 200 175 180 175 165 C175 165 175 145 160 145 C150 145 140 155 140 165 Z" fill="none" stroke="url(#communityGrad)" strokeWidth="2" opacity="0.4" style={{ animation: isActive ? 'heartbeat 2s ease-in-out infinite' : 'none', transformOrigin: '140px 170px' }} />
  </svg>
);

// ============================================
// UI COMPONENTS
// ============================================

export const StatusBar = () => (
  <div style={{ height: 50, padding: '12px 24px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>9:41</span>
    <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
      <div style={{ width: 18, height: 10, border: '1px solid var(--text-primary)', borderRadius: 3, position: 'relative' }}>
        <div style={{ position: 'absolute', right: -3, top: 2, width: 2, height: 5, background: 'var(--text-primary)', borderRadius: 1 }} />
        <div style={{ width: '70%', height: '100%', background: 'var(--text-primary)', borderRadius: 2 }} />
      </div>
    </div>
  </div>
);

export const HomeIndicator = () => (<div style={{ position: 'absolute', bottom: 8, left: '50%', transform: 'translateX(-50%)', width: 134, height: 5, background: 'var(--text-muted)', borderRadius: 100, opacity: 0.3 }} />);

export const ThemeToggle = ({ theme, onToggle }) => (
  <button onClick={onToggle} style={{ width: 56, height: 28, borderRadius: 9999, border: 'none', cursor: 'pointer', position: 'relative', transition: 'all 0.3s ease', flexShrink: 0, background: theme === 'dark' ? gradients.primary : '#E8E8E8' }}>
    <div style={{ width: 22, height: 22, borderRadius: '50%', background: '#FFFFFF', position: 'absolute', top: 3, left: theme === 'dark' ? 31 : 3, transition: 'left 0.3s ease', boxShadow: '0 2px 4px rgba(0,0,0,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {theme === 'dark' ? <Icons.Moon /> : <Icons.Sun />}
    </div>
  </button>
);

export const PrimaryButton = ({ children, onClick, disabled = false, loading = false, fullWidth = true, style = {} }) => (
  <button onClick={onClick} disabled={disabled || loading} style={{ background: disabled ? 'var(--border-default)' : gradients.primary, backgroundSize: '200% 100%', color: disabled ? 'var(--text-muted)' : '#000000', padding: '18px 32px', borderRadius: 9999, border: 'none', fontWeight: 700, fontSize: 17, cursor: disabled ? 'not-allowed' : 'pointer', boxShadow: disabled ? 'none' : '0 8px 32px rgba(249, 155, 53, 0.35)', width: fullWidth ? '100%' : 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, transition: 'all 0.3s ease', opacity: loading ? 0.8 : 1, animation: disabled ? 'none' : 'gradientShift 3s ease infinite', ...style }}>
    {loading ? <Icons.Loader size={20} color="#000" /> : children}
  </button>
);

export const SecondaryButton = ({ children, onClick, theme = 'dark', style = {} }) => (
  <button onClick={onClick} style={{ background: theme === 'dark' ? '#FFFFFF' : '#171717', color: theme === 'dark' ? '#000000' : '#FFFFFF', padding: '14px 24px', borderRadius: 9999, border: 'none', fontWeight: 600, fontSize: 15, cursor: 'pointer', width: '100%', transition: 'all 0.2s ease', ...style }}>{children}</button>
);

export const GhostButton = ({ children, onClick, color = '#8B97EA', style = {} }) => (
  <button onClick={onClick} style={{ background: 'transparent', color, padding: '12px 16px', border: 'none', fontWeight: 600, fontSize: 14, cursor: 'pointer', transition: 'opacity 0.2s', ...style }}>{children}</button>
);

export const InputField = ({ type = 'text', placeholder, value, onChange, icon: Icon, error, rightIcon, onRightIconClick }) => {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ background: 'var(--bg-input)', border: `2px solid ${error ? brandColors.error : focused ? brandColors.purple : 'var(--border-input)'}`, borderRadius: 12, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12, transition: 'all 0.2s ease', boxShadow: focused ? '0 0 0 3px rgba(167, 139, 220, 0.15)' : 'none' }}>
        {Icon && <Icon size={20} color="var(--text-muted)" />}
        <input type={type} placeholder={placeholder} value={value} onChange={onChange} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} style={{ flex: 1, background: 'transparent', border: 'none', color: 'var(--text-primary)', fontSize: 16, outline: 'none' }} />
        {rightIcon && <button onClick={onRightIconClick} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>{rightIcon}</button>}
      </div>
      {error && <p style={{ color: brandColors.error, fontSize: 12, marginTop: 6, marginLeft: 4 }}>{error}</p>}
    </div>
  );
};

export const Card = ({ children, onClick, style = {}, gradient = false, premium = false }) => (
  <div onClick={onClick} style={{ background: gradient ? gradients.primary : premium ? gradients.premium : 'var(--bg-card)', border: premium ? '1px solid rgba(167, 139, 220, 0.3)' : gradient ? 'none' : '1px solid var(--border-default)', borderRadius: gradient || premium ? 24 : 16, padding: gradient ? 20 : 16, cursor: onClick ? 'pointer' : 'default', transition: 'all 0.2s ease', boxShadow: gradient ? '0 8px 32px rgba(249, 155, 53, 0.3)' : 'none', ...style }}>{children}</div>
);

export const Semaforo = ({ status, size = 12 }) => {
  const colors = { green: brandColors.success, yellow: brandColors.warning, red: brandColors.error };
  return <div style={{ width: size, height: size, borderRadius: '50%', flexShrink: 0, background: colors[status], boxShadow: `0 0 ${size}px ${colors[status]}60` }} />;
};

export const ProgressBar = ({ progress }) => (
  <div style={{ width: '100%' }}><div style={{ height: 6, background: 'var(--border-default)', borderRadius: 100, overflow: 'hidden' }}><div style={{ height: '100%', borderRadius: 100, background: gradients.primary, width: `${progress}%`, transition: 'width 0.5s ease' }} /></div></div>
);

export const ProgressDots = ({ total, current, onDotClick }) => (
  <div style={{ display: 'flex', gap: 12, justifyContent: 'center', alignItems: 'center' }}>
    {Array.from({ length: total }).map((_, i) => (<button key={i} onClick={() => onDotClick && onDotClick(i)} style={{ width: i === current ? 32 : 10, height: 10, borderRadius: 100, border: 'none', cursor: 'pointer', background: i === current ? gradients.primary : i < current ? 'var(--text-secondary)' : 'var(--border-default)', transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)', boxShadow: i === current ? '0 4px 15px rgba(249, 155, 53, 0.4)' : 'none' }} />))}
  </div>
);

export const NavItem = ({ icon: Icon, label, active, onClick }) => (
  <button onClick={onClick} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, background: 'none', border: 'none', cursor: 'pointer', padding: '8px 12px' }}>
    <Icon size={22} color="var(--text-muted)" active={active} />
    <span style={{ fontSize: 10, fontWeight: active ? 600 : 400, background: active ? gradients.primary : 'none', WebkitBackgroundClip: active ? 'text' : undefined, WebkitTextFillColor: active ? 'transparent' : 'var(--text-muted)', backgroundClip: active ? 'text' : undefined }}>{label}</span>
  </button>
);

export const BottomNav = ({ activeTab, onNavigate }) => (
  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 80, background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-default)', display: 'flex', justifyContent: 'space-around', alignItems: 'flex-start', paddingTop: 8, paddingBottom: 20 }}>
    <NavItem icon={Icons.Home} label="Home" active={activeTab === 'home'} onClick={() => onNavigate('home')} />
    <NavItem icon={Icons.Clipboard} label="Test" active={activeTab === 'test'} onClick={() => onNavigate('test')} />
    <NavItem icon={Icons.Users} label="Politici" active={activeTab === 'politicians'} onClick={() => onNavigate('politicians')} />
    <NavItem icon={Icons.Eye} label="Watcher" active={activeTab === 'watcher'} onClick={() => onNavigate('watcher')} />
    <NavItem icon={Icons.User} label="Profilo" active={activeTab === 'profile'} onClick={() => onNavigate('profile')} />
  </div>
);

// ============================================
// DATA
// ============================================

const onboardingSlides = [
  { id: 'anxiety', illustration: AnxietyIllustration, tagline: 'Lo sappiamo.', title: 'Sei stanco di barcollare nel buio', description: 'Confusione. Teatrini. Promesse vuote. Ogni giorno, la stessa sensazione: "Ma chi devo credere?"', highlight: 'Non sei solo.', bgAccent: 'radial-gradient(circle at 50% 30%, rgba(239, 68, 68, 0.08) 0%, transparent 50%)' },
  { id: 'shield', illustration: ShieldIllustration, tagline: 'La soluzione.', title: 'Noi smascheriamo i teatrini', description: 'Analizziamo voti in aula, promesse elettorali e dichiarazioni. Nessuna interpretazione. Nessun bias.', highlight: 'Solo fatti verificati.', bgAccent: 'radial-gradient(circle at 50% 30%, rgba(249, 155, 53, 0.1) 0%, transparent 50%)' },
  { id: 'choice', illustration: ChoiceIllustration, tagline: 'La tua scelta.', title: 'Vota con consapevolezza', description: 'Scopri chi è davvero coerente con le tue idee. O scopri che nessuno ti rappresenta.', highlight: 'Anche questa è una scelta valida.', bgAccent: 'radial-gradient(circle at 50% 30%, rgba(139, 151, 234, 0.1) 0%, transparent 50%)' },
  { id: 'community', illustration: CommunityIllustration, tagline: 'Insieme.', title: 'Unisciti a chi vuole cambiare le cose', description: '2.300+ cittadini stanno già usando Civic Guardian per proteggere la democrazia.', highlight: 'Diventa parte del cambiamento.', bgAccent: 'radial-gradient(circle at 50% 30%, rgba(167, 139, 220, 0.1) 0%, transparent 50%)' }
];

const testQuestions = [
  { title: 'Cosa ti preoccupa di più?', subtitle: 'Scegli fino a 3 temi', type: 'multi', max: 3, options: [{ id: 'ambiente', label: 'Ambiente', icon: Icons.Leaf }, { id: 'lavoro', label: 'Lavoro', icon: Icons.Briefcase }, { id: 'sanita', label: 'Sanità', icon: Icons.HeartPulse }, { id: 'tasse', label: 'Tasse', icon: Icons.Coins }, { id: 'sicurezza', label: 'Sicurezza', icon: Icons.ShieldAlert }, { id: 'immigrazione', label: 'Immigrazione', icon: Icons.Globe }] },
  { title: 'Quale affermazione ti rappresenta?', subtitle: 'Ambiente e sostenibilità', type: 'single', options: [{ id: 'green1', label: 'La transizione ecologica è urgente' }, { id: 'green2', label: 'Serve equilibrio tra ambiente ed economia' }, { id: 'green3', label: 'L\'economia viene prima' }] },
  { title: 'Come gestire l\'immigrazione?', subtitle: 'Politiche migratorie', type: 'single', options: [{ id: 'imm1', label: 'Accoglienza e integrazione' }, { id: 'imm2', label: 'Approccio bilanciato' }, { id: 'imm3', label: 'Controlli rigidi e rimpatri' }] },
  { title: 'Cosa pensi delle tasse?', subtitle: 'Politiche fiscali', type: 'single', options: [{ id: 'tax1', label: 'Chi guadagna di più deve pagare di più' }, { id: 'tax2', label: 'Le tasse devono diminuire per tutti' }, { id: 'tax3', label: 'Flat tax per tutti' }] },
  { title: 'E la sanità pubblica?', subtitle: 'Sistema sanitario', type: 'single', options: [{ id: 'san1', label: 'Va finanziata di più' }, { id: 'san2', label: 'Serve efficienza, non solo soldi' }, { id: 'san3', label: 'Il privato deve avere più spazio' }] }
];

// ============================================
// SCREENS
// ============================================

// 1. SPLASH SCREEN
export const SplashScreen = () => {
  const { dispatch } = useApp();
  useEffect(() => {
    const timer = setTimeout(() => dispatch({ type: 'SET_SCREEN', payload: 'onboarding' }), 2500);
    return () => clearTimeout(timer);
  }, [dispatch]);
  
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24, background: 'radial-gradient(circle at 50% 40%, rgba(249, 155, 53, 0.15) 0%, transparent 50%)' }}>
      <div style={{ animation: 'glow 2s ease-in-out infinite', marginBottom: 24 }}><Icons.Shield size={100} gradient filled /></div>
      <h1 style={{ fontSize: 32, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 8, animation: 'fadeIn 0.8s ease 0.3s both' }}>Civic Guardian</h1>
      <p style={{ fontSize: 16, color: 'var(--text-secondary)', textAlign: 'center', animation: 'fadeIn 0.8s ease 0.5s both' }}>La cura contro il teatrino politico</p>
      <div style={{ position: 'absolute', bottom: 60, display: 'flex', gap: 8, animation: 'fadeIn 0.8s ease 1s both' }}>
        {[0, 1, 2].map(i => (<div key={i} style={{ width: 8, height: 8, borderRadius: '50%', background: gradients.primary, animation: `pulse 1.5s ease-in-out ${i * 0.2}s infinite` }} />))}
      </div>
      <p style={{ position: 'absolute', bottom: 30, fontSize: 12, color: 'var(--text-muted)', animation: 'fadeIn 0.8s ease 1.2s both' }}>by Neeeda</p>
    </div>
  );
};

// 2. ONBOARDING SCREEN
export const OnboardingScreen = () => {
  const { state, dispatch } = useApp();
  const [step, setStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  
  const goToSlide = (index) => {
    if (isAnimating || index === step || index < 0 || index >= onboardingSlides.length) return;
    setIsAnimating(true);
    setTimeout(() => { setStep(index); setIsAnimating(false); }, 300);
  };
  
  const nextSlide = () => {
    if (step < onboardingSlides.length - 1) goToSlide(step + 1);
    else dispatch({ type: 'SET_SCREEN', payload: 'auth' });
  };
  
  const handleTouchStart = (e) => { touchStartX.current = e.touches[0].clientX; };
  const handleTouchMove = (e) => { touchEndX.current = e.touches[0].clientX; };
  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) { if (diff > 0) nextSlide(); else if (step > 0) goToSlide(step - 1); }
  };
  
  const slide = onboardingSlides[step];
  const Illustration = slide.illustration;
  
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: slide.bgAccent, transition: 'background 0.5s ease', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: 60, right: 24, zIndex: 20 }}>
        <button onClick={() => dispatch({ type: 'SET_SCREEN', payload: 'auth' })} style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)', borderRadius: 100, padding: '8px 16px', color: 'var(--text-secondary)', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>Salta</button>
      </div>
      <div style={{ position: 'absolute', top: 60, left: 24, zIndex: 20 }}>
        <button onClick={() => dispatch({ type: 'TOGGLE_THEME' })} style={{ width: 40, height: 40, borderRadius: 12, background: 'var(--bg-card)', border: '1px solid var(--border-default)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>
          {state.theme === 'dark' ? '🌙' : '☀️'}
        </button>
      </div>
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', padding: '110px 24px 40px' }} onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd}>
        <div style={{ flex: '0 0 auto', height: 280, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
          <div key={step} style={{ animation: 'slideInRight 0.5s ease-out' }}><Illustration isActive={!isAnimating} /></div>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', textAlign: 'center' }}>
          <div key={`content-${step}`} style={{ animation: 'fadeInUp 0.6s ease-out 0.2s both' }}>
            <p style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 12, background: gradients.primary, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{slide.tagline}</p>
            <h1 style={{ fontSize: 26, fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.2, marginBottom: 16 }}>{slide.title}</h1>
            <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 12, maxWidth: 320, margin: '0 auto 12px' }}>{slide.description}</p>
            <p style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', background: 'linear-gradient(90deg, rgba(249, 155, 53, 0.1), rgba(252, 103, 178, 0.1), rgba(139, 151, 234, 0.1))', padding: '8px 16px', borderRadius: 100, display: 'inline-block' }}>{slide.highlight}</p>
          </div>
        </div>
        <div style={{ marginTop: 'auto' }}>
          <div style={{ marginBottom: 28 }}><ProgressDots total={onboardingSlides.length} current={step} onDotClick={goToSlide} /></div>
          <PrimaryButton onClick={nextSlide}>{step === onboardingSlides.length - 1 ? 'Inizia Ora' : 'Continua'}</PrimaryButton>
          {step === onboardingSlides.length - 1 && <p style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center', marginTop: 16 }}>Creando un account accetti i nostri <span style={{ color: brandColors.blue }}>Termini</span> e <span style={{ color: brandColors.blue }}>Privacy</span></p>}
        </div>
      </div>
      <HomeIndicator />
    </div>
  );
};

// 3. AUTH SCREEN
export const AuthScreen = () => {
  const { dispatch } = useApp();
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  
  const handleSubmit = () => {
    const newErrors = {};
    if (!email) newErrors.email = 'Email richiesta';
    else if (!validateEmail(email)) newErrors.email = 'Email non valida';
    if (!password) newErrors.password = 'Password richiesta';
    else if (password.length < 6) newErrors.password = 'Minimo 6 caratteri';
    if (mode === 'register' && !name) newErrors.name = 'Nome richiesto';
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    setLoading(true);
    setTimeout(() => {
      dispatch({ type: 'LOGIN', payload: { name: name || 'Marco', email } });
      dispatch({ type: 'SET_SCREEN', payload: 'home' });
    }, 1500);
  };
  
  const handleSPID = () => {
    setLoading(true);
    setTimeout(() => {
      dispatch({ type: 'LOGIN', payload: { name: 'Marco Rossi', email: 'marco.rossi@email.it' } });
      dispatch({ type: 'SET_SCREEN', payload: 'home' });
    }, 2000);
  };
  
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <StatusBar />
      <div className="scrollable" style={{ flex: 1, padding: 24 }}>
        <div style={{ textAlign: 'center', marginBottom: 32, animation: 'fadeIn 0.5s ease' }}>
          <Icons.Shield size={60} gradient filled />
          <h1 style={{ fontSize: 28, fontWeight: 800, color: 'var(--text-primary)', marginTop: 16 }}>{mode === 'login' ? 'Accedi' : 'Crea Account'}</h1>
          <p style={{ fontSize: 15, color: 'var(--text-secondary)', marginTop: 8 }}>{mode === 'login' ? 'La verità ti aspetta' : 'Unisciti a 2.300+ cittadini'}</p>
        </div>
        <div style={{ animation: 'slideUp 0.5s ease 0.1s both' }}>
          {mode === 'register' && <InputField placeholder="Il tuo nome" value={name} onChange={(e) => setName(e.target.value)} icon={Icons.User} error={errors.name} />}
          <InputField type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} icon={Icons.Mail} error={errors.email} />
          <InputField type={showPassword ? 'text' : 'password'} placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} icon={Icons.Lock} error={errors.password} rightIcon={showPassword ? <Icons.EyeOff size={20} color="var(--text-muted)" /> : <Icons.EyeOn size={20} color="var(--text-muted)" />} onRightIconClick={() => setShowPassword(!showPassword)} />
          {mode === 'login' && <div style={{ textAlign: 'right', marginBottom: 24 }}><GhostButton style={{ padding: 0 }}>Password dimenticata?</GhostButton></div>}
          <PrimaryButton onClick={handleSubmit} loading={loading}>{mode === 'login' ? 'Accedi' : 'Crea Account'}</PrimaryButton>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, margin: '24px 0' }}>
            <div style={{ flex: 1, height: 1, background: 'var(--border-default)' }} />
            <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>oppure</span>
            <div style={{ flex: 1, height: 1, background: 'var(--border-default)' }} />
          </div>
          <button onClick={handleSPID} style={{ width: '100%', padding: '14px 20px', borderRadius: 9999, background: '#0066CC', color: '#fff', fontWeight: 600, fontSize: 15, border: 'none', cursor: 'pointer', marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}><span style={{ fontWeight: 800 }}>SPID</span> Entra con SPID</button>
          <button onClick={handleSPID} style={{ width: '100%', padding: '14px 20px', borderRadius: 9999, background: '#003366', color: '#fff', fontWeight: 600, fontSize: 15, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}><span style={{ fontWeight: 800 }}>CIE</span> Entra con CIE</button>
        </div>
      </div>
      <div style={{ padding: '16px 24px 40px', textAlign: 'center' }}>
        <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{mode === 'login' ? 'Non hai un account? ' : 'Hai già un account? '}</span>
        <button onClick={() => setMode(mode === 'login' ? 'register' : 'login')} style={{ background: 'none', border: 'none', color: brandColors.orange, fontWeight: 600, fontSize: 14, cursor: 'pointer' }}>{mode === 'login' ? 'Registrati' : 'Accedi'}</button>
      </div>
      <HomeIndicator />
    </div>
  );
};

// 4. HOME SCREEN
export const HomeScreen = () => {
  const { state, dispatch } = useApp();
  const smascheramenti = [
    { status: 'red', name: 'M. Salvini', party: 'Lega', issue: 'Ha votato CONTRO il taglio tasse PMI promesso' },
    { status: 'green', name: 'E. Letta', party: 'PD', issue: 'Ha rispettato l\'impegno sulla sanità' },
    { status: 'yellow', name: 'G. Conte', party: 'M5S', issue: 'Promessa ambientale in attesa di voto' },
    { status: 'red', name: 'G. Meloni', party: 'FdI', issue: 'Incoerenza su politiche migratorie' }
  ];
  
  const handleNavigate = (tab) => {
    if (tab === 'test') dispatch({ type: 'SET_SCREEN', payload: 'test' });
    else if (tab === 'politicians') dispatch({ type: 'SET_SCREEN', payload: 'politicians' });
    else if (tab === 'watcher') dispatch({ type: 'SET_SCREEN', payload: 'watcher' });
    else if (tab === 'profile') dispatch({ type: 'SET_SCREEN', payload: 'profile' });
  };
  
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <StatusBar />
      <div className="scrollable" style={{ flex: 1, padding: '0 24px', paddingBottom: 100 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24, animation: 'fadeIn 0.5s ease' }}>
          <div>
            <h1 style={{ fontSize: 26, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 4 }}>Ciao, {state.user?.name?.split(' ')[0] || 'Marco'}!</h1>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>Centro Verità</p>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <button style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)', borderRadius: 12, width: 44, height: 44, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icons.Bell size={20} color="var(--text-primary)" badge={state.notifications} /></button>
            <ThemeToggle theme={state.theme} onToggle={() => dispatch({ type: 'TOGGLE_THEME' })} />
          </div>
        </div>
        
        <Card gradient onClick={() => dispatch({ type: 'SET_SCREEN', payload: 'test' })} style={{ marginBottom: 20, animation: 'slideUp 0.5s ease 0.1s both', display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: 'rgba(0,0,0,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Icons.Shield size={32} color="#000" /></div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 18, fontWeight: 700, color: '#000', marginBottom: 4 }}>Scopri chi ti sta prendendo in giro</div>
            <div style={{ fontSize: 13, color: 'rgba(0,0,0,0.7)', fontWeight: 500 }}>Fai il Test di Affinità →</div>
          </div>
          <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(0,0,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icons.ArrowRight size={20} color="#000" /></div>
        </Card>
        
        <div style={{ display: 'flex', gap: 10, marginBottom: 28 }}>
          {[{ value: '147', label: 'Politici Verificati' }, { value: '2.3K', label: 'Promesse Tracciate' }, { value: '89%', label: 'Incoerenze' }].map((stat, i) => (
            <Card key={i} style={{ flex: 1, textAlign: 'center', padding: '16px 12px', animation: `slideUp 0.5s ease ${0.2 + i * 0.1}s both` }}>
              <div style={{ fontSize: 24, fontWeight: 800, background: gradients.primary, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{stat.value}</div>
              <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 4, fontWeight: 500 }}>{stat.label}</div>
            </Card>
          ))}
        </div>
        
        <div style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)' }}>Smascheramenti Recenti</h2>
            <GhostButton style={{ padding: 0 }}>Vedi tutti</GhostButton>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {smascheramenti.map((item, i) => (
              <Card key={i} onClick={() => { dispatch({ type: 'SELECT_POLITICIAN', payload: item }); dispatch({ type: 'SET_SCREEN', payload: 'politician-detail' }); }} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 14, animation: `slideUp 0.5s ease ${0.5 + i * 0.1}s both` }}>
                <Semaforo status={item.status} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 2 }}>{item.name} <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>• {item.party}</span></div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{item.issue}</div>
                </div>
                <Icons.ExternalLink size={16} color="var(--text-muted)" />
              </Card>
            ))}
          </div>
        </div>
        
        <Card premium onClick={() => dispatch({ type: 'SET_SCREEN', payload: 'watcher' })} style={{ animation: 'slideUp 0.5s ease 0.9s both' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #A78BDC, #FC67B2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icons.Eye size={18} color="#000" /></div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}>Diventa Watcher</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Aiutaci a verificare le promesse</div>
            </div>
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', paddingLeft: 48 }}>43 cittadini stanno già contribuendo</div>
        </Card>
      </div>
      <BottomNav activeTab="home" onNavigate={handleNavigate} />
      <HomeIndicator />
    </div>
  );
};

// 5. TEST SCREEN
export const TestScreen = () => {
  const { dispatch } = useApp();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(false);
  
  const currentQ = testQuestions[step];
  const progress = ((step + 1) / testQuestions.length) * 100;
  
  const handleSelect = (optionId) => {
    if (currentQ.type === 'multi') {
      const current = answers[step] || [];
      if (current.includes(optionId)) setAnswers({ ...answers, [step]: current.filter(id => id !== optionId) });
      else if (current.length < currentQ.max) setAnswers({ ...answers, [step]: [...current, optionId] });
    } else setAnswers({ ...answers, [step]: optionId });
  };
  
  const isSelected = (optionId) => currentQ.type === 'multi' ? (answers[step] || []).includes(optionId) : answers[step] === optionId;
  const canContinue = () => currentQ.type === 'multi' ? (answers[step] || []).length > 0 : !!answers[step];
  
  const handleNext = () => {
    if (step < testQuestions.length - 1) setStep(step + 1);
    else {
      setLoading(true);
      setTimeout(() => {
        dispatch({ type: 'SET_TEST_RESULTS', payload: [
          { name: 'Giuseppe Conte', party: 'M5S', match: 78, status: 'green' },
          { name: 'Elly Schlein', party: 'PD', match: 65, status: 'yellow' },
          { name: 'Giorgia Meloni', party: 'FdI', match: 42, status: 'yellow' },
          { name: 'Matteo Salvini', party: 'Lega', match: 23, status: 'red' }
        ]});
        dispatch({ type: 'SET_SCREEN', payload: 'results' });
      }, 2000);
    }
  };
  
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <StatusBar />
      <div style={{ padding: '0 24px', marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <button onClick={() => step > 0 ? setStep(step - 1) : dispatch({ type: 'SET_SCREEN', payload: 'home' })} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}><Icons.ArrowLeft size={24} color="var(--text-primary)" /></button>
          <span style={{ fontSize: 14, color: 'var(--text-secondary)', fontWeight: 500 }}>{step + 1} di {testQuestions.length}</span>
          <button onClick={() => dispatch({ type: 'SET_SCREEN', payload: 'home' })} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}><Icons.X size={24} color="var(--text-muted)" /></button>
        </div>
        <ProgressBar progress={progress} />
      </div>
      <div className="scrollable" style={{ flex: 1, padding: '0 24px', paddingBottom: 120 }}>
        <div style={{ animation: 'slideLeft 0.4s ease' }} key={step}>
          <h2 style={{ fontSize: 24, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 8 }}>{currentQ.title}</h2>
          <p style={{ fontSize: 15, color: 'var(--text-secondary)', marginBottom: 28 }}>{currentQ.subtitle}</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {currentQ.options.map((option) => {
              const selected = isSelected(option.id);
              const Icon = option.icon;
              return (
                <Card key={option.id} onClick={() => handleSelect(option.id)} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 16, border: selected ? '2px solid transparent' : '1px solid var(--border-default)', background: selected ? 'linear-gradient(var(--bg-card), var(--bg-card)) padding-box, linear-gradient(90deg, #F99B35, #FC67B2, #8B97EA) border-box' : 'var(--bg-card)' }}>
                  {Icon && <div style={{ width: 40, height: 40, borderRadius: 10, background: selected ? gradients.primary : 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon size={20} color={selected ? '#000' : undefined} /></div>}
                  <span style={{ flex: 1, fontSize: 15, fontWeight: 500, color: 'var(--text-primary)' }}>{option.label}</span>
                  {selected && <div style={{ width: 24, height: 24, borderRadius: '50%', background: gradients.primary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icons.Check size={14} color="#000" /></div>}
                </Card>
              );
            })}
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '16px 24px 40px', background: 'var(--bg-primary)', borderTop: '1px solid var(--border-default)' }}>
        <PrimaryButton onClick={handleNext} disabled={!canContinue()} loading={loading}>{step === testQuestions.length - 1 ? 'Vedi Risultati' : 'Continua'}</PrimaryButton>
      </div>
      <HomeIndicator />
    </div>
  );
};

// 6. RESULTS SCREEN
export const ResultsScreen = () => {
  const { state, dispatch } = useApp();
  const [showNobody, setShowNobody] = useState(false);
  const [saved, setSaved] = useState(false);
  const results = state.testResults || [];
  const getMatchColor = (match) => match >= 70 ? brandColors.success : match >= 50 ? brandColors.warning : brandColors.error;
  
  const handleSave = () => {
    setSaved(true);
    dispatch({ type: 'SAVE_RESULTS', payload: results });
    setTimeout(() => dispatch({ type: 'SET_SCREEN', payload: 'donation' }), 1500);
  };
  
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <StatusBar />
      <div className="scrollable" style={{ flex: 1, padding: 24, paddingBottom: 120 }}>
        <div style={{ textAlign: 'center', marginBottom: 28, animation: 'fadeIn 0.5s ease' }}>
          <h1 style={{ fontSize: 28, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 8 }}>Il Tuo Verdetto</h1>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>Basato su voti reali, non promesse</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {results.map((result, i) => (
            <Card key={i} onClick={() => { dispatch({ type: 'SELECT_POLITICIAN', payload: result }); dispatch({ type: 'SET_SCREEN', payload: 'politician-detail' }); }} style={{ padding: 16, animation: `slideUp 0.5s ease ${i * 0.1}s both`, border: i === 0 ? '2px solid transparent' : '1px solid var(--border-default)', background: i === 0 ? 'linear-gradient(var(--bg-card), var(--bg-card)) padding-box, linear-gradient(90deg, #F99B35, #FC67B2, #8B97EA) border-box' : 'var(--bg-card)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ width: 50, height: 50, borderRadius: '50%', background: 'var(--bg-secondary)', fontSize: 24, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>👤</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 2 }}>{result.name}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{result.party}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: getMatchColor(result.match) }}>{result.match}%</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Coerenza</div>
                </div>
              </div>
              <div style={{ marginTop: 12 }}>
                <div style={{ height: 6, background: 'var(--bg-secondary)', borderRadius: 100, overflow: 'hidden' }}>
                  <div style={{ height: '100%', borderRadius: 100, width: `${result.match}%`, background: getMatchColor(result.match), transition: 'width 1s ease' }} />
                </div>
              </div>
            </Card>
          ))}
        </div>
        <Card onClick={() => setShowNobody(!showNobody)} style={{ marginTop: 20, padding: 16, border: showNobody ? '2px dashed #A78BDC' : '2px dashed var(--border-default)', background: showNobody ? 'rgba(167, 139, 220, 0.1)' : 'transparent', animation: 'slideUp 0.5s ease 0.5s both' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 24, height: 24, borderRadius: 6, border: showNobody ? '2px solid #A78BDC' : '2px solid var(--border-default)', background: showNobody ? '#A78BDC' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{showNobody && <Icons.Check size={14} color="#000" />}</div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)' }}>Nessuno mi rappresenta</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>Anche questa è una scelta informata</div>
            </div>
          </div>
        </Card>
      </div>
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '16px 24px 40px', background: 'var(--bg-primary)', borderTop: '1px solid var(--border-default)' }}>
        <PrimaryButton onClick={handleSave}>{saved ? '✓ Salvato!' : 'Salva Risultato'}</PrimaryButton>
        <GhostButton onClick={() => dispatch({ type: 'SET_SCREEN', payload: 'watcher' })} style={{ width: '100%', marginTop: 8 }}>Diventa Watcher</GhostButton>
      </div>
      <HomeIndicator />
    </div>
  );
};

// 7. POLITICIAN DETAIL SCREEN
export const PoliticianDetailScreen = () => {
  const { state, dispatch } = useApp();
  const [activeTab, setActiveTab] = useState('promesse');
  const politician = state.selectedPolitician || { name: 'Giuseppe Conte', party: 'M5S', match: 78, status: 'green' };
  const promesse = [
    { status: 'green', title: 'Reddito di cittadinanza', desc: 'MANTENUTA - Introdotto nel 2019', source: 'Gazzetta Ufficiale' },
    { status: 'red', title: 'Taglio parlamentari', desc: 'VIOLATA - Ha votato contro in prima lettura', source: 'Camera dei Deputati' },
    { status: 'yellow', title: 'Transizione ecologica', desc: 'IN CORSO - PNRR in fase di attuazione', source: 'MEF' },
    { status: 'green', title: 'Superbonus 110%', desc: 'MANTENUTA - Approvato e prorogato', source: 'Agenzia Entrate' }
  ];
  
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <StatusBar />
      <div style={{ padding: '0 24px', marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button onClick={() => dispatch({ type: 'SET_SCREEN', payload: 'home' })} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}><Icons.ArrowLeft size={24} color="var(--text-primary)" /></button>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}><Icons.Share size={20} color="var(--text-primary)" /></button>
        </div>
      </div>
      <div className="scrollable" style={{ flex: 1, padding: '0 24px', paddingBottom: 40 }}>
        <Card style={{ marginBottom: 20, padding: 20, textAlign: 'center', animation: 'fadeIn 0.5s ease' }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', margin: '0 auto 16px', background: 'var(--bg-secondary)', fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '3px solid', borderColor: politician.match >= 70 ? brandColors.success : politician.match >= 50 ? brandColors.warning : brandColors.error }}>👤</div>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 4 }}>{politician.name}</h2>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 16 }}>{politician.party}</p>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--bg-secondary)', padding: '8px 16px', borderRadius: 100 }}>
            <Semaforo status={politician.status || 'green'} size={10} />
            <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{politician.match || 67}% Coerente</span>
          </div>
        </Card>
        <div style={{ display: 'flex', gap: 4, marginBottom: 20, padding: 4, background: 'var(--bg-secondary)', borderRadius: 12 }}>
          {['promesse', 'voti', 'dichiarazioni'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{ flex: 1, padding: '10px 12px', borderRadius: 8, border: 'none', background: activeTab === tab ? 'var(--bg-card)' : 'transparent', color: activeTab === tab ? 'var(--text-primary)' : 'var(--text-muted)', fontWeight: 600, fontSize: 13, cursor: 'pointer', textTransform: 'capitalize' }}>{tab}</button>
          ))}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {promesse.map((item, i) => (
            <Card key={i} style={{ padding: 14, borderLeft: `4px solid ${item.status === 'green' ? brandColors.success : item.status === 'red' ? brandColors.error : brandColors.warning}`, animation: `slideUp 0.4s ease ${i * 0.1}s both` }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                <Semaforo status={item.status} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>{item.title}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 8 }}>{item.desc}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Icons.ExternalLink size={12} color={brandColors.blue} /><span style={{ fontSize: 11, color: brandColors.blue }}>{item.source}</span></div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
      <HomeIndicator />
    </div>
  );
};

// 8. POLITICIANS LIST SCREEN
export const PoliticiansScreen = () => {
  const { state, dispatch } = useApp();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const politicians = [
    { name: 'Giorgia Meloni', party: 'FdI', match: 45, status: 'yellow' },
    { name: 'Elly Schlein', party: 'PD', match: 68, status: 'green' },
    { name: 'Giuseppe Conte', party: 'M5S', match: 72, status: 'green' },
    { name: 'Matteo Salvini', party: 'Lega', match: 31, status: 'red' },
    { name: 'Antonio Tajani', party: 'FI', match: 52, status: 'yellow' },
    { name: 'Carlo Calenda', party: 'Azione', match: 61, status: 'yellow' }
  ];
  const filtered = politicians.filter(p => {
    if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (filter !== 'all' && p.status !== filter) return false;
    return true;
  });
  
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <StatusBar />
      <div style={{ padding: '0 24px', marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: 'var(--text-primary)' }}>Politici</h1>
          <ThemeToggle theme={state.theme} onToggle={() => dispatch({ type: 'TOGGLE_THEME' })} />
        </div>
        <div style={{ background: 'var(--bg-input)', border: '1px solid var(--border-input)', borderRadius: 12, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
          <Icons.Users size={20} color="var(--text-muted)" />
          <input placeholder="Cerca politico..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ flex: 1, background: 'transparent', border: 'none', color: 'var(--text-primary)', fontSize: 15, outline: 'none' }} />
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 16, overflowX: 'auto' }}>
          {[{ id: 'all', label: 'Tutti' }, { id: 'green', label: '🟢 Coerenti' }, { id: 'yellow', label: '🟡 Parziali' }, { id: 'red', label: '🔴 Incoerenti' }].map(f => (
            <button key={f.id} onClick={() => setFilter(f.id)} style={{ padding: '8px 16px', borderRadius: 100, border: 'none', background: filter === f.id ? gradients.primary : 'var(--bg-card)', color: filter === f.id ? '#000' : 'var(--text-secondary)', fontWeight: 600, fontSize: 13, cursor: 'pointer', whiteSpace: 'nowrap' }}>{f.label}</button>
          ))}
        </div>
      </div>
      <div className="scrollable" style={{ flex: 1, padding: '0 24px', paddingBottom: 100 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filtered.map((p, i) => (
            <Card key={i} onClick={() => { dispatch({ type: 'SELECT_POLITICIAN', payload: p }); dispatch({ type: 'SET_SCREEN', payload: 'politician-detail' }); }} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 16, animation: `slideUp 0.4s ease ${i * 0.05}s both` }}>
              <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--bg-secondary)', fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>👤</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)' }}>{p.name}</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{p.party}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Semaforo status={p.status} />
                <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>{p.match}%</span>
              </div>
            </Card>
          ))}
        </div>
      </div>
      <BottomNav activeTab="politicians" onNavigate={(tab) => { if (tab === 'home') dispatch({ type: 'SET_SCREEN', payload: 'home' }); else if (tab === 'test') dispatch({ type: 'SET_SCREEN', payload: 'test' }); else if (tab === 'watcher') dispatch({ type: 'SET_SCREEN', payload: 'watcher' }); else if (tab === 'profile') dispatch({ type: 'SET_SCREEN', payload: 'profile' }); }} />
      <HomeIndicator />
    </div>
  );
};

// 9. WATCHER SCREEN
export const WatcherScreen = () => {
  const { state, dispatch } = useApp();
  const [joined, setJoined] = useState(state.isWatcher);
  const benefits = ['Verifica promesse e voti in prima persona', 'Accedi a strumenti esclusivi di fact-checking', 'Contribuisci a mantenere la democrazia trasparente', 'Guadagna badge e riconoscimenti'];
  const watchers = [{ name: 'Maria R.', contributions: 47, badge: '🥇' }, { name: 'Luca P.', contributions: 32, badge: '🥈' }, { name: 'Anna M.', contributions: 28, badge: '🥉' }];
  const handleJoin = () => { setJoined(true); dispatch({ type: 'SET_WATCHER', payload: true }); };
  
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <StatusBar />
      <div className="scrollable" style={{ flex: 1, padding: 24, paddingBottom: 100 }}>
        <div style={{ textAlign: 'center', marginBottom: 28, animation: 'fadeIn 0.5s ease' }}>
          <div style={{ width: 80, height: 80, borderRadius: 20, margin: '0 auto 20px', background: 'linear-gradient(135deg, #A78BDC, #FC67B2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icons.Eye size={40} color="#000" /></div>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 8 }}>{joined ? 'Sei un Watcher!' : 'Diventa Watcher'}</h1>
          <p style={{ fontSize: 15, color: 'var(--text-secondary)' }}>{joined ? 'Grazie per contribuire alla trasparenza' : 'Aiutaci a verificare le promesse'}</p>
        </div>
        {!joined ? (
          <>
            <Card style={{ marginBottom: 20, padding: 20, animation: 'slideUp 0.5s ease 0.1s both' }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 16 }}>Cosa puoi fare come Watcher</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {benefits.map((b, i) => (<div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}><Icons.Check size={18} color={brandColors.success} /><span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{b}</span></div>))}
              </div>
            </Card>
            <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
              <Card style={{ flex: 1, textAlign: 'center', padding: 16, animation: 'slideUp 0.5s ease 0.2s both' }}><div style={{ fontSize: 28, fontWeight: 800, color: brandColors.purple }}>43</div><div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Watchers Attivi</div></Card>
              <Card style={{ flex: 1, textAlign: 'center', padding: 16, animation: 'slideUp 0.5s ease 0.3s both' }}><div style={{ fontSize: 28, fontWeight: 800, color: brandColors.success }}>892</div><div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Verifiche Fatte</div></Card>
            </div>
            <PrimaryButton onClick={handleJoin}>Unisciti ai Watcher</PrimaryButton>
          </>
        ) : (
          <>
            <Card style={{ marginBottom: 20, padding: 20, animation: 'slideUp 0.5s ease 0.1s both' }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>Le tue statistiche</h3>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 16 }}>Da quando ti sei unito</p>
              <div style={{ display: 'flex', gap: 12 }}>
                <div style={{ flex: 1, textAlign: 'center' }}><div style={{ fontSize: 24, fontWeight: 800, color: brandColors.purple }}>0</div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Verifiche</div></div>
                <div style={{ flex: 1, textAlign: 'center' }}><div style={{ fontSize: 24, fontWeight: 800, color: brandColors.success }}>0</div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Approvate</div></div>
                <div style={{ flex: 1, textAlign: 'center' }}><div style={{ fontSize: 24, fontWeight: 800, color: brandColors.warning }}>🌱</div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Livello</div></div>
              </div>
            </Card>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 12 }}>Top Watchers</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {watchers.map((w, i) => (<Card key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 14, animation: `slideUp 0.4s ease ${0.2 + i * 0.1}s both` }}><span style={{ fontSize: 24 }}>{w.badge}</span><div style={{ flex: 1 }}><div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{w.name}</div><div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{w.contributions} verifiche</div></div></Card>))}
            </div>
            <PrimaryButton onClick={() => {}} style={{ marginTop: 24 }}>Inizia a Verificare</PrimaryButton>
          </>
        )}
      </div>
      <BottomNav activeTab="watcher" onNavigate={(tab) => { if (tab === 'home') dispatch({ type: 'SET_SCREEN', payload: 'home' }); else if (tab === 'test') dispatch({ type: 'SET_SCREEN', payload: 'test' }); else if (tab === 'politicians') dispatch({ type: 'SET_SCREEN', payload: 'politicians' }); else if (tab === 'profile') dispatch({ type: 'SET_SCREEN', payload: 'profile' }); }} />
      <HomeIndicator />
    </div>
  );
};

// 10. PROFILE SCREEN
export const ProfileScreen = () => {
  const { state, dispatch } = useApp();
  const menuItems = [
    { icon: Icons.User, label: 'Modifica Profilo' },
    { icon: Icons.Clipboard, label: 'I Miei Risultati' },
    { icon: Icons.Bell, label: 'Notifiche', toggle: true, value: true },
    { icon: Icons.Shield, label: 'Privacy e Sicurezza' },
    { icon: Icons.Heart, label: 'Supporta Civic Guardian', action: () => dispatch({ type: 'SET_SCREEN', payload: 'donation' }) }
  ];
  
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <StatusBar />
      <div className="scrollable" style={{ flex: 1, padding: 24, paddingBottom: 100 }}>
        <Card style={{ marginBottom: 24, padding: 24, textAlign: 'center', animation: 'fadeIn 0.5s ease' }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', margin: '0 auto 16px', background: gradients.primary, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36 }}>{state.user?.name?.charAt(0) || 'M'}</div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>{state.user?.name || 'Marco Rossi'}</h2>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 16 }}>{state.user?.email || 'marco.rossi@email.it'}</p>
          {state.isWatcher && <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'linear-gradient(135deg, rgba(167, 139, 220, 0.2), rgba(252, 103, 178, 0.2))', padding: '6px 12px', borderRadius: 100 }}><Icons.Eye size={14} color={brandColors.purple} /><span style={{ fontSize: 12, fontWeight: 600, color: brandColors.purple }}>Watcher</span></div>}
        </Card>
        <Card style={{ marginBottom: 16, padding: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {state.theme === 'dark' ? <Icons.Moon size={20} color="var(--text-primary)" /> : <Icons.Sun size={20} color="var(--text-primary)" />}
            <span style={{ fontSize: 15, fontWeight: 500, color: 'var(--text-primary)' }}>Tema</span>
          </div>
          <ThemeToggle theme={state.theme} onToggle={() => dispatch({ type: 'TOGGLE_THEME' })} />
        </Card>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {menuItems.map((item, i) => (
            <Card key={i} onClick={item.action} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 16, animation: `slideUp 0.4s ease ${i * 0.05}s both` }}>
              <item.icon size={22} color="var(--text-muted)" />
              <span style={{ flex: 1, fontSize: 15, fontWeight: 500, color: 'var(--text-primary)' }}>{item.label}</span>
              {item.toggle ? <div style={{ width: 44, height: 24, borderRadius: 100, background: item.value ? gradients.primary : 'var(--border-default)', position: 'relative' }}><div style={{ width: 18, height: 18, borderRadius: '50%', background: '#fff', position: 'absolute', top: 3, left: item.value ? 23 : 3 }} /></div> : <Icons.ChevronRight size={20} color="var(--text-muted)" />}
            </Card>
          ))}
        </div>
        <button onClick={() => { dispatch({ type: 'LOGOUT' }); dispatch({ type: 'SET_SCREEN', payload: 'auth' }); }} style={{ width: '100%', padding: 16, marginTop: 24, background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, color: brandColors.error, fontWeight: 600, fontSize: 15, cursor: 'pointer' }}><Icons.LogOut size={20} color={brandColors.error} />Esci</button>
        <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-muted)', marginTop: 24 }}>Civic Guardian v1.0.0 • by Neeeda</p>
      </div>
      <BottomNav activeTab="profile" onNavigate={(tab) => { if (tab === 'home') dispatch({ type: 'SET_SCREEN', payload: 'home' }); else if (tab === 'test') dispatch({ type: 'SET_SCREEN', payload: 'test' }); else if (tab === 'politicians') dispatch({ type: 'SET_SCREEN', payload: 'politicians' }); else if (tab === 'watcher') dispatch({ type: 'SET_SCREEN', payload: 'watcher' }); }} />
      <HomeIndicator />
    </div>
  );
};

// 11. DONATION SCREEN
export const DonationScreen = () => {
  const { dispatch } = useApp();
  const [selected, setSelected] = useState(2);
  const [donated, setDonated] = useState(false);
  const [loading, setLoading] = useState(false);
  const options = [{ amount: 1, label: 'Un caffè', emoji: '☕' }, { amount: 2, label: 'Due caffè', emoji: '☕☕', popular: true }, { amount: 5, label: 'Supporter', emoji: '💪' }];
  const handleDonate = () => { setLoading(true); setTimeout(() => { setDonated(true); setLoading(false); }, 1500); };
  
  if (donated) {
    return (
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <div style={{ width: 120, height: 120, borderRadius: '50%', background: 'rgba(34, 197, 94, 0.1)', marginBottom: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'pulse 2s ease-in-out infinite' }}><Icons.Check size={60} color={brandColors.success} /></div>
        <h1 style={{ fontSize: 28, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 8, textAlign: 'center' }}>Grazie! ❤️</h1>
        <p style={{ fontSize: 16, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 32 }}>Il tuo supporto ci aiuta a restare indipendenti</p>
        <PrimaryButton onClick={() => dispatch({ type: 'SET_SCREEN', payload: 'home' })}>Torna alla Home</PrimaryButton>
      </div>
    );
  }
  
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <StatusBar />
      <div style={{ padding: '0 24px', marginBottom: 16 }}><button onClick={() => dispatch({ type: 'SET_SCREEN', payload: 'home' })} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, marginLeft: 'auto', display: 'block' }}><Icons.X size={24} color="var(--text-muted)" /></button></div>
      <div className="scrollable" style={{ flex: 1, padding: '0 24px', paddingBottom: 120 }}>
        <div style={{ textAlign: 'center', marginBottom: 32, animation: 'fadeIn 0.5s ease' }}>
          <div style={{ width: 100, height: 100, borderRadius: 24, margin: '0 auto 24px', background: 'linear-gradient(135deg, #FC67B2, #F99B35)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icons.Heart size={50} color="#000" /></div>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 8 }}>Aiutaci a restare indipendenti</h1>
          <p style={{ fontSize: 15, color: 'var(--text-secondary)' }}>Nessun editore. Nessun partito. Solo verità.</p>
        </div>
        <Card style={{ marginBottom: 24, padding: 16, textAlign: 'center', animation: 'slideUp 0.5s ease 0.1s both' }}><p style={{ fontSize: 14, color: 'var(--text-primary)' }}>Con <strong style={{ color: brandColors.orange }}>€2</strong> verifichiamo <strong>50 promesse</strong></p></Card>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
          {options.map((opt, i) => (
            <Card key={i} onClick={() => setSelected(opt.amount)} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: 18, border: selected === opt.amount ? '2px solid transparent' : '1px solid var(--border-default)', background: selected === opt.amount ? 'linear-gradient(var(--bg-card), var(--bg-card)) padding-box, linear-gradient(90deg, #F99B35, #FC67B2, #8B97EA) border-box' : 'var(--bg-card)', animation: `slideUp 0.5s ease ${0.2 + i * 0.1}s both` }}>
              <span style={{ fontSize: 28 }}>{opt.emoji}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-primary)' }}>€{opt.amount} • {opt.label}</div>
                {opt.popular && <span style={{ fontSize: 11, fontWeight: 600, color: '#000', background: gradients.primary, padding: '2px 8px', borderRadius: 100, marginTop: 4, display: 'inline-block' }}>PIÙ SCELTO</span>}
              </div>
              {selected === opt.amount && <div style={{ width: 24, height: 24, borderRadius: '50%', background: gradients.primary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icons.Check size={14} color="#000" /></div>}
            </Card>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 16 }}><Icons.Shield size={16} color={brandColors.success} /><span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>100% trasparente • Vedi bilancio</span></div>
      </div>
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '16px 24px 40px', background: 'var(--bg-primary)', borderTop: '1px solid var(--border-default)' }}>
        <PrimaryButton onClick={handleDonate} loading={loading}>Dona €{selected}</PrimaryButton>
        <GhostButton onClick={() => dispatch({ type: 'SET_SCREEN', payload: 'home' })} style={{ width: '100%', marginTop: 8 }}>Continua gratis</GhostButton>
      </div>
      <HomeIndicator />
    </div>
  );
};

// ============================================
// MAIN APP COMPONENT
// ============================================

export default function App() {
  const [state, dispatch] = useReducer(appReducer, initialState);
  
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state.theme]);
  
  const renderScreen = () => {
    switch (state.screen) {
      case 'splash': return <SplashScreen />;
      case 'onboarding': return <OnboardingScreen />;
      case 'auth': return <AuthScreen />;
      case 'home': return <HomeScreen />;
      case 'test': return <TestScreen />;
      case 'results': return <ResultsScreen />;
      case 'politician-detail': return <PoliticianDetailScreen />;
      case 'politicians': return <PoliticiansScreen />;
      case 'watcher': return <WatcherScreen />;
      case 'profile': return <ProfileScreen />;
      case 'donation': return <DonationScreen />;
      default: return <SplashScreen />;
    }
  };
  
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      <div className="phone-frame" style={{
        width: 393, height: 852, background: 'var(--bg-primary)',
        borderRadius: 48, overflow: 'hidden', position: 'relative',
        boxShadow: '0 25px 80px rgba(0, 0, 0, 0.5), inset 0 0 0 1px rgba(255,255,255,0.1)',
        transition: 'background 0.3s ease'
      }}>
        {renderScreen()}
      </div>
    </AppContext.Provider>
  );
}

// ============================================
// EXPORTS
// ============================================

export { AppContext, appReducer, initialState, brandColors, gradients };
