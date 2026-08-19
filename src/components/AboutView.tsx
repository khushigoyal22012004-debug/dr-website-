import React from 'react';
import { IMAGES, CLINIC_INFO } from '../data';
import { NavTab } from '../types';

interface AboutViewProps {
  onSelectTab: (tab: NavTab) => void;
  onBookClick: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onSelectTab, onBookClick }) => {
  return (
    <div className="pt-24 md:pt-28 pb-16 md:pb-24">
      {/* 1. TOP HERO SECTION */}
      <section className="max-w-[1280px] mx-auto px-6 mb-16 md:mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-bold text-[#005151] leading-[1.15]">
              Compassionate Care,<br />Professional Excellence.
            </h1>
            <p className="font-sans text-base md:text-lg text-[#3e4948] leading-relaxed max-w-xl">
              At Apollo Dental, we believe that a healthy smile is the foundation of overall
              well-being. Our patient-first philosophy ensures that every visit is comfortable,
              transparent, and tailored to your unique needs.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden soft-shadow border border-[#e0e3e2] aspect-[4/3] bg-[#ebeeee]">
              <img
                src={IMAGES.clinicOperatory}
                alt="Apollo Dental modern clinic treatment room"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. MEET DR. SUSHANT AGRAWAL */}
      <section className="max-w-[1280px] mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Portrait with loupes & scrubs */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden soft-shadow border border-[#e0e3e2] aspect-[3/4] bg-[#ebeeee] relative">
              <img
                src={IMAGES.doctorPortrait}
                alt="Dr. Sushant Agrawal - Apollo Dental"
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Details & Quote */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-block bg-[#005151]/10 text-[#005151] font-sans font-bold text-xs px-3.5 py-1.5 rounded-full uppercase tracking-wider">
              Lead Physician
            </div>

            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#005151] mb-2">
                Meet <span className="italic font-normal">Dr. Sushant Agrawal</span>
              </h2>
              <p className="font-sans italic text-sm md:text-base text-[#396476] font-medium">
                {CLINIC_INFO.doctorQualifications}
              </p>
            </div>

            <p className="font-sans text-sm md:text-base text-[#3e4948] leading-relaxed">
              Dr. Sushant Agrawal founded Apollo Dental with a singular vision: to bridge the gap
              between advanced clinical dentistry and empathetic patient care. With over 15 years
              of specialized experience in prosthodontics and implantology, he has transformed
              thousands of smiles while prioritizing patient comfort above all else.
            </p>

            <blockquote className="font-sans text-sm md:text-base text-[#3e4948] border-l-2 border-[#005151] pl-4 italic leading-relaxed bg-[#f1f4f3] py-3 rounded-r-lg">
              "Dentistry is not just about treating teeth; it's about treating the person behind the
              smile," says Dr. Agrawal. "We listen carefully, diagnose accurately, and create
              treatment plans that respect our patients' goals, anxieties, and lifestyles."
            </blockquote>

            {/* Spec Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-white rounded-2xl p-5 soft-shadow border border-[#e0e3e2]">
                <div className="w-10 h-10 rounded-full bg-[#005151]/10 flex items-center justify-center text-[#005151] mb-3">
                  <span className="material-symbols-outlined text-xl">school</span>
                </div>
                <h4 className="font-sans font-bold text-sm text-[#181c1c] mb-1">Education</h4>
                <p className="font-sans text-xs text-[#3e4948]">
                  Masters in Dental Surgery, Top Tier University
                </p>
              </div>

              <div className="bg-white rounded-2xl p-5 soft-shadow border border-[#e0e3e2]">
                <div className="w-10 h-10 rounded-full bg-[#005151]/10 flex items-center justify-center text-[#005151] mb-3">
                  <span className="material-symbols-outlined text-xl">stars</span>
                </div>
                <h4 className="font-sans font-bold text-sm text-[#181c1c] mb-1">Expertise</h4>
                <p className="font-sans text-xs text-[#3e4948]">
                  Advanced Implantology & Cosmetic Dentistry
                </p>
              </div>
            </div>

            <div className="pt-2 flex gap-4">
              <button
                onClick={onBookClick}
                className="bg-[#005151] text-white font-sans font-semibold text-sm px-6 py-3 rounded-full hover:bg-[#006b6b] transition-all cursor-pointer"
              >
                Book Appointment
              </button>
              <button
                onClick={() => onSelectTab('contact')}
                className="border border-[#005151] text-[#005151] font-sans font-semibold text-sm px-6 py-3 rounded-full hover:bg-[#005151]/5 transition-all cursor-pointer"
              >
                Contact Clinic
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
