import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Target, Award, Users, Zap, Globe } from 'lucide-react';
import { ImpactCounter } from '../components/ImpactCounter';
import { ProjectCard } from '../components/ProjectCard';
import { TestimonialCard } from '../components/TestimonialCard';
import { impactStats, projects, testimonials } from '../data/mockData';
import { FunkyBackground } from '../components/FunkyBackground';

const heroBackgroundImages = [
  '/images/green-haven.jpg',
  '/images/pehchan-team.jpg',
  '/images/project-green-haven-1.jpg',
  '/images/project-green-haven-3.jpg',
  '/images/skill-dev-program-1.jpg',
  '/images/skill-dev-program-7.jpg',
  '/images/skill-dev-program-8.jpg',
  '/images/ishnakari-4.jpg',
  '/images/ishnakari-5.jpg',
  '/images/green-haven-2.jpg',
  '/images/green-haven-4.jpg',
  '/images/green-haven-5.jpg',
  '/images/sugavya-3.jpg',
  '/images/sugavya-6.jpg',
  '/images/sehej.jpg',
  '/images/sehej-cake-2.jpg',
  '/images/sehej-cake-4.jpg',
  '/images/rainbow-artist-3.jpg',
  '/images/skill-dev-2.jpg',
  '/images/skill-dev-3.jpg',
  '/images/skill-dev-9.jpg',
  '/images/glow-kunal-2.jpg'
];

const scrapbookTransformations = [
  'rotate-[2deg] translate-y-1 translate-x-1 scale-105',
  '-rotate-[3deg] -translate-y-2 -translate-x-1 scale-110',
  'rotate-[4deg] translate-x-2 -translate-y-1 scale-108',
  '-rotate-[2deg] translate-y-2 translate-x-1 scale-105',
  'rotate-[3deg] -translate-y-1 -translate-x-2 scale-110',
  '-rotate-[4deg] translate-y-1 translate-x-2 scale-107',
  'rotate-[1deg] -translate-y-2 translate-x-1 scale-105',
  '-rotate-[3deg] translate-y-2 -translate-x-2 scale-108',
  'rotate-[2deg] translate-y-1 -translate-x-1 scale-110',
  '-rotate-[2deg] -translate-y-1 translate-x-2 scale-105',
  'rotate-[4deg] -translate-y-2 -translate-x-1 scale-107',
  '-rotate-[1deg] translate-y-1 translate-x-1 scale-109',
  'rotate-[3deg] translate-y-2 translate-x-2 scale-105',
  '-rotate-[3deg] -translate-y-2 -translate-x-2 scale-108',
  'rotate-[2deg] -translate-y-1 translate-x-1 scale-110',
  '-rotate-[4deg] translate-y-2 -translate-x-1 scale-106',
  'rotate-[1deg] translate-y-1 translate-x-2 scale-108',
  '-rotate-[2deg] -translate-y-2 translate-x-1 scale-105',
  'rotate-[3deg] translate-y-1 -translate-x-2 scale-110',
  '-rotate-[3deg] translate-y-2 translate-x-1 scale-107',
  'rotate-[4deg] -translate-y-1 translate-x-2 scale-109',
  '-rotate-[2deg] translate-y-1 -translate-x-1 scale-108'
];

