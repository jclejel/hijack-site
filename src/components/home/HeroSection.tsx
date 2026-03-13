'use client'

import { useEffect, useRef } from 'react'
import { ChevronDown } from 'lucide-react'
import { motion } from 'framer-motion'

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay blocked — video stays paused, which is acceptable
      })
    }
  }, [])

  return (
    <section className="relative w-full h-[100svh] min-h-[600px] overflow-hidden -mt-20">
      {/* Video Background */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        src="/assets/video/hero.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 gradient-overlay" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end section-x pb-16 md:pb-24 max-w-screen-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <span className="inline-block mb-4 text-xs font-semibold tracking-[0.2em] uppercase text-accent-cyber">
            Cybersecurity · AI · Intelligence
          </span>
          <h1 className="font-display font-extrabold text-white text-balance leading-[1.05] text-[clamp(2.5rem,7vw,5.5rem)]">
            Stay Ahead of the{' '}
            <span className="text-accent-cyber">Threat Curve.</span>
          </h1>
          <p className="mt-6 text-[clamp(1rem,2vw,1.25rem)] text-white/75 max-w-xl leading-relaxed">
            In-depth analysis, breaking news, and expert perspectives on cybersecurity and artificial intelligence.
          </p>
        </motion.div>
      </div>

      {/* Scroll Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-white/50"
      >
        <span className="text-[10px] tracking-[0.2em] uppercase">Scroll</span>
        <ChevronDown size={16} className="animate-bounce" />
      </motion.div>
    </section>
  )
}
