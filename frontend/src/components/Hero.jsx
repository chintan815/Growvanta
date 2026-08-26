import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  TrendingUp,
  Sparkles,
  Instagram,
  Heart,
  MessageCircle,
  Share2,
  Users,
  Eye,
  CheckCircle,
} from 'lucide-react';
import Arrow3D from './Arrow3D';

const Hero = () => {
  const stats = [
    { label: 'Brands Managed', value: '50+' },
    { label: 'Content Pieces Created', value: '500+' },
    { label: 'Avg Engagement Growth', value: '3X' },
    { label: 'Client Satisfaction', value: '95%' },
  ];

  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-gradient-to-b from-[#070D1B] via-[#0A1128] to-[#070D1B]">
      {/* 3D Floating Background Arrow Elements */}
      <div className="absolute top-20 right-[5%] opacity-20 pointer-events-none hidden lg:block">
        <Arrow3D size="xl" direction="up-right" />
      </div>
      <div className="absolute bottom-10 left-[2%] opacity-15 pointer-events-none hidden lg:block">
        <Arrow3D size="lg" direction="up" />
      </div>

      {/* Glow Backdrop Circles */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-purple-600/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <motion.div
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Top Pill with 3D Arrow Accent */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-slate-900/90 border border-slate-700/80 backdrop-blur-md shadow-glow-blue">
              <Arrow3D size="sm" direction="up-right" animated={false} glow={false} className="w-5 h-5" />
              <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">
                Full-Service Social Media Agency
              </span>
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15] font-display">
              Your Brand Deserves More Than{' '}
              <span className="text-gradient">Just Followers.</span>
            </h1>

            {/* Subheading */}
            <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
              GrowVanta helps businesses build powerful social media brands, create engaging content, and turn attention into real growth.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                to="/contact"
                className="w-full sm:w-auto px-8 py-4 rounded-full text-base font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 flex items-center justify-center gap-3 group border border-blue-400/30"
              >
                <span>Get a Free Consultation</span>
                <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform duration-300">
                  <ArrowRight className="w-4 h-4 text-white" />
                </div>
              </Link>

              <Link
                to="/portfolio"
                className="w-full sm:w-auto px-8 py-4 rounded-full text-base font-semibold text-slate-200 bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 backdrop-blur-md transition-all flex items-center justify-center gap-2 group"
              >
                <span>View Our Work</span>
                <Arrow3D size="sm" direction="right" animated={false} glow={false} className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Trust bullet features */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>No Long-Term Lock-in</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>Custom Brand Strategy</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>Dedicated Account Manager</span>
              </div>
            </div>
          </motion.div>

          {/* Right Visual / Dashboard Mockup Column */}
          <motion.div
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {/* Prominent Floating 3D Growth Arrow Badge */}
            <motion.div
              className="absolute -top-10 -right-6 z-30 hidden sm:flex items-center gap-3 bg-slate-900/90 border border-purple-500/50 p-3 rounded-2xl shadow-glow-purple backdrop-blur-xl"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Arrow3D size="md" direction="up-right" />
              <div>
                <span className="text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-pink-400 block font-display">
                  3X Organic Growth
                </span>
                <span className="text-[10px] text-slate-300 block">Social Revenue Engine</span>
              </div>
            </motion.div>

            {/* Main Agency Mockup Card */}
            <div className="relative rounded-2xl bg-slate-900/90 border border-slate-800 p-6 shadow-2xl backdrop-blur-xl">
              {/* Header of Mockup */}
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-500 via-red-500 to-yellow-500 p-0.5">
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"
                      alt="Brand Avatar"
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">GrowVanta Managed Brand</h4>
                    <p className="text-xs text-slate-400">@brand_growth_hub</p>
                  </div>
                </div>

                <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold border border-emerald-500/20 flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" /> +184% Growth
                </span>
              </div>

              {/* Stats Bar in Mockup */}
              <div className="grid grid-cols-3 gap-2 bg-slate-950/60 p-3 rounded-xl mb-4 border border-slate-800/60 text-center">
                <div>
                  <p className="text-[10px] uppercase text-slate-400 font-semibold">Monthly Reach</p>
                  <p className="text-sm font-extrabold text-blue-400">1.2M</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase text-slate-400 font-semibold">Engagement</p>
                  <p className="text-sm font-extrabold text-purple-400">14.8%</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase text-slate-400 font-semibold">New Leads</p>
                  <p className="text-sm font-extrabold text-emerald-400">340+</p>
                </div>
              </div>

              {/* Featured Reel Card Content */}
              <div className="relative rounded-xl overflow-hidden group">
                <img
                  src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600"
                  alt="Social Media Preview"
                  className="w-full h-48 object-cover rounded-xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent flex flex-col justify-end p-3">
                  <span className="text-xs font-bold text-white">Viral Reel Campaign Strategy</span>
                  <div className="flex items-center justify-between text-xs text-slate-300 pt-1">
                    <span className="flex items-center gap-1"><Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500" /> 42.5k</span>
                    <span className="flex items-center gap-1"><MessageCircle className="w-3.5 h-3.5 text-blue-400" /> 1,280</span>
                    <span className="flex items-center gap-1"><Share2 className="w-3.5 h-3.5 text-purple-400" /> 8.9k</span>
                  </div>
                </div>
              </div>

              {/* Floating Card 1: TikTok / IG Engagement */}
              <motion.div
                className="absolute -bottom-6 -left-6 bg-slate-900/90 border border-slate-700/80 p-3.5 rounded-xl shadow-2xl backdrop-blur-md hidden sm:flex items-center gap-3"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="w-9 h-9 rounded-lg bg-pink-500/20 border border-pink-500/30 flex items-center justify-center text-pink-400">
                  <Instagram className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">+24.5k Followers</p>
                  <p className="text-[10px] text-slate-400">Organic Growth</p>
                </div>
              </motion.div>

              {/* Floating Card 2: Revenue / Lead Card */}
              <motion.div
                className="absolute -bottom-6 -right-6 bg-slate-900/90 border border-slate-700/80 p-3.5 rounded-xl shadow-2xl backdrop-blur-md hidden sm:flex items-center gap-3"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="w-9 h-9 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">120 Consultation Booked</p>
                  <p className="text-[10px] text-slate-400">Direct Inquiries</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>

        {/* Hero Statistics Section */}
        <motion.div
          className="mt-20 pt-10 border-t border-slate-800/80 grid grid-cols-2 md:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center group relative">
              <p className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-display tracking-tight group-hover:scale-105 transition-transform duration-300 flex items-center justify-center gap-1">
                <span className="text-gradient">{stat.value}</span>
              </p>
              <p className="text-sm font-medium text-slate-400 mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;