const Home = () => {
  // Double the images to have 44 cards, ensuring a completely full, seamless background wall on all viewports
  const denseBackgroundImages = [...heroBackgroundImages, ...heroBackgroundImages];

  return (
    <div className="min-h-screen relative overflow-hidden">
      <FunkyBackground />
      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex flex-col items-center justify-start overflow-hidden bg-transparent pb-20 pt-24 md:pt-32">
        {/* Black and White Photo Collage Background */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none bg-gradient-to-b from-[#0a0a0a] via-[#0c0c0d] to-[#070707]">
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-0 p-0 w-full h-full opacity-75 scale-110 pointer-events-auto relative z-[1]">
            {denseBackgroundImages.map((src, i) => (
              <div 
                key={i} 
                className={`relative overflow-hidden rounded-md aspect-[4/3] sm:aspect-square md:aspect-[4/3] border-2 md:border-[3px] border-white/95 bg-zinc-900 shadow-[0_6px_25px_rgba(0,0,0,0.9)] transition-all duration-500 ease-out hover:scale-[1.36] hover:rotate-0 hover:z-50 hover:shadow-[0_20px_50px_rgba(0,0,0,0.95)] ${scrapbookTransformations[i % scrapbookTransformations.length]} scale-[1.18]`}
              >
                <img
                  src={src}
                  alt=""
                  className="w-full h-full object-cover grayscale contrast-[1.05] brightness-[0.55] transition-all duration-500 hover:grayscale-0 hover:brightness-100"
                />
              </div>
            ))}
          </div>
          {/* Radial Vignette / Dark Spotlight Overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_0%,rgba(0,0,0,0.68)_85%)] z-[2] pointer-events-none" />
          {/* Linear fade to black at bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#070707] via-[#070707]/90 to-transparent z-[3] pointer-events-none" />
        </div>

        {/* Decorative Glow Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30vw] h-[30vw] bg-red-600/20 rounded-full blur-[80px] pointer-events-none z-10" />

        {/* Huge Typography (Now stacked ABOVE the image, no overlapping) */}
        <div className="relative z-10 flex flex-col items-center justify-center w-full px-4 text-center mt-4 mb-16">
          <motion.div
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="flex flex-col items-center justify-center w-full"
          >
            <h1 className="text-[15vw] md:text-[10vw] font-black text-white leading-none tracking-tighter mix-blend-overlay opacity-90 drop-shadow-2xl font-sans text-center">
              ENACTUS
            </h1>
            <h2 className="text-[5vw] md:text-[2.5vw] font-black text-white leading-none tracking-[0.2em] mix-blend-overlay opacity-70 mt-2 md:mt-4 text-center">
              SHAHEED RAJGURU
            </h2>
          </motion.div>
        </div>

        {/* Floating Stat badges on sides */}
        <div className="absolute top-32 w-full px-6 md:px-12 flex justify-between items-start text-[10px] md:text-xs font-bold tracking-[0.2em] text-white/50 z-20">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 }} className="flex space-x-2 md:space-x-6 items-center">
            <span className="hover:text-amber-400 transition-colors cursor-pointer text-amber-500/80 border border-amber-500/30 px-3 py-1 rounded-full">INNOVATION</span>
            <span className="hidden sm:inline">.</span>
            <span className="hover:text-amber-400 transition-colors cursor-pointer">ACTION</span>
            <span className="hidden sm:inline">.</span>
            <span className="hover:text-amber-400 transition-colors cursor-pointer">IMPACT</span>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 }} className="hidden md:flex space-x-6 items-center">
            <span>PROJECTS [6]</span>
            <span>.</span>
            <span>BENEFICIARIES [300+]</span>
          </motion.div>
        </div>

        {/* SVG Filter Definition for 3D Sticker Effect */}
        <svg width="0" height="0" className="absolute z-0">
          <defs>
            <filter id="sticker-effect" x="-20%" y="-20%" width="140%" height="140%">
              {/* Thicker white outline */}
              <feMorphology in="SourceAlpha" result="DILATED" operator="dilate" radius="8" />
              <feFlood floodColor="#ffffff" floodOpacity="1" result="WHITE" />
              <feComposite in="WHITE" in2="DILATED" operator="in" result="OUTLINE" />
              {/* Combine outline with image */}
              <feMerge result="MERGED">
                <feMergeNode in="OUTLINE" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
        </svg>

        {/* Foreground Character Image (3D Sticker) */}
        <motion.div
          initial={{ y: 150, opacity: 0, rotateX: 20, scale: 0.8 }}
          animate={{ y: 0, opacity: 1, rotateX: 0, scale: 1 }}
          transition={{ duration: 1.2, type: "spring", bounce: 0.4, delay: 0.3 }}
          style={{ perspective: "1000px" }}
          className="relative z-10 w-full max-w-5xl px-4 flex justify-center mb-16"
        >
          <motion.img
            animate={{ 
              y: [-10, 10, -10],
              rotateY: [-3, 3, -3],
              rotateX: [1, -1, 1]
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            src="/images/hero-img.png"
            alt="Hero Representation"
            className="w-full h-auto object-contain cursor-grab active:cursor-grabbing will-change-transform rounded-2xl"
            style={{ 
              filter: "url(#sticker-effect) drop-shadow(0 40px 30px rgba(0,0,0,0.9))",
              WebkitFilter: "url(#sticker-effect) drop-shadow(0 40px 30px rgba(0,0,0,0.9))"
            }}
            whileHover={{ scale: 1.03, rotateY: 8, rotateX: 5, translateZ: 30 }}
            drag
            dragConstraints={{ top: -20, bottom: 20, left: -20, right: 20 }}
            dragElastic={0.2}
          />
        </motion.div>

        {/* Bottom Elements (Text & Buttons) */}
        <div className="flex-1" />
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, delay: 1 }}
           className="relative z-20 flex flex-col items-center mt-auto"
        >
           <div className="text-gray-200 max-w-3xl text-center px-6 mb-8 text-base md:text-xl lg:text-2xl font-bold tracking-widest uppercase bg-gradient-to-r from-black/20 via-black/60 to-black/20 backdrop-blur-sm py-6 rounded-xl border-y border-white/5 leading-relaxed shadow-xl">
             <span className="block mb-3 drop-shadow-md">Empowering Communities Through</span>
             <span className="text-amber-500 block text-xl md:text-3xl lg:text-4xl drop-shadow-[0_0_15px_rgba(251,191,36,0.5)]">Entrepreneurial Action.</span>
           </div>

           <div className="flex flex-col sm:flex-row gap-6">
              <Link to="/projects">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(251, 191, 36, 0.4)" }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-black/50 backdrop-blur-md border border-amber-500/50 text-white hover:text-amber-400 hover:border-amber-400 px-10 py-4 rounded-full font-bold flex items-center justify-center space-x-3 transition-all uppercase tracking-widest text-xs sm:text-sm"
                >
                  <span>Explore Projects</span>
                  <ArrowRight size={18} />
                </motion.button>
              </Link>
           </div>
        </motion.div>

        {/* Bottom fade shadow */}
        <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-black via-black/90 to-transparent z-10 pointer-events-none" />
      </section>

      {/* About Section (Our Origin) */}
      <section className="py-32 bg-gradient-to-b from-[#0a0a0a] to-[#070707] relative overflow-hidden border-t border-white/5">
        {/* Dynamic Background Gradients */}
        <div className="absolute top-40 left-0 w-[40vw] h-[40vw] bg-amber-600/10 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-40 right-0 w-[40vw] h-[40vw] bg-red-600/10 rounded-full blur-[150px] animate-pulse animation-delay-2000" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay rotate-180 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
            className="text-center mb-24"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 tracking-tight uppercase">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600 drop-shadow-[0_0_15px_rgba(251,191,36,0.3)]">Origin</span>
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-amber-500 to-transparent mx-auto rounded-full" />
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left: Scrapbook Polaroid Collage */}
            <div className="lg:col-span-5 relative flex items-center justify-center h-[520px] md:h-[580px] w-full select-none px-4 order-2 lg:order-1">
              
              {/* Polaroid 1 (Left / Beneficiaries) */}
              <motion.div
                initial={{ opacity: 0, x: -60, rotate: -15 }}
                whileInView={{ opacity: 1, x: 0, rotate: -8 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                whileHover={{ 
                  scale: 1.12, 
                  rotate: 0, 
                  zIndex: 50, 
                  boxShadow: "0 30px 60px rgba(0,0,0,0.9)",
                  transition: { duration: 0.3 }
                }}
                className="absolute left-0 top-12 bg-white/95 p-3 pb-8 shadow-[0_15px_35px_rgba(0,0,0,0.85)] border border-white/10 rounded-sm w-[210px] sm:w-[240px] md:w-[260px] cursor-pointer"
              >
                {/* Vintage Tape */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-5 bg-amber-500/20 backdrop-blur-sm -rotate-3 border-x border-amber-500/10" />
                <div className="aspect-[4/3] overflow-hidden bg-zinc-900 rounded-xs">
                  <img 
                    src="/images/skill-dev-program-1.jpg" 
                    alt="Skill Training" 
                    className="w-full h-full object-cover grayscale contrast-[1.05] hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                <p className="mt-4 font-serif italic text-center text-gray-800 text-sm sm:text-base font-bold tracking-wider">
                  Skill Training, 2018
                </p>
              </motion.div>

              {/* Polaroid 2 (Center / Main Team Photo) */}
              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                whileHover={{ 
                  scale: 1.14, 
                  rotate: 0, 
                  zIndex: 50, 
                  boxShadow: "0 30px 60px rgba(0,0,0,0.9)",
                  transition: { duration: 0.3 }
                }}
                className="absolute z-20 bg-white p-3 pb-9 shadow-[0_20px_45px_rgba(0,0,0,0.9)] border border-white/10 rounded-sm w-[230px] sm:w-[270px] md:w-[290px] rotate-[3deg] cursor-pointer"
              >
                {/* Vintage Tape */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-24 h-6 bg-amber-500/30 backdrop-blur-sm rotate-2 border-x border-amber-500/10" />
                <div className="aspect-[4/3] overflow-hidden bg-zinc-900 rounded-xs">
                  <img 
                    src="/images/team-photo.png" 
                    alt="ESR Main Team" 
                    className="w-full h-full object-cover grayscale contrast-[1.05] hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                <p className="mt-4 font-serif italic text-center text-gray-800 text-sm sm:text-base font-extrabold tracking-widest">
                  ESR Family, 2024
                </p>
              </motion.div>

              {/* Polaroid 3 (Right / Empowerment Drive) */}
              <motion.div
                initial={{ opacity: 0, x: 60, rotate: 15 }}
                whileInView={{ opacity: 1, x: 0, rotate: -4 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                whileHover={{ 
                  scale: 1.12, 
                  rotate: 0, 
                  zIndex: 50, 
                  boxShadow: "0 30px 60px rgba(0,0,0,0.9)",
                  transition: { duration: 0.3 }
                }}
                className="absolute right-0 bottom-12 bg-white/95 p-3 pb-8 shadow-[0_15px_35px_rgba(0,0,0,0.85)] border border-white/10 rounded-sm w-[210px] sm:w-[240px] md:w-[260px] cursor-pointer"
              >
                {/* Vintage Tape */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-5 bg-amber-500/20 backdrop-blur-sm -rotate-1 border-x border-amber-500/10" />
                <div className="aspect-[4/3] overflow-hidden bg-zinc-900 rounded-xs">
                  <img 
                    src="/images/pehchan-team.jpg" 
                    alt="Empowerment Drive" 
                    className="w-full h-full object-cover grayscale contrast-[1.05] hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                <p className="mt-4 font-serif italic text-center text-gray-800 text-sm sm:text-base font-bold tracking-wider">
                  Empowerment Drive
                </p>
              </motion.div>

            </div>

            {/* Right: Interactive Timeline Story Flow */}
            <div className="lg:col-span-7 relative pl-12 order-1 lg:order-2">
              {/* Timeline Connector Line */}
              <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-gradient-to-b from-amber-500/80 via-red-500/40 to-transparent z-0" />

              <div className="space-y-12 relative z-10">
                {/* Milestone 1 */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6 }}
                  className="relative group flex items-start space-x-6"
                >
                  <div className="absolute -left-11 mt-1 p-2 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-xl text-black shadow-lg shadow-amber-500/20 z-10 border border-amber-500/30 transition-transform duration-300 group-hover:scale-110">
                    <Globe size={20} />
                  </div>
                  <div className="flex-1 bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-amber-500/25 p-6 rounded-2xl shadow-xl transition-all duration-300 group-hover:shadow-[0_15px_30px_rgba(0,0,0,0.5)]">
                    <span className="text-xs text-amber-500 font-bold uppercase tracking-widest">Global Platform</span>
                    <h3 className="text-xl font-bold text-white mt-1 group-hover:text-amber-400 transition-colors">Global Footprint</h3>
                    <p className="text-gray-400 mt-3 text-sm leading-relaxed text-justify">
                      Enactus is a global, non-profit organization present in <span className="text-white font-semibold">33+ countries</span>, uniting students, academic leaders, and business professionals to create sustainable, entrepreneurial solutions. Driven by the philosophy of Entrepreneurial Action, it equips students to turn ideas into scalable real-world impact.
                    </p>
                  </div>
                </motion.div>

                {/* Milestone 2 */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: 0.15 }}
                  className="relative group flex items-start space-x-6"
                >
                  <div className="absolute -left-11 mt-1 p-2 bg-gradient-to-r from-red-500 to-amber-500 rounded-xl text-white shadow-lg shadow-red-500/20 z-10 border border-red-500/30 transition-transform duration-300 group-hover:scale-110">
                    <Target size={20} />
                  </div>
                  <div className="flex-1 bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-red-500/25 p-6 rounded-2xl shadow-xl transition-all duration-300 group-hover:shadow-[0_15px_30px_rgba(0,0,0,0.5)]">
                    <span className="text-xs text-red-500 font-bold uppercase tracking-widest">The Roots [2017]</span>
                    <h3 className="text-xl font-bold text-white mt-1 group-hover:text-red-400 transition-colors">Birth of ESR</h3>
                    <p className="text-gray-400 mt-3 text-sm leading-relaxed text-justify">
                      Enactus Shaheed Rajguru (ESR) was established at Shaheed Rajguru College of Applied Sciences for Women, University of Delhi. What began as a small, passionate student initiative dedicated to basic welfare has matured into a powerful social innovation incubator, merging creativity with sustainable livelihood frameworks.
                    </p>
                  </div>
                </motion.div>

                {/* Milestone 3 */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="relative group flex items-start space-x-6"
                >
                  <div className="absolute -left-11 mt-1 p-2 bg-gradient-to-r from-yellow-500 to-amber-500 rounded-xl text-black shadow-lg shadow-yellow-500/20 z-10 border border-yellow-500/30 transition-transform duration-300 group-hover:scale-110">
                    <Award size={20} />
                  </div>
                  <div className="flex-1 bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-yellow-500/25 p-6 rounded-2xl shadow-xl transition-all duration-300 group-hover:shadow-[0_15px_30px_rgba(0,0,0,0.5)]">
                    <span className="text-xs text-yellow-500 font-bold uppercase tracking-widest">Growth & Impact</span>
                    <h3 className="text-xl font-bold text-white mt-1 group-hover:text-yellow-400 transition-colors">Our Legacy</h3>
                    <p className="text-gray-400 mt-3 text-sm leading-relaxed text-justify">
                      Over the years, ESR has engineered highly successful social enterprises like Pehchaan, Sehej, and Sugavya. Recognized across national panels, our chapter has trained <span className="text-white font-semibold">150+ beneficiaries</span> and recycled hundreds of kilos of waste, emerging as one of the most vibrant Enactus chapters in India.
                    </p>
                  </div>
                </motion.div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20 bg-[#0a0a0a] relative border-t border-white/5">
        
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4a04a] to-[#c8952a] drop-shadow-[0_0_12px_rgba(200,149,42,0.3)]">Projects</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#d4a04a] to-[#c8952a] mx-auto mb-6 rounded-full" />
            <p className="text-lg text-gray-400 max-w-3xl mx-auto">
              Transforming lives through innovative, sustainable solutions across diverse communities
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mt-12"
          >
            <Link to="/projects">
              <motion.button 
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(200, 149, 42, 0.45)" }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-[#c8952a] to-[#b8860b] text-white px-8 py-3 rounded-xl font-bold hover:from-[#d4a04a] hover:to-[#c8952a] transition-all inline-flex items-center space-x-2 shadow-lg shadow-[#c8952a]/30 border border-[#d4a84a]/30"
              >
                <span>View All Projects</span>
                <ArrowRight size={20} />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-[#0a0a0a] relative border-t border-white/5">
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Real Voices, Real{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-400">
                Transformations
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-yellow-500 mx-auto mb-6" />
            <p className="text-lg text-gray-400 max-w-3xl mx-auto">
              Hear from the individuals whose lives have been transformed through our programs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.slice(0, 3).map((testimonial, index) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mt-12"
          >
            <Link to="/impact">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-transparent text-amber-400 px-8 py-3 rounded-xl font-bold border-2 border-amber-500 hover:bg-amber-500/10 transition-colors inline-flex items-center space-x-2"
              >
                <span>Read More Stories</span>
                <ArrowRight size={20} />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
