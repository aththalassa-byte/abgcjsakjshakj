'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { MIDNIGHT_FLICKER_SEATING } from './seating_data';
import {
  Calendar,
  MapPin,
  Ticket,
  ChevronLeft,
  ChevronRight,
  X,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Radio,
  Archive,
  Compass,
  Maximize2,
  Layers,
  Sparkles,
  Info,
  Clock,
  Music2,
  ShieldCheck
} from 'lucide-react';

// Design MD Tokens: Monolith Solstice
// surface: #f9f9f9, on-surface: #070707, on-surface-variant: #44474e, outline-variant: #c4c6d0
// primary: #070707, on-primary: #ffffff, surface-container-lowest: #ffffff, surface-container: #eeeeef

const SEATING_PLAN_DARK = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220" width="100%" height="100%">
  <defs>
    <linearGradient id="stageGlow" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.3" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0.02" />
    </linearGradient>
  </defs>
  <rect width="400" height="220" rx="8" fill="#0d0d0e" stroke="#27272a" stroke-width="1.5" />
  <path d="M 60 16 Q 200 38 340 16" fill="none" stroke="#ffffff" stroke-opacity="0.2" stroke-dasharray="3 3" />
  <polygon points="130,16 270,16 235,46 165,46" fill="url(#stageGlow)" />
  <rect x="140" y="14" width="120" height="18" rx="3" fill="#18181b" stroke="#ffffff" stroke-opacity="0.5" stroke-width="1" />
  <text x="200" y="27" fill="#ffffff" font-size="8.5" font-family="monospace" font-weight="bold" text-anchor="middle" letter-spacing="2">STAGE • SOUND ARCH</text>
  <g fill="#ffffff" opacity="0.9">
    <rect x="135" y="44" width="15" height="7" rx="2" />
    <rect x="155" y="44" width="15" height="7" rx="2" />
    <rect x="182" y="44" width="16" height="7" rx="2" />
    <rect x="202" y="44" width="16" height="7" rx="2" />
    <rect x="230" y="44" width="15" height="7" rx="2" />
    <rect x="250" y="44" width="15" height="7" rx="2" />
  </g>
  <text x="200" y="60" fill="#a1a1aa" font-size="7" font-family="monospace" text-anchor="middle" letter-spacing="1">ZONE A (VIP SOFA &amp; PIT)</text>
  <g fill="#52525b">
    <circle cx="85" cy="78" r="5" fill="#27272a" stroke="#71717a" stroke-width="0.5" />
    <circle cx="120" cy="82" r="5" fill="#27272a" stroke="#71717a" stroke-width="0.5" />
    <circle cx="160" cy="85" r="5" fill="#ffffff" opacity="0.8" />
    <circle cx="200" cy="86" r="6" fill="#ffffff" />
    <circle cx="240" cy="85" r="5" fill="#ffffff" opacity="0.8" />
    <circle cx="280" cy="82" r="5" fill="#27272a" stroke="#71717a" stroke-width="0.5" />
    <circle cx="315" cy="78" r="5" fill="#27272a" stroke="#71717a" stroke-width="0.5" />
    <circle cx="75" cy="104" r="5" fill="#27272a" stroke="#52525b" stroke-width="0.5" />
    <circle cx="110" cy="109" r="5" fill="#27272a" stroke="#52525b" stroke-width="0.5" />
    <circle cx="150" cy="112" r="5" fill="#ffffff" opacity="0.6" />
    <circle cx="190" cy="114" r="5" fill="#ffffff" opacity="0.85" />
    <circle cx="210" cy="114" r="5" fill="#ffffff" opacity="0.85" />
    <circle cx="250" cy="112" r="5" fill="#ffffff" opacity="0.6" />
    <circle cx="290" cy="109" r="5" fill="#27272a" stroke="#52525b" stroke-width="0.5" />
    <circle cx="325" cy="104" r="5" fill="#27272a" stroke="#52525b" stroke-width="0.5" />
  </g>
  <rect x="65" y="136" width="270" height="22" rx="4" fill="#141416" stroke="#27272a" stroke-width="1" />
  <text x="200" y="151" fill="#71717a" font-size="7.5" font-family="monospace" text-anchor="middle" letter-spacing="1">TIER 2 • MEZZANINE HIGH TABLES</text>
  <line x1="30" y1="174" x2="370" y2="174" stroke="#27272a" stroke-width="1" />
  <circle cx="80" cy="192" r="3.5" fill="#ffffff" />
  <text x="90" y="195" fill="#e4e4e7" font-size="7.5" font-family="sans-serif">Available</text>
  <circle cx="180" cy="192" r="3.5" fill="#27272a" stroke="#71717a" stroke-width="0.5" />
  <text x="190" y="195" fill="#71717a" font-size="7.5" font-family="sans-serif">Reserved</text>
  <rect x="275" y="188.5" width="7" height="7" rx="1.5" fill="#ffffff" />
  <text x="288" y="195" fill="#e4e4e7" font-size="7.5" font-family="sans-serif">VIP Area</text>
