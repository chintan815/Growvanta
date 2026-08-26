import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, TrendingUp, Layers, CheckCircle } from 'lucide-react';
import CreativeArrow from './CreativeArrow';

const PortfolioSection = ({ projects, limit = 0 }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['All', 'Social Media', 'Branding', 'Reels', 'Ads', 'Content'];

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  const displayedProjects = limit > 0 ? filteredProjects.slice(0, limit) : filteredProjects;

  return (
    <section className="py-24 bg-gradient-to-b from-[#070D1B] via-[#0A1128] to-[#070D1B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider">
            Our Work & Client Impact
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-display">
            Real Results for <span className="text-gradient">Real Brands.</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Explore how we’ve helped brands expand their reach, skyrocket engagement, and drive high-converting lead funnels.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/20'
                  : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid of Portfolio Cards */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {displayedProjects.map((project) => (
              <motion.div
                key={project._id || project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden backdrop-blur-xl group hover:border-blue-500/40 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Image & Overlay */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                  
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md border border-slate-700/80 text-xs font-semibold text-blue-400">
                    {project.category}
                  </span>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="absolute top-4 right-4 w-9 h-9 rounded-full bg-blue-600/90 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg"
                    aria-label="View Details"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </button>
                </div>

                {/* Card Content */}
                <div className="p-6 space-y-4">
                  <div>
                    <span className="text-xs text-amber-400 font-semibold uppercase tracking-widest font-display">
                      {project.clientName} • {project.industry}
                    </span>
                    <h3 className="text-xl font-bold text-white font-display mt-1 group-hover:text-amber-300 transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  {/* Services tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.servicesProvided?.map((srv, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-0.5 rounded-md bg-slate-800/80 text-slate-300 text-[11px] border border-slate-700/60"
                      >
                        {srv}
                      </span>
                    ))}
                  </div>

                  {/* Key Metrics Pill Badges */}
                  <div className="pt-3 border-t border-slate-800/80 grid grid-cols-3 gap-2 text-center">
                    {project.results?.slice(0, 3).map((res, i) => (
                      <div key={i} className="bg-slate-950/60 p-2 rounded-lg border border-slate-800/60">
                        <span className="block text-xs font-extrabold text-emerald-400 font-display">
                          {res.label}
                        </span>
                        <span className="block text-[10px] text-slate-400">
                          {res.metric || 'Growth'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer with Creative Arrow 'Visit Live Site ↗' */}
                <div className="px-6 pb-6 pt-0 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="group/btn inline-flex items-center gap-2 text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors uppercase tracking-wider py-2"
                  >
                    <span>Visit Live Site</span>
                    <CreativeArrow type="diagonal" size="sm" className="text-amber-400 group-hover/btn:text-amber-300" />
                  </button>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="w-9 h-9 rounded-full border border-slate-800 bg-slate-900/80 hover:border-amber-400 hover:bg-amber-500/20 text-slate-300 hover:text-amber-300 flex items-center justify-center transition-all duration-300"
                    aria-label="View Project Case Study"
                  >
                    <span className="text-sm font-bold">↗</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Case Study Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-[#0A1128] border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative"
              >
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center text-sm font-bold"
                >
                  ✕
                </button>

                <div className="space-y-6">
                  <div className="h-48 rounded-2xl overflow-hidden relative">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                    <span className="absolute bottom-4 left-4 text-xs px-3 py-1 rounded-full bg-blue-600 text-white font-bold">
                      {selectedProject.category}
                    </span>
                  </div>

                  <div>
                    <span className="text-xs text-blue-400 font-semibold uppercase tracking-wider">
                      {selectedProject.clientName} • {selectedProject.industry}
                    </span>
                    <h3 className="text-2xl font-bold text-white font-display mt-1">
                      {selectedProject.title}
                    </h3>
                  </div>

                  {/* Problem & Solution */}
                  {selectedProject.problem && (
                    <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
                      <h4 className="text-xs font-bold text-red-400 uppercase tracking-wider mb-1">
                        The Business Problem
                      </h4>
                      <p className="text-sm text-slate-300">
                        {selectedProject.problem}
                      </p>
                    </div>
                  )}

                  {selectedProject.solution && selectedProject.solution.length > 0 && (
                    <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
                      <h4 className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-2">
                        GrowVanta Strategy & Solution
                      </h4>
                      <ul className="space-y-1.5 text-xs text-slate-300">
                        {selectedProject.solution.map((sol, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                            <span>{sol}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Results */}
                  <div>
                    <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-3">
                      Campaign Impact & Metrics
                    </h4>
                    <div className="grid grid-cols-3 gap-3">
                      {selectedProject.results?.map((res, i) => (
                        <div key={i} className="bg-emerald-950/20 border border-emerald-500/30 p-3 rounded-xl text-center">
                          <span className="text-base sm:text-lg font-extrabold text-emerald-400 block font-display">
                            {res.label}
                          </span>
                          <span className="text-[11px] text-slate-300 block">
                            {res.metric}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default PortfolioSection;
