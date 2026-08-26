import React from 'react';
import SEO from '../components/SEO';

const PrivacyPolicy = () => {
  return (
    <>
      <SEO title="Privacy Policy" description="GrowVanta Agency Privacy Policy and data governance." />

      <main className="pt-32 pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-3">
            <h1 className="text-4xl font-extrabold text-white font-display">
              Privacy <span className="text-gradient">Policy</span>
            </h1>
            <p className="text-xs text-slate-400">Last updated: August 25, 2026</p>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 p-8 sm:p-12 rounded-3xl backdrop-blur-xl text-slate-300 text-sm leading-relaxed space-y-6">
            <section className="space-y-2">
              <h2 className="text-xl font-bold text-white font-display">1. Information We Collect</h2>
              <p>
                GrowVanta collects personal and business information provided directly by clients during consultation booking, including full names, business names, phone numbers, email addresses, social profile links, and marketing budgets.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-white font-display">2. How We Use Your Data</h2>
              <p>
                We use collected information strictly to evaluate business requirements, schedule strategy consultations, deliver social media management services, and send campaign status notifications.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-white font-display">3. Data Security & Confidentiality</h2>
              <p>
                GrowVanta implements industry-standard SSL encryption and strict data protection practices. We never sell, rent, or lease client information to third-party advertisers.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-white font-display">4. Contact Rights</h2>
              <p>
                Clients may request access, modification, or complete deletion of their stored contact data by emailing <a href="mailto:contact@growvanta.com" className="text-blue-400 underline">contact@growvanta.com</a>.
              </p>
            </section>
          </div>
        </div>
      </main>
    </>
  );
};

export default PrivacyPolicy;
