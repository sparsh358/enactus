import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Quote } from 'lucide-react';

export const TestimonialCard = ({ testimonial, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const cardVariants = {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1 },
    hover: {
      scale: 1.05,
      y: -10,
      borderColor: 'rgba(251, 191, 36, 0.45)',
      transition: { duration: 0.4, ease: "easeOut" }
    }
  };

  return (
    <motion.div
      ref={ref}
      variants={cardVariants}
      initial="initial"
      animate={isInView ? "animate" : "initial"}
      whileHover="hover"
      className="relative min-h-[340px] flex flex-col justify-between bg-gradient-to-br from-gray-900 to-black border border-amber-500/20 rounded-3xl p-7 shadow-lg overflow-hidden backdrop-blur-sm group select-none cursor-pointer"
    >
      {/* Absolute Background Photo - Covers the card on hover */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none rounded-3xl">
        <motion.img
          src={testimonial.image}
          alt={testimonial.name}
          className="w-full h-full object-cover grayscale contrast-[1.05]"
          initial={{ opacity: 0, scale: 1.12, filter: "brightness(0.7) grayscale(1)" }}
          variants={{
            hover: {
              opacity: 0.85,
              scale: 1,
              filter: "brightness(1.15) grayscale(0)",
              transition: { duration: 0.5, ease: "easeOut" }
            }
          }}
        />
        {/* Dark Vignette Shading Layer to secure text contrast */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/15"
          initial={{ opacity: 0 }}
          variants={{
            hover: {
              opacity: 1,
              transition: { duration: 0.4 }
            }
          }}
        />
      </div>

      {/* Quote Icon */}
      <motion.div 
        className="absolute -top-3 left-6 p-2 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-lg shadow-lg z-10"
        variants={{
          hover: { scale: 1.1, rotate: -5 }
        }}
      >
        <Quote size={20} className="text-black" />
      </motion.div>

      {/* Content Body */}
      <div className="relative z-10 flex flex-col justify-between h-full flex-grow mt-4">
        {/* Quote text */}
        <p className="text-white font-semibold italic mb-6 leading-relaxed text-sm sm:text-base">
          "{testimonial.quote}"
        </p>

        {/* Profile Details Container */}
        <div className="flex items-center space-x-4 pt-4 border-t border-amber-500/20">
          {/* Circular image shrinks & slides away on hover */}
          <motion.div
            variants={{
              hover: {
                width: 0,
                height: 0,
                opacity: 0,
                scale: 0,
                marginRight: -16,
                transition: { duration: 0.35, ease: "easeInOut" }
              }
            }}
            className="w-20 h-20 flex-shrink-0"
          >
            <img
              src={testimonial.image}
              alt={testimonial.name}
              className="w-20 h-20 rounded-full object-cover ring-2 ring-amber-500/30"
            />
          </motion.div>

          {/* Text slides into place & turns gold */}
          <motion.div
            variants={{
              hover: {
                x: 4,
                transition: { duration: 0.3 }
              }
            }}
            className="flex flex-col"
          >
            <motion.h4 
              className="font-bold text-white text-lg transition-colors leading-snug"
              variants={{
                hover: { color: "#fbbf24" }
              }}
            >
              {testimonial.name}
            </motion.h4>
            <p className="text-sm text-gray-200 font-semibold leading-none mt-1">{testimonial.role}</p>
            <p className="text-xs text-amber-400 font-bold tracking-widest uppercase mt-2">{testimonial.project}</p>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};
