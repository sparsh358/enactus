import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Users, TrendingUp, Target, Sparkles, ArrowRight, Zap, Package, Star, Layers } from 'lucide-react';
import { projects, testimonials, sdgInfo } from '../data/mockData';
import { TestimonialCard } from '../components/TestimonialCard';
import { FunkyBackground } from '../components/FunkyBackground';

const ProjectDetail = () => {
  const { projectId } = useParams();
  const project = projects.find(p => p.id === projectId);

  if (!project) {
    return (
      <div className="min-h-screen bg-black pt-24 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-black text-white mb-4">Project Not Found</h2>
          <p className="text-gray-400 mb-8">The project you're looking for doesn't exist.</p>
          <Link to="/projects" className="inline-flex items-center space-x-2 text-amber-400 hover:text-amber-300 font-bold transition-colors">
            <ArrowLeft size={20} />
            <span>Back to Projects</span>
          </Link>
        </div>
      </div>
    );
  }

  const relatedTestimonials = testimonials.filter(t => 
    t.project.toLowerCase().includes(project.id) || 
    t.project.toLowerCase().includes(project.title.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      <FunkyBackground />

      {/* Hero Section - Full-width immersive banner */}
      <section className="relative h-[70vh] md:h-[80vh] overflow-hidden">
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
        />
        {/* Multi-layer gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
        
        {/* Decorative glow */}
        <div 
          className="absolute bottom-0 left-1/4 w-[50vw] h-[30vh] rounded-full blur-[120px] opacity-20 pointer-events-none"
          style={{ backgroundColor: project.color }}
        />

        {/* Back button */}
        <div className="absolute top-28 left-0 right-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link to="/projects">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="inline-flex items-center space-x-2 text-white/70 hover:text-amber-400 transition-colors group"
              >
                <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                <span className="text-sm font-medium tracking-wide">Back to Projects</span>
              </motion.div>
            </Link>
          </div>
        </div>
        
        {/* Hero content */}
        <div className="absolute bottom-0 left-0 right-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {/* Badges row */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <motion.span 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 }}
                  className="px-4 py-1.5 bg-amber-500/20 backdrop-blur-md rounded-full text-sm font-bold text-amber-400 border border-amber-500/30"
                >
                  Since {project.year}
                </motion.span>
                {project.sdgs && project.sdgs.slice(0, 4).map((sdg, i) => (
                  <motion.span
                    key={sdg}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="px-3 py-1.5 rounded-full text-xs font-bold text-white backdrop-blur-md border border-white/20"
                    style={{ backgroundColor: `${project.color}80` }}
                  >
                    SDG {sdg}
                  </motion.span>
                ))}
              </div>

              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-4 tracking-tight leading-none">
                {project.title}
              </h1>
              <p className="text-lg md:text-xl text-gray-300 max-w-2xl font-medium">{project.tagline}</p>
            </motion.div>
          </div>
          {/* Bottom fade */}
          <div className="h-24 bg-gradient-to-t from-black to-transparent" />
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-10">
              
              {/* About This Project */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-white/[0.03] backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-amber-500/20 transition-all duration-500"
              >
                <div className="flex items-center space-x-3 mb-6">
                  <div className="p-2.5 bg-amber-500/15 rounded-xl border border-amber-500/20">
                    <Sparkles className="text-amber-400" size={22} />
                  </div>
                  <h2 className="text-2xl font-black text-white tracking-tight">About This Project</h2>
                </div>
                <p className="text-gray-400 leading-relaxed text-[15px]">{project.description}</p>
                
                {/* Sub-Projects */}
                {project.subProjects && project.subProjects.length > 0 && (
                  <div className="mt-8 pt-6 border-t border-white/5">
                    <div className="flex items-center space-x-2 mb-4">
                      <Layers className="text-amber-400" size={18} />
                      <h3 className="text-lg font-bold text-white">Sub-Projects</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.subProjects.map((sub) => (
                        <motion.span
                          key={sub}
                          whileHover={{ scale: 1.05 }}
                          className="px-4 py-2 bg-amber-500/10 border border-amber-500/20 rounded-xl text-sm font-semibold text-amber-300 hover:bg-amber-500/20 hover:border-amber-500/40 transition-all duration-300 cursor-default"
                        >
                          {sub}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Products */}
                {project.products && project.products.length > 0 && (
                  <div className="mt-8 pt-6 border-t border-white/5">
                    <div className="flex items-center space-x-2 mb-4">
                      <Package className="text-amber-400" size={18} />
                      <h3 className="text-lg font-bold text-white">Our Products</h3>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {project.products.map((product, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: idx * 0.05 }}
                          whileHover={{ scale: 1.02, borderColor: 'rgba(245, 158, 11, 0.4)' }}
                          className="p-4 bg-white/[0.03] border border-white/10 rounded-xl text-sm text-gray-300 font-medium hover:bg-white/[0.06] transition-all duration-300 cursor-default"
                        >
                          {product}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Key Features */}
                {project.features && project.features.length > 0 && (
                  <div className="mt-8 pt-6 border-t border-white/5">
                    <div className="flex items-center space-x-2 mb-4">
                      <Star className="text-amber-400" size={18} />
                      <h3 className="text-lg font-bold text-white">Key Features</h3>
                    </div>
                    <ul className="space-y-3">
                      {project.features.map((feature, idx) => (
                        <motion.li 
                          key={idx} 
                          initial={{ opacity: 0, x: -15 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: idx * 0.1 }}
                          className="flex items-start space-x-3 group"
                        >
                          <div className="mt-1.5 w-2 h-2 rounded-full bg-amber-500 flex-shrink-0 group-hover:shadow-[0_0_8px_rgba(245,158,11,0.6)] transition-shadow" />
                          <span className="text-gray-400 text-sm leading-relaxed">{feature}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                )}
              </motion.div>

              {/* SDG Alignment */}
              {project.sdgs && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="bg-white/[0.03] backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-amber-500/20 transition-all duration-500"
                >
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="p-2.5 bg-amber-500/15 rounded-xl border border-amber-500/20">
                      <Target className="text-amber-400" size={22} />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-white tracking-tight">UN SDG Alignment</h2>
                      <p className="text-gray-500 text-sm mt-0.5">Sustainable Development Goals this project contributes to</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {project.sdgs.map((sdg, idx) => {
                      const info = sdgInfo[sdg];
                      return (
                        <motion.div
                          key={sdg}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: idx * 0.08 }}
                          whileHover={{ scale: 1.05, y: -3 }}
                          className="flex items-center space-x-3 p-4 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-300 cursor-default group"
                        >
                          <div 
                            className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-lg text-white shadow-lg flex-shrink-0 group-hover:shadow-xl transition-shadow"
                            style={{ backgroundColor: info?.color || project.color }}
                          >
                            {sdg}
                          </div>
                          <span className="text-gray-400 text-sm font-medium group-hover:text-gray-200 transition-colors leading-tight">
                            {info?.title || `Goal ${sdg}`}
                          </span>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Testimonials / Success Stories */}
              {relatedTestimonials.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="flex items-center space-x-3 mb-8">
                    <div className="p-2.5 bg-amber-500/15 rounded-xl border border-amber-500/20">
                      <Users className="text-amber-400" size={22} />
                    </div>
                    <h2 className="text-2xl font-black text-white tracking-tight">Success Stories</h2>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    {relatedTestimonials.map((testimonial, index) => (
                      <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Project Impact Stats */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="bg-white/[0.03] backdrop-blur-sm border border-white/10 rounded-2xl p-6 sticky top-24 hover:border-amber-500/20 transition-all duration-500"
              >
                <div className="flex items-center space-x-3 mb-6">
                  <div className="p-2 bg-amber-500/15 rounded-lg border border-amber-500/20">
                    <Zap className="text-amber-400" size={18} />
                  </div>
                  <h3 className="text-lg font-bold text-white">Project Impact</h3>
                </div>

                <div className="space-y-3">
                  {/* Year Launched */}
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center space-x-4 p-4 bg-gradient-to-br from-amber-500/10 to-amber-600/5 border border-amber-500/20 rounded-xl transition-all duration-300"
                  >
                    <div className="p-2.5 bg-amber-500/20 rounded-lg">
                      <Calendar className="text-amber-400" size={20} />
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Launched</div>
                      <div className="text-lg font-black text-white">{project.year}</div>
                    </div>
                  </motion.div>

                  {/* Impact metrics */}
                  {project.impact && Object.entries(project.impact).map(([key, value], idx) => (
                    <motion.div 
                      key={key} 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + idx * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      className="flex items-center space-x-4 p-4 bg-white/[0.03] border border-white/10 rounded-xl hover:border-amber-500/15 transition-all duration-300"
                    >
                      <div className="p-2.5 bg-white/[0.05] rounded-lg">
                        {key.includes('beneficiaries') || key.includes('women') || key.includes('artisans') || key.includes('training') || key.includes('Training') ? (
                          <Users className="text-amber-400" size={20} />
                        ) : (
                          <TrendingUp className="text-amber-400" size={20} />
                        )}
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </div>
                        <div className="text-lg font-black text-white">
                          {typeof value === 'number' ? (
                            value >= 1000 ? `${(value / 1000).toFixed(1)}k+` : `${value}+`
                          ) : value}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* CTA Button */}
                <Link to="/contact">
                  <motion.button
                    whileHover={{ scale: 1.03, boxShadow: "0 0 25px rgba(245, 158, 11, 0.35)" }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full mt-6 bg-gradient-to-r from-amber-500 to-yellow-500 text-black px-6 py-3.5 rounded-xl font-bold hover:from-amber-400 hover:to-yellow-400 transition-all inline-flex items-center justify-center space-x-2 shadow-lg shadow-amber-500/20 uppercase tracking-wider text-sm"
                  >
                    <span>Support This Project</span>
                    <ArrowRight size={16} />
                  </motion.button>
                </Link>

                {/* Explore all projects link */}
                <Link to="/projects" className="block mt-4">
                  <motion.div 
                    whileHover={{ x: 4 }}
                    className="flex items-center justify-center space-x-2 text-sm font-medium text-gray-500 hover:text-amber-400 transition-colors"
                  >
                    <span>Explore All Projects</span>
                    <ArrowRight size={14} />
                  </motion.div>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;
