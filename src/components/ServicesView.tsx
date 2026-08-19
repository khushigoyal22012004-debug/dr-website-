import React from 'react';
import { IMAGES, SERVICES } from '../data';
import { ServiceItem } from '../types';

interface ServicesViewProps {
  onOpenServiceDetail: (service: ServiceItem) => void;
  onBookService: (serviceTitle: string) => void;
}

export const ServicesView: React.FC<ServicesViewProps> = ({
  onOpenServiceDetail,
  onBookService,
}) => {
  const generalService = SERVICES.find((s) => s.id === 'general')!;
  const cosmeticService = SERVICES.find((s) => s.id === 'cosmetic')!;
  const implantsService = SERVICES.find((s) => s.id === 'implants')!;
  const orthoService = SERVICES.find((s) => s.id === 'orthodontics')!;
  const endoService = SERVICES.find((s) => s.id === 'endodontics')!;

  return (
    <div className="pt-24 md:pt-28 pb-16 md:pb-24">
      {/* 1. HERO SECTION WITH GLASS OVERLAY */}
      <section className="max-w-[1280px] mx-auto px-6 mb-16 md:mb-24">
        <div className="relative rounded-3xl overflow-hidden min-h-[380px] md:min-h-[440px] flex items-center soft-shadow bg-[#005151]/5">
          <div className="absolute inset-0 z-0">
            <img
              src={IMAGES.clinicConsultation}
              alt="Apollo Dental clinic operatory"
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="relative z-10 glass-overlay m-6 md:m-12 p-8 md:p-12 rounded-3xl max-w-2xl border border-white/60">
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#005151] mb-4 leading-tight">
              Complete Dental Care for a Healthier, Happier Smile
            </h1>
            <p className="font-sans text-sm md:text-base text-[#3e4948] leading-relaxed">
              Experience professional excellence and compassionate care tailored to your unique smile.
              Discover our full spectrum of premium dental services.
            </p>
          </div>
        </div>
      </section>

      {/* 2. SERVICES BENTO GRID */}
      <section className="max-w-[1280px] mx-auto px-6 mb-16 md:mb-24">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#005151] tracking-wide uppercase mb-3">
            OUR DENTAL SERVICES
          </h2>
          <div className="w-24 h-1 bg-[#bde9ff] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Service 1: General Dentistry */}
          <div className="bg-[#f7faf9] rounded-2xl p-8 soft-shadow border border-[#e8f6f3] flex flex-col h-full hover:-translate-y-1.5 transition-transform duration-300">
            <div className="w-16 h-16 rounded-full bg-[#bde9ff]/30 flex items-center justify-center mb-6 text-[#005151]">
              <span className="material-symbols-outlined text-3xl">dentistry</span>
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#181c1c] mb-3">
              General Dentistry
            </h3>
            <p className="font-sans text-sm md:text-base text-[#3e4948] leading-relaxed mb-6 flex-grow">
              Routine checkups, cleanings, and preventative care to maintain optimal oral health. We focus on early detection and comprehensive maintenance.
            </p>
            <ul className="mb-6 space-y-2 text-sm text-[#3e4948] font-sans">
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#396476] text-lg fill">check_circle</span>
                <span>Comprehensive Exams</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#396476] text-lg fill">check_circle</span>
                <span>Professional Cleanings</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#396476] text-lg fill">check_circle</span>
                <span>Oral Cancer Screenings</span>
              </li>
            </ul>
            <button
              onClick={() => onOpenServiceDetail(generalService)}
              className="w-full mt-auto py-3 px-4 border-[1.5px] border-[#005151] text-[#005151] font-sans font-semibold text-sm rounded-full hover:bg-[#005151] hover:text-white transition-colors cursor-pointer"
            >
              Learn More
            </button>
          </div>

          {/* Service 2: Cosmetic Care (2 cols) */}
          <div className="bg-[#f7faf9] rounded-2xl p-8 soft-shadow border border-[#e8f6f3] flex flex-col h-full lg:col-span-2 relative overflow-hidden group hover:-translate-y-1.5 transition-transform duration-300">
            <div className="absolute right-0 top-0 w-1/2 h-full opacity-20 md:opacity-30 group-hover:opacity-40 transition-opacity pointer-events-none">
              <img
                src={IMAGES.smileCosmetic}
                alt="Cosmetic dentistry radiant white smile"
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="relative z-10 lg:w-3/5 flex flex-col h-full">
              <div className="w-16 h-16 rounded-full bg-[#bde9ff]/30 flex items-center justify-center mb-6 text-[#005151]">
                <span className="material-symbols-outlined text-3xl">sentiment_satisfied</span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#181c1c] mb-3">
                Cosmetic Care
              </h3>
              <p className="font-sans text-sm md:text-base text-[#3e4948] leading-relaxed mb-6 flex-grow">
                Transform your smile with our premium aesthetic treatments. From subtle enhancements to complete smile makeovers, we blend art and science.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                <ul className="space-y-2 text-sm text-[#3e4948] font-sans">
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#396476] text-lg fill">check_circle</span>
                    <span>Professional Whitening</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#396476] text-lg fill">check_circle</span>
                    <span>Porcelain Veneers</span>
                  </li>
                </ul>
                <ul className="space-y-2 text-sm text-[#3e4948] font-sans">
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#396476] text-lg fill">check_circle</span>
                    <span>Invisible Aligners</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#396476] text-lg fill">check_circle</span>
                    <span>Bonding & Contouring</span>
                  </li>
                </ul>
              </div>
              <button
                onClick={() => onBookService('Cosmetic Care')}
                className="w-max mt-auto py-3 px-8 bg-[#005151] text-white font-sans font-semibold text-sm rounded-full hover:shadow-lg transition-all hover:scale-105 cursor-pointer"
              >
                Book Consultation
              </button>
            </div>
          </div>

          {/* Service 3: Dental Implants */}
          <div className="bg-[#f7faf9] rounded-2xl p-8 soft-shadow border border-[#e8f6f3] flex flex-col h-full hover:-translate-y-1.5 transition-transform duration-300">
            <div className="w-16 h-16 rounded-full bg-[#bde9ff]/30 flex items-center justify-center mb-6 text-[#005151]">
              <span className="material-symbols-outlined text-3xl">cloud_download</span>
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#181c1c] mb-3">
              Dental Implants
            </h3>
            <p className="font-sans text-sm md:text-base text-[#3e4948] leading-relaxed mb-6 flex-grow">
              Permanent, natural-looking solutions for missing teeth. Restore the function and aesthetics of your smile with state-of-the-art implantology.
            </p>
            <button
              onClick={() => onOpenServiceDetail(implantsService)}
              className="w-full mt-auto py-3 px-4 border-[1.5px] border-[#005151] text-[#005151] font-sans font-semibold text-sm rounded-full hover:bg-[#005151] hover:text-white transition-colors cursor-pointer"
            >
              Learn More
            </button>
          </div>

          {/* Service 4: Orthodontics */}
          <div className="bg-[#f7faf9] rounded-2xl p-8 soft-shadow border border-[#e8f6f3] flex flex-col h-full hover:-translate-y-1.5 transition-transform duration-300">
            <div className="w-16 h-16 rounded-full bg-[#bde9ff]/30 flex items-center justify-center mb-6 text-[#005151]">
              <span className="material-symbols-outlined text-3xl">play_apps</span>
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#181c1c] mb-3">
              Orthodontics
            </h3>
            <p className="font-sans text-sm md:text-base text-[#3e4948] leading-relaxed mb-6 flex-grow">
              Achieve a perfectly aligned smile at any age. We offer modern, discreet orthodontic solutions tailored to your lifestyle.
            </p>
            <button
              onClick={() => onOpenServiceDetail(orthoService)}
              className="w-full mt-auto py-3 px-4 border-[1.5px] border-[#005151] text-[#005151] font-sans font-semibold text-sm rounded-full hover:bg-[#005151] hover:text-white transition-colors cursor-pointer"
            >
              Learn More
            </button>
          </div>

          {/* Service 5: Endodontics */}
          <div className="bg-[#f7faf9] rounded-2xl p-8 soft-shadow border border-[#e8f6f3] flex flex-col h-full hover:-translate-y-1.5 transition-transform duration-300">
            <div className="w-16 h-16 rounded-full bg-[#bde9ff]/30 flex items-center justify-center mb-6 text-[#005151]">
              <span className="material-symbols-outlined text-3xl">prescriptions</span>
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#181c1c] mb-3">
              Endodontics
            </h3>
            <p className="font-sans text-sm md:text-base text-[#3e4948] leading-relaxed mb-6 flex-grow">
              Expert root canal therapy focused on saving your natural teeth while ensuring maximum comfort and pain relief.
            </p>
            <button
              onClick={() => onOpenServiceDetail(endoService)}
              className="w-full mt-auto py-3 px-4 border-[1.5px] border-[#005151] text-[#005151] font-sans font-semibold text-sm rounded-full hover:bg-[#005151] hover:text-white transition-colors cursor-pointer"
            >
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* 3. DRIVEN BY ADVANCED TECHNOLOGY */}
      <section className="max-w-[1280px] mx-auto px-6">
        <div className="bg-[#f1f4f3] rounded-3xl p-8 md:p-14 flex flex-col md:flex-row items-center gap-12 soft-shadow border border-[#e0e3e2]">
          <div className="w-full md:w-1/2 space-y-6">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#005151]">
              Driven by Advanced Technology
            </h2>
            <p className="font-sans text-sm md:text-base text-[#3e4948] leading-relaxed">
              Our commitment to excellence means investing in the latest dental innovations.
              This ensures more accurate diagnoses, minimally invasive procedures, and superior outcomes for every patient.
            </p>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#005151]/10 flex items-center justify-center shrink-0 mt-1">
                  <span className="material-symbols-outlined text-[#005151] text-xl">view_in_ar</span>
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-[#181c1c] uppercase tracking-wider mb-1">
                    3D CBCT IMAGING
                  </h4>
                  <p className="text-sm text-[#3e4948]">
                    Precise 3D modeling for accurate implant planning and complex diagnoses.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#005151]/10 flex items-center justify-center shrink-0 mt-1">
                  <span className="material-symbols-outlined text-[#005151] text-xl">scanner</span>
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-[#181c1c] uppercase tracking-wider mb-1">
                    DIGITAL IMPRESSIONS
                  </h4>
                  <p className="text-sm text-[#3e4948]">
                    No more messy putty. We use intraoral scanners for quick, comfortable, and highly accurate digital models.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2">
            <div className="rounded-2xl overflow-hidden aspect-[4/3] soft-shadow border border-[#e0e3e2] bg-[#ebeeee]">
              <img
                src={IMAGES.scannerTechnology}
                alt="Advanced 3D Dental Scanner"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
