import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const SplashScreen = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Logo stays visible for 2.5 seconds, then fades out
    const timer = setTimeout(() => {
      setIsVisible(false);
      // Wait for animation to complete before calling onComplete
      setTimeout(() => {
        onComplete();
      }, 800); // Duration of fade out animation
    }, 2500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 bg-[#0a0a0a] z-[9999] flex items-center justify-center"
        >
          {/* Logo Container */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center justify-center space-y-6"
          >
            {/* Logo Image */}
            <motion.div
              animate={{ 
                y: [0, -10, 0],
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="w-32 h-32 flex items-center justify-center"
            >
              <img 
                src="/images/enactus-yellow-logo.jpg" 
                alt="Enactus Logo" 
                className="w-full h-full object-contain drop-shadow-2xl mix-blend-screen"
              />
            </motion.div>

            {/* Logo Text */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-center"
            >
              <h1 className="text-4xl font-bold text-white mb-2">Enactus</h1>
              <p className="text-amber-400 text-sm font-medium">Shaheed Rajguru</p>
              <p className="text-gray-500 text-xs mt-2">Empowering Communities</p>
            </motion.div>

            {/* Loading Bar (Optional) */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '200px' }}
              transition={{ duration: 2.2, ease: "easeInOut" }}
              className="h-1 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full mt-6"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
