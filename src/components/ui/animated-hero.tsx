'use client'

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

function Hero() {
  const [titleNumber, setTitleNumber] = useState(0);
  const titles = useMemo(
    () => ["simple", "effortless", "intelligent", "bulletproof", "effective"],
    []
  );

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (titleNumber === titles.length - 1) {
        setTitleNumber(0);
      } else {
        setTitleNumber(titleNumber + 1);
      }
    }, 2000);
    return () => clearTimeout(timeoutId);
  }, [titleNumber, titles]);

  return (
    <div className="relative w-full min-h-[100svh] flex items-center justify-center overflow-hidden -mt-20">
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{ zIndex: 0 }}
      >
        <source src="/assets/video/hero-final.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay for contrast */}
      <div className="absolute inset-0 bg-black/40 z-[1]" />

      <div className="container mx-auto relative z-10">
        <div className="flex gap-8 py-20 lg:py-32 items-center justify-center flex-col">
          <div className="flex gap-4 flex-col">
            <h1 className="text-5xl md:text-8xl max-w-4xl tracking-tighter text-center font-display font-bold text-white">
              <span className="block mb-2">AI Security made</span>
              <span className="relative flex w-full justify-center overflow-hidden text-center md:pb-4 md:pt-1 min-h-[1.5em]">
                &nbsp;
                {titles.map((title, index) => (
                  <motion.span
                    key={index}
                    className="absolute inset-x-0 font-display font-extrabold text-accent-cyber"
                    initial={{ opacity: index === 0 ? 1 : 0, y: index === 0 ? 0 : 15 }}
                    animate={
                      titleNumber === index
                        ? {
                            y: 0,
                            opacity: 1,
                          }
                        : {
                            y: titleNumber > index ? -25 : 25,
                            opacity: 0,
                          }
                    }
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  >
                    {title}.
                  </motion.span>
                ))}
              </span>
            </h1>

            <p className="text-lg md:text-xl leading-relaxed tracking-tight text-white/80 max-w-3xl text-center mx-auto">
              A research-driven intelligence group delivering strategic modules and practical frameworks for the seamless integration of AI in modern cybersecurity.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export { Hero };
