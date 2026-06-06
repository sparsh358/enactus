import React from 'react';
import { motion } from 'framer-motion';
import { ImpactCounter } from '../components/ImpactCounter';
import { TestimonialCard } from '../components/TestimonialCard';
import { FunkyBackground } from '../components/FunkyBackground';
import { impactStats, testimonials } from '../data/mockData';
import { Award, TrendingUp, Heart, Leaf, Sparkles, Zap } from 'lucide-react';

const Impact = () => {
  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      <FunkyBackground />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute -top-40 -right-40 w-96 h-96 bg-amber-600 opacity-10 rounded-full blur-[120px]"
            animate={{ y: [0, 20, 0], x: [0, 10, 0] }}
            transition={{ duration: 10, repeat: Infinity }}
          />
          <motion.div
            className="absolute top-1/2 -left-32 w-72 h-72 bg-yellow-500 opacity-10 rounded-full blur-[100px]"
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 12, repeat: Infinity, delay: 1 }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-full mb-8 border border-amber-500/30 bg-amber-500/10 backdrop-blur-md"
              animate={{ boxShadow: ['0 0 20px rgba(245, 158, 11, 0.15)', '0 0 30px rgba(245, 158, 11, 0.3)', '0 0 20px rgba(245, 158, 11, 0.15)'] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Zap className="text-amber-400" size={18} />
              <span className="text-sm font-bold text-amber-400 uppercase tracking-wider">Measurable Change</span>
            </motion.div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight tracking-tight">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500">Impact</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Measuring success through <span className="text-white font-semibold">transformed lives</span>, sustainable livelihoods, 
              and environmental conservation across all our initiatives.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Impact Counter */}
      <ImpactCounter stats={impactStats} />


      {/* Impact Highlights */}
      <section className="py-24 bg-[#0a0a0a] relative border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4 tracking-tight uppercase">
              Impact <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-400">Highlights</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-yellow-500 mx-auto rounded-full" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Award,
                title: 'Skills Transformed',
                value: '8+ Vocational Skills',
                description: 'From computer science to mushroom cultivation',
              },
              {
                icon: TrendingUp,
                title: 'Market Growth',
                value: '17.88% Growth',
                description: 'Project Green Haven achieving steep growth',
              },
              {
                icon: Heart,
                title: 'Free Education',
                value: '₹18L+ Worth',
                description: 'Education provided to marginalized communities',
              },
              {
                icon: Leaf,
                title: 'Waste Upcycled',
                value: '1300+ kg',
                description: 'Textile and agricultural waste converted',
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.04, y: -8 }}
                className="bg-white/[0.03] backdrop-blur-sm border border-white/10 rounded-2xl p-7 hover:border-amber-500/25 hover:bg-white/[0.06] transition-all duration-300 text-center group"
              >
                <div className="inline-flex p-4 rounded-xl bg-amber-500/15 border border-amber-500/20 mb-5 group-hover:bg-amber-500/25 group-hover:shadow-[0_0_20px_rgba(245,158,11,0.2)] transition-all duration-300">
                  <item.icon className="text-amber-400" size={28} />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-amber-300 transition-colors">{item.title}</h3>
                <div className="text-2xl font-black text-[#F5A623] mb-3">{item.value}</div>
                <p className="text-sm text-gray-500 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gradient-to-b from-[#0a0a0a] to-[#070707] relative border-t border-white/5">
        <div className="absolute top-20 right-0 w-[35vw] h-[35vw] bg-amber-600/5 rounded-full blur-[150px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4 tracking-tight uppercase">
              Voices of <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-400">Change</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-yellow-500 mx-auto mb-6 rounded-full" />
            <p className="text-lg text-gray-400 max-w-3xl mx-auto">
              Skills change lives, dignity transforms them
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Impact;