</svg>`)}`;

const SEATING_PLAN_LIGHT = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220" width="100%" height="100%">
  <rect width="400" height="220" rx="8" fill="#f4f4f5" stroke="#e4e4e7" stroke-width="1.5" />
  <rect x="140" y="14" width="120" height="18" rx="3" fill="#e4e4e7" stroke="#a1a1aa" stroke-width="1" />
  <text x="200" y="27" fill="#18181b" font-size="8.5" font-family="monospace" font-weight="bold" text-anchor="middle" letter-spacing="2">STAGE • SOUND ARCH</text>
  <g fill="#18181b">
    <rect x="135" y="44" width="15" height="7" rx="2" />
    <rect x="155" y="44" width="15" height="7" rx="2" />
    <rect x="182" y="44" width="16" height="7" rx="2" />
    <rect x="202" y="44" width="16" height="7" rx="2" />
    <rect x="230" y="44" width="15" height="7" rx="2" />
    <rect x="250" y="44" width="15" height="7" rx="2" />
  </g>
  <text x="200" y="60" fill="#71717a" font-size="7" font-family="monospace" text-anchor="middle" letter-spacing="1">ZONE A (VIP SOFA &amp; PIT)</text>
  <g stroke="#d4d4d8" stroke-width="0.5">
    <circle cx="85" cy="78" r="5" fill="#e4e4e7" stroke="#a1a1aa" />
    <circle cx="120" cy="82" r="5" fill="#e4e4e7" stroke="#a1a1aa" />
    <circle cx="160" cy="85" r="5" fill="#18181b" />
    <circle cx="200" cy="86" r="6" fill="#18181b" />
    <circle cx="240" cy="85" r="5" fill="#18181b" />
    <circle cx="280" cy="82" r="5" fill="#e4e4e7" stroke="#a1a1aa" />
    <circle cx="315" cy="78" r="5" fill="#e4e4e7" stroke="#a1a1aa" />
    <circle cx="75" cy="104" r="5" fill="#e4e4e7" stroke="#a1a1aa" />
    <circle cx="110" cy="109" r="5" fill="#e4e4e7" stroke="#a1a1aa" />
    <circle cx="150" cy="112" r="5" fill="#18181b" opacity="0.8" />
    <circle cx="190" cy="114" r="5" fill="#18181b" opacity="0.9" />
    <circle cx="210" cy="114" r="5" fill="#18181b" opacity="0.9" />
    <circle cx="250" cy="112" r="5" fill="#18181b" opacity="0.8" />
    <circle cx="290" cy="109" r="5" fill="#e4e4e7" stroke="#a1a1aa" />
    <circle cx="325" cy="104" r="5" fill="#e4e4e7" stroke="#a1a1aa" />
  </g>
  <rect x="65" y="136" width="270" height="22" rx="4" fill="#e4e4e7" stroke="#d4d4d8" stroke-width="1" />
  <text x="200" y="151" fill="#71717a" font-size="7.5" font-family="monospace" text-anchor="middle" letter-spacing="1">TIER 2 • MEZZANINE HIGH TABLES</text>
  <line x1="30" y1="174" x2="370" y2="174" stroke="#e4e4e7" stroke-width="1" />
  <circle cx="80" cy="192" r="3.5" fill="#18181b" />
  <text x="90" y="195" fill="#27272a" font-size="7.5" font-family="sans-serif">Available</text>
  <circle cx="180" cy="192" r="3.5" fill="#e4e4e7" stroke="#a1a1aa" />
  <text x="190" y="195" fill="#71717a" font-size="7.5" font-family="sans-serif">Reserved</text>
  <rect x="275" y="188.5" width="7" height="7" rx="1.5" fill="#18181b" />
  <text x="288" y="195" fill="#27272a" font-size="7.5" font-family="sans-serif">VIP Area</text>
</svg>`)}`;

