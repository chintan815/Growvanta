import React, { useState, useEffect } from 'react';
import SEO from '../components/SEO';
import Hero from '../components/Hero';
import TrustSection from '../components/TrustSection';
import ServiceCard from '../components/ServiceCard';
import WhyUs from '../components/WhyUs';
import HowItWorks from '../components/HowItWorks';
import PortfolioSection from '../components/PortfolioSection';
import CaseStudiesSection from '../components/CaseStudiesSection';
import PricingSection from '../components/PricingSection';
import TestimonialsSection from '../components/TestimonialsSection';
import CTASection from '../components/CTASection';
import api, { FALLBACK_PORTFOLIO, FALLBACK_TESTIMONIALS } from '../services/api';

const defaultServices = [
  {
    iconName: 'Share2',
    title: 'Social Media Management',
    shortDescription: 'Complete management of Instagram, Facebook, LinkedIn and TikTok platforms.',
  },
  {
    iconName: 'Video',
    title: 'Content Creation',
    shortDescription: 'Professional reels, posts, carousels, stories and branded visual content.',
  },
  {
    iconName: 'Target',
    title: 'Social Media Strategy',
    shortDescription: 'Data-driven content strategy designed around revenue and business goals.',
  },
  {
    iconName: 'Clapperboard',
    title: 'Reels & Short Videos',
    shortDescription: 'High-quality short-form videos designed for organic reach and viewer retention.',
  },
  {
    iconName: 'Palette',
    title: 'Branding & Identity',
    shortDescription: 'Consistent visual identity, typography, brand guidelines and social media templates.',
  },
  {
    iconName: 'TrendingUp',
    title: 'Performance Marketing',
    shortDescription: 'Paid social media campaigns designed to generate direct leads and e-commerce sales.',
  },
  {
    iconName: 'MessageSquare',
    title: 'Community Management',
    shortDescription: 'Comment management, DM handling, response desk and audience engagement.',
  },
  {
    iconName: 'BarChart3',
    title: 'Analytics & Reporting',
    shortDescription: 'Monthly performance reports with actionable insights and strategic roadmap calls.',
  },
];

const Home = () => {
  const [portfolio, setPortfolio] = useState(FALLBACK_PORTFOLIO);
  const [testimonials, setTestimonials] = useState(FALLBACK_TESTIMONIALS);

  useEffect(() => {
    // Fetch live backend data if available
    const fetchData = async () => {
      try {
        const [portRes, testRes] = await Promise.all([
          api.get('/portfolio'),
          api.get('/testimonials'),
        ]);
        if (portRes.data && portRes.data.length > 0) setPortfolio(portRes.data);
        if (testRes.data && testRes.data.length > 0) setTestimonials(testRes.data);
      } catch (err) {
        console.log('Using local fallback data for homepage demo');
      }
    };
    fetchData();
  }, []);

  return (
    <>
      <SEO
        title="Social Media Management & Digital Marketing Agency"
        description="GrowVanta helps businesses grow online with professional social media management, content creation, branding and digital marketing."
      />

      <main>
        <Hero />
        <TrustSection />

        {/* Services Section */}
        <section className="py-24 bg-[#070D1B] border-b border-slate-800/60 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <span className="px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider">
                Full-Suite Solutions
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-display">
                Everything Your <span className="text-gradient">Social Media Needs.</span>
              </h2>
              <p className="text-slate-300 text-base sm:text-lg">
                We handle every piece of your social presence so you can focus entirely on running your core business.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {defaultServices.map((service, index) => (
                <ServiceCard key={index} service={service} index={index} />
              ))}
            </div>
          </div>
        </section>

        <WhyUs />
        <HowItWorks />
        <PortfolioSection projects={portfolio} limit={6} />
        <CaseStudiesSection />
        <PricingSection />
        <TestimonialsSection testimonials={testimonials} />
        <CTASection />
      </main>
    </>
  );
};

export default Home;
