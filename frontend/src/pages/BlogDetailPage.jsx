import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { ArrowLeft, Clock, User, Share2, Sparkles } from 'lucide-react';
import CTASection from '../components/CTASection';
import api, { FALLBACK_BLOGS } from '../services/api';

const BlogDetailPage = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogDetail = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/blogs/${slug}`);
        if (res.data) {
          setBlog(res.data);
        } else {
          const fallback = FALLBACK_BLOGS.find((b) => b.slug === slug) || FALLBACK_BLOGS[0];
          setBlog(fallback);
        }
      } catch (err) {
        const fallback = FALLBACK_BLOGS.find((b) => b.slug === slug) || FALLBACK_BLOGS[0];
        setBlog(fallback);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogDetail();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen pt-40 pb-20 flex items-center justify-center text-slate-400">
        Loading article details...
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen pt-40 pb-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-white">Article Not Found</h2>
        <Link to="/blog" className="text-blue-400 font-semibold hover:underline">
          Return to Blog
        </Link>
      </div>
    );
  }

  return (
    <>
      <SEO
        title={blog.title}
        description={blog.shortDescription}
      />

      <main className="pt-32 pb-24">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          {/* Back button */}
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to All Articles
          </Link>

          {/* Article Header */}
          <div className="space-y-4">
            <span className="px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-semibold uppercase tracking-wider">
              {blog.category}
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-display leading-tight">
              {blog.title}
            </h1>

            {/* Author bar */}
            <div className="flex items-center gap-4 pt-2 border-y border-slate-800/80 py-4 text-xs text-slate-400">
              <div className="flex items-center gap-3">
                <img
                  src={blog.author?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
                  alt={blog.author?.name}
                  className="w-10 h-10 rounded-full object-cover border border-purple-500/40"
                />
                <div>
                  <p className="font-bold text-white text-sm">{blog.author?.name || 'GrowVanta Team'}</p>
                  <p className="text-slate-400 text-[11px]">{blog.author?.role || 'Growth Strategist'}</p>
                </div>
              </div>

              <div className="ml-auto flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-purple-400" />
                  {blog.readTime || '5 min read'}
                </span>
              </div>
            </div>
          </div>

          {/* Featured Image */}
          <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-800">
            <img
              src={blog.featuredImage}
              alt={blog.title}
              className="w-full h-80 sm:h-96 object-cover"
            />
          </div>

          {/* Content Body */}
          <div className="bg-slate-900/60 border border-slate-800/80 p-8 sm:p-12 rounded-3xl backdrop-blur-xl text-slate-200 leading-relaxed text-base space-y-6">
            <p className="text-lg font-medium text-slate-100 italic border-l-4 border-blue-500 pl-4 py-1 bg-blue-500/5">
              {blog.shortDescription}
            </p>

            <div className="prose prose-invert max-w-none space-y-4">
              {blog.content.split('\n').map((paragraph, index) => {
                if (paragraph.startsWith('## ')) {
                  return (
                    <h2 key={index} className="text-2xl font-bold text-white font-display pt-4">
                      {paragraph.replace('## ', '')}
                    </h2>
                  );
                }
                if (paragraph.startsWith('### ')) {
                  return (
                    <h3 key={index} className="text-xl font-bold text-blue-400 font-display pt-2">
                      {paragraph.replace('### ', '')}
                    </h3>
                  );
                }
                if (paragraph.trim().length === 0) return null;
                return (
                  <p key={index} className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {paragraph}
                  </p>
                );
              })}
            </div>
          </div>

        </article>

        <div className="mt-20">
          <CTASection />
        </div>
      </main>
    </>
  );
};

export default BlogDetailPage;
