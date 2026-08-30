'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  X,
  CheckCircle2,
  Layers,
  Sparkles,
  Calendar,
  MapPin,
  Maximize2
} from 'lucide-react';

const ORGANIZERS = [
  {
    id: 'solstice',
    number: '01',
    name: 'Solstice',
    tagline: 'Spatial Gatherings & Night Architecture',
    cities: 'Jakarta / Bandung / Bali',
    status: 'Active',
    isLive: true,
    description: 'Immersive music, art, and after-dark gatherings shaped around pure acoustics, kinetic light, and curated selectors.',
    spotlight: {
      title: 'Midnight Flicker',
      date: '18 Jul 2026',
      city: 'Jakarta',
      badge: 'RSVP Open'
    },
    href: '/solstice'
  },
  {
    id: 'meridian-studio',
    number: '02',
    name: 'Meridian Studio',
    tagline: 'Architectural Listening Rooms',
    cities: 'Bandung / Yogyakarta',
    status: 'Coming Soon',
    isLive: false,
    description: 'Acoustic sanctuaries and intimate seated listening sessions built with custom point-source analog sound systems.',
    spotlight: {
      title: 'Analogue Memory 01',
      date: 'Sep 2026',
      city: 'Bandung',
      badge: 'Curating'
    },
    href: '#'
  },
  {
    id: 'northline-assembly',
    number: '03',
    name: 'Northline Assembly',
    tagline: 'Kinetic Exhibitions & Spatial Pavilions',
    cities: 'Surabaya / Jakarta',
    status: 'Coming Soon',
    isLive: false,
    description: 'Temporary industrial pavilions, kinetic light sculptures, and forward-thinking visual dialogues by cross-disciplinary artists.',
    spotlight: {
      title: 'Pavilion / Revolve',
      date: 'Oct 2026',
      city: 'Surabaya',
      badge: 'Submissions'
    },
    href: '#'
  },
  {
    id: 'common-field',
    number: '04',
    name: 'Common Field',
    tagline: 'Open-Air Gatherings & Dialogues',
    cities: 'Bali / Ubud / Lombok',
    status: 'Coming Soon',
    isLive: false,
    description: 'Curated outdoor gatherings, natural wine harvests, and community conversations celebrating local craft and slow sound.',
    spotlight: {
      title: 'Slow Residency Vol. 1',
      date: 'Nov 2026',
      city: 'Bali',
      badge: 'Concept'
    },
    href: '#'
  }
];

