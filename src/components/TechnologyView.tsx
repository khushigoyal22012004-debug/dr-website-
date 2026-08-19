import React from 'react';
import { IMAGES } from '../data';

interface TechnologyViewProps {
  onBookClick: () => void;
}

export const TechnologyView: React.FC<TechnologyViewProps> = ({ onBookClick }) => {
  const techItems = [
    {
      title: '3D Cone Beam CT (CBCT)',
      subtitle: 'Ultra-low Radiation 3D Volumetric Imaging',
      desc: 'Our high-resolution 3D CBCT system allows sub-millimeter precision for guided dental implant surgery, complex root canal mapping, and orthodontic diagnosis, using 80% less radiation than conventional medical CTs.',
      icon: 'view_in_ar',
      benefits: ['Sub-millimeter anatomical accuracy', 'Immediate 3D bone density assessment', 'Virtual surgical guided implant planning']
    },
    {
      title: 'Intraoral 3D Digital Scanners',
      subtitle: 'Mess-free Instant Digital Impressions',
      desc: 'Say goodbye to uncomfortable traditional impression putty. Our high-speed optical wand captures thousands of 3D color images per second to create high-precision digital models of your teeth in under 2 minutes.',
      icon: 'scanner',
      benefits: ['Zero gag-reflex discomfort', 'Real-time orthodontic smile simulations', 'Direct CAD/CAM mill integration']
    },
    {
      title: 'Soft & Hard Tissue Dental Lasers',
      subtitle: 'Painless, Suture-Free Gingival Treatments',
      desc: 'Laser wavelengths target diseased oral tissues with pinpoint accuracy, sterilizing the treatment area while stimulating rapid cellular regeneration. Experience minimal bleeding and virtually no post-op discomfort.',
      icon: 'flare',
      benefits: ['Faster biological healing times', 'Minimal requirement for local anesthesia', 'Sterilization of periodontal pockets']
    },
    {
      title: 'Hospital-Grade Class-B Autoclaves',
      subtitle: 'Triple Vacuum 100% Sterile Assurance',
      desc: 'We enforce international hospital infection control standards. Every surgical instrument undergoes ultrasonic pre-cleaning, chemical disinfection, and Class-B vacuum pressurized sterilization before being sealed into one-time-use pouches.',
      icon: 'shield',
      benefits: ['Medical-grade Class-B vacuum sterilization', 'Individual color-coded indicator pouches', 'Opened only in front of the patient']
    }
  ];

  return (
    <div className="pt-24 md:pt-28 pb-16 md:pb-24">
      {/* Hero */}
      <section className="max-w-[1280px] mx-auto px-6 mb-16 md:mb-20 text-center">
        <span className="font-sans font-bold text-xs uppercase tracking-widest text-[#005151]">
          INNOVATION & CLINICAL EXCELLENCE
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-bold text-[#005151] mt-3 mb-4">
          Advanced Dental Technology
        </h1>
        <p className="font-sans text-base md:text-lg text-[#3e4948] max-w-2xl mx-auto leading-relaxed">
          At Apollo Dental, we invest in cutting-edge diagnostic and therapeutic technology so you receive faster, more comfortable, and significantly more accurate dental treatments.
        </p>
      </section>

      {/* Grid of Technologies */}
      <section className="max-w-[1280px] mx-auto px-6 mb-16 md:mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {techItems.map((tech, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-8 soft-shadow border border-[#e0e3e2] flex flex-col justify-between"
            >
              <div>
                <div className="w-14 h-14 rounded-full bg-[#005151]/10 flex items-center justify-center text-[#005151] mb-6">
                  <span className="material-symbols-outlined text-3xl">{tech.icon}</span>
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#181c1c] mb-1">
                  {tech.title}
                </h3>
                <p className="font-sans text-xs font-bold uppercase tracking-wider text-[#396476] mb-4">
                  {tech.subtitle}
                </p>
                <p className="font-sans text-sm md:text-base text-[#3e4948] leading-relaxed mb-6">
                  {tech.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-[#e0e3e2]">
                <h4 className="font-sans font-bold text-xs text-[#005151] uppercase tracking-wider mb-2">
                  Patient Benefits
                </h4>
                <ul className="space-y-1.5">
                  {tech.benefits.map((b, bIdx) => (
                    <li key={bIdx} className="flex items-center gap-2 text-xs md:text-sm text-[#3e4948]">
                      <span className="material-symbols-outlined text-[#005151] text-base fill">
                        check_circle
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Box */}
      <section className="max-w-[1280px] mx-auto px-6">
        <div className="bg-[#005151] text-white rounded-3xl p-8 md:p-12 soft-shadow flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-serif text-2xl md:text-3xl font-bold mb-2">
              Experience Modern Dentistry First-Hand
            </h3>
            <p className="font-sans text-white/80 text-sm md:text-base max-w-xl">
              Schedule your diagnostic scan and consultation with Dr. Sushant Agrawal at our Raipur clinic.
            </p>
          </div>
          <button
            onClick={onBookClick}
            className="px-8 py-3.5 bg-white text-[#005151] font-sans font-bold text-sm md:text-base rounded-full hover:bg-[#bde9ff] hover:shadow-lg transition-all shrink-0 cursor-pointer"
          >
            Book Appointment
          </button>
        </div>
      </section>
    </div>
  );
};