const EVENTS = [
  {
    id: 'lunar-drift',
    timeline: 'past',
    timelineLabel: 'COMPLETED',
    title: 'LUNAR DRIFT',
    subtitle: 'Hypnotic analog drone and physical light columns.',
    badge: 'PAST ARCHIVE',
    date: '14 MAR 2026',
    time: '20:00 - 02:00',
    venue: 'Studio Karsa',
    city: 'Jakarta',
    lineupText: 'CYBER ARCHIVE • KINETIC TRIBE • NOISE ZERO • STATIC 01',
    status: 'CONCLUDED',
    statusDetail: 'ARCHIVE TAPE STORED',
    price: 'ENDED',
    description: 'An intimate exploratory session investigating monolithic light bars, sub-bass resonance, and spatial acoustics in an empty concrete hall.',
    seatingPlan: SEATING_PLAN_LIGHT,
    theme: {
      posterBg: '#eeeeef',
      artAccent: '#c4c6d0',
      tagBg: '#e2e2e3',
      tagText: '#44474e'
    }
  },
  {
    id: 'echo-chamber',
    timeline: 'past',
    timelineLabel: 'COMPLETED',
    title: 'ECHO CHAMBER',
    subtitle: 'Sub-bass frequencies, tape delays, and warehouse reflections.',
    badge: 'PAST ARCHIVE',
    date: '25 APR 2026',
    time: '21:00 - 03:00',
    venue: 'Gudang Seni',
    city: 'Bandung',
    lineupText: 'MONO REVERB • DUSK VOID • CELLO 99 • GHOST FREQ',
    status: 'CONCLUDED',
    statusDetail: 'SOLD OUT (350 ATTENDEES)',
    price: 'ENDED',
    description: 'Industrial warehouse acoustics blended with custom quadruple-channel surround arrays and immersive smoke geometry.',
    seatingPlan: SEATING_PLAN_LIGHT,
    theme: {
      posterBg: '#e8e8e9',
      artAccent: '#74777f',
      tagBg: '#e2e2e3',
      tagText: '#44474e'
    }
  },
  {
    id: 'midnight-flicker',
    timeline: 'latest',
    timelineLabel: 'LATEST • ACTIVE NOW',
    title: 'MIDNIGHT FLICKER',
    subtitle: 'The essential experience. Pure design, uncompromising performance.',
    badge: 'FLAGSHIP GATHERING',
    date: '18 JUL 2026',
    time: '21:00 - LATE',
    venue: 'Atrium Kaca, SCBD',
    city: 'Jakarta',
    lineupText: 'HAZEL • PVTRAAA • CHENG • EXFIL • RAYHANNDO • L4W • JOE',
    status: 'PRE-SALE 2',
    statusDetail: 'LAST CALL • FDC INCLUDED',
    price: 'IDR 150.000',
    description: 'A darkroom sanctuary for synthetic pulses, raw vocal textures, and immersive projection mapping curated under the Solstice Architecture.',
    seatingPlan: MIDNIGHT_FLICKER_SEATING,
    isRealFloorplan: true,
    theme: {
      posterBg: '#070707',
      artAccent: '#ffffff',
      tagBg: '#ffffff',
      tagText: '#070707'
    }
  },
  {
    id: 'violet-hours',
    timeline: 'upcoming',
    timelineLabel: 'COMING SOON',
    title: 'VIOLET HOURS',
    subtitle: 'Deep frequencies, low resonance, and curated atmospheric lighting.',
    badge: 'UPCOMING',
    date: '02 AUG 2026',
    time: '20:00 - 03:00',
    venue: 'Ruang Selatan, Dago',
    city: 'Bandung',
    lineupText: 'KINETIC VOID • ALEXA V • S_L_A_T_E • ECHO DRIFT • NIXON 09',
    status: 'UPCOMING',
    statusDetail: 'TIER 1 OPENS JULY 25',
    price: 'IDR 200.000',
    description: 'An exploration into low-tempo hypnotic rhythms and deep ultraviolet visual installations in the hill cold of Bandung.',
    seatingPlan: SEATING_PLAN_LIGHT,
    theme: {
      posterBg: '#f3f3f4',
      artAccent: '#5e5e5e',
      tagBg: '#e2e2e3',
      tagText: '#1a1c1e'
    }
  },
  {
    id: 'soft-static',
    timeline: 'upcoming',
    timelineLabel: 'COMING SOON',
    title: 'SOFT STATIC',
    subtitle: 'Ambient textures, multichannel speakers, and generative visuals.',
    badge: 'UPCOMING',
    date: '15 AUG 2026',
    time: '19:00 - 01:00',
    venue: 'Bambu Sanctuary',
    city: 'Bali',
    lineupText: 'TERRA 04 • WAVE FORM • MODULAR SEA • PULSE ARCHIVE',
    status: 'UPCOMING',
    statusDetail: 'CONCEPT PHASE',
    price: 'IDR 175.000',
    description: 'A peaceful spatial listening environment among bamboo columns, featuring 8-channel point audio and generative generative projection.',
    seatingPlan: SEATING_PLAN_LIGHT,
    theme: {
      posterBg: '#eeeeef',
      artAccent: '#74777f',
      tagBg: '#e2e2e3',
      tagText: '#44474e'
    }
  }
];