export default function FluxHouseHomePage() {
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitDone, setSubmitDone] = useState(false);
  const [formValues, setFormValues] = useState({
    name: '',
    collective: '',
    email: '',
    city: '',
    note: ''
  });
  const submitTimerRef = useRef(null);
  const resetTimerRef = useRef(null);

  useEffect(() => () => {
    clearTimeout(submitTimerRef.current);
    clearTimeout(resetTimerRef.current);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    submitTimerRef.current = setTimeout(() => {
      setIsSubmitting(false);
      setSubmitDone(true);
      resetTimerRef.current = setTimeout(() => {
        setSubmitDone(false);
        setIsSubmitOpen(false);
        setFormValues({ name: '', collective: '', email: '', city: '', note: '' });
      }, 1400);
    }, 500);
  };

  return (
    <div className="min-h-[100dvh] w-full bg-[#f9f9f9] text-[#070707] font-sans selection:bg-[#070707] selection:text-[#ffffff] flex flex-col justify-between overflow-x-hidden">
      {/* Sticky Ultra-Clean Header */}
      <header className="sticky top-0 z-50 w-full border-b border-[#c4c6d0] bg-[#f9f9f9]/70 backdrop-blur-[20px]">
        <div className="max-w-[1280px] mx-auto h-16 sm:h-20 px-6 sm:px-16 flex items-center justify-between">
          <Link href="/" className="font-semibold text-lg tracking-tight text-[#070707]">
            Flux House
          </Link>

          <div className="flex items-center gap-4">
            <span className="text-xs uppercase font-mono tracking-[0.5px] text-[#44474e]">
              Independent Event Culture
            </span>
            <Link
              href="/solstice"
              className="px-4 py-2 rounded-full bg-[#070707] text-[#ffffff] text-xs font-medium hover:bg-[#202020] active:scale-95 transition-all shadow-sm flex items-center gap-1.5"
            >
              <span>Solstice</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Main Experience Body */}
      <main className="flex-1 max-w-[1280px] mx-auto w-full px-6 sm:px-16 py-14 sm:py-20 flex flex-col">
        {/* Apple-style Hero Section */}
        <section className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <motion.p 
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs uppercase font-mono tracking-[0.5px] text-[#44474e] mb-3"
          >
            The Independent Event Platform
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="text-[44px] sm:text-[64px] md:text-[72px] font-normal leading-[1.05] tracking-[-0.03em] text-[#070707] mb-6"
          >
            Where culture finds its floor.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm sm:text-base text-[#44474e] max-w-xl mx-auto leading-relaxed mb-8"
          >
            A curated ecosystem of independent event organizers, listening rooms, kinetic art spaces, and intimate community gatherings across Indonesia.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center gap-3"
          >
            <Link
              href="/solstice"
              className="px-6 py-3 rounded-full bg-[#070707] text-[#ffffff] text-xs font-medium hover:bg-[#202020] active:scale-95 transition-all shadow-sm flex items-center gap-2"
            >
              <span>Explore Solstice Event</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <button
              onClick={() => setIsSubmitOpen(true)}
              className="px-6 py-3 rounded-full bg-[#eeeeef] hover:bg-[#e2e2e3] text-[#070707] border border-[#c4c6d0] text-xs font-medium active:scale-95 transition-all"
            >
              Submit Collective
            </button>
          </motion.div>
        </section>

        {/* Featured Collective Grid with Scroll Animations */}
        <section className="mb-20">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#c4c6d0]">
            <div>
              <span className="text-xs uppercase font-mono tracking-[0.5px] text-[#44474e] block mb-1">
                Curated Organizers
              </span>
              <h2 className="text-xl sm:text-2xl font-normal tracking-tight text-[#070707]">
                Featured Collectives
              </h2>
            </div>
            <span className="text-xs font-mono text-[#44474e]">04 Spaces</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ORGANIZERS.map((eo, index) => (
              <motion.div
                key={eo.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={`p-6 sm:p-8 rounded-[12px] border transition-all duration-300 flex flex-col justify-between ${
                  eo.isLive
                    ? 'bg-[#070707] text-[#ffffff] border-[#070707] shadow-lg'
                    : 'bg-[#ffffff] text-[#070707] border-[#c4c6d0] hover:border-[#74777f]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs opacity-60">No. {eo.number}</span>
                    <span
                      className={`text-[10px] font-mono tracking-[0.5px] uppercase px-2.5 py-1 rounded-full ${
                        eo.isLive
                          ? 'bg-[#ffffff] text-[#070707] font-semibold'
                          : 'bg-[#eeeeef] text-[#44474e]'
                      }`}
                    >
                      {eo.status}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-normal tracking-tight mb-2 uppercase">
                    {eo.name}
                  </h3>
                  <p className={`text-xs font-mono mb-4 ${eo.isLive ? 'text-[#ffffff]/70' : 'text-[#74777f]'}`}>
                    {eo.tagline}
                  </p>
                  <p className={`text-sm leading-relaxed mb-6 ${eo.isLive ? 'text-[#ffffff]/90' : 'text-[#44474e]'}`}>
                    {eo.description}
                  </p>
                </div>

                <div>
                  {/* Spotlight Box */}
                  <div
                    className={`p-4 rounded-[8px] border mb-6 flex items-center justify-between ${
                      eo.isLive
                        ? 'bg-[#141416] border-[#ffffff]/20 text-[#ffffff]'
                        : 'bg-[#f3f3f4] border-[#c4c6d0] text-[#070707]'
                    }`}
                  >
                    <div>
                      <span className="text-[10px] font-mono uppercase opacity-70 block mb-0.5">
                        Latest Spotlight
                      </span>
                      <p className="font-semibold text-xs">{eo.spotlight.title}</p>
                      <p className="text-[11px] opacity-70 font-mono">
                        {eo.spotlight.date} • {eo.spotlight.city}
                      </p>
                    </div>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                        eo.isLive
                          ? 'bg-[#ffffff]/10 border-[#ffffff]/30 text-[#ffffff]'
                          : 'bg-[#ffffff] border-[#c4c6d0] text-[#070707]'
                      }`}
                    >
                      {eo.spotlight.badge}
                    </span>
                  </div>

                  {/* Action Link */}
                  {eo.isLive ? (
                    <Link
                      href={eo.href}
                      className="w-full py-2.5 rounded-full bg-[#ffffff] text-[#070707] font-medium text-xs hover:bg-[#f3f3f4] active:scale-95 transition-transform flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      <span>Explore {eo.name} (Denah &amp; Coverflow)</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  ) : (
                    <button
                      disabled
                      className="w-full py-2.5 rounded-full bg-[#eeeeef] text-[#74777f] font-medium text-xs cursor-not-allowed border border-[#c4c6d0]"
                    >
                      Coming Soon
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Minimal Ethos Manifesto Section with Scroll Animation */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          id="ethos" 
          className="p-8 sm:p-12 rounded-[12px] bg-[#ffffff] border border-[#c4c6d0] mb-12 shadow-sm"
        >
          <div className="max-w-2xl">
            <span className="text-xs uppercase font-mono tracking-[0.5px] text-[#44474e] block mb-2">
              Curatorial Ethos
            </span>
            <h3 className="text-[28px] sm:text-[32px] font-normal tracking-[-0.25px] text-[#070707] leading-tight mb-4">
              A home for independent organizers and their audiences.
            </h3>
            <p className="text-sm text-[#44474e] leading-relaxed mb-6">
              Flux House dibangun sebagai ruang kurasi media yang memberi otonomi penuh bagi kolektif kreatif dalam merancang arsitektur suara, tata cahaya, dan interaksi komunitas tanpa distorsi komersial.
            </p>

            <button
              onClick={() => setIsSubmitOpen(true)}
              className="px-5 py-2.5 rounded-full bg-[#070707] text-[#ffffff] text-xs font-medium hover:bg-[#202020] active:scale-95 transition-all"
            >
              Submit Your Collective
            </button>
          </div>
        </motion.section>
      </main>

      {/* Submit Modal */}
      <AnimatePresence>
        {isSubmitOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsSubmitOpen(false)}
              className="fixed inset-0 bg-[#070707]/60 backdrop-blur-[6px] -z-10"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-md bg-[#ffffff] border border-[#c4c6d0] rounded-[12px] p-6 sm:p-8 text-[#070707] shadow-2xl"
            >
              <div className="flex justify-between items-start mb-5">
                <div>
                  <span className="text-[11px] font-mono uppercase text-[#44474e] tracking-[0.5px] block mb-1">
                    Curation Review
                  </span>
                  <h3 className="text-[24px] font-normal leading-tight text-[#070707]">
                    Submit Your Collective
                  </h3>
                </div>
                <button
                  onClick={() => setIsSubmitOpen(false)}
                  className="p-1.5 rounded-full bg-[#eeeeef] hover:bg-[#e2e2e3] text-[#070707] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-[14px] text-[#44474e] leading-[20px] mb-5">
                Ajukan event organizer atau kolektif kreatif Anda untuk kurasi dan kuratorial di Flux House.
              </p>

              <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={formValues.name}
                    onChange={(e) => setFormValues({ ...formValues, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-[8px] bg-[#ffffff] border border-[#c4c6d0] text-[#070707] text-xs focus:outline-none focus:border-[#070707] transition-colors placeholder:text-[#74777f]"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    required
                    placeholder="Collective / EO Name"
                    value={formValues.collective}
                    onChange={(e) => setFormValues({ ...formValues, collective: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-[8px] bg-[#ffffff] border border-[#c4c6d0] text-[#070707] text-xs focus:outline-none focus:border-[#070707] transition-colors placeholder:text-[#74777f]"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    required
                    placeholder="Contact Email"
                    value={formValues.email}
                    onChange={(e) => setFormValues({ ...formValues, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-[8px] bg-[#ffffff] border border-[#c4c6d0] text-[#070707] text-xs focus:outline-none focus:border-[#070707] transition-colors placeholder:text-[#74777f]"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    required
                    placeholder="Base City (e.g. Jakarta, Bandung, Bali)"
                    value={formValues.city}
                    onChange={(e) => setFormValues({ ...formValues, city: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-[8px] bg-[#ffffff] border border-[#c4c6d0] text-[#070707] text-xs focus:outline-none focus:border-[#070707] transition-colors placeholder:text-[#74777f]"
                  />
                </div>
                <div>
                  <textarea
                    placeholder="Brief concept / artist portfolio link..."
                    rows={3}
                    value={formValues.note}
                    onChange={(e) => setFormValues({ ...formValues, note: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-[8px] bg-[#ffffff] border border-[#c4c6d0] text-[#070707] text-xs focus:outline-none focus:border-[#070707] transition-colors placeholder:text-[#74777f] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || submitDone}
                  className="w-full py-2.5 rounded-full bg-[#070707] text-[#ffffff] font-medium text-xs hover:bg-[#202020] active:scale-98 transition-all flex items-center justify-center gap-2 mt-2"
                >
                  {submitDone ? (
                    <span className="flex items-center gap-1.5 text-emerald-600">
                      <CheckCircle2 className="w-4 h-4" />
                      Application Submitted
                    </span>
                  ) : (
                    <span>Submit Proposal</span>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="w-full border-t border-[#c4c6d0] py-6 px-6 sm:px-16 text-xs text-[#44474e] flex flex-col sm:flex-row items-center justify-between gap-4 max-w-[1280px] mx-auto bg-[#f9f9f9]">
        <div className="flex items-center gap-2">
          <span className="text-[#070707] font-bold">FLUX HOUSE</span>
          <span>/ Independent Event Culture</span>
        </div>
        <span className="font-mono text-[10px]">© 2026 FLUX HOUSE</span>
      </footer>
    </div>
  );
}
