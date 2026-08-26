import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Sparkles, Zap, ShieldCheck } from 'lucide-react';

const PricingSection = () => {
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      name: 'STARTER',
      subtitle: 'For small businesses & creators',
      monthlyPrice: 7999,
      yearlyPrice: 6399, // 20% off
      popular: false,
      ctaText: 'Get Started',
      features: [
        '12 High-Quality Posts / Month',
        '8 Engaging Stories',
        '4 Professional Reels / Short Videos',
        'Caption Writing & Copywriting',
        'Hashtag Research & Strategy',
        'Monthly Performance PDF Report',
        'Standard Support',
      ],
    },
    {
      name: 'GROWTH',
      subtitle: 'For expanding businesses & brands',
      monthlyPrice: 14999,
      yearlyPrice: 11999, // 20% off
      popular: true,
      ctaText: 'Choose Growth',
      features: [
        '16 High-Quality Posts / Month',
        '12 Engaging Stories',
        '8 Professional Reels / Short Videos',
        'Custom Data-Driven Content Strategy',
        'Caption Writing & Copywriting',
        'Targeted Hashtag Strategy',
        'Community Management (Comment Replies)',
        'Monthly Analytics & Optimization Call',
        'Priority Slack / WhatsApp Support',
      ],
    },
    {
      name: 'PREMIUM',
      subtitle: 'For ambitious brands & market leaders',
      monthlyPrice: 24999,
      yearlyPrice: 19999, // 20% off
      popular: false,
      ctaText: 'Talk to Us',
      features: [
        '20 High-Quality Posts / Month',
        '16 Engaging Stories',
        '12 Studio Reels / Short Videos',
        'Complete Social Media Management',
        'Advanced Brand & Competitor Strategy',
        'Full Community & DM Lead Management',
        'Paid Meta Ads Setup & Management',
        'Detailed Weekly & Monthly Analytics',
        'Dedicated Account Manager',
        '24/7 VIP Support',
      ],
    },
  ];

  return (
    <section className="py-24 bg-[#070D1B] relative overflow-hidden" id="pricing">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider">
            Transparent Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-display">
            Simple Plans.{' '}
            <span className="text-gradient">Unmatched Value.</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Choose the social media growth package tailored for your business stage. No hidden fees or surprise costs.
          </p>
        </div>

        {/* Monthly / Yearly Billing Toggle */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <span className={`text-sm font-semibold ${!isYearly ? 'text-white' : 'text-slate-400'}`}>
            Monthly Billing
          </span>

          <button
            onClick={() => setIsYearly(!isYearly)}
            className="w-14 h-8 rounded-full bg-slate-800 p-1 border border-slate-700 relative transition-colors focus:outline-none"
            aria-label="Toggle Billing Interval"
          >
            <motion.div
              className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 shadow-md"
              animate={{ x: isYearly ? 24 : 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            />
          </button>

          <div className="flex items-center gap-2">
            <span className={`text-sm font-semibold ${isYearly ? 'text-white' : 'text-slate-400'}`}>
              Yearly Billing
            </span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold border border-emerald-500/30">
              Save 20%
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, idx) => {
            const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;

            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className={`relative rounded-3xl p-8 backdrop-blur-xl flex flex-col justify-between transition-all duration-300 ${
                  plan.popular
                    ? 'bg-slate-900/90 border-2 border-purple-500/80 shadow-2xl shadow-purple-500/20 md:-translate-y-2'
                    : 'bg-slate-900/50 border border-slate-800/80 hover:border-slate-700'
                }`}
              >
                {/* Popular Ribbon */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-extrabold tracking-wider uppercase shadow-md flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> Most Popular Choice
                  </div>
                )}

                <div>
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-white font-display">
                      {plan.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      {plan.subtitle}
                    </p>
                  </div>

                  {/* Pricing Amount */}
                  <div className="mb-8">
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-bold text-slate-300">₹</span>
                      <span className="text-4xl sm:text-5xl font-extrabold text-white font-display tracking-tight">
                        {price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-sm text-slate-400">/month</span>
                    </div>
                    {isYearly && (
                      <p className="text-[11px] text-emerald-400 font-semibold mt-1">
                        Billed annually (₹{(price * 12).toLocaleString('en-IN')}/yr)
                      </p>
                    )}
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-3 pt-6 border-t border-slate-800/80 mb-8">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                      What's Included:
                    </p>
                    {plan.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          plan.popular ? 'bg-purple-500/20 text-purple-400' : 'bg-blue-500/20 text-blue-400'
                        }`}>
                          <Check className="w-3 h-3" />
                        </div>
                        <span className="text-xs text-slate-300 leading-snug">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <Link
                  to="/contact"
                  className={`w-full py-4 rounded-full text-sm font-semibold transition-all duration-300 text-center flex items-center justify-center gap-2 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50'
                      : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                  }`}
                >
                  {plan.ctaText}
                </Link>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default PricingSection;
