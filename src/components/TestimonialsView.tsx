import React from 'react';
import { TESTIMONIALS, IMAGES } from '../data';

interface TestimonialsViewProps {
  onBookClick: () => void;
}

export const TestimonialsView: React.FC<TestimonialsViewProps> = ({ onBookClick }) => {
  const extendedReviews = [
    ...TESTIMONIALS,
    {
      id: '4',
      name: 'Sunita Jain',
      initials: 'S',
      role: 'Teacher & Parent',
      treatment: 'Invisible Braces',
      rating: 5,
      review: 'My daughter and I both completed our clear aligners here. The transformation in both our smiles has been remarkable. Dr. Agrawal is gentle and extraordinarily patient.'
    },
    {
      id: '5',
      name: 'Vikram Sengupta',
      initials: 'V',
      role: 'IT Consultant',
      treatment: 'Laser Gum Therapy',
      rating: 5,
      review: 'The laser dentistry equipment they use is completely painless. I went back to office the same afternoon with zero swelling. Truly world-class standards in Raipur.'
    },
    {
      id: '6',
      name: 'Neha Agrawal',
      initials: 'N',
      role: 'Raipur Resident',
      treatment: 'Full Mouth Rehabilitation',
      rating: 5,
      review: 'Dr. Sushant is an artist! My teeth were severely worn down, and he restored both my bite function and my aesthetic smile. The staff makes you feel right at home.'
    }
  ];

  return (
    <div className="pt-24 md:pt-28 pb-16 md:pb-24">
      {/* Hero */}
      <section className="max-w-[1280px] mx-auto px-6 mb-16 md:mb-20 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#005151]/10 text-[#005151] font-sans font-bold text-xs mb-3">
          <span className="material-symbols-outlined text-sm fill">star</span>
          <span>4.9 / 5.0 Google Reviews (500+ Patients)</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-bold text-[#005151] mb-4">
          Patient Stories & Testimonials
        </h1>
        <p className="font-sans text-base md:text-lg text-[#3e4948] max-w-2xl mx-auto leading-relaxed">
          Read genuine reviews and success stories from individuals and families across Raipur who entrusted their smiles to Dr. Sushant Agrawal.
        </p>
      </section>

      {/* Testimonials Grid */}
      <section className="max-w-[1280px] mx-auto px-6 mb-16 md:mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {extendedReviews.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-3xl p-8 soft-shadow border border-[#e0e3e2] flex flex-col justify-between hover:-translate-y-1 transition-transform"
            >
              <div>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-1 text-amber-500">
                    {[...Array(t.rating)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-lg fill">
                        star
                      </span>
                    ))}
                  </div>
                  {t.treatment && (
                    <span className="text-[11px] font-bold uppercase tracking-wider bg-[#bde9ff]/30 text-[#005151] px-2.5 py-1 rounded-full">
                      {t.treatment}
                    </span>
                  )}
                </div>

                <p className="font-sans text-sm md:text-base text-[#3e4948] italic leading-relaxed mb-6">
                  "{t.review}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-[#e0e3e2]/60">
                <div className="w-11 h-11 rounded-full bg-[#005151]/10 text-[#005151] flex items-center justify-center font-bold text-sm">
                  {t.initials}
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-[#181c1c]">{t.name}</h4>
                  {t.role && <p className="font-sans text-xs text-[#6e7979]">{t.role}</p>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Box */}
      <section className="max-w-[1280px] mx-auto px-6">
        <div className="bg-[#005151] text-white rounded-3xl p-8 md:p-12 soft-shadow text-center max-w-3xl mx-auto">
          <h3 className="font-serif text-3xl font-bold mb-3">
            Ready to Begin Your Smile Transformation?
          </h3>
          <p className="font-sans text-white/80 text-sm md:text-base mb-6">
            Join our family of happy, confident smiles in Raipur.
          </p>
          <button
            onClick={onBookClick}
            className="px-8 py-3.5 bg-white text-[#005151] font-sans font-bold text-sm md:text-base rounded-full hover:bg-[#bde9ff] hover:shadow-lg transition-all cursor-pointer"
          >
            Book Your Consultation
          </button>
        </div>
      </section>
    </div>
  );
};
