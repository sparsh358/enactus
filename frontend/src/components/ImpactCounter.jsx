import React from 'react';
import CountUp from 'react-countup';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Users, ShoppingBag, Heart, Award, Calendar, Handshake, Droplets, Wind, Clock, Megaphone } from 'lucide-react';

export const ImpactCounter = ({ stats }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const impactItems = [
    {
      icon: Users,
      value: stats.beneficiariesTrained,
      label: 'Beneficiaries Trained',
      suffix: '+',
    },
    {
      icon: Heart,
      value: stats.womenEmpowered,
      label: 'Women Empowered',
      suffix: '+',
    },
    {
      icon: ShoppingBag,
      value: stats.productsSold,
      label: 'Products Sold',
      suffix: '+',
    },
    {
      icon: Award,
      value: stats.revenueGenerated,
      label: 'Revenue Generated',
      prefix: '₹',
      suffix: '+',
      decimals: 0,
    },
    {
      icon: Calendar,
      value: stats.eventsWorkshops,
      label: 'Events & Workshops',
      suffix: '+',
    },
    {
      icon: Handshake,
      value: stats.ngoPartnerships,
      label: 'NGO Partnerships',
      suffix: '+',
    }
  ];

  const bottomStats = [
    { icon: Wind, value: stats.carbonFootprintReduction, suffix: 'kg', label: 'Carbon Reduced' },
    { icon: Droplets, value: stats.waterSaved, suffix: 'L', label: 'Water Saved', separator: ',' },
    { icon: Clock, value: stats.volunteeredHours, suffix: '+', label: 'Volunteer Hours', separator: ',' },
    { icon: Megaphone, value: stats.awarenessCreated, suffix: '+', label: 'Awareness Created', separator: ',' }
  ];

  return (
    <section ref={ref} className="py-20 bg-[#0a0a0a] relative overflow-hidden border-t border-white/5">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] bg-amber-600/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4 tracking-tight uppercase">
            Our Impact in <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-400">Numbers</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-yellow-500 mx-auto mb-6 rounded-full" />
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Transforming lives through entrepreneurial action and sustainable solutions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {impactItems.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.03, y: -5 }}
              className="bg-white/[0.03] backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-amber-500/25 hover:bg-white/[0.06] transition-all duration-300 group"
            >
              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-500/20 group-hover:bg-amber-500/25 transition-colors">
                  <item.icon size={24} className="text-amber-400" />
                </div>
                <div className="flex-1">
                  <div className="text-3xl font-black text-white group-hover:text-amber-400 transition-colors">
                    {isInView && (
                      <CountUp
                        start={0}
                        end={item.value}
                        duration={2.5}
                        separator=","
                        prefix={item.prefix}
                        suffix={item.suffix}
                        decimals={item.decimals}
                      />
                    )}
                  </div>
                  <p className="text-sm text-gray-500 font-medium mt-1 uppercase tracking-wider">{item.label}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Impact Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {bottomStats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.05, y: -3 }}
              className="text-center p-5 bg-white/[0.03] border border-white/10 rounded-xl hover:border-amber-500/20 transition-all duration-300 group"
            >
              <stat.icon size={18} className="text-amber-500/50 mx-auto mb-2 group-hover:text-amber-400 transition-colors" />
              <div className="text-xl md:text-2xl font-black text-[#F5A623]">
                {isInView && <CountUp end={stat.value} duration={2.5} separator={stat.separator || ''} />}{stat.suffix}
              </div>
              <p className="text-[10px] text-gray-500 mt-1 uppercase tracking-widest font-semibold">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
