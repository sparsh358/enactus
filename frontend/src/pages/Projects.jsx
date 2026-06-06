import React from 'react';
import { motion } from 'framer-motion';
import { ProjectCard } from '../components/ProjectCard';
import { projects } from '../data/mockData';
import { Sparkles, Zap } from 'lucide-react';

const Projects = () => {
  return (
    <div className="min-h-screen pt-24 pb-20 bg-black">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-amber-600 to-transparent opacity-20 rounded-full blur-3xl"
            animate={{ y: [0, 20, 0], x: [0, 10, 0] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute top-1/2 -left-32 w-64 h-64 bg-gradient-to-r from-yellow-500 to-transparent opacity-15 rounded-full blur-3xl"
            animate={{ y: [0, -20, 0], x: [0, -10, 0] }}
            transition={{ duration: 10, repeat: Infinity, delay: 1 }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <motion.div
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-full mb-8 border border-amber-500/30 bg-gradient-to-r from-amber-600/10 to-yellow-600/10 backdrop-blur-md"
              animate={{ boxShadow: ['0 0 20px rgba(245, 158, 11, 0.2)', '0 0 30px rgba(245, 158, 11, 0.4)', '0 0 20px rgba(245, 158, 11, 0.2)'] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Zap className="text-amber-400" size={20} />
              <span className="text-sm font-medium bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text text-transparent">6 Impact-Driven Projects</span>
            </motion.div>
            
            <h1 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
              Our <span className="bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 bg-clip-text text-transparent">Creative Impact</span>
            </h1>
            
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Transforming challenges into opportunities through innovation and empowerment. 
              Each project is a testament to our commitment to sustainable, scalable social impact.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-white mb-2">Featured Initiatives</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* SDG Section */}
      <section className="py-20 relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-amber-600/20 to-transparent rounded-full blur-3xl"
            animate={{ y: [0, 30, 0] }}
            transition={{ duration: 10, repeat: Infinity }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-4xl font-bold text-white mb-4">
              UN Sustainable Development Goals
            </h2>
            <p className="text-lg text-gray-400 mb-8 max-w-3xl mx-auto">
              Our projects are strategically aligned with global SDGs to maximize positive impact
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4">
            {[1, 2, 3, 4, 5, 8, 9, 10, 11, 12, 13, 17].map((sdg, idx) => (
              <motion.div
                key={sdg}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                whileHover={{ scale: 1.1, boxShadow: '0 0 30px rgba(245, 158, 11, 0.6)' }}
                className="w-24 h-24 rounded-2xl flex items-center justify-center font-bold text-2xl bg-gradient-to-br from-amber-600/40 to-yellow-600/40 border border-amber-500/40 backdrop-blur-md hover:border-amber-400 transition-all duration-300 cursor-pointer"
              >
                <span className="bg-gradient-to-r from-amber-300 to-yellow-300 bg-clip-text text-transparent">{sdg}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
