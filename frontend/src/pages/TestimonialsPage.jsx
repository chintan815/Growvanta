import React, { useState, useEffect } from 'react';
import SEO from '../components/SEO';
import TestimonialsSection from '../components/TestimonialsSection';
import CTASection from '../components/CTASection';
import api, { FALLBACK_TESTIMONIALS } from '../services/api';
import { Star, Quote } from 'lucide-react';

const TestimonialsPage = () => {
  const [testimonials, setTestimonials] = useState(FALLBACK_TESTIMONIALS);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const res = await api.get('/testimonials');
        if (res.data && res.data.length > 0) {
          setTestimonials(res.data);
        }
      } catch (err) {
        console.log('Using fallback testimonials');
      }
    };
    fetchTestimonials();
  }, []);

  return (
    <>
      <SEO
        title="Client Testimonials & Reviews"
        description="Read real client reviews and testimonials from founders, marketing directors, and business owners who scale with GrowVanta."
      />

      <main className="pt-24 pb-20">
        <TestimonialsSection testimonials={testimonials} />

        {/* All Reviews Wall */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
              All Client Reviews & <span className="text-gradient">Ratings</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((item, idx) => (
              <div
                key={item._id || idx}
                className="bg-slate-900/60 border border-slate-800 p-8 rounded-3xl backdrop-blur-xl relative space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      {[...Array(item.rating || 5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                      ))}
                    </div>
                    <Quote className="w-8 h-8 text-slate-800" />
                  </div>

                  <p className="text-slate-200 text-sm leading-relaxed italic">
                    "{item.testimonial}"
                  </p>
                </div>

                <div className="flex items-center gap-4 pt-4 border-t border-slate-800/60">
                  <img
                    src={item.photo}
                    alt={item.name}
                    className="w-12 h-12 rounded-full object-cover border border-purple-500/40"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-white font-display">{item.name}</h4>
                    <p className="text-xs text-blue-400 font-semibold">{item.role} • {item.business}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <CTASection />
      </main>
    </>
  );
};

export default TestimonialsPage;
