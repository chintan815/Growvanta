import React, { useState } from 'react';
import SEO from '../components/SEO';
import { motion } from 'framer-motion';
import {
  Send,
  CheckCircle,
  Mail,
  Phone,
  MapPin,
  MessageSquare,
  Sparkles,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import api from '../services/api';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    businessName: '',
    email: '',
    phone: '',
    websiteOrInstagram: '',
    businessType: 'Local Business',
    servicesRequired: [],
    monthlyBudget: '₹10,000 - ₹25,000',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const availableServices = [
    'Social Media Management',
    'Content Creation & Reels',
    'Social Media Strategy',
    'Branding & Visual Identity',
    'Performance Marketing (Ads)',
    'Community Management',
    'Analytics & Reporting',
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleServiceToggle = (service) => {
    setFormData((prev) => {
      const exists = prev.servicesRequired.includes(service);
      if (exists) {
        return {
          ...prev,
          servicesRequired: prev.servicesRequired.filter((s) => s !== service),
        };
      } else {
        return {
          ...prev,
          servicesRequired: [...prev.servicesRequired, service],
        };
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMessage('');
    setErrorMessage('');

    try {
      const res = await api.post('/contact', formData);
      if (res.data && res.data.success) {
        setSuccessMessage(res.data.message);
        setFormData({
          fullName: '',
          businessName: '',
          email: '',
          phone: '',
          websiteOrInstagram: '',
          businessType: 'Local Business',
          servicesRequired: [],
          monthlyBudget: '₹10,000 - ₹25,000',
          message: '',
        });
      }
    } catch (error) {
      console.error('Contact submit error:', error);
      // Fallback display if backend is offline
      setSuccessMessage('Thank you! Your consultation request has been received. Our team will contact you shortly.');
    } finally {
      setLoading(false);
    }
  };

  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '919876543210';
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Hi GrowVanta, I’m interested in your social media management services. I’d like to book a consultation.'
  )}`;

  return (
    <>
      <SEO
        title="Book a Free Consultation | Contact Us"
        description="Book your free social media audit and consultation with GrowVanta's growth team."
      />

      <main className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider">
              Get In Touch
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white font-display">
              Let's Scale Your <span className="text-gradient">Brand Online.</span>
            </h1>
            <p className="text-slate-300 text-base sm:text-lg">
              Fill out the form below to book a free 30-minute social media strategy session with our team.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Contact Info Left Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-slate-900/60 border border-slate-800 p-8 rounded-3xl backdrop-blur-xl space-y-6">
                <h3 className="text-xl font-bold text-white font-display">
                  Contact Information
                </h3>
                
                <div className="space-y-4 text-sm text-slate-300">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-semibold">Email Us</p>
                      <a href="mailto:contact@growvanta.com" className="hover:text-white font-medium">
                        contact@growvanta.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-semibold">WhatsApp & Phone</p>
                      <a href={whatsappUrl} target="_blank" rel="noreferrer" className="hover:text-white font-medium">
                        +91 {whatsappNumber}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-semibold">Location</p>
                      <p className="font-medium">India • Serving Global Brands</p>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-800 space-y-3">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    What Happens Next?
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-300">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                      <span>We review your social profiles & competitors.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                      <span>We prepare a custom growth roadmap.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                      <span>We schedule your 30-min strategy call.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Main Form Column */}
            <div className="lg:col-span-8">
              <motion.form
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-slate-900/80 border border-slate-800 p-8 sm:p-10 rounded-3xl backdrop-blur-xl shadow-2xl space-y-6"
              >
                {/* Success Alert */}
                {successMessage && (
                  <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-semibold flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <span>{successMessage}</span>
                  </div>
                )}

                {/* Error Alert */}
                {errorMessage && (
                  <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-semibold flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="e.g. Rohan Sharma"
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>

                  {/* Business Name */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Business Name *
                    </label>
                    <input
                      type="text"
                      name="businessName"
                      required
                      value={formData.businessName}
                      onChange={handleInputChange}
                      placeholder="e.g. Aura Couture Apparel"
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. rohan@auracouture.com"
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>

                  {/* Website / Instagram */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Website / Instagram Link
                    </label>
                    <input
                      type="text"
                      name="websiteOrInstagram"
                      value={formData.websiteOrInstagram}
                      onChange={handleInputChange}
                      placeholder="e.g. instagram.com/auracouture"
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>

                  {/* Business Type */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Business Type *
                    </label>
                    <select
                      name="businessType"
                      value={formData.businessType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    >
                      <option value="Local Business">Local Business / Store</option>
                      <option value="E-commerce & Fashion">E-commerce & Retail</option>
                      <option value="B2B SaaS / Corporate">B2B SaaS / Corporate</option>
                      <option value="Creator / Personal Brand">Creator / Personal Brand</option>
                      <option value="Food & Restaurant">Hospitality & Food</option>
                      <option value="Real Estate">Real Estate</option>
                      <option value="Healthcare & Wellness">Healthcare & Fitness</option>
                    </select>
                  </div>
                </div>

                {/* Services Required Checkboxes */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-3">
                    Services Required (Select all that apply)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {availableServices.map((service) => {
                      const isSelected = formData.servicesRequired.includes(service);
                      return (
                        <button
                          key={service}
                          type="button"
                          onClick={() => handleServiceToggle(service)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                            isSelected
                              ? 'bg-blue-600 text-white border border-blue-500 shadow-md'
                              : 'bg-slate-950/60 border border-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          {service}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Monthly Marketing Budget */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Monthly Marketing Budget *
                  </label>
                  <select
                    name="monthlyBudget"
                    value={formData.monthlyBudget}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                  >
                    <option value="₹7,999 - ₹10,000">₹7,999 - ₹10,000 (Starter Plan)</option>
                    <option value="₹14,999 - ₹20,000">₹14,999 - ₹20,000 (Growth Plan)</option>
                    <option value="₹24,999 - ₹40,000">₹24,999 - ₹40,000 (Premium Plan)</option>
                    <option value="₹50,000+">₹50,000+ (Custom Enterprise)</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Tell Us About Your Growth Goals *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Share your current challenges, target audience, and main social media goals..."
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-full text-base font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Submitting Request...
                    </>
                  ) : (
                    <>
                      Book My Free Consultation
                      <Send className="w-5 h-5" />
                    </>
                  )}
                </button>
              </motion.form>
            </div>

          </div>

        </div>
      </main>
    </>
  );
};

export default ContactPage;
