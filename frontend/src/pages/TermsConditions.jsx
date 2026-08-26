import React from 'react';
import SEO from '../components/SEO';

const TermsConditions = () => {
  return (
    <>
      <SEO title="Terms & Conditions" description="GrowVanta Agency Terms of Service." />

      <main className="pt-32 pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-3">
            <h1 className="text-4xl font-extrabold text-white font-display">
              Terms & <span className="text-gradient">Conditions</span>
            </h1>
            <p className="text-xs text-slate-400">Last updated: August 25, 2026</p>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 p-8 sm:p-12 rounded-3xl backdrop-blur-xl text-slate-300 text-sm leading-relaxed space-y-6">
            <section className="space-y-2">
              <h2 className="text-xl font-bold text-white font-display">1. Agency Service Scope</h2>
              <p>
                GrowVanta provides social media strategy, content creation, reel production, performance marketing, and branding services as specified in client package agreements.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-white font-display">2. Client Approvals</h2>
              <p>
                Clients will receive content calendars and creative assets for review prior to scheduled publishing. Timely approval is required to maintain publishing consistency.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-white font-display">3. Billing & Payment</h2>
              <p>
                Service packages are billed on a recurring monthly or annual basis in advance. Services may be paused if monthly invoices remain unpaid beyond 7 calendar days.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-white font-display">4. Intellectual Property</h2>
              <p>
                Upon full payment of invoice fees, all custom graphics, reel edits, and copy produced for the client become the sole property of the client.
              </p>
            </section>
          </div>
        </div>
      </main>
    </>
  );
};

export default TermsConditions;
