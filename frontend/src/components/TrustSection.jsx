import React from 'react';
import { motion } from 'framer-motion';

const TrustSection = () => {
  const brandLogos = [
    { name: 'Aura Couture', logo: 'AURA COUTURE' },
    { name: 'Velvet Bakes', logo: 'VELVET BAKES' },
    { name: 'FlowPulse AI', logo: 'FLOWPULSE' },
    { name: 'PulseFit Club', logo: 'PULSEFIT' },
    { name: 'GlowRx Skincare', logo: 'GLOW RX' },
    { name: 'Urban Craft Coffee', logo: 'URBAN CRAFT' },
    { name: 'NexGen Digital', logo: 'NEXGEN' },
  ];

  return (
    <section className="py-16 bg-[#070D1B] border-y border-slate-800/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-slate-400 mb-8 font-display">
          Trusted by Businesses Ready to Grow
        </p>

        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 md:gap-16 opacity-75">
          {brandLogos.map((brand, idx) => (
            <motion.div
              key={idx}
              className="group cursor-pointer"
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.2 }}
            >
              <span className="text-xl sm:text-2xl font-black font-display tracking-wider text-slate-500 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all duration-300">
                {brand.logo}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TrustSection;
