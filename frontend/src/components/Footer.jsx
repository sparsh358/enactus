import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Linkedin } from 'lucide-react';
import { socialLinks } from '../data/mockData';

export const Footer = () => {
  return (
    <footer className="bg-[#0a0a0a] text-gray-300 border-t border-white/5 relative overflow-hidden">
      {/* Decorative subtle background gradient */}
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-yellow-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 py-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-12 lg:gap-16 items-start">
          
          {/* Column 1: Enactus Logo & College Name */}
          <div className="lg:col-span-3 flex flex-col items-start">
            <div className="flex items-center gap-3.5">
              {/* Official Enactus Yellow Logo Mark */}
              <img 
                src="/images/enactus-yellow-logo.jpg" 
                alt="Enactus Logo" 
                className="w-14 h-14 object-contain mix-blend-screen flex-shrink-0" 
              />
              <div className="flex flex-col">
                <span className="text-white text-4xl font-extrabold tracking-tighter leading-none lowercase">
                  enactus
                </span>
                <span className="text-[11px] text-gray-400 font-bold tracking-wider uppercase mt-1">
                  Shaheed Rajguru
                </span>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-4 leading-relaxed max-w-xs pl-1">
              Shaheed Rajguru College of Applied Sciences for Women, University of Delhi.
            </p>
          </div>

          {/* Column 2: Entrepreneurial / Action / Us Definitions */}
          <div className="lg:col-span-4 flex flex-col gap-6 text-left lg:border-l lg:border-white/5 lg:pl-8 border-l-0 pl-0">
            <div>
              <h4 className="text-lg font-bold tracking-wide mb-1 text-white">
                <span className="text-[#FDB813]">E</span>ntrepreneurial
              </h4>
              <p className="text-gray-400 text-xs md:text-sm leading-relaxed font-light">
                Having the perspective to see an opportunity and the talent to create value from that opportunity.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-bold tracking-wide mb-1 text-white">
                <span className="text-[#FDB813]">A</span>ction
              </h4>
              <p className="text-gray-400 text-xs md:text-sm leading-relaxed font-light">
                The willingness to do something and the commitment to see it through even when the outcome is not guaranteed.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-bold tracking-wide mb-1 text-white">
                <span className="text-[#FDB813]">U</span>s
              </h4>
              <p className="text-gray-400 text-xs md:text-sm leading-relaxed font-light">
                A group of people who see themselves connected in some important way; individuals that are part of a greater whole.
              </p>
            </div>
          </div>

          {/* Column 3: Connect with Us & Social Buttons */}
          <div className="lg:col-span-3 flex flex-col items-start lg:pl-4">
            <h4 className="text-lg font-bold tracking-wide mb-3 text-[#FDB813]">
              Connect with us
            </h4>
            <p className="text-gray-400 text-xs md:text-sm leading-relaxed mb-6 font-light">
              Join the conversation and connect with us on our social media handles.
            </p>
            
            {/* Horizontal Row of Brand-Colored Social Buttons */}
            <div className="flex gap-4">
              {/* Instagram */}
              <motion.a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-12 h-12 rounded-xl flex items-center justify-center text-white bg-gradient-to-tr from-[#fbad50] via-[#cd486b] to-[#4c68d7] shadow-md relative overflow-hidden group"
                whileHover={{ 
                  scale: 1.1, 
                  rotate: 4,
                  boxShadow: "0 0 20px rgba(205, 72, 107, 0.6)"
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
              >
                <Instagram size={22} className="relative z-10" />
                <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.a>

              {/* LinkedIn */}
              <motion.a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-12 h-12 rounded-xl flex items-center justify-center text-white bg-[#0077B5] shadow-md relative overflow-hidden group"
                whileHover={{ 
                  scale: 1.1, 
                  rotate: 4,
                  boxShadow: "0 0 20px rgba(0, 119, 181, 0.6)"
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
              >
                <Linkedin size={22} className="relative z-10" />
                <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.a>
            </div>
          </div>

        </div>

        {/* Small Elegant Copyright Bar */}
        <div className="border-t border-white/5 mt-16 pt-8 text-center flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 font-medium tracking-wide">
          <p>© {new Date().getFullYear()} Enactus Shaheed Rajguru. All rights reserved.</p>
          <div className="flex gap-4 mt-2 sm:mt-0 text-gray-600">
            <span>Part of Global Enactus Network</span>
            <span>•</span>
            <span>33+ Countries</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
