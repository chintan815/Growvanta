import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, TrendingUp, Sparkles } from 'lucide-react';

const CaseStudiesSection = () => {
  const caseStudies = [
    {
      title: 'Local Fashion Brand Scaleup',
      client: 'Aura Couture Fashion',
      problem: 'Low engagement (<1%) and inconsistent content format resulting in stagnant social sales.',
      solution: [
        'New short-form reel video content strategy',
        'Visual brand identity redesign & template kit',
        'Daily reel publishing schedule with trending audio',
        'Direct Instagram Shop CTA funnels'
      ],
      results: [
        { label: '+220% Reach', metric: '2.4M Views' },
        { label: '+140% Engagement', metric: '48k Interactions' },
        { label: '+85% Website Traffic', metric: '14k Direct Clicks' }
      ],
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800'
    },
    {
      title: 'Artisan Bakery Footfall Surge',
      client: 'Velvet Bakes & Cafe',
      problem: 'Zero brand awareness for newly launched second outlet in a competitive food zone.',
      solution: [
        'Geotargeted Instagram reels highlighting baking prep',
        'Local food influencer tasting event',
        'Google Maps & Instagram location tag strategy',
        'User-generated contest for free desserts'
      ],
      results: [
        { label: '+310% Local Reach', metric: '850k Local Impressions' },
        { label: '+180% Footfall', metric: '3.5x Weekend Sales' },
        { label: '+95% Positive Reviews', metric: '500+ Reviews' }
      ],
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800'
    }
  ];

  return (
    <section className="py-24 bg-[#070D1B] border-t border-slate-800/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            Featured Case Studies
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-display">
            Deep Dive Into <span className="text-gradient">Brand Transformations.</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            See how our tailored social media management strategies turned stagnant accounts into active growth engines.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {caseStudies.map((cs, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 sm:p-8 backdrop-blur-xl flex flex-col justify-between group hover:border-emerald-500/40 transition-all duration-300 shadow-2xl"
            >
              <div className="space-y-6">
                <div className="h-56 rounded-2xl overflow-hidden relative">
                  <img
                    src={cs.image}
                    alt={cs.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                  <span className="absolute bottom-4 left-4 text-xs font-bold text-white bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-full border border-slate-700">
                    {cs.client}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-white font-display">
                    {cs.title}
                  </h3>
                </div>

                <div className="space-y-4">
                  <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/60">
                    <span className="text-xs font-bold text-red-400 uppercase tracking-wider block mb-1">
                      Problem:
                    </span>
                    <p className="text-xs sm:text-sm text-slate-300">
                      {cs.problem}
                    </p>
                  </div>

                  <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/60">
                    <span className="text-xs font-bold text-blue-400 uppercase tracking-wider block mb-2">
                      Solution Implemented:
                    </span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                      {cs.solution.map((item, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Results Metrics */}
                <div className="grid grid-cols-3 gap-3 pt-2">
                  {cs.results.map((res, i) => (
                    <div key={i} className="bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-xl text-center">
                      <span className="text-sm sm:text-base font-extrabold text-emerald-400 block font-display">
                        {res.label}
                      </span>
                      <span className="text-[10px] text-slate-400 block">
                        {res.metric}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-800/80">
                <Link
                  to="/portfolio"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-lg hover:shadow-blue-500/20 text-sm font-semibold text-white transition-all flex items-center justify-center gap-2 group"
                >
                  View Case Study
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CaseStudiesSection;
