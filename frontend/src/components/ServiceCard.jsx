import React from 'react';
import { Link } from 'react-router-dom';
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
  ArrowRight,
} from 'lucide-react';

const iconMap = {
  Share2: Share2,
  Video: Video,
  Target: Target,
  Clapperboard: Clapperboard,
  Palette: Palette,
  TrendingUp: TrendingUp,
  MessageSquare: MessageSquare,
  BarChart3: BarChart3,
};

const ServiceCard = ({ service, index }) => {
  const IconComponent = iconMap[service.iconName] || Share2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -8 }}
      className="group relative rounded-2xl bg-slate-900/60 border border-slate-800/80 p-8 shadow-xl hover:shadow-2xl hover:shadow-blue-500/10 hover:border-slate-700 backdrop-blur-xl transition-all duration-300 flex flex-col justify-between"
    >
      {/* Top Accent Line */}
      <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-blue-500/0 to-transparent group-hover:via-blue-500/60 transition-all duration-500" />

      <div>
        {/* Service Icon */}
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-blue-600 group-hover:to-purple-600 group-hover:text-white transition-all duration-300 mb-6 shadow-inner">
          <IconComponent className="w-7 h-7" />
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-white mb-3 font-display group-hover:text-blue-400 transition-colors">
          {service.title}
        </h3>

        {/* Description */}
        <p className="text-slate-300 text-sm leading-relaxed mb-6">
          {service.shortDescription}
        </p>
      </div>

      {/* Action CTA */}
      <div className="pt-4 border-t border-slate-800/60">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 group-hover:text-purple-400 transition-colors"
        >
          Learn More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