export default function SolsticePage() {
  const [activeIndex, setActiveIndex] = useState(2); // Default to Midnight Flicker (index 2)
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isZoomFloorplan, setIsZoomFloorplan] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const submitTimerRef = useRef(null);
  const resetTimerRef = useRef(null);

  const currentEvent = EVENTS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : EVENTS.length - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev < EVENTS.length - 1 ? prev + 1 : 0));
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedEvent || isZoomFloorplan) {
        if (e.key === 'Escape') {
          setSelectedEvent(null);
          setIsZoomFloorplan(false);
        }
        return;
      }
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedEvent, isZoomFloorplan]);

  useEffect(() => () => {
    clearTimeout(submitTimerRef.current);
    clearTimeout(resetTimerRef.current);
  }, []);

  const handleRsvpSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    submitTimerRef.current = setTimeout(() => {
      setIsSubmitting(false);
      setFormSuccess(true);
      resetTimerRef.current = setTimeout(() => {
        setFormSuccess(false);
        setSelectedEvent(null);
        setFormData({ name: '', email: '' });
      }, 1500);
    }, 600);
  };

  return (
    <div className="min-h-[100dvh] w-full bg-[#f9f9f9] text-[#070707] font-sans selection:bg-[#070707] selection:text-[#ffffff] flex flex-col justify-between overflow-x-hidden">
      {/* Dynamic Ambient Background Glow that responds to active event theme */}
      <motion.div
        animate={{
          backgroundColor: currentEvent.theme.posterBg === '#070707' ? '#111113' : '#f0f0f2',
          opacity: currentEvent.theme.posterBg === '#070707' ? 0.35 : 0.15
        }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 pointer-events-none -z-10 blur-[120px] rounded-full scale-150"
      />

      {/* Sticky Blur Navigation Bar */}
      <header className="sticky top-0 z-50 w-full border-b border-[#c4c6d0] bg-[#f9f9f9]/70 backdrop-blur-[20px]">
        <div className="max-w-[1280px] mx-auto h-20 px-6 sm:px-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-xs font-mono text-[#44474e] hover:text-[#070707] transition-colors flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>FLUX HOUSE</span>
            </Link>
            <span className="text-[#c4c6d0]">/</span>
            <Link
              href="/solstice"
              className="text-sm font-bold tracking-tight uppercase text-[#070707]"
            >
              SOLSTICE
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setSelectedEvent(EVENTS[2])}
              className="px-6 py-2.5 rounded-full bg-[#070707] text-[#ffffff] text-xs font-medium tracking-[0.1px] hover:bg-[#202020] active:scale-95 transition-all shadow-sm flex items-center gap-2"
            >
              <Ticket className="w-3.5 h-3.5" />
              <span>RSVP Midnight</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Coverflow & Showcase Area */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-16 py-8 relative z-10 max-w-[1280px] mx-auto w-full">
        {/* Timeline Indicator Pill */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-6 mb-4 text-[11px] font-mono tracking-[0.5px] text-[#44474e] uppercase"
        >
          <span className="hidden sm:inline">← Past Completed</span>
          <span className="font-semibold px-3 py-1 rounded-full bg-[#eeeeef] border border-[#c4c6d0] text-[#070707]">
            Center: Latest Active Event
          </span>
          <span className="hidden sm:inline">Coming Soon →</span>
        </motion.div>

        {/* Display Title */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <motion.h1 
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-[40px] sm:text-[52px] md:text-[57px] font-normal leading-[1.12] tracking-[-0.25px] text-[#070707]"
          >
            Choose your Solstice.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-2 text-sm text-[#44474e] max-w-md mx-auto"
          >
            Select a gathering to explore architectural floorplans, VIP booths, and seat reservation passes.
          </motion.p>
        </div>

        {/* 3D Coverflow Container */}
        <div className="relative w-full max-w-[1200px] h-[520px] sm:h-[550px] flex items-center justify-center perspective-[1200px] select-none">
          <div className="relative w-full h-full flex items-center justify-center">
            {EVENTS.map((event, index) => {
              const offset = index - activeIndex;
              const isCenter = offset === 0;
              const absOffset = Math.abs(offset);

              let translateX = offset * 290;
              if (absOffset > 1) {
                translateX = offset * 250;
              }
              const translateZ = isCenter ? 80 : -absOffset * 100;
              const rotateY = offset * -28;
              const scale = isCenter ? 1.05 : Math.max(0.88 - absOffset * 0.1, 0.7);
              const zIndex = 50 - absOffset * 10;
              const opacity = isCenter ? 1 : Math.max(0.55 - absOffset * 0.2, 0.15);

              if (absOffset > 2) return null;

              const isLatestActive = event.timeline === 'latest';

              return (
                <motion.div
                  key={event.id}
                  onClick={() => {
                    if (!isCenter) {
                      setActiveIndex(index);
                    } else {
                      setSelectedEvent(event);
                    }
                  }}
                  animate={{
                    x: translateX,
                    z: translateZ,
                    rotateY: rotateY,
                    scale: scale,
                    opacity: opacity,
                    zIndex: zIndex
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 260,
                    damping: 28,
                    mass: 0.8
                  }}
                  className={`absolute w-[310px] sm:w-[340px] h-[480px] sm:h-[500px] rounded-[12px] p-6 flex flex-col justify-between cursor-pointer transition-shadow duration-300 border ${
                    isCenter && isLatestActive
                      ? 'bg-[#070707] text-[#ffffff] border-[#070707] shadow-2xl ring-1 ring-white/10'
                      : isCenter
                      ? 'bg-[#ffffff] text-[#070707] border-[#c4c6d0] shadow-xl'
                      : 'bg-[#ffffff]/80 text-[#070707] border-[#c4c6d0] shadow-sm backdrop-blur-sm'
                  }`}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Card Top: Badges & Timeline */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className={`text-[10px] font-mono tracking-[0.5px] uppercase px-2.5 py-1 rounded-full ${
                          isCenter && isLatestActive
                            ? 'bg-[#ffffff] text-[#070707] font-semibold'
                            : 'bg-[#eeeeef] text-[#44474e] font-medium'
                        }`}
                      >
                        {event.badge}
                      </span>
                      <span
                        className={`text-[11px] font-mono tracking-[0.25px] ${
                          isCenter && isLatestActive ? 'text-[#ffffff]/80' : 'text-[#44474e]'
                        }`}
                      >
                        {event.date}
                      </span>
                    </div>

                    <p
                      className={`text-[11px] font-mono tracking-[0.25px] uppercase mb-1 ${
                        isCenter && isLatestActive ? 'text-[#ffffff]/60' : 'text-[#74777f]'
                      }`}
                    >
                      {event.subtitle}
                    </p>

                    <h2
                      className={`text-[23px] font-normal tracking-[0px] uppercase leading-tight mb-2 ${
                        isCenter && isLatestActive ? 'text-[#ffffff]' : 'text-[#070707]'
                      }`}
                    >
                      {event.title}
                    </h2>

                    {/* Architectural Floorplan / Seating Container */}
                    <div className="w-full my-2 relative group">
                      <div
                        className={`w-full h-[115px] rounded-[8px] overflow-hidden border flex items-center justify-center p-1.5 relative transition-all ${
                          isCenter && isLatestActive
                            ? 'bg-[#111113] border-[#ffffff]/20 shadow-inner'
                            : 'bg-[#eeeeef] border-[#c4c6d0]'
                        }`}
                      >
                        <img
                          src={event.seatingPlan}
                          alt={`${event.title} Seating Layout`}
                          className="w-full h-full object-contain pointer-events-none rounded-[4px]"
                        />
                        <div className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/75 backdrop-blur-sm text-[8px] font-mono text-white flex items-center gap-1 uppercase tracking-wider">
                          <Maximize2 className="w-2.5 h-2.5 text-white/80" />
                          <span>Denah Tempat Duduk</span>
                        </div>
                        {event.isRealFloorplan && (
                          <div className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded bg-fuchsia-950/80 border border-fuchsia-500/40 text-[7.5px] font-mono text-fuchsia-200 uppercase">
                            VIP &amp; Booth Layout
                          </div>
                        )}
                      </div>
                    </div>

                    <p
                      className={`text-[9.5px] font-medium tracking-[0.25px] uppercase max-w-[260px] leading-snug line-clamp-2 ${
                        isCenter && isLatestActive ? 'text-[#ffffff]/90' : 'text-[#44474e]'
                      }`}
                    >
                      {event.lineupText}
                    </p>
                  </div>

                  {/* Card Bottom: Metadata & Action CTAs */}
                  <div className="flex flex-col gap-2.5">
                    <div
                      className={`flex items-center justify-between text-[11px] font-mono pt-2 border-t ${
                        isCenter && isLatestActive
                          ? 'border-[#ffffff]/20 text-[#ffffff]/80'
                          : 'border-[#c4c6d0] text-[#44474e]'
                      }`}
                    >
                      <span className="font-semibold">{event.status}</span>
                      <span>{event.city}</span>
                    </div>

                    {/* Button System */}
                    <div className="grid grid-cols-2 gap-2">
                      {event.timeline === 'past' ? (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedEvent(event);
                          }}
                          className="w-full py-2.5 rounded-full bg-[#eeeeef] hover:bg-[#e2e2e3] text-[#070707] border border-[#c4c6d0] font-medium text-[12px] tracking-[0.1px] transition-all col-span-2 flex items-center justify-center gap-1.5"
                        >
                          <Archive className="w-3.5 h-3.5" />
                          <span>View Archive</span>
                        </button>
                      ) : event.timeline === 'upcoming' ? (
                        <>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedEvent(event);
                            }}
                            className="w-full py-2 rounded-full bg-[#070707] text-[#ffffff] font-medium text-[12px] tracking-[0.1px] hover:bg-[#202020] active:scale-95 transition-all"
                          >
                            Waitlist
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedEvent(event);
                            }}
                            className="w-full py-2 rounded-full bg-[#ffffff] text-[#070707] border border-[#c4c6d0] font-medium text-[12px] tracking-[0.1px] hover:bg-[#f3f3f4] active:scale-95 transition-all"
                          >
                            Details
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedEvent(event);
                            }}
                            className="w-full py-2 rounded-full bg-[#ffffff] text-[#070707] font-medium text-[12px] tracking-[0.1px] hover:bg-[#f3f3f4] active:scale-95 transition-all flex items-center justify-center gap-1.5 shadow-sm"
                          >
                            <Ticket className="w-3.5 h-3.5" />
                            <span>RSVP</span>
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedEvent(event);
                            }}
                            className="w-full py-2 rounded-full bg-transparent hover:bg-[#ffffff]/10 text-[#ffffff] border border-[#ffffff]/30 font-medium text-[12px] tracking-[0.1px] transition-all"
                          >
                            Floorplan
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Carousel Arrows */}
          <button
            onClick={handlePrev}
            aria-label="Previous event"
            className="absolute left-0 sm:left-2 top-1/2 -translate-y-1/2 z-50 w-11 h-11 rounded-full bg-[#ffffff] border border-[#c4c6d0] shadow-md flex items-center justify-center text-[#070707] hover:bg-[#f3f3f4] active:scale-90 transition-transform"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={handleNext}
            aria-label="Next event"
            className="absolute right-0 sm:right-2 top-1/2 -translate-y-1/2 z-50 w-11 h-11 rounded-full bg-[#ffffff] border border-[#c4c6d0] shadow-md flex items-center justify-center text-[#070707] hover:bg-[#f3f3f4] active:scale-90 transition-transform"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Carousel Pagination Dots */}
        <div className="flex items-center gap-2 mt-6">
          {EVENTS.map((event, i) => (
            <button
              key={event.id}
              onClick={() => setActiveIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === activeIndex ? 'w-8 bg-[#070707]' : 'w-2 bg-[#c4c6d0] hover:bg-[#74777f]'
              }`}
              aria-label={`Go to event ${i + 1}`}
            />
          ))}
        </div>
      </main>

      {/* Interactive Dedicated Seating Plan Showcase Section */}
      <section className="w-full max-w-[1280px] mx-auto px-6 sm:px-16 py-16 border-t border-[#c4c6d0]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#ffffff] border border-[#c4c6d0] rounded-[16px] p-6 sm:p-10 shadow-sm"
        >
          {/* Left Description Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-[11px] font-mono uppercase tracking-[0.5px] px-2.5 py-0.5 rounded-full bg-[#070707] text-[#ffffff] font-medium">
                  Flagship Blueprint
                </span>
                <span className="text-xs font-mono text-[#44474e]">Atrium Kaca SCBD</span>
              </div>
              <h2 className="text-[28px] sm:text-[34px] font-normal leading-tight tracking-tight text-[#070707] mb-3">
                Denah &amp; Arsitektur Tempat Duduk
              </h2>
              <p className="text-sm text-[#44474e] leading-relaxed mb-6">
                Tata letak resmi Midnight Flicker menghadirkan <strong>VIP Perimeter Booths (V1 - V7)</strong>, <strong>Center Regular Tables (R1 - R6)</strong>, <strong>Interactive Bar Stools</strong>, dan <strong>DJ Set</strong> dengan akustik soundstage 360°.
              </p>

              {/* Zone Breakdown Chips */}
              <div className="grid grid-cols-2 gap-2 mb-6">
                <div className="p-3 rounded-[8px] bg-[#f9f9f9] border border-[#c4c6d0]">
                  <p className="text-[10px] font-mono uppercase text-[#74777f]">Zone VIP V1 - V7</p>
                  <p className="text-xs font-semibold text-[#070707]">Perimeter Sofa Booths</p>
                </div>
                <div className="p-3 rounded-[8px] bg-[#f9f9f9] border border-[#c4c6d0]">
                  <p className="text-[10px] font-mono uppercase text-[#74777f]">Zone Floor R1 - R6</p>
                  <p className="text-xs font-semibold text-[#070707]">Center Diamond Tables</p>
                </div>
                <div className="p-3 rounded-[8px] bg-[#f9f9f9] border border-[#c4c6d0]">
                  <p className="text-[10px] font-mono uppercase text-[#74777f]">Soundstage</p>
                  <p className="text-xs font-semibold text-[#070707]">DJ Set Center-West</p>
                </div>
                <div className="p-3 rounded-[8px] bg-[#f9f9f9] border border-[#c4c6d0]">
                  <p className="text-[10px] font-mono uppercase text-[#74777f]">Bar Area</p>
                  <p className="text-xs font-semibold text-[#070707]">12 Bar Stool Array</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setSelectedEvent(EVENTS[2])}
                className="px-6 py-3 rounded-full bg-[#070707] text-[#ffffff] text-xs font-medium hover:bg-[#202020] active:scale-95 transition-all flex items-center gap-2 shadow-sm"
              >
                <Ticket className="w-3.5 h-3.5" />
                <span>Pesan Kursi VIP / RSVP</span>
              </button>
              <button
                onClick={() => setIsZoomFloorplan(true)}
                className="px-5 py-3 rounded-full bg-[#eeeeef] hover:bg-[#e2e2e3] text-[#070707] border border-[#c4c6d0] text-xs font-medium active:scale-95 transition-all flex items-center gap-1.5"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Perbesar Denah</span>
              </button>
            </div>
          </div>

          {/* Right Blueprint High-Res Preview */}
          <div className="lg:col-span-7">
            <div 
              onClick={() => setIsZoomFloorplan(true)}
              className="relative group cursor-zoom-in rounded-[12px] overflow-hidden border border-[#c4c6d0] bg-[#070707] aspect-[4/3] flex items-center justify-center p-3 shadow-md hover:shadow-xl transition-all"
            >
              <img
                src={MIDNIGHT_FLICKER_SEATING}
                alt="Denah Tempat Duduk Midnight Flicker"
                className="w-full h-full object-contain rounded-[8px] group-hover:scale-[1.02] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                <span className="px-4 py-2 rounded-full bg-white text-black text-xs font-medium flex items-center gap-2 shadow-lg">
                  <Maximize2 className="w-4 h-4" />
                  Klik untuk Zoom Detail
                </span>
              </div>
              <div className="absolute top-3 left-3 px-2 py-1 rounded bg-black/70 backdrop-blur-sm border border-white/20 text-[9px] font-mono text-white uppercase tracking-wider">
                Original High-Res Seating Map
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Solstice Curatorial Standards Section */}
      <section className="w-full max-w-[1280px] mx-auto px-6 sm:px-16 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="p-6 rounded-[12px] bg-[#ffffff] border border-[#c4c6d0]">
            <Layers className="w-5 h-5 text-[#070707] mb-3" />
            <h3 className="text-base font-semibold text-[#070707] mb-1">Akustik Ruang Terkurasi</h3>
            <p className="text-xs text-[#44474e] leading-relaxed">
              Setiap venue dikalibrasi secara spasial dengan sound system point-source analog untuk menjaga dinamika frekuensi rendah.
            </p>
          </div>
          <div className="p-6 rounded-[12px] bg-[#ffffff] border border-[#c4c6d0]">
            <Sparkles className="w-5 h-5 text-[#070707] mb-3" />
            <h3 className="text-base font-semibold text-[#070707] mb-1">Tata Cahaya Monolitik</h3>
            <p className="text-xs text-[#44474e] leading-relaxed">
              Instalasi cahaya kinetik dan proyeksi visual gelap yang dirancang menyatu dengan ritme selectors dan denah meja.
            </p>
          </div>
          <div className="p-6 rounded-[12px] bg-[#ffffff] border border-[#c4c6d0]">
            <ShieldCheck className="w-5 h-5 text-[#070707] mb-3" />
            <h3 className="text-base font-semibold text-[#070707] mb-1">Kapasitas Terbatas</h3>
            <p className="text-xs text-[#44474e] leading-relaxed">
              Sistem reservasi meja dan pre-sale terjadwal untuk menjamin kenyamanan interaksi dan atmosfer intim setiap sesi.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Fullscreen Blueprint Lightbox Modal */}
      <AnimatePresence>
        {isZoomFloorplan && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsZoomFloorplan(false)}
              className="fixed inset-0 bg-[#070707]/80 backdrop-blur-[10px] -z-10"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-4xl bg-[#141416] border border-[#ffffff]/20 rounded-[16px] p-6 text-[#ffffff] shadow-2xl flex flex-col max-h-[90vh]"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#ffffff]/15 mb-4">
                <div>
                  <span className="text-[10px] font-mono uppercase text-[#ffffff]/60 tracking-wider block mb-0.5">
                    Solstice Architectural Blueprint
                  </span>
                  <h3 className="text-lg font-normal text-white">Denah Tempat Duduk • Midnight Flicker</h3>
                </div>
                <button
                  onClick={() => setIsZoomFloorplan(false)}
                  className="p-2 rounded-full bg-[#ffffff]/10 hover:bg-[#ffffff]/20 text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-auto flex items-center justify-center p-2 rounded-[8px] bg-[#070707]">
                <img
                  src={MIDNIGHT_FLICKER_SEATING}
                  alt="Full Denah Tempat Duduk Midnight Flicker"
                  className="w-full h-auto max-h-[65vh] object-contain rounded"
                />
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#ffffff]/70 border-t border-[#ffffff]/15 mt-4">
                <div className="flex items-center gap-4 text-[11px] font-mono">
                  <span>V1-V7: VIP Perimeter</span>
                  <span>R1-R6: Regular Floor</span>
                  <span>Bar: 12 Stools</span>
                </div>
                <button
                  onClick={() => {
                    setIsZoomFloorplan(false);
                    setSelectedEvent(EVENTS[2]);
                  }}
                  className="px-5 py-2 rounded-full bg-[#ffffff] text-[#070707] font-medium text-xs hover:bg-[#eeeeef] active:scale-95 transition-all"
                >
                  Lanjut ke Form Reservasi
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Event Details / RSVP Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedEvent(null)}
              className="fixed inset-0 bg-[#070707]/60 backdrop-blur-[6px] -z-10"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-md bg-[#ffffff] border border-[#c4c6d0] rounded-[12px] p-6 sm:p-8 text-[#070707] shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-[11px] font-mono uppercase text-[#44474e] tracking-[0.5px] block mb-1">
                    {selectedEvent.timelineLabel}
                  </span>
                  <h3 className="text-[24px] font-normal leading-tight text-[#070707]">
                    {selectedEvent.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="p-1.5 rounded-full bg-[#eeeeef] hover:bg-[#e2e2e3] text-[#070707] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-[13px] text-[#44474e] leading-[18px] mb-4">
                {selectedEvent.description}
              </p>

              {/* Seating Plan Detail in Modal */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase text-[#74777f] mb-1.5">
                  <span>Denah Tempat Duduk</span>
                  {selectedEvent.isRealFloorplan && (
                    <button
                      type="button"
                      onClick={() => setIsZoomFloorplan(true)}
                      className="text-indigo-600 hover:underline flex items-center gap-1"
                    >
                      <Maximize2 className="w-3 h-3" />
                      Perbesar
                    </button>
                  )}
                </div>
                <div className="w-full h-40 rounded-[8px] bg-[#141416] p-2 border border-[#c4c6d0] flex items-center justify-center overflow-hidden relative">
                  <img
                    src={selectedEvent.seatingPlan}
                    alt={`${selectedEvent.title} Seating Plan`}
                    className="w-full h-full object-contain rounded"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 p-3 rounded-[8px] bg-[#f3f3f4] border border-[#c4c6d0] mb-4 text-xs">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-[#070707]" />
                  <div>
                    <p className="text-[#74777f] text-[9px] uppercase font-mono">Date</p>
                    <p className="font-semibold text-[#070707]">{selectedEvent.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#070707]" />
                  <div>
                    <p className="text-[#74777f] text-[9px] uppercase font-mono">Location</p>
                    <p className="font-semibold text-[#070707]">{selectedEvent.city}</p>
                  </div>
                </div>
              </div>

              {selectedEvent.timeline === 'past' ? (
                <div className="p-4 rounded-[8px] bg-[#eeeeef] border border-[#c4c6d0] text-center">
                  <p className="text-xs text-[#44474e] mb-3">
                    This gathering has concluded. Archive telemetry and audio tapes are stored in the network.
                  </p>
                  <button
                    onClick={() => setSelectedEvent(null)}
                    className="w-full py-2.5 rounded-full bg-[#070707] text-[#ffffff] font-medium text-xs hover:bg-[#202020] transition-colors"
                  >
                    Close Archive
                  </button>
                </div>
              ) : (
                <form onSubmit={handleRsvpSubmit} className="space-y-3">
                  <div>
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-[8px] bg-[#ffffff] border border-[#c4c6d0] text-[#070707] text-xs focus:outline-none focus:border-[#070707] transition-colors placeholder:text-[#74777f]"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      required
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-[8px] bg-[#ffffff] border border-[#c4c6d0] text-[#070707] text-xs focus:outline-none focus:border-[#070707] transition-colors placeholder:text-[#74777f]"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting || formSuccess}
                    className="w-full py-2.5 rounded-full bg-[#070707] text-[#ffffff] font-medium text-xs hover:bg-[#202020] active:scale-98 transition-all flex items-center justify-center gap-2 mt-3"
                  >
                    {formSuccess ? (
                      <span className="flex items-center gap-1.5 text-emerald-600">
                        <CheckCircle2 className="w-4 h-4" />
                        {selectedEvent.timeline === 'upcoming' ? 'Waitlist Confirmed' : 'RSVP Confirmed'}
                      </span>
                    ) : (
                      <span>
                        {selectedEvent.timeline === 'upcoming'
                          ? 'Join Priority Waitlist'
                          : `Confirm RSVP (${selectedEvent.price})`}
                      </span>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="w-full border-t border-[#c4c6d0] py-6 px-6 sm:px-16 text-xs text-[#44474e] flex flex-col sm:flex-row items-center justify-between gap-4 max-w-[1280px] mx-auto bg-[#f9f9f9]">
        <div className="flex items-center gap-2">
          <span className="text-[#070707] font-bold">SOLSTICE</span>
          <span>/ Flux House Independent Event Culture</span>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/" className="hover:text-[#070707] transition-colors">
            ← Back to Flux House Media Hub
          </Link>
          <span className="font-mono text-[10px]">© 2026 MONOLITH SOLSTICE</span>
        </div>
      </footer>
    </div>
  );
}
