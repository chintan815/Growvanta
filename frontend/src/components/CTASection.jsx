import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react';
import Arrow3D from './Arrow3D';

const CTASection = () => {
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '919876543210';
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Hi GrowVanta, I’m interested in your social media management services. I’d like to know more.'
  )}`;

  return (
    <section className="py-24 bg-[#070D1B] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl bg-gradient-to-r from-blue-900/40 via-purple-900/40 to-slate-900/80 border border-slate-700/80 p-10 sm:p-16 text-center overflow-hidden shadow-2xl backdrop-blur-xl"
        >
          {/* 3D Arrow Decorative Highlights */}
          <div className="absolute -top-4 left-6 opacity-30 pointer-events-none hidden sm:block">
            <Arrow3D size="md" direction="up-right" />
          </div>
          <div className="absolute -bottom-4 right-6 opacity-30 pointer-events-none hidden sm:block">
            <Arrow3D size="lg" direction="up" />
          </div>

          {/* Ambient Glows */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-500/20 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/20 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> Start Your Growth Journey
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-display leading-tight">
              Ready to Make Your Brand <br className="hidden sm:block" />
              <span className="text-gradient">Impossible to Ignore?</span>
            </h2>

            <p className="text-base sm:text-lg text-slate-300">
              Let GrowVanta turn your social media into a powerful growth engine.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                to="/contact"
                className="w-full sm:w-auto px-8 py-4 rounded-full text-base font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 flex items-center justify-center gap-3 group border border-blue-400/30"
              >
                <span>Book a Free Consultation</span>
                <Arrow3D size="sm" direction="right" animated={false} glow={false} className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-full text-base font-semibold text-white bg-emerald-600 hover:bg-emerald-500 border border-emerald-500/50 shadow-lg shadow-emerald-600/20 transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5 fill-white text-emerald-600" />
                WhatsApp Us
              </a>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default CTASection;

