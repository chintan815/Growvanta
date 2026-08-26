import React, { useState, useEffect } from 'react';
import SEO from '../components/SEO';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Clock, ArrowRight, Sparkles, User } from 'lucide-react';
import api, { FALLBACK_BLOGS } from '../services/api';

const BlogPage = () => {
  const [blogs, setBlogs] = useState(FALLBACK_BLOGS);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    'All',
    'Social Media Marketing',
    'Instagram Growth',
    'Content Marketing',
    'Branding',
    'Digital Marketing',
    'Business Growth',
  ];

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await api.get('/blogs', {
          params: {
            category: activeCategory !== 'All' ? activeCategory : undefined,
            search: searchQuery || undefined,
          },
        });
        if (res.data && res.data.length > 0) {
          setBlogs(res.data);
        }
      } catch (err) {
        console.log('Using local fallback blog posts');
      }
    };
    fetchBlogs();
  }, [activeCategory, searchQuery]);

  const filteredBlogs = blogs.filter((post) => {
    const matchesCat = activeCategory === 'All' || post.category === activeCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <>
      <SEO
        title="Blog & Social Growth Insights"
        description="Actionable guides, Instagram strategies, branding tips, and digital marketing insights from Team GrowVanta."
      />

      <main className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-semibold uppercase tracking-wider">
              GrowVanta Insights & Guides
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white font-display">
              Social Media Strategy <span className="text-gradient">Blog.</span>
            </h1>
            <p className="text-slate-300 text-base sm:text-lg">
              Proven frameworks, algorithm updates, and growth tactics to help your brand dominate online.
            </p>
          </div>

          {/* Search Bar & Category Filters */}
          <div className="max-w-4xl mx-auto mb-16 space-y-6">
            <div className="relative">
              <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search articles on Instagram reels, branding, ad strategy..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500 backdrop-blur-xl shadow-lg transition-colors"
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                    activeCategory === cat
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                      : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Articles Grid */}
          {filteredBlogs.length === 0 ? (
            <div className="text-center py-16 text-slate-400">
              No articles found matching your filter criteria.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredBlogs.map((blog) => (
                <motion.article
                  key={blog._id || blog.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  className="bg-slate-900/60 border border-slate-800 rounded-3xl overflow-hidden backdrop-blur-xl flex flex-col justify-between group hover:border-blue-500/40 transition-colors"
                >
                  <div>
                    <div className="h-52 overflow-hidden relative">
                      <img
                        src={blog.featuredImage}
                        alt={blog.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                      <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md border border-slate-700/80 text-xs font-semibold text-purple-400">
                        {blog.category}
                      </span>
                    </div>

                    <div className="p-6 space-y-3">
                      <div className="flex items-center gap-4 text-xs text-slate-400">
                        <span className="flex items-center gap-1">
                          <User className="w-3.5 h-3.5 text-blue-400" />
                          {blog.author?.name || 'GrowVanta Team'}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-purple-400" />
                          {blog.readTime || '5 min read'}
                        </span>
                      </div>

                      <h2 className="text-xl font-bold text-white font-display line-clamp-2 group-hover:text-blue-400 transition-colors">
                        {blog.title}
                      </h2>

                      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed line-clamp-3">
                        {blog.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <Link
                      to={`/blog/${blog.slug}`}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-blue-400 group-hover:text-purple-400 transition-colors"
                    >
                      Read Full Article <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>
          )}

        </div>
      </main>
    </>
  );
};

export default BlogPage;
