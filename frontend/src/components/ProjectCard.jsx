import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Users, Heart, Leaf, Sprout, Sparkles, Factory, Zap } from 'lucide-react';

export const ProjectCard = ({ project, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const iconMap = {
    pehchaan: Users,
    sehej: Heart,
    kashida: Sparkles,
    ishnakari: Sparkles,
    sugavya: Leaf,
    greenhaven: Sprout
  };

  const Icon = iconMap[project.id] || Factory;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative h-full"
    >
      <Link to={`/projects/${project.id}`}>
        {/* Glow effect behind card */}
        <motion.div
          className="absolute -inset-0.5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl -z-10"
          style={{
            background: `linear-gradient(135deg, ${project.color}40, transparent)`
          }}
        />

        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-md border border-amber-500/20 shadow-2xl hover:border-amber-400/40 transition-all duration-500 h-full flex flex-col group-hover:shadow-[0_0_40px_rgba(245,158,11,0.3)]">
          {/* Project Image */}
          <div className="relative h-72 overflow-hidden">
            <motion.img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            {/* Gradient overlay with project color */}
            <div 
              className="absolute inset-0 bg-gradient-to-t opacity-0 group-hover:opacity-20 transition-opacity duration-500"
              style={{ background: `linear-gradient(to top, ${project.color}80, transparent)` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
            
            {/* Icon Badge - Glowing */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
              className="absolute top-4 right-4 p-3 rounded-2xl backdrop-blur-lg border-2 transition-all duration-300 group-hover:scale-110"
              style={{ 
                backgroundColor: `${project.color}30`, 
                borderColor: project.color,
                boxShadow: `0 0 20px ${project.color}60`
              }}
            >
              <Icon size={24} style={{ color: project.color }} />
            </motion.div>

            {/* Year Badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
              className="absolute top-4 left-4 px-3 py-1 bg-black/60 backdrop-blur-md text-white rounded-full text-xs font-semibold border border-amber-500/30"
            >
              Since {project.year}
            </motion.div>

            {/* Title Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="text-2xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-amber-400 group-hover:to-yellow-300 transition-all duration-300 mb-1">{project.title}</h3>
              <p className="text-sm text-gray-300 group-hover:text-gray-200 transition-colors">{project.tagline}</p>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 flex-1 flex flex-col">
            <p className="text-gray-200 font-medium text-sm mb-4 line-clamp-2 group-hover:text-gray-100 transition-colors">
              {project.description}
            </p>

            {/* Impact Highlights */}
            {project.impact && (
              <div className="flex flex-wrap gap-2 mb-4">
                {Object.entries(project.impact).slice(0, 3).map(([key, value]) => (
                  <motion.div
                    key={key}
                    whileHover={{ scale: 1.05 }}
                    className="px-3 py-1 rounded-lg text-xs font-semibold bg-gradient-to-r from-amber-600/40 to-yellow-600/40 border border-amber-500/30 text-amber-200 backdrop-blur-sm hover:border-amber-400 transition-all"
                  >
                    <span className="font-bold text-amber-300">
                      {typeof value === 'number' ? `${value}+` : value}
                    </span>
                    <span className="text-amber-200/80 ml-1">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                  </motion.div>
                ))}
              </div>
            )}

            {/* SDG Badges */}
            {project.sdgs && (
              <div className="flex flex-wrap gap-1 mb-4">
                {project.sdgs.slice(0, 4).map((sdg, idx) => (
                  <motion.div
                    key={sdg}
                    whileHover={{ scale: 1.1 }}
                    className="px-2 py-1 rounded-lg text-xs font-bold text-white bg-gradient-to-r from-amber-600/60 to-yellow-600/60 backdrop-blur-sm border border-amber-500/40 hover:border-amber-400 transition-all"
                  >
                    SDG {sdg}
                  </motion.div>
                ))}
              </div>
            )}

            {/* CTA - Flex grow to push to bottom */}
            <motion.div 
              className="flex items-center justify-between text-sm font-bold text-amber-300 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-amber-300 group-hover:to-yellow-300 transition-all duration-300 mt-auto pt-4 border-t border-amber-500/20"
              whileHover={{ x: 4 }}
            >
              <span>Explore Project</span>
              <motion.div
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Zap size={16} />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};
