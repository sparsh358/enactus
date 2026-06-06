import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const stripImages = [
  {
    src: '/images/green-haven.jpg',
    caption: 'Project Green Haven',
    tag: 'Environment'
  },
  {
    src: '/images/pehchan-team.jpg',
    caption: 'Project Pehchaan Team',
    tag: 'Social Upliftment'
  },
  {
    src: '/images/project-green-haven-1.jpg',
    caption: 'Eco-friendly Cultivation',
    tag: 'Green Haven'
  },
  {
    src: '/images/project-green-haven-3.jpg',
    caption: 'Sustaining Ecosystems',
    tag: 'Sustainability'
  },
  {
    src: '/images/skill-dev-program-1.jpg',
    caption: 'Empowerment & Growth',
    tag: 'Skill Dev'
  },
  {
    src: '/images/skill-dev-program-7.jpg',
    caption: 'Vocational Training',
    tag: 'Community'
  },
  {
    src: '/images/skill-dev-program-8.jpg',
    caption: 'Building Livelihoods',
    tag: 'Impact'
  }
];

export const PhotoMovingStrip = () => {
  // Triple the array to guarantee absolute seamlessness across widescreen displays
  const tripleImages = [...stripImages, ...stripImages, ...stripImages];

  return (
    <section className="relative bg-[#0a0a0a] py-20 overflow-hidden border-t border-white/5">
      {/* Dynamic Background Glows */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-yellow-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 mb-12 relative z-10 text-center md:text-left">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-400 text-[11px] font-bold tracking-widest uppercase mb-4">
              <Sparkles size={12} className="animate-pulse text-amber-400" />
              <span>Moments of Impact</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight uppercase leading-none">
              Our Journey <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-400 drop-shadow-[0_0_20px_rgba(251,191,36,0.3)]">In Action</span>
            </h2>
          </div>
          <p className="text-gray-400 text-sm md:text-base max-w-md font-light leading-relaxed text-justify pl-0 md:pl-6 md:border-l border-white/10">
            A visual chronicle of our team's hands-on social initiatives, field interactions, and vocational training sessions designed to uplift marginal communities.
          </p>
        </div>
      </div>

      {/* Marquee Track Container */}
      <div className="relative w-full overflow-hidden py-4 pause-on-hover select-none">
        
        {/* Left Fade Panel */}
        <div className="absolute left-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent z-20 pointer-events-none" />
        
        {/* Right Fade Panel */}
        <div className="absolute right-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-l from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent z-20 pointer-events-none" />

        {/* Hardware-Accelerated Marquee Wrapper */}
        <div className="flex w-max gap-6 animate-marquee">
          {tripleImages.map((img, idx) => (
            <motion.div
              key={`${img.src}-${idx}`}
              className="relative w-72 md:w-[350px] h-48 md:h-[230px] rounded-2xl overflow-hidden group border border-white/10 bg-zinc-950 flex-shrink-0 cursor-pointer shadow-[0_15px_35px_rgba(0,0,0,0.6)]"
              whileHover={{ 
                scale: 1.03,
                borderColor: 'rgba(251, 191, 36, 0.5)',
                boxShadow: '0 15px 40px -10px rgba(251, 191, 36, 0.3), 0 0 20px rgba(251, 191, 36, 0.15)'
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              {/* High-Resolution Enactus Photo */}
              <img
                src={img.src}
                alt={img.caption}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />

              {/* Dynamic Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-75 group-hover:opacity-90 transition-opacity duration-300" />

              {/* Glassmorphic Badge Tag */}
              <div className="absolute top-4 right-4 px-3 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/15 text-[10px] font-extrabold text-amber-400 tracking-widest uppercase shadow-md">
                {img.tag}
              </div>

              {/* Caption Content */}
              <div className="absolute bottom-0 left-0 right-0 p-5 transform translate-y-1.5 group-hover:translate-y-0 transition-transform duration-300 ease-out flex flex-col gap-1">
                <span className="text-[10px] font-bold uppercase text-amber-500 tracking-wider">
                  Shaheed Rajguru
                </span>
                <h4 className="text-base md:text-lg font-extrabold text-white leading-tight">
                  {img.caption}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
