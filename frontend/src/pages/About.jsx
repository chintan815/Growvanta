import React from 'react';
import SEO from '../components/SEO';
import { motion } from 'framer-motion';
import { Target, Eye, Award, Sparkles, CheckCircle2, Linkedin, Twitter } from 'lucide-react';
import CTASection from '../components/CTASection';

const About = () => {
  const values = [
    { title: 'Creativity', desc: 'Crafting thumb-stopping visual storytelling that captures attention in crowded social feeds.' },
    { title: 'Transparency', desc: 'Clear reporting, direct communication, and 100% honesty on campaign metrics.' },
    { title: 'Consistency', desc: 'Building dependable publishing schedules so your brand is always active.' },
    { title: 'Results', desc: 'Measuring success not just in vanity likes, but in leads, traffic, and revenue.' },
    { title: 'Innovation', desc: 'Staying ahead of algorithm changes, short-video trends, and AI tools.' },
  ];

  const team = [
    {
      name: 'Chintan Kathiriya',
      role: 'Founder & Managing Director',
      bio: 'Ex-brand strategist with 8+ years scaling digital footprints for global & local brands.',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
    },
    {
      name: 'Sarah Jenkins',
      role: 'Head of Content & Reels',
      bio: 'Viral video director specializing in high-retention short-form scripts & edits.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    },
    {
      name: 'Alex Rivera',
      role: 'Creative Brand Director',
      bio: 'Award-winning visual designer crafting luxury brand identities and visual kits.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    },
    {
      name: 'Vikram Mehta',
      role: 'Performance Marketing Lead',
      bio: 'Meta Ads specialist managing high-ROAS direct response lead funnels.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    },
  ];

  return (
    <>
      <SEO
        title="About Us"
        description="Learn more about GrowVanta, our mission, vision, values, and team dedicated to growing social media brands."
      />

      <main className="pt-32 pb-20">
        
        {/* Header Hero */}
        <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center space-y-6 mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> About GrowVanta Agency
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white font-display leading-tight max-w-4xl mx-auto">
            We Turn Social Media Into{' '}
            <span className="text-gradient">Business Growth.</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            GrowVanta was founded with a singular purpose: to bridge the gap between creative social media content and actual business revenue. We don't just post photos—we build digital brands that demand attention.
          </p>
        </section>

        {/* Mission & Vision Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-slate-900/60 border border-slate-800 p-8 sm:p-10 rounded-3xl backdrop-blur-xl space-y-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                <Target className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-white font-display">Our Mission</h2>
              <p className="text-slate-300 text-base leading-relaxed">
                Help local businesses, ambitious startups, creators, and online brands build meaningful, high-trust digital presence that consistently generates qualified leads, organic reach, and brand equity.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-slate-900/60 border border-slate-800 p-8 sm:p-10 rounded-3xl backdrop-blur-xl space-y-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                <Eye className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-white font-display">Our Vision</h2>
              <p className="text-slate-300 text-base leading-relaxed">
                Become the most trusted growth partner for modern businesses globally—setting the standard for social media excellence, creative video production, and transparent performance marketing.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Core Values Section */}
        <section className="py-20 bg-slate-950/60 border-y border-slate-800/80 mb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <span className="text-xs font-semibold text-purple-400 uppercase tracking-widest">
                Our Foundation
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
                The Values That Drive <span className="text-gradient">Our Work.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {values.map((val, idx) => (
                <div key={idx} className="bg-slate-900/80 border border-slate-800/80 p-6 rounded-2xl space-y-3">
                  <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 text-white font-bold text-xs flex items-center justify-center">
                    0{idx + 1}
                  </span>
                  <h3 className="text-lg font-bold text-white font-display">{val.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{val.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Showcase */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest">
              Meet The Strategists
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
              The Minds Behind <span className="text-gradient">GrowVanta.</span>
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              A dedicated team of copywriters, video editors, designers, and performance marketers working on your brand.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, idx) => (
              <div key={idx} className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden group">
                <div className="h-64 overflow-hidden relative">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                </div>
                <div className="p-6 space-y-2">
                  <h3 className="text-lg font-bold text-white font-display">{member.name}</h3>
                  <p className="text-xs font-semibold text-blue-400">{member.role}</p>
                  <p className="text-xs text-slate-400 leading-relaxed pt-1">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <CTASection />
      </main>
    </>
  );
};

export default About;
