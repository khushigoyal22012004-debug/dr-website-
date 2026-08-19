import React, { useState } from 'react';
import { CLINIC_INFO, IMAGES, TIME_SLOTS } from '../data';
import { NavTab } from '../types';

interface BookAppointmentViewProps {
  initialService?: string;
  onBackToHome: () => void;
}

export const BookAppointmentView: React.FC<BookAppointmentViewProps> = ({
  initialService = 'General Checkup',
  onBackToHome,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedService, setSelectedService] = useState(initialService);
  const [selectedDate, setSelectedDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [selectedTime, setSelectedTime] = useState('10:30 AM');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  const servicesList = [
    {
      id: 'General Checkup',
      title: 'General Checkup',
      desc: 'Comprehensive exam, cleaning, and x-rays.',
      icon: 'dentistry',
    },
    {
      id: 'Teeth Whitening',
      title: 'Teeth Whitening',
      desc: 'Professional laser whitening treatment.',
      icon: 'cleaning_services',
    },
    {
      id: 'Dental Implants',
      title: 'Dental Implants',
      desc: 'Permanent, natural-looking replacement consultation.',
      icon: 'cloud_download',
    },
    {
      id: 'Orthodontics',
      title: 'Orthodontics',
      desc: 'Invisible aligners & modern aesthetic braces.',
      icon: 'play_apps',
    },
    {
      id: 'Root Canal Treatment',
      title: 'Endodontics',
      desc: 'Single-sitting painless root canal therapy.',
      icon: 'prescriptions',
    },
    {
      id: 'Cosmetic Consultation',
      title: 'Cosmetic Dentistry',
      desc: 'Smile makeover design & porcelain veneers.',
      icon: 'sentiment_satisfied',
    },
  ];

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !phone.trim()) {
      alert('Please fill out your first name and contact phone number.');
      return;
    }
    const refNum = 'APD-' + Math.floor(100000 + Math.random() * 900000);
    setBookingRef(refNum);
    setIsConfirmed(true);
  };

  return (
    <div className="min-h-screen bg-[#f7faf9] text-[#181c1c] pb-24">
      {/* Top Header */}
      <header className="w-full py-6 px-6 max-w-[1280px] mx-auto flex items-center justify-between z-50 relative border-b border-[#bec9c8]/20">
        <button
          onClick={onBackToHome}
          className="font-serif text-2xl md:text-3xl font-bold text-[#005151] flex items-center gap-2 cursor-pointer"
        >
          <span className="material-symbols-outlined text-3xl">dentistry</span>
          <span>{CLINIC_INFO.name}</span>
        </button>

        <button
          onClick={onBackToHome}
          className="font-sans font-semibold text-sm md:text-base text-[#3e4948] hover:text-[#005151] transition-colors flex items-center gap-2 cursor-pointer"
        >
          <span className="material-symbols-outlined text-lg">arrow_back</span>
          <span>Back to Home</span>
        </button>
      </header>

      <main className="max-w-[1280px] mx-auto px-6 pt-8 md:pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Left Column: Form */}
        <div className="lg:col-span-8">
          <div className="mb-10">
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#005151] mb-3">
              Book Your Appointment
            </h1>
            <p className="font-sans text-base text-[#3e4948] max-w-2xl leading-relaxed">
              Follow the simple steps below to schedule your visit with our expert dental team.
              We look forward to seeing you.
            </p>
          </div>

          {/* Multi-step Form Container */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-12 soft-shadow border border-[#e0e3e2]">
            {isConfirmed ? (
              <div className="text-center py-8 space-y-6">
                <div className="w-20 h-20 rounded-full bg-[#005151]/10 text-[#005151] flex items-center justify-center mx-auto shadow-inner">
                  <span className="material-symbols-outlined text-5xl fill">check_circle</span>
                </div>
                <div>
                  <span className="text-xs font-bold font-sans uppercase tracking-widest text-[#005151] bg-[#005151]/10 px-3 py-1 rounded-full">
                    Booking Confirmed
                  </span>
                  <h2 className="font-serif text-3xl font-bold text-[#005151] mt-3 mb-2">
                    We Look Forward to Seeing You!
                  </h2>
                  <p className="font-sans text-sm text-[#3e4948] max-w-md mx-auto">
                    Your appointment has been successfully scheduled. A confirmation SMS & WhatsApp reminder have been dispatched.
                  </p>
                </div>

                {/* Appointment Card */}
                <div className="bg-[#f1f4f3] rounded-2xl p-6 max-w-md mx-auto text-left space-y-3 border border-[#e0e3e2]">
                  <div className="flex justify-between items-center border-b border-[#e0e3e2] pb-3">
                    <span className="text-xs text-[#3e4948] uppercase tracking-wider font-bold">
                      Reference ID
                    </span>
                    <span className="font-mono font-bold text-[#005151]">{bookingRef}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-[#3e4948]">Patient:</span>
                    <span className="font-bold text-[#181c1c]">{firstName} {lastName}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-[#3e4948]">Service:</span>
                    <span className="font-bold text-[#005151]">{selectedService}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-[#3e4948]">Date & Time:</span>
                    <span className="font-bold text-[#181c1c]">{selectedDate} at {selectedTime}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-[#3e4948]">Doctor:</span>
                    <span className="font-bold text-[#181c1c]">{CLINIC_INFO.doctorName}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm pt-2 border-t border-[#e0e3e2]">
                    <span className="text-[#3e4948]">Clinic Location:</span>
                    <span className="font-bold text-xs text-[#181c1c]">{CLINIC_INFO.shortAddress}</span>
                  </div>
                </div>

                <div className="flex flex-wrap justify-center gap-4 pt-4">
                  <button
                    onClick={onBackToHome}
                    className="bg-[#005151] text-white font-sans font-semibold text-sm px-8 py-3 rounded-full hover:bg-[#006b6b] transition-all cursor-pointer"
                  >
                    Return to Home
                  </button>
                  <button
                    onClick={() => {
                      setIsConfirmed(false);
                      setStep(1);
                      setFirstName('');
                      setLastName('');
                      setEmail('');
                      setPhone('');
                    }}
                    className="border border-[#005151] text-[#005151] font-sans font-semibold text-sm px-6 py-3 rounded-full hover:bg-[#005151]/5 transition-all cursor-pointer"
                  >
                    Book Another Slot
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Progress Indicator */}
                <div className="flex items-center justify-between mb-12 relative">
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-[#e0e3e2] z-0 rounded-full"></div>
                  <div
                    className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-[#005151] z-0 rounded-full transition-all duration-500"
                    style={{
                      width: step === 1 ? '33%' : step === 2 ? '66%' : '100%',
                    }}
                  ></div>

                  {/* Step 1 */}
                  <div className="relative z-10 flex flex-col items-center gap-2">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-sans font-bold text-sm shadow-md transition-colors ${
                        step >= 1
                          ? 'bg-[#005151] text-white'
                          : 'bg-[#e0e3e2] text-[#3e4948]'
                      }`}
                    >
                      1
                    </div>
                    <span
                      className={`font-sans font-bold text-xs md:text-sm hidden md:block ${
                        step >= 1 ? 'text-[#005151]' : 'text-[#3e4948]'
                      }`}
                    >
                      Service
                    </span>
                  </div>

                  {/* Step 2 */}
                  <div className="relative z-10 flex flex-col items-center gap-2">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-sans font-bold text-sm transition-colors ${
                        step >= 2
                          ? 'bg-[#005151] text-white shadow-md'
                          : 'bg-[#e0e3e2] text-[#3e4948]'
                      }`}
                    >
                      2
                    </div>
                    <span
                      className={`font-sans font-bold text-xs md:text-sm hidden md:block ${
                        step >= 2 ? 'text-[#005151]' : 'text-[#3e4948]'
                      }`}
                    >
                      Date & Time
                    </span>
                  </div>

                  {/* Step 3 */}
                  <div className="relative z-10 flex flex-col items-center gap-2">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-sans font-bold text-sm transition-colors ${
                        step >= 3
                          ? 'bg-[#005151] text-white shadow-md'
                          : 'bg-[#e0e3e2] text-[#3e4948]'
                      }`}
                    >
                      3
                    </div>
                    <span
                      className={`font-sans font-bold text-xs md:text-sm hidden md:block ${
                        step >= 3 ? 'text-[#005151]' : 'text-[#3e4948]'
                      }`}
                    >
                      Details
                    </span>
                  </div>
                </div>

                {/* Step 1: Select a Service */}
                {step === 1 && (
                  <div className="space-y-8 animate-in fade-in duration-300">
                    <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#181c1c]">
                      Select a Service
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {servicesList.map((srv) => {
                        const isSelected = selectedService === srv.id;
                        return (
                          <label
                            key={srv.id}
                            onClick={() => setSelectedService(srv.id)}
                            className="relative cursor-pointer group"
                          >
                            <input
                              type="radio"
                              name="serviceSelection"
                              checked={isSelected}
                              onChange={() => setSelectedService(srv.id)}
                              className="sr-only"
                            />
                            <div
                              className={`p-6 rounded-2xl border transition-all ${
                                isSelected
                                  ? 'border-[#005151] bg-[#f1f4f3] shadow-xs'
                                  : 'border-[#bec9c8]/50 bg-[#f7faf9] hover:bg-[#f1f4f3]'
                              }`}
                            >
                              <div className="flex items-center gap-3.5 mb-2 pr-6">
                                <span className="material-symbols-outlined text-[#005151] fill text-2xl">
                                  {srv.icon}
                                </span>
                                <h3 className="font-sans font-bold text-base text-[#181c1c]">
                                  {srv.title}
                                </h3>
                              </div>
                              <p className="font-sans text-xs md:text-sm text-[#3e4948]">
                                {srv.desc}
                              </p>
                            </div>

                            {isSelected && (
                              <div className="absolute top-4 right-4 text-[#005151]">
                                <span className="material-symbols-outlined text-2xl fill">
                                  check_circle
                                </span>
                              </div>
                            )}
                          </label>
                        );
                      })}
                    </div>

                    <div className="flex justify-end pt-6 border-t border-[#e0e3e2]">
                      <button
                        onClick={() => setStep(2)}
                        className="bg-[#005151] text-white font-sans font-semibold text-sm md:text-base px-8 py-4 rounded-full hover:bg-[#006b6b] hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer"
                      >
                        <span>Continue</span>
                        <span className="material-symbols-outlined text-sm">arrow_forward</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 2: Date & Time */}
                {step === 2 && (
                  <div className="space-y-8 animate-in fade-in duration-300">
                    <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#181c1c]">
                      Preferred Date & Time
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <label className="block font-sans font-bold text-xs text-[#181c1c] uppercase tracking-wider mb-2">
                          Select Date
                        </label>
                        <input
                          type="date"
                          value={selectedDate}
                          onChange={(e) => setSelectedDate(e.target.value)}
                          className="w-full bg-[#f1f4f3] rounded-lg p-4 font-sans text-sm text-[#181c1c] border border-transparent focus:border-[#005151] focus:outline-none transition-colors"
                        />
                        <p className="text-xs text-[#6e7979] mt-2">
                          Clinic open Mon - Sat (9:00 AM - 8:00 PM)
                        </p>
                      </div>

                      <div>
                        <label className="block font-sans font-bold text-xs text-[#181c1c] uppercase tracking-wider mb-2">
                          Select Time Slot
                        </label>
                        <div className="grid grid-cols-2 gap-2.5">
                          {TIME_SLOTS.map((slot) => {
                            const isTimeSelected = selectedTime === slot;
                            return (
                              <button
                                key={slot}
                                type="button"
                                onClick={() => setSelectedTime(slot)}
                                className={`py-3 px-3 rounded-lg text-xs md:text-sm font-semibold transition-all text-center cursor-pointer ${
                                  isTimeSelected
                                    ? 'bg-[#005151] text-white shadow-xs'
                                    : 'bg-[#f1f4f3] text-[#181c1c] hover:bg-[#e0e3e2]'
                                }`}
                              >
                                {slot}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-between pt-6 border-t border-[#e0e3e2]">
                      <button
                        onClick={() => setStep(1)}
                        className="text-[#005151] font-sans font-semibold text-sm px-6 py-3.5 rounded-full border border-[#005151] hover:bg-[#ebeeee] transition-colors cursor-pointer"
                      >
                        Back
                      </button>
                      <button
                        onClick={() => setStep(3)}
                        className="bg-[#005151] text-white font-sans font-semibold text-sm md:text-base px-8 py-3.5 rounded-full hover:bg-[#006b6b] hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer"
                      >
                        <span>Continue</span>
                        <span className="material-symbols-outlined text-sm">arrow_forward</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 3: Personal Details */}
                {step === 3 && (
                  <form onSubmit={handleConfirm} className="space-y-8 animate-in fade-in duration-300">
                    <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#181c1c]">
                      Your Details
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block font-sans font-bold text-xs text-[#181c1c] uppercase tracking-wider mb-2">
                          First Name
                        </label>
                        <input
                          type="text"
                          required
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          placeholder="John"
                          className="w-full bg-[#f1f4f3] rounded-lg p-4 font-sans text-sm text-[#181c1c] border border-transparent focus:border-[#005151] focus:outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block font-sans font-bold text-xs text-[#181c1c] uppercase tracking-wider mb-2">
                          Last Name
                        </label>
                        <input
                          type="text"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          placeholder="Doe"
                          className="w-full bg-[#f1f4f3] rounded-lg p-4 font-sans text-sm text-[#181c1c] border border-transparent focus:border-[#005151] focus:outline-none transition-colors"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block font-sans font-bold text-xs text-[#181c1c] uppercase tracking-wider mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="john@example.com"
                          className="w-full bg-[#f1f4f3] rounded-lg p-4 font-sans text-sm text-[#181c1c] border border-transparent focus:border-[#005151] focus:outline-none transition-colors"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block font-sans font-bold text-xs text-[#181c1c] uppercase tracking-wider mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="(555) 123-4567"
                          className="w-full bg-[#f1f4f3] rounded-lg p-4 font-sans text-sm text-[#181c1c] border border-transparent focus:border-[#005151] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="bg-[#f1f4f3] rounded-xl p-4 text-xs text-[#3e4948] flex items-center justify-between">
                      <span>Booking: <strong>{selectedService}</strong> on <strong>{selectedDate}</strong> at <strong>{selectedTime}</strong></span>
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="text-[#005151] font-bold underline ml-2"
                      >
                        Change
                      </button>
                    </div>

                    <div className="flex justify-between pt-6 border-t border-[#e0e3e2]">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="text-[#005151] font-sans font-semibold text-sm px-6 py-3.5 rounded-full border border-[#005151] hover:bg-[#ebeeee] transition-colors cursor-pointer"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        className="bg-[#005151] text-white font-sans font-semibold text-sm md:text-base px-8 py-3.5 rounded-full hover:bg-[#006b6b] hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer"
                      >
                        <span>Confirm Booking</span>
                        <span className="material-symbols-outlined text-sm">check</span>
                      </button>
                    </div>
                  </form>
                )}
              </>
            )}
          </div>
        </div>

        {/* Right Column: Context & Trust */}
        <div className="lg:col-span-4 space-y-8">
          {/* Trust Card */}
          <div className="bg-white rounded-3xl p-8 soft-shadow border border-[#e0e3e2] relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
              <span className="material-symbols-outlined text-7xl text-[#005151] fill">
                verified
              </span>
            </div>
            <div className="flex items-center gap-3 mb-4">
              <span className="material-symbols-outlined text-[#396476] fill text-2xl">
                group
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#181c1c]">
                Trusted by 5000+
              </h3>
            </div>
            <p className="font-sans text-sm md:text-base text-[#3e4948] mb-6 leading-relaxed">
              Join thousands of satisfied patients who trust Apollo Dental for their premium oral care needs.
            </p>
            <div className="flex -space-x-3">
              <img
                src={IMAGES.patient1}
                alt="Patient portrait"
                className="w-12 h-12 rounded-full border-2 border-white object-cover"
                referrerPolicy="no-referrer"
              />
              <img
                src={IMAGES.patient2}
                alt="Patient portrait"
                className="w-12 h-12 rounded-full border-2 border-white object-cover"
                referrerPolicy="no-referrer"
              />
              <img
                src={IMAGES.patient3}
                alt="Patient portrait"
                className="w-12 h-12 rounded-full border-2 border-white object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="w-12 h-12 rounded-full border-2 border-white bg-[#e6e9e8] flex items-center justify-center font-sans font-bold text-xs text-[#3e4948]">
                +4k
              </div>
            </div>
          </div>

          {/* Support Card Glassmorphism */}
          <div
            className="rounded-3xl overflow-hidden relative soft-shadow min-h-[260px]"
            style={{
              backgroundImage: `url(${IMAGES.waitingBackground})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="absolute inset-0 bg-[#005151]/25 mix-blend-multiply"></div>
            <div className="relative p-8 glass-panel h-full flex flex-col justify-between min-h-[260px]">
              <div>
                <h3 className="font-serif text-2xl font-bold text-[#181c1c] mb-2">
                  Need Assistance?
                </h3>
                <p className="font-sans text-sm text-[#3e4948] mb-6 leading-relaxed">
                  Our concierges are available to help you schedule complex procedures.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <a
                  href={`tel:${CLINIC_INFO.tollFree}`}
                  className="flex items-center gap-3 font-sans font-bold text-sm text-[#005151] hover:text-[#396476] transition-colors"
                >
                  <span className="material-symbols-outlined text-xl fill">call</span>
                  <span>{CLINIC_INFO.tollFree}</span>
                </a>
                <a
                  href={`mailto:${CLINIC_INFO.supportEmail}`}
                  className="flex items-center gap-3 font-sans font-bold text-sm text-[#005151] hover:text-[#396476] transition-colors"
                >
                  <span className="material-symbols-outlined text-xl fill">mail</span>
                  <span>{CLINIC_INFO.supportEmail}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
