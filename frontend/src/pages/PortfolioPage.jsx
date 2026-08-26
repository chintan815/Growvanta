import React, { useState, useEffect } from 'react';
import SEO from '../components/SEO';
import PortfolioSection from '../components/PortfolioSection';
import CaseStudiesSection from '../components/CaseStudiesSection';
import CTASection from '../components/CTASection';
import api, { FALLBACK_PORTFOLIO } from '../services/api';

const PortfolioPage = () => {
  const [portfolio, setPortfolio] = useState(FALLBACK_PORTFOLIO);

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const res = await api.get('/portfolio');
        if (res.data && res.data.length > 0) {
          setPortfolio(res.data);
        }
      } catch (err) {
        console.log('Using fallback portfolio items');
      }
    };
    fetchPortfolio();
  }, []);

  return (
    <>
      <SEO
        title="Portfolio & Case Studies"
        description="Explore GrowVanta's client work, social media campaigns, reel productions, and brand identity projects."
      />

      <main className="pt-24 pb-20">
        <PortfolioSection projects={portfolio} limit={0} />
        <CaseStudiesSection />
        <CTASection />
      </main>
    </>
  );
};

export default PortfolioPage;
