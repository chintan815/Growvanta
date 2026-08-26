import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Lightbulb, Video, Calendar, LineChart } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      number: '01',
      title: 'Discover',
      description: 'Understand your business, target audience, brand voice, and main market competitors.',
      icon: Compass,
    },
    {
      number: '02',
      title: 'Strategize',
      description: 'Build a customized social media roadmap, content pillars, and hashtag frameworks.',
      icon: Lightbulb,
    },
    {
      number: '03',
      title: 'Create',
      description: 'Design high-converting studio content, reels, graphics, captions, and ad creatives.',
      icon: Video,
    },
    {
      number: '04',
      title: 'Publish',
      description: 'Maintain a consistent, high-velocity content calendar with automated peak-time scheduling.',
      icon: Calendar,
    },
    {
      number: '05',
      title: 'Analyze & Grow',
      description: 'Track key performance metrics, refine engagement strategies, and continuously optimize for ROI.',
      icon: LineChart,
    },
  ];

  return (
    <section className="py-24 bg-[#070D1B] border-t border-slate-800/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-semibold uppercase tracking-wider">
            Our 5-Step Process
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-display">
            Simple Process.{' '}
            <span className="text-gradient">Serious Growth.</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            From initial discovery to monthly analytics, we execute a seamless workflow designed for measurable business growth.
          </p>
        </div>

        {/* Steps Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl backdrop-blur-xl relative flex flex-col justify-between group hover:border-purple-500/40 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-3xl font-extrabold text-slate-700 group-hover:text-purple-400 transition-colors font-display">
                    {step.number}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 group-hover:bg-purple-600 group-hover:text-white transition-all">
                    <step.icon className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="text-lg font-bold text-white mb-2 font-display">
                  {step.title}
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-slate-800/60 text-[10px] text-slate-500 font-semibold uppercase tracking-wider">
                Step {idx + 1} of 5
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;
