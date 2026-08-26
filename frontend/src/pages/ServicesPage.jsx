import React from 'react';
import SEO from '../components/SEO';
import { motion } from 'framer-motion';
import {
  Share2,
  Video,
  Target,
  Clapperboard,
  Palette,
  TrendingUp,
  MessageSquare,
  BarChart3,
  CheckCircle,
  ArrowRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import CTASection from '../components/CTASection';

const servicesData = [
  {
    id: 'smm',
    title: 'Social Media Management',
    icon: Share2,
    short: 'Complete management of Instagram, Facebook, LinkedIn and TikTok platforms.',
    full: 'Our social media management service handles every single detail of your online presence—from content planning and scheduling to audience interaction and page growth.',
    features: [
      'Account Setup & Profile Optimization',
      'Content Scheduling & Automation',
      'Multi-Platform Management',
      'Monthly Growth & Engagement Reports',
    ],
  },
  {
    id: 'content',
    title: 'Content Creation',
    icon: Video,
    short: 'Professional reels, posts, carousels, stories and branded visual content.',
    full: 'We produce eye-catching studio quality visual content tailored to your target audience and brand identity.',
    features: [
      'High-Resolution Graphic Design',
      '4K Reel Editing & Transitions',
      'Carousel Storytelling & Copywriting',
      'Story Layout Templates',
    ],
  },
  {
    id: 'strategy',
    title: 'Social Media Strategy',
    icon: Target,
    short: 'Data-driven content strategy designed around revenue and business goals.',
    full: 'No random posting. We craft a bulletproof strategy analyzing competitors, search intent, and trending themes.',
    features: [
      'Competitor Benchmarking',
      'Audience Personas & Hooks',
      'Content Pillars Architecture',
      '3-Month Growth Roadmap',
    ],
  },
  {
    id: 'reels',
    title: 'Reels & Short Videos',
    icon: Clapperboard,
    short: 'High-quality short-form videos designed for reach and engagement.',
    full: 'Short-form video is the quickest way to explode brand awareness. We write scripts, edit, and optimize for algorithm velocity.',
    features: [
      'Viral Hook Scriptwriting',
      'Dynamic Subtitles & Motion Effects',
      'Trending Audio Matching',
      'Algorithm Reach Optimization',
    ],
  },
  {
    id: 'branding',
    title: 'Branding & Identity',
    icon: Palette,
    short: 'Consistent visual identity, brand guidelines and social media branding.',
    full: 'We turn plain businesses into iconic brands with premium color systems, fonts, templates, and brand voice guidelines.',
    features: [
      'Brand Color Palette & Font Pairings',
      'Custom Social Template System',
      'Logo Refinement & Badges',
      'Brand Identity Style Guide',
    ],
  },
  {
    id: 'marketing',
    title: 'Performance Marketing',
    icon: TrendingUp,
    short: 'Paid social media campaigns designed to generate leads and sales.',
    full: 'Scale revenue with targeted ad creatives, retargeting funnels, and high-converting landing pages.',
    features: [
      'Meta Ads Manager Setup',
      'A/B Creative & Headline Testing',
      'Pixel & Lead Conversion Tracking',
      'ROAS Optimization',
    ],
  },
  {
    id: 'community',
    title: 'Community Management',
    icon: MessageSquare,
    short: 'Comment management, DM handling and audience engagement.',
    full: 'Build a loyal fan base with instant response times, proactive comment replies, and lead qualification via DMs.',
    features: [
      'Comment Moderation & Replies',
      'DM Lead Qualification',
      'Audience Building & Engagement',
      'Brand Reputation Guard',
    ],
  },
  {
    id: 'analytics',
    title: 'Analytics & Reporting',
    icon: BarChart3,
    short: 'Monthly performance reports with actionable insights.',
    full: 'Know exactly where every rupee goes. Get clean PDF dashboards highlighting follower growth, engagement rates, and ROI.',
    features: [
      'Monthly Performance Dashboard',
      'KPI Breakdown (Reach, Clicks, Leads)',
      'Strategic Strategy Refinement Call',
      'Competitor Benchmarking Update',
    ],
  },
];

const ServicesPage = () => {
  return (
    <>
      <SEO
        title="Our Services"
        description="Explore GrowVanta's complete social media management, reel creation, strategy, branding, performance marketing, and analytics services."
      />

      <main className="pt-32 pb-20">
        {/* Header */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center space-y-4 mb-20">
          <span className="px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider">
            Full-Spectrum Services
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white font-display">
            Everything Your <span className="text-gradient">Social Media Needs.</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto">
            From creative reel production to revenue-focused ad funnels, we provide complete social media management designed to scale your business.
          </p>
        </section>

        {/* Detailed Services Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {servicesData.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="bg-slate-900/60 border border-slate-800/80 p-8 rounded-3xl backdrop-blur-xl hover:border-blue-500/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                      <service.icon className="w-6 h-6" />
                    </div>
                    <h2 className="text-2xl font-bold text-white font-display">
                      {service.title}
                    </h2>
                  </div>

                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    {service.full}
                  </p>

                  <div className="space-y-2 mb-8">
                    {service.features.map((feat, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-800/80">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-purple-400 transition-colors"
                  >
                    Inquire About {service.title} <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <CTASection />
      </main>
    </>
  );
};

export default ServicesPage;
