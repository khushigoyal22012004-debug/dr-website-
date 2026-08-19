import React, { useState } from 'react';
import { CLINIC_INFO, IMAGES, SERVICES, TESTIMONIALS, FAQS } from '../data';
import { NavTab, ServiceItem } from '../types';

interface HomeViewProps {
  onSelectTab: (tab: NavTab) => void;
  onOpenServiceDetail: (service: ServiceItem) => void;
  onQuickBookSuccess: (details: { name: string; phone: string; service: string; date: string }) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onSelectTab,
  onOpenServiceDetail,
  onQuickBookSuccess,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Home Quick Booking Form State
  const [quickName, setQuickName] = useState('');
  const [quickPhone, setQuickPhone] = useState('');
  const [quickService, setQuickService] = useState('General Checkup');
  const [quickDate, setQuickDate] = useState('');
  const [quickMessage, setQuickMessage] = useState('');
  const [quickSubmitted, setQuickSubmitted] = useState(false);

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickName.trim() || !quickPhone.trim()) {
      alert('Please provide your name and phone number to request an appointment.');
      return;
    }
    setQuickSubmitted(true);
    onQuickBookSuccess({
      name: quickName,
      phone: quickPhone,
      service: quickService,
      date: quickDate || 'Earliest Available',
    });
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  return (
    <div className="pt-20 md:pt-24">
      {/* 1. HERO SECTION */}
      <section className="max-w-[1280px] mx-auto px-6 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-bold text-[#005151] leading-[1.15] tracking-tight">
            A Healthier Smile<br />Starts Here.
          </h1>
          <p className="font-sans text-lg text-[#3e4948] max-w-xl leading-relaxed">
            Advanced, Comfortable & Personalized Dental Care by Dr. Sushant Agrawal.
            Experience dentistry redefined in a modern, soothing environment.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => onSelectTab('book')}
              className="bg-[#005151] text-white font-sans font-semibold text-base px-8 py-3.5 rounded-full hover:bg-[#006b6b] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
            >
              Book a Consultation
            </button>
            <button
              onClick={() => onSelectTab('services')}
              className="border-2 border-[#005151] text-[#005151] font-sans font-semibold text-base px-8 py-3.5 rounded-full hover:bg-[#005151]/5 transition-all duration-300 cursor-pointer"
            >
              Explore Services
            </button>
          </div>
        </div>

        {/* Hero Image Container with Floating Badge */}
        <div className="lg:col-span-6 relative">
          <div className="relative rounded-3xl overflow-hidden soft-shadow bg-[#ebeeee] border border-[#e0e3e2] aspect-[4/3] sm:aspect-[16/11]">
            <img
              src={IMAGES.doctorPortrait}
              alt="Dr. Sushant Agrawal in modern dental clinic"
              className="w-full h-full object-cover object-top"
              referrerPolicy="no-referrer"
            />
            {/* Dr. Name Tag */}
            <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full border border-white/60 shadow-sm">
              <span className="font-serif italic text-sm md:text-base font-semibold text-[#005151]">
                Dr. Sushant Agrawal
              </span>
            </div>
          </div>

          {/* Floating Top Rated Clinic Badge */}
          <div className="absolute -bottom-6 left-6 sm:left-10 bg-white/95 backdrop-blur-md rounded-2xl p-4 soft-shadow border border-[#e0e3e2] flex items-center gap-3.5 max-w-xs">
            <div className="w-10 h-10 rounded-full bg-[#005151]/10 flex items-center justify-center text-[#005151] shrink-0">
              <span className="material-symbols-outlined text-2xl fill">verified</span>
            </div>
            <div>
              <p className="font-sans font-bold text-sm text-[#181c1c]">Top Rated Clinic</p>
              <p className="font-sans text-xs text-[#3e4948]">in Raipur, Chhattisgarh</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FOUR PILLAR FEATURE ROW */}
      <section className="max-w-[1280px] mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="bg-white/80 rounded-2xl p-6 border border-[#e0e3e2]/60 soft-shadow flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-[#bde9ff]/30 flex items-center justify-center text-[#005151] mb-3">
              <span className="material-symbols-outlined text-2xl">school</span>
            </div>
            <h3 className="font-sans font-bold text-base text-[#181c1c] mb-1">Expert Care</h3>
            <p className="font-sans text-xs text-[#3e4948]">Highly qualified professionals</p>
          </div>

          <div className="bg-white/80 rounded-2xl p-6 border border-[#e0e3e2]/60 soft-shadow flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-[#bde9ff]/30 flex items-center justify-center text-[#005151] mb-3">
              <span className="material-symbols-outlined text-2xl">biotech</span>
            </div>
            <h3 className="font-sans font-bold text-base text-[#181c1c] mb-1">Modern Tech</h3>
            <p className="font-sans text-xs text-[#3e4948]">State-of-the-art equipment</p>
          </div>

          <div className="bg-white/80 rounded-2xl p-6 border border-[#e0e3e2]/60 soft-shadow flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-[#bde9ff]/30 flex items-center justify-center text-[#005151] mb-3">
              <span className="material-symbols-outlined text-2xl">favorite</span>
            </div>
            <h3 className="font-sans font-bold text-base text-[#181c1c] mb-1">Patient First</h3>
            <p className="font-sans text-xs text-[#3e4948]">Comfort-focused experience</p>
          </div>

          <div className="bg-white/80 rounded-2xl p-6 border border-[#e0e3e2]/60 soft-shadow flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-[#bde9ff]/30 flex items-center justify-center text-[#005151] mb-3">
              <span className="material-symbols-outlined text-2xl">check_circle</span>
            </div>
            <h3 className="font-sans font-bold text-base text-[#181c1c] mb-1">Complete Solutions</h3>
            <p className="font-sans text-xs text-[#3e4948]">All treatments under one roof</p>
          </div>
        </div>
      </section>

      {/* 3. ABOUT DR. SUSHANT AGRAWAL PREVIEW */}
      <section className="max-w-[1280px] mx-auto px-6 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Doctor & Patient consultation photo */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden soft-shadow border border-[#e0e3e2] aspect-[4/3] bg-[#ebeeee]">
              <img
                src={IMAGES.clinicConsultation}
                alt="Doctor consultation at Apollo Dental"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Bio text & credentials */}
          <div className="lg:col-span-6 space-y-5">
            <span className="font-sans font-bold text-xs uppercase tracking-widest text-[#005151]">
              ABOUT DR. SUSHANT AGRAWAL
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#181c1c]">
              Meet Dr. Sushant Agrawal
            </h2>
            <h3 className="font-serif italic text-lg text-[#005151] font-semibold">
              Precision Dentistry Delivered with Compassion
            </h3>
            <p className="font-sans text-base text-[#3e4948] leading-relaxed">
              With over a decade of experience in advanced dental procedures, Dr. Agrawal brings a
              meticulous, patient-centric approach to Apollo Dental. His philosophy centers on
              preserving natural dentition whenever possible and utilizing minimally invasive techniques
              to achieve stunning results.
            </p>

            <ul className="space-y-3 pt-2">
              <li className="flex items-center gap-3 text-sm md:text-base text-[#181c1c]">
                <span className="material-symbols-outlined text-[#005151] fill text-xl">check_circle</span>
                <span>Specialized in Implantology & Aesthetic Dentistry</span>
              </li>
              <li className="flex items-center gap-3 text-sm md:text-base text-[#181c1c]">
                <span className="material-symbols-outlined text-[#005151] fill text-xl">check_circle</span>
                <span>Committed to Painless Treatments</span>
              </li>
              <li className="flex items-center gap-3 text-sm md:text-base text-[#181c1c]">
                <span className="material-symbols-outlined text-[#005151] fill text-xl">check_circle</span>
                <span>Continuous Education & Latest Tech Adoption</span>
              </li>
            </ul>

            <div className="pt-4">
              <button
                onClick={() => onSelectTab('about')}
                className="border-2 border-[#005151] text-[#005151] font-sans font-semibold text-sm px-6 py-2.5 rounded-full hover:bg-[#005151] hover:text-white transition-all duration-200 cursor-pointer"
              >
                Get in Touch
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. COMPREHENSIVE DENTAL SOLUTIONS */}
      <section className="max-w-[1280px] mx-auto px-6 py-12 md:py-20">
        <div className="text-center mb-14">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#005151] mb-4">
            Comprehensive Dental Solutions
          </h2>
          <p className="font-sans text-base md:text-lg text-[#3e4948] max-w-2xl mx-auto">
            We offer a full spectrum of advanced dental treatments designed for your comfort and optimal oral health.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((srv) => (
            <div
              key={srv.id}
              className="bg-white rounded-2xl p-8 soft-shadow border border-[#e0e3e2]/80 flex flex-col justify-between hover:-translate-y-1.5 transition-transform duration-300"
            >
              <div>
                <div className="w-14 h-14 rounded-full bg-[#bde9ff]/30 flex items-center justify-center text-[#005151] mb-6">
                  <span className="material-symbols-outlined text-3xl">{srv.icon}</span>
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#181c1c] mb-3">{srv.title}</h3>
                <p className="font-sans text-sm md:text-base text-[#3e4948] leading-relaxed mb-6">
                  {srv.description}
                </p>
              </div>

              <button
                onClick={() => onOpenServiceDetail(srv)}
                className="text-[#005151] font-sans font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all cursor-pointer text-left self-start"
              >
                <span>Learn More</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 5. CUTTING-EDGE TECHNOLOGY SECTION */}
      <section className="max-w-[1280px] mx-auto px-6 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="font-sans font-bold text-xs uppercase tracking-widest text-[#005151]">
              ADVANCED EQUIPMENT
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#181c1c] leading-tight">
              Dentistry Powered by Cutting-Edge Technology
            </h2>
            <p className="font-sans text-base text-[#3e4948] leading-relaxed">
              We invest in the latest dental technology to ensure your treatments are faster,
              more comfortable, and highly precise.
            </p>

            <div className="space-y-5 pt-2">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#005151]/10 flex items-center justify-center text-[#005151] shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-2xl">view_in_ar</span>
                </div>
                <div>
                  <h4 className="font-sans font-bold text-base text-[#181c1c] mb-1">
                    Digital Diagnostics & CBCT
                  </h4>
                  <p className="font-sans text-sm text-[#3e4948]">
                    3D imaging for precise implant planning and comprehensive oral assessment with minimal radiation.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#005151]/10 flex items-center justify-center text-[#005151] shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-2xl">flare</span>
                </div>
                <div>
                  <h4 className="font-sans font-bold text-base text-[#181c1c] mb-1">
                    Laser Dentistry
                  </h4>
                  <p className="font-sans text-sm text-[#3e4948]">
                    Minimally invasive soft tissue treatments offering faster healing and reduced discomfort.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden soft-shadow border border-[#e0e3e2] aspect-[4/3] bg-[#ebeeee]">
              <img
                src={IMAGES.scannerTechnology}
                alt="Cutting edge 3D dental diagnostics"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. UNCOMPROMISING SAFETY STANDARDS BANNER */}
      <section className="bg-[#005151] text-white py-16 px-6 my-8">
        <div className="max-w-[900px] mx-auto text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center text-white mx-auto mb-2">
            <span className="material-symbols-outlined text-3xl fill">shield</span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold">
            Uncompromising Safety Standards
          </h2>
          <p className="font-sans text-sm md:text-base text-white/90 leading-relaxed max-w-2xl mx-auto">
            Your health is our top priority. We follow strict 100% sterilization protocols including Class-B
            Autoclave systems and individual pouch packing for all instruments to ensure a completely safe and
            hygienic environment.
          </p>
        </div>
      </section>

      {/* 7. YOUR JOURNEY TO A PERFECT SMILE (4-STEP PROCESS) */}
      <section className="max-w-[1280px] mx-auto px-6 py-12 md:py-20">
        <div className="text-center mb-14">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#005151] mb-3">
            Your Journey to a Perfect Smile
          </h2>
          <p className="font-sans text-base text-[#3e4948]">
            A simple, transparent process from your first call to your final result.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          <div className="bg-white rounded-2xl p-6 soft-shadow border border-[#e0e3e2] flex flex-col items-center">
            <div className="w-14 h-14 rounded-full bg-[#f1f4f3] flex items-center justify-center text-[#005151] mb-4">
              <span className="material-symbols-outlined text-2xl">calendar_month</span>
            </div>
            <h3 className="font-sans font-bold text-base text-[#181c1c] mb-2">1. Book</h3>
            <p className="font-sans text-xs md:text-sm text-[#3e4948]">
              Schedule your visit online or call our clinic directly.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 soft-shadow border border-[#e0e3e2] flex flex-col items-center">
            <div className="w-14 h-14 rounded-full bg-[#f1f4f3] flex items-center justify-center text-[#005151] mb-4">
              <span className="material-symbols-outlined text-2xl">forum</span>
            </div>
            <h3 className="font-sans font-bold text-base text-[#181c1c] mb-2">2. Consult</h3>
            <p className="font-sans text-xs md:text-sm text-[#3e4948]">
              Comprehensive exam and discussion of your goals.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 soft-shadow border border-[#e0e3e2] flex flex-col items-center">
            <div className="w-14 h-14 rounded-full bg-[#f1f4f3] flex items-center justify-center text-[#005151] mb-4">
              <span className="material-symbols-outlined text-2xl">assignment</span>
            </div>
            <h3 className="font-sans font-bold text-base text-[#181c1c] mb-2">3. Plan</h3>
            <p className="font-sans text-xs md:text-sm text-[#3e4948]">
              Customized treatment plan tailored to your specific needs.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 soft-shadow border border-[#e0e3e2] flex flex-col items-center">
            <div className="w-14 h-14 rounded-full bg-[#005151] flex items-center justify-center text-white mb-4">
              <span className="material-symbols-outlined text-2xl">sentiment_very_satisfied</span>
            </div>
            <h3 className="font-sans font-bold text-base text-[#181c1c] mb-2">4. Smile</h3>
            <p className="font-sans text-xs md:text-sm text-[#3e4948]">
              Enjoy your healthy, beautiful new smile with confidence.
            </p>
          </div>
        </div>
      </section>

      {/* 8. PATIENT STORIES (TESTIMONIALS) */}
      <section className="max-w-[1280px] mx-auto px-6 py-12 md:py-20">
        <div className="text-center mb-14">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#005151] mb-3">
            Patient Stories
          </h2>
          <p className="font-sans text-base text-[#3e4948]">
            Hear what our patients have to say about their experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-2xl p-8 soft-shadow border border-[#e0e3e2] flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 text-amber-500 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-lg fill">
                      star
                    </span>
                  ))}
                </div>
                <p className="font-sans text-sm md:text-base text-[#3e4948] italic leading-relaxed mb-6">
                  "{t.review}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-[#e0e3e2]/60">
                <div className="w-10 h-10 rounded-full bg-[#e0e3e2] flex items-center justify-center font-bold text-[#005151] text-sm">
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

      {/* 9. BOOK YOUR VISIT (INTEGRATED FORM SECTION) */}
      <section className="max-w-[1280px] mx-auto px-6 py-12 md:py-20">
        <div className="bg-white rounded-3xl soft-shadow border border-[#e0e3e2] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Dark Teal Panel */}
          <div className="lg:col-span-5 bg-[#005151] text-white p-8 md:p-12 flex flex-col justify-between">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
                Book Your Visit
              </h2>
              <p className="font-sans text-white/90 text-sm md:text-base leading-relaxed mb-8">
                Take the first step towards a healthier, brighter smile. Fill out the form and we'll
                confirm your appointment shortly.
              </p>
            </div>

            <div className="space-y-4 pt-6 border-t border-white/20 font-sans text-sm">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-lg mt-0.5">location_on</span>
                <span>{CLINIC_INFO.shortAddress}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-lg">call</span>
                <span>{CLINIC_INFO.displayPhone}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-lg">schedule</span>
                <span>Mon - Sat: 10AM - 8PM</span>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 p-8 md:p-12">
            {quickSubmitted ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#005151]/10 text-[#005151] flex items-center justify-center mx-auto">
                  <span className="material-symbols-outlined text-4xl fill">check_circle</span>
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#005151]">
                  Appointment Request Received!
                </h3>
                <p className="font-sans text-sm text-[#3e4948] max-w-md mx-auto">
                  Thank you, <strong>{quickName}</strong>. Our Raipur care coordinator will call you
                  at <strong>{quickPhone}</strong> within 2 hours to finalize your appointment slot.
                </p>
                <button
                  onClick={() => setQuickSubmitted(false)}
                  className="mt-4 px-6 py-2 rounded-full border border-[#005151] text-[#005151] text-sm font-semibold hover:bg-[#005151]/5"
                >
                  Book Another Visit
                </button>
              </div>
            ) : (
              <form onSubmit={handleQuickSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-sans font-bold text-xs text-[#181c1c] uppercase tracking-wider mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={quickName}
                      onChange={(e) => setQuickName(e.target.value)}
                      placeholder="John Doe"
                      className="w-full bg-[#f1f4f3] rounded-lg px-4 py-3 text-sm text-[#181c1c] border border-transparent focus:border-[#005151] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block font-sans font-bold text-xs text-[#181c1c] uppercase tracking-wider mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={quickPhone}
                      onChange={(e) => setQuickPhone(e.target.value)}
                      placeholder="+91 00000 00000"
                      className="w-full bg-[#f1f4f3] rounded-lg px-4 py-3 text-sm text-[#181c1c] border border-transparent focus:border-[#005151] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-sans font-bold text-xs text-[#181c1c] uppercase tracking-wider mb-2">
                      Service Needed
                    </label>
                    <select
                      value={quickService}
                      onChange={(e) => setQuickService(e.target.value)}
                      className="w-full bg-[#f1f4f3] rounded-lg px-4 py-3 text-sm text-[#181c1c] border border-transparent focus:border-[#005151] focus:outline-none transition-colors"
                    >
                      <option value="General Checkup">General Checkup</option>
                      <option value="Teeth Whitening">Teeth Whitening</option>
                      <option value="Dental Implants">Dental Implants</option>
                      <option value="Orthodontics">Orthodontics (Aligners/Braces)</option>
                      <option value="Root Canal Treatment">Root Canal Treatment</option>
                      <option value="Cosmetic Dentistry">Cosmetic Dentistry</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-sans font-bold text-xs text-[#181c1c] uppercase tracking-wider mb-2">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      value={quickDate}
                      onChange={(e) => setQuickDate(e.target.value)}
                      className="w-full bg-[#f1f4f3] rounded-lg px-4 py-3 text-sm text-[#181c1c] border border-transparent focus:border-[#005151] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-sans font-bold text-xs text-[#181c1c] uppercase tracking-wider mb-2">
                    Message (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={quickMessage}
                    onChange={(e) => setQuickMessage(e.target.value)}
                    placeholder="Any specific concerns?"
                    className="w-full bg-[#f1f4f3] rounded-lg px-4 py-3 text-sm text-[#181c1c] border border-transparent focus:border-[#005151] focus:outline-none transition-colors resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#005151] text-white font-sans font-semibold text-base py-3.5 rounded-full hover:bg-[#006b6b] hover:shadow-lg transition-all duration-200 cursor-pointer"
                >
                  Book Appointment
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 10. FREQUENTLY ASKED QUESTIONS */}
      <section className="max-w-[900px] mx-auto px-6 py-12 md:py-20">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#005151] text-center mb-10">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-[#e0e3e2] overflow-hidden transition-all soft-shadow"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full px-6 py-5 text-left flex justify-between items-center gap-4 cursor-pointer hover:bg-[#f1f4f3]/50 transition-colors"
                >
                  <span className="font-serif text-base md:text-lg font-semibold text-[#181c1c]">
                    {faq.question}
                  </span>
                  <span className="material-symbols-outlined text-[#005151] transition-transform duration-200">
                    {isOpen ? 'keyboard_arrow_up' : 'keyboard_arrow_down'}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm md:text-base text-[#3e4948] font-sans leading-relaxed border-t border-[#e0e3e2]/40 bg-[#f7faf9]/50">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 11. VISIT OUR CLINIC SECTION */}
      <section className="max-w-[1280px] mx-auto px-6 py-12 md:py-20 mb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Clinic Details Card */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-8 md:p-12 soft-shadow border border-[#e0e3e2] flex flex-col justify-between">
            <div>
              <h2 className="font-serif text-3xl font-bold text-[#005151] mb-3">
                Visit Our Clinic
              </h2>
              <p className="font-sans text-sm md:text-base text-[#3e4948] mb-8">
                Conveniently located in Raipur, equipped to provide you with the best dental care experience.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#005151]/10 text-[#005151] flex items-center justify-center shrink-0 mt-1">
                    <span className="material-symbols-outlined text-xl">location_on</span>
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-xs text-[#181c1c] uppercase tracking-wider mb-1">
                      Clinic Address
                    </h4>
                    <p className="font-sans text-sm md:text-base text-[#3e4948]">
                      Apollo Dental Clinic<br />
                      Gandhi Nagar, Medical Hub<br />
                      Raipur, Chhattisgarh 492001
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#005151]/10 text-[#005151] flex items-center justify-center shrink-0 mt-1">
                    <span className="material-symbols-outlined text-xl">call</span>
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-xs text-[#181c1c] uppercase tracking-wider mb-1">
                      Contact Numbers
                    </h4>
                    <p className="font-sans text-sm md:text-base text-[#3e4948]">
                      {CLINIC_INFO.displayPhone} / {CLINIC_INFO.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#005151]/10 text-[#005151] flex items-center justify-center shrink-0 mt-1">
                    <span className="material-symbols-outlined text-xl">schedule</span>
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-xs text-[#181c1c] uppercase tracking-wider mb-1">
                      Working Hours
                    </h4>
                    <p className="font-sans text-sm md:text-base text-[#3e4948]">
                      Mon - Sat: 10:00 AM - 8:00 PM<br />
                      Sunday: Prior Appointments Only
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Map Box */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-8 soft-shadow border border-[#e0e3e2] flex flex-col items-center justify-center text-center min-h-[340px] relative overflow-hidden group">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${IMAGES.mapRaipur})` }}
            ></div>
            <div className="absolute inset-0 bg-white/70 backdrop-blur-xs"></div>

            <div className="relative z-10 p-6 flex flex-col items-center max-w-sm">
              <div className="w-16 h-16 rounded-full bg-[#005151] text-white flex items-center justify-center mb-4 shadow-lg">
                <span className="material-symbols-outlined text-3xl">map</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-[#005151] mb-2">
                Apollo Dental Raipur
              </h3>
              <p className="font-sans text-xs text-[#3e4948] mb-4">
                Gandhi Nagar, Near City Center, Raipur, CG
              </p>
              <a
                href="https://maps.google.com/?q=Apollo+Dental+Raipur"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#005151] text-white font-sans text-xs font-bold hover:bg-[#006b6b] transition-colors shadow-sm"
              >
                <span>Open in Google Maps</span>
                <span className="material-symbols-outlined text-sm">open_in_new</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
