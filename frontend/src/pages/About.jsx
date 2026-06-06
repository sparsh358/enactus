import React from 'react';
import { motion } from 'framer-motion';
import { Users, Award, Globe, TrendingUp, Target, Heart, Sparkles, Calendar, ArrowRight, Star, Zap, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { timeline } from '../data/mockData';
import { FunkyBackground } from '../components/FunkyBackground';

const About = () => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <FunkyBackground />

      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-transparent pt-28 pb-20">
        {/* Background Photo Collage */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0c0c0d] to-[#070707]" />
          <div className="grid grid-cols-4 md:grid-cols-6 gap-1 p-2 w-full h-full opacity-30 scale-110">
            {[
              '/images/team-photo.png', '/images/pehchan-team.jpg', '/images/skill-dev-program-1.jpg',
              '/images/green-haven.jpg', '/images/sehej.jpg', '/images/rainbow-artist-3.jpg',
              '/images/ishnakari-4.jpg', '/images/sugavya-3.jpg', '/images/skill-dev-2.jpg',
              '/images/green-haven-2.jpg', '/images/sehej-cake-2.jpg', '/images/glow-kunal-2.jpg'
            ].map((src, i) => (
              <div key={i} className="relative overflow-hidden rounded-sm aspect-square">
                <img src={src} alt="" className="w-full h-full object-cover grayscale brightness-[0.4]" />
              </div>
            ))}
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#070707] via-transparent to-[#070707] z-[2]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_0%,rgba(0,0,0,0.85)_85%)] z-[3]" />
        </div>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[35vw] h-[35vw] bg-amber-600/15 rounded-full blur-[100px] pointer-events-none z-[1]" />

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 text-xs font-bold uppercase tracking-[0.25em] mb-8 backdrop-blur-sm"
            >
              <Sparkles size={14} />
              <span>Est. 2017 · SRCASW, University of Delhi</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-none tracking-tighter mb-6 uppercase">
              About{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5A623] to-[#d4a04a] drop-shadow-[0_0_20px_rgba(245,166,35,0.4)]">
                Enactus ESR
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed mb-10">
              A student-led social entrepreneurship cell transforming lives through 
              <span className="text-white font-semibold"> innovative, sustainable </span> 
              solutions and entrepreneurial action
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              {[
                { label: '300+', sub: 'Lives Transformed' },
                { label: '6', sub: 'Impact Projects' },
                { label: '₹6L+', sub: 'Income Generated' },
                { label: '33+', sub: 'Countries (Global)' }
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="px-6 py-3 bg-white/[0.03] border border-white/10 rounded-xl backdrop-blur-sm hover:border-amber-500/30 hover:bg-white/[0.06] transition-all duration-300"
                >
                  <div className="text-2xl font-black text-[#F5A623]">{stat.label}</div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wider">{stat.sub}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-[#070707] via-[#070707]/80 to-transparent z-10 pointer-events-none" />
      </section>

      {/* Who We Are — Editorial Split Layout */}
      <section className="py-28 bg-gradient-to-b from-[#0a0a0a] to-[#070707] relative overflow-hidden border-t border-white/5">
        <div className="absolute top-20 left-0 w-[40vw] h-[40vw] bg-amber-600/8 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-20 right-0 w-[35vw] h-[35vw] bg-red-600/8 rounded-full blur-[150px] animate-pulse" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center mb-20">
            
            {/* Left: Text with vertical accent bar */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 relative"
            >
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#F5A623] via-[#F5A623]/40 to-transparent rounded-full hidden lg:block" />
              
              <div className="lg:pl-8">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, type: "spring" }}
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#F5A623]/30 bg-[#F5A623]/10 text-[#F5A623] text-[10px] font-bold uppercase tracking-[0.3em] mb-6"
                >
                  <span>Since 2017</span>
                </motion.div>

                <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight uppercase leading-tight">
                  Who We{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5A623] to-[#d4a04a]">Are</span>
                </h2>
                
                <div className="space-y-5 text-gray-400 leading-relaxed text-[15px] mb-10">
                  <p>
                    Enactus Shaheed Rajguru (ESR) is a dynamic, non-profit organization established by students of 
                    <span className="text-white font-semibold"> Shaheed Rajguru College of Applied Sciences for Women</span>, 
                    University of Delhi.
                  </p>
                  <p>
                    Operating under the global Enactus umbrella, we drive social and environmental impact through{' '}
                    <span className="text-[#F5A623] font-semibold">entrepreneurial action</span> — uplifting marginalized groups, 
                    generating sustainable livelihoods, and promoting conservation.
                  </p>
                  <p>
                    From a small team to a leading social entrepreneurship cell, we've earned{' '}
                    <span className="text-white font-semibold">national recognition</span> and represented at the Enactus World Cup.
                  </p>
                </div>

                {/* Inline Stats Row */}
                <div className="flex gap-6 flex-wrap">
                  {[
                    { value: '33+', label: 'Countries' },
                    { value: '300+', label: 'Lives Changed' },
                    { value: '₹6L+', label: 'Generated' }
                  ].map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                      className="text-center"
                    >
                      <div className="text-2xl md:text-3xl font-black text-[#F5A623]">{stat.value}</div>
                      <div className="text-[10px] text-gray-500 uppercase tracking-widest font-medium mt-1">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right: Large photo with diagonal clip-path */}
            <motion.div
              initial={{ opacity: 0, x: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, type: "spring", bounce: 0.2 }}
              className="lg:col-span-7 relative group"
            >
              <div 
                className="relative rounded-3xl overflow-hidden h-[420px] md:h-[520px]"
                style={{ clipPath: 'polygon(8% 0, 100% 0, 100% 100%, 0 100%)' }}
              >
                <img 
                  src="/images/team-banner.png" 
                  alt="ESR Team" 
                  className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-black/60" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8, type: "spring" }}
                  className="absolute bottom-6 right-6 bg-[#F5A623] text-black px-5 py-3 rounded-xl font-black text-sm uppercase tracking-wider shadow-lg shadow-[#F5A623]/30"
                >
                  6 Impact Projects
                </motion.div>
              </div>

              <div 
                className="absolute -bottom-3 -right-3 w-full h-full rounded-3xl border-2 border-[#F5A623]/15 -z-10"
                style={{ clipPath: 'polygon(8% 0, 100% 0, 100% 100%, 0 100%)' }}
              />
            </motion.div>
          </div>

          {/* Mini Photo Mosaic Strip */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-4 md:grid-cols-8 gap-2"
          >
            {[
              '/images/skill-dev-program-1.jpg',
              '/images/sehej.jpg',
              '/images/pehchan-team.jpg',
              '/images/green-haven.jpg',
              '/images/ishnakari-4.jpg',
              '/images/sugavya-3.jpg',
              '/images/rainbow-artist-3.jpg',
              '/images/skill-dev-2.jpg'
            ].map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.1, zIndex: 10 }}
                className="aspect-square rounded-xl overflow-hidden cursor-pointer border border-white/5 hover:border-[#F5A623]/30 transition-all duration-300"
              >
                <img src={src} alt="" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mission, Philosophy, Values */}
      <section className="py-24 bg-[#0a0a0a] relative border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4 tracking-tight uppercase">
              What <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5A623] to-[#d4a04a]">Drives</span> Us
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#F5A623] to-transparent mx-auto rounded-full" />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: 'Our Mission',
                description: 'To unite students, academic leaders, and business professionals in creating sustainable, entrepreneurial solutions for pressing social and environmental challenges.',
                gradient: 'from-amber-500/20 to-amber-600/5'
              },
              {
                icon: Heart,
                title: 'Our Philosophy',
                description: 'Entrepreneurial Action – we believe in equipping individuals with skills and resources to turn innovative ideas into scalable, measurable impact.',
                gradient: 'from-red-500/20 to-red-600/5'
              },
              {
                icon: Shield,
                title: 'Our Values',
                description: 'Innovation, sustainability, inclusivity, and community empowerment drive everything we do. We measure success through transformed lives.',
                gradient: 'from-yellow-500/20 to-yellow-600/5'
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group relative"
              >
                <div className={`relative bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-amber-500/25 rounded-2xl p-8 transition-all duration-500 group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden`}>
                  <div className={`absolute -top-12 -right-12 w-40 h-40 bg-gradient-to-br ${item.gradient} rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  
                  <div className="relative z-10">
                    <div className="inline-flex p-4 rounded-xl bg-[#F5A623]/10 border border-[#F5A623]/20 mb-6 group-hover:bg-[#F5A623]/20 transition-colors duration-300">
                      <item.icon className="text-[#F5A623]" size={28} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-4 group-hover:text-[#F5A623] transition-colors">{item.title}</h3>
                    <p className="text-gray-400 leading-relaxed text-sm">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-24 bg-gradient-to-b from-[#0a0a0a] to-[#070707] relative overflow-hidden border-t border-white/5">
        <div className="absolute top-1/3 left-0 w-[30vw] h-[30vw] bg-amber-600/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 right-0 w-[25vw] h-[25vw] bg-red-600/6 rounded-full blur-[100px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4 tracking-tight uppercase">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5A623] to-[#d4a04a]">Journey</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#F5A623] to-transparent mx-auto mb-6 rounded-full" />
            <p className="text-lg text-gray-400 max-w-3xl mx-auto">
              From a small team in 2017 to a nationally recognized social entrepreneurship cell
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-[#F5A623]/80 via-amber-600/40 to-transparent hidden md:block" />

            <div className="space-y-16">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.7, delay: index * 0.1 }}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-col group`}
                >
                  <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:text-right md:pr-14' : 'md:text-left md:pl-14'}`}>
                    <div className="bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-amber-500/25 p-7 rounded-2xl shadow-xl transition-all duration-500 group-hover:shadow-[0_15px_40px_rgba(0,0,0,0.5)]">
                      <div className="text-3xl font-black text-[#F5A623] mb-2 drop-shadow-[0_0_10px_rgba(245,166,35,0.3)]">{item.year}</div>
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-amber-300 transition-colors">{item.title}</h3>
                      <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>

                  <div className="absolute left-1/2 transform -translate-x-1/2 hidden md:flex">
                    <motion.div
                      whileHover={{ scale: 1.3 }}
                      className="w-12 h-12 bg-gradient-to-br from-[#F5A623] to-[#d4a04a] rounded-full flex items-center justify-center shadow-lg shadow-amber-500/30 border-2 border-amber-400/30"
                    >
                      <Calendar size={18} className="text-black" />
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Global Enactus Network */}
      <section className="py-24 bg-[#0a0a0a] relative overflow-hidden border-t border-white/5">
        <div className="absolute inset-0 bg-gradient-to-br from-[#F5A623]/5 via-transparent to-amber-900/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-[#F5A623]/5 rounded-full blur-[200px]" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, type: "spring" }}
              className="inline-flex p-5 rounded-2xl bg-[#F5A623]/10 border border-[#F5A623]/20 mb-8"
            >
              <Globe className="text-[#F5A623]" size={48} />
            </motion.div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-6 tracking-tight uppercase">
              Part of the{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5A623] to-[#d4a04a]">
                Global Network
              </span>
            </h2>
            <p className="text-lg text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
              Enactus is a global community of student, academic, and business leaders committed 
              to using the power of <span className="text-white font-semibold">entrepreneurial action</span> to transform lives and shape a better, 
              more sustainable world.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { value: '33+', label: 'Countries', icon: Globe },
                { value: '1,700+', label: 'Universities', icon: Award },
                { value: '72,000+', label: 'Students', icon: Users }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-white/[0.03] backdrop-blur-sm border border-white/10 hover:border-[#F5A623]/30 rounded-2xl p-8 transition-all duration-300 group"
                >
                  <stat.icon size={24} className="text-[#F5A623]/60 mx-auto mb-4 group-hover:text-[#F5A623] transition-colors" />
                  <div className="text-4xl md:text-5xl font-black text-white mb-2 group-hover:text-[#F5A623] transition-colors">{stat.value}</div>
                  <div className="text-gray-500 font-medium uppercase tracking-wider text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-[#0a0a0a] to-[#070707] relative border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-black text-white mb-6 tracking-tight uppercase">
              Ready to Make an{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5A623] to-[#d4a04a]">Impact</span>?
            </h2>
            <p className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto">
              Join our community of changemakers and help transform lives through entrepreneurial action
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <Link to="/projects">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(245, 166, 35, 0.4)" }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-[#F5A623] text-black px-8 py-4 rounded-xl font-bold hover:bg-[#f5b340] transition-all inline-flex items-center space-x-2 shadow-lg shadow-[#F5A623]/30 uppercase tracking-wider text-sm"
                >
                  <span>Explore Projects</span>
                  <ArrowRight size={18} />
                </motion.button>
              </Link>
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-transparent text-[#F5A623] px-8 py-4 rounded-xl font-bold border-2 border-[#F5A623]/50 hover:bg-[#F5A623]/10 hover:border-[#F5A623] transition-all inline-flex items-center space-x-2 uppercase tracking-wider text-sm"
                >
                  <span>Contact Us</span>
                  <Zap size={18} />
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
