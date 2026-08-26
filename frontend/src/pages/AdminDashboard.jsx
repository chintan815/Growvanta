import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SEO from '../components/SEO';
import {
  Users,
  FileText,
  Briefcase,
  Star,
  LogOut,
  Plus,
  Trash2,
  CheckCircle,
  Clock,
  Sparkles,
  LayoutDashboard,
  MessageSquare,
} from 'lucide-react';
import api, { FALLBACK_BLOGS, FALLBACK_PORTFOLIO, FALLBACK_TESTIMONIALS } from '../services/api';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('inquiries');
  const [inquiries, setInquiries] = useState([
    {
      _id: 'i1',
      fullName: 'Rohan Sharma',
      businessName: 'Aura Couture Apparel',
      email: 'rohan@auracouture.com',
      phone: '+91 98765 43210',
      businessType: 'E-commerce & Retail',
      servicesRequired: ['Social Media Management', 'Content Creation & Reels'],
      monthlyBudget: '₹14,999 - ₹20,000',
      message: 'Looking to double our Instagram reach and launch 8 reels per month.',
      status: 'New',
      createdAt: new Date().toISOString(),
    },
    {
      _id: 'i2',
      fullName: 'Priya Mehta',
      businessName: 'Velvet Bakes Cafe',
      email: 'priya@velvetbakes.com',
      phone: '+91 98123 45678',
      businessType: 'Hospitality & Food',
      servicesRequired: ['Social Media Management', 'Community Management'],
      monthlyBudget: '₹7,999 - ₹10,000',
      message: 'Need local food influencer strategy and footfall generation.',
      status: 'Contacted',
      createdAt: new Date().toISOString(),
    },
  ]);

  const [blogs, setBlogs] = useState(FALLBACK_BLOGS);
  const [portfolio, setPortfolio] = useState(FALLBACK_PORTFOLIO);
  const [testimonials, setTestimonials] = useState(FALLBACK_TESTIMONIALS);

  const [showAddBlogModal, setShowAddBlogModal] = useState(false);
  const [newBlog, setNewBlog] = useState({
    title: '',
    category: 'Social Media Marketing',
    shortDescription: '',
    content: '',
    featuredImage: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800',
    readTime: '5 min read',
  });

  const navigate = useNavigate();

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [inqRes, blogRes, portRes, testRes] = await Promise.all([
          api.get('/contact'),
          api.get('/blogs'),
          api.get('/portfolio'),
          api.get('/testimonials'),
        ]);

        if (inqRes.data && inqRes.data.length > 0) setInquiries(inqRes.data);
        if (blogRes.data && blogRes.data.length > 0) setBlogs(blogRes.data);
        if (portRes.data && portRes.data.length > 0) setPortfolio(portRes.data);
        if (testRes.data && testRes.data.length > 0) setTestimonials(testRes.data);
      } catch (err) {
        console.log('Backend sync offline - using local admin management state');
      }
    };
    fetchDashboardData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('growvanta_admin_token');
    localStorage.removeItem('growvanta_admin_user');
    navigate('/admin/login');
  };

  const handleCreateBlog = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/blogs', newBlog);
      if (res.data) {
        setBlogs([res.data, ...blogs]);
      }
    } catch (err) {
      const fakeBlog = {
        _id: 'b_' + Date.now(),
        ...newBlog,
        slug: newBlog.title.toLowerCase().replace(/\s+/g, '-') + '-' + Date.now(),
        author: { name: 'GrowVanta Admin', role: 'Head of Growth' },
        createdAt: new Date().toISOString(),
      };
      setBlogs([fakeBlog, ...blogs]);
    } finally {
      setShowAddBlogModal(false);
      setNewBlog({
        title: '',
        category: 'Social Media Marketing',
        shortDescription: '',
        content: '',
        featuredImage: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800',
        readTime: '5 min read',
      });
    }
  };

  const handleDeleteBlog = async (id) => {
    try {
      await api.delete(`/blogs/${id}`);
    } catch (err) {
      console.log('Removed from local state');
    }
    setBlogs(blogs.filter((b) => b._id !== id));
  };

  const handleDeleteInquiry = async (id) => {
    try {
      await api.delete(`/contact/${id}`);
    } catch (err) {
      console.log('Removed from local state');
    }
    setInquiries(inquiries.filter((i) => i._id !== id));
  };

  return (
    <>
      <SEO title="Admin Dashboard" description="GrowVanta Social Agency Admin Control Panel" />

      <main className="pt-28 pb-20 min-h-screen bg-[#070D1B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          {/* Top Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-6 rounded-3xl backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold">
                <LayoutDashboard className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white font-display">GrowVanta Control Panel</h1>
                <p className="text-xs text-slate-400">Manage client consultation leads, blog posts & portfolio items.</p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold hover:bg-red-500/20 transition-colors flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" /> Logout Admin
            </button>
          </div>

          {/* 4 Statistics Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl backdrop-blur-xl space-y-2">
              <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">Total Leads</span>
              <p className="text-3xl font-extrabold text-white font-display">{inquiries.length}</p>
              <p className="text-[11px] text-slate-400">Consultation Requests</p>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl backdrop-blur-xl space-y-2">
              <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">Total Blogs</span>
              <p className="text-3xl font-extrabold text-white font-display">{blogs.length}</p>
              <p className="text-[11px] text-slate-400">Published Insights</p>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl backdrop-blur-xl space-y-2">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Portfolio Projects</span>
              <p className="text-3xl font-extrabold text-white font-display">{portfolio.length}</p>
              <p className="text-[11px] text-slate-400">Case Studies</p>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl backdrop-blur-xl space-y-2">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Client Reviews</span>
              <p className="text-3xl font-extrabold text-white font-display">{testimonials.length}</p>
              <p className="text-[11px] text-slate-400">5-Star Testimonials</p>
            </div>
          </div>

          {/* Tabs Navigation */}
          <div className="flex items-center gap-2 border-b border-slate-800/80 pb-4 overflow-x-auto">
            <button
              onClick={() => setActiveTab('inquiries')}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all flex items-center gap-2 shrink-0 ${
                activeTab === 'inquiries'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              <Users className="w-4 h-4" /> Inquiries ({inquiries.length})
            </button>

            <button
              onClick={() => setActiveTab('blogs')}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all flex items-center gap-2 shrink-0 ${
                activeTab === 'blogs'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              <FileText className="w-4 h-4" /> Manage Blogs ({blogs.length})
            </button>

            <button
              onClick={() => setActiveTab('portfolio')}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all flex items-center gap-2 shrink-0 ${
                activeTab === 'portfolio'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              <Briefcase className="w-4 h-4" /> Manage Portfolio ({portfolio.length})
            </button>
          </div>

          {/* TAB 1: Inquiries Table */}
          {activeTab === 'inquiries' && (
            <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 backdrop-blur-xl space-y-4">
              <h3 className="text-lg font-bold text-white font-display">Client Consultation Requests</h3>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-950/80 uppercase text-[10px] text-slate-400 border-b border-slate-800">
                    <tr>
                      <th className="p-3">Client & Business</th>
                      <th className="p-3">Contact</th>
                      <th className="p-3">Business Type</th>
                      <th className="p-3">Budget</th>
                      <th className="p-3">Message</th>
                      <th className="p-3">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {inquiries.map((inq) => (
                      <tr key={inq._id} className="hover:bg-slate-800/30">
                        <td className="p-3">
                          <p className="font-bold text-white">{inq.fullName}</p>
                          <p className="text-[11px] text-blue-400">{inq.businessName}</p>
                        </td>
                        <td className="p-3">
                          <p>{inq.email}</p>
                          <p className="text-slate-400">{inq.phone}</p>
                        </td>
                        <td className="p-3">{inq.businessType}</td>
                        <td className="p-3 font-semibold text-emerald-400">{inq.monthlyBudget}</td>
                        <td className="p-3 max-w-xs truncate">{inq.message}</td>
                        <td className="p-3">
                          <button
                            onClick={() => handleDeleteInquiry(inq._id)}
                            className="p-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20"
                            title="Delete Lead"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: Blogs Management */}
          {activeTab === 'blogs' && (
            <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 backdrop-blur-xl space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white font-display">Manage Blog Posts</h3>
                <button
                  onClick={() => setShowAddBlogModal(true)}
                  className="px-4 py-2 rounded-full bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md"
                >
                  <Plus className="w-4 h-4" /> Add New Blog Post
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {blogs.map((b) => (
                  <div key={b._id} className="bg-slate-950/60 border border-slate-800/80 p-4 rounded-2xl flex gap-4 items-start">
                    <img src={b.featuredImage} alt={b.title} className="w-20 h-20 rounded-xl object-cover shrink-0" />
                    <div className="space-y-1 flex-1">
                      <span className="text-[10px] font-bold text-purple-400 uppercase">{b.category}</span>
                      <h4 className="text-sm font-bold text-white font-display line-clamp-1">{b.title}</h4>
                      <p className="text-xs text-slate-400 line-clamp-2">{b.shortDescription}</p>
                      <div className="pt-2 flex items-center justify-between">
                        <span className="text-[10px] text-slate-500">{b.readTime}</span>
                        <button
                          onClick={() => handleDeleteBlog(b._id)}
                          className="text-xs text-red-400 hover:underline flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: Portfolio Management */}
          {activeTab === 'portfolio' && (
            <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 backdrop-blur-xl space-y-4">
              <h3 className="text-lg font-bold text-white font-display">Portfolio Projects</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {portfolio.map((p) => (
                  <div key={p._id} className="bg-slate-950/60 border border-slate-800 p-4 rounded-2xl flex gap-4 items-center">
                    <img src={p.image} alt={p.title} className="w-20 h-20 rounded-xl object-cover shrink-0" />
                    <div>
                      <span className="text-[10px] font-bold text-blue-400 uppercase">{p.category}</span>
                      <h4 className="text-sm font-bold text-white font-display">{p.title}</h4>
                      <p className="text-xs text-slate-400">{p.clientName} • {p.industry}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </main>

      {/* Add Blog Modal */}
      {showAddBlogModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-[#0A1128] border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-xl w-full space-y-4 relative">
            <h3 className="text-xl font-bold text-white font-display">Add New Blog Post</h3>

            <form onSubmit={handleCreateBlog} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={newBlog.title}
                  onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })}
                  placeholder="e.g. 5 Reel Editing Tricks for Organic Reach"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Category</label>
                <select
                  value={newBlog.category}
                  onChange={(e) => setNewBlog({ ...newBlog, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none"
                >
                  <option value="Social Media Marketing">Social Media Marketing</option>
                  <option value="Instagram Growth">Instagram Growth</option>
                  <option value="Content Marketing">Content Marketing</option>
                  <option value="Branding">Branding</option>
                  <option value="Digital Marketing">Digital Marketing</option>
                  <option value="Business Growth">Business Growth</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Short Description</label>
                <textarea
                  required
                  rows={2}
                  value={newBlog.shortDescription}
                  onChange={(e) => setNewBlog({ ...newBlog, shortDescription: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Full Article Content</label>
                <textarea
                  required
                  rows={4}
                  value={newBlog.content}
                  onChange={(e) => setNewBlog({ ...newBlog, content: e.target.value })}
                  placeholder="Write in markdown or paragraphs..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddBlogModal(false)}
                  className="px-4 py-2 rounded-full text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-full text-xs font-semibold bg-purple-600 text-white hover:bg-purple-500"
                >
                  Publish Article
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminDashboard;
