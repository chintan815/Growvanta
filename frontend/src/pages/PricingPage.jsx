import React, { useState } from 'react';
import SEO from '../components/SEO';
import PricingSection from '../components/PricingSection';
import CTASection from '../components/CTASection';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    q: 'What is included in GrowVanta social media management packages?',
    a: 'All packages include custom post design, reel editing, caption copywriting, hashtag strategy, content scheduling, and monthly growth reporting. Higher tiers add community management, paid ads, and dedicated account managers.',
  },
  {
    q: 'Do I need to sign a long-term contract?',
    a: 'No. Our monthly plans operate on a flexible month-to-month agreement. You can upgrade, downgrade, or pause your service at any time with 14 days notice.',
  },
  {
    q: 'Who creates the content and videos?',
    a: 'Our in-house team of copywriters, graphic designers, and video editors creates all content. We send content calendars for your review before anything goes live.',
  },
  {
    q: 'How quickly will I see results in engagement and reach?',
    a: 'Most clients see initial engagement spikes within the first 30 days as we establish consistent posting and optimize short-form video hooks.',
  },
  {
    q: 'Can I request a custom package for my specific business needs?',
    a: 'Absolutely! If your business requires custom deliverable counts or specialized campaign goals, contact us for a custom quote.',
  },
];

const PricingPage = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <>
      <SEO
        title="Pricing & Packages"
        description="Choose from GrowVanta's transparent social media management packages: Starter, Growth, and Premium."
      />

      <main className="pt-24 pb-20">
        <PricingSection />

        {/* FAQ Accordion Section */}
        <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-3">
            <span className="text-xs font-semibold text-purple-400 uppercase tracking-widest">
              Got Questions?
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden backdrop-blur-xl"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-6 text-left font-semibold text-white flex items-center justify-between gap-4 font-display hover:text-blue-400 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform duration-300 shrink-0 ${
                      openIndex === idx ? 'rotate-180 text-blue-400' : 'text-slate-400'
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {openIndex === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-6 pb-6 text-slate-300 text-sm leading-relaxed border-t border-slate-800/60 pt-4"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </section>

        <CTASection />
      </main>
    </>
  );
};

export default PricingPage;
