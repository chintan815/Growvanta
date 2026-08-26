import React from 'react';
import { motion } from 'framer-motion';
import { Target, Sparkles, LineChart, Zap, CheckCircle2 } from 'lucide-react';

const WhyUs = () => {
  const advantages = [
    {
      icon: Target,
      title: 'Strategy First',
      description: 'We analyze your competitors, audience demographics, and search intent before creating a single post.',
    },
    {
      icon: Sparkles,
      title: 'Creative Content',
      description: 'Studio-quality reels, carousels, and visual identity that make your brand impossible to scroll past.',
    },
    {
      icon: LineChart,
      title: 'Data Driven',
      description: 'Decisions backed by live performance analytics, reach trends, and click-through conversion rates.',
    },
    {
      icon: Zap,
      title: 'Consistent Growth',
      description: 'Reliable publishing calendar ensuring your business remains top-of-mind every single day.',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-[#070D1B] via-[#0A1128] to-[#070D1B] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider">
            The GrowVanta Difference
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-display">
            We Don't Just Post.{' '}
            <span className="text-gradient">We Build Brands.</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Most social agencies just fill a calendar. We combine high-converting creative storytelling with aggressive growth strategy.
          </p>
        </div>

        {/* 4 Key Advantages */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {advantages.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-slate-900/60 border border-slate-800/80 p-8 rounded-2xl backdrop-blur-xl relative group hover:border-blue-500/40 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white mb-6 shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2 font-display">
                {item.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Visual Process Timeline Banner */}
        <div className="mt-16 bg-slate-900/80 border border-slate-800 p-8 rounded-3xl backdrop-blur-xl">
          <h4 className="text-xl font-bold text-white mb-6 text-center font-display">
            Our Brand Building Blueprint
          </h4>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-950/60 border border-slate-800/60">
              <span className="w-8 h-8 rounded-full bg-blue-600/20 text-blue-400 font-bold text-sm flex items-center justify-center shrink-0">1</span>
              <div>
                <h5 className="text-sm font-bold text-white">Audience Discovery</h5>
                <p className="text-xs text-slate-400 mt-1">Deep dive into customer pain points & content hooks.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-950/60 border border-slate-800/60">
              <span className="w-8 h-8 rounded-full bg-purple-600/20 text-purple-400 font-bold text-sm flex items-center justify-center shrink-0">2</span>
              <div>
                <h5 className="text-sm font-bold text-white">Omnichannel Execution</h5>
                <p className="text-xs text-slate-400 mt-1">High-velocity reels, carousels, and targeted ad funnels.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-950/60 border border-slate-800/60">
              <span className="w-8 h-8 rounded-full bg-emerald-600/20 text-emerald-400 font-bold text-sm flex items-center justify-center shrink-0">3</span>
              <div>
                <h5 className="text-sm font-bold text-white">Revenue Scaling</h5>
                <p className="text-xs text-slate-400 mt-1">Optimizing conversions and community monetization.</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default WhyUs;
