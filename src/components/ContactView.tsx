import React, { useState } from 'react';
import { CLINIC_INFO, IMAGES } from '../data';

export const ContactView: React.FC = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !phone.trim()) {
      alert('Please fill out your name and phone number.');
      return;
    }
    setIsSubmitted(true);
  };

  return (
    <div className="pt-28 md:pt-32 pb-16 md:pb-24">
      {/* 1. HERO SECTION */}
      <section className="max-w-[1280px] mx-auto px-6 mb-12 md:mb-16 text-center md:text-left">
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-bold text-[#005151] mb-4">
          Get in Touch
        </h1>
        <p className="font-sans text-base md:text-lg text-[#3e4948] max-w-2xl mx-auto md:mx-0">
          We are here to provide you with the highest standard of dental care. Contact our Raipur clinic to schedule an appointment or ask any questions.
        </p>
      </section>

      {/* 2. CONTACT GRID */}
      <section className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Info & Map Column */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            {/* Clinic Information Card */}
            <div className="bg-white rounded-2xl p-8 soft-shadow border border-[#e0e3e2]">
              <h3 className="font-serif text-2xl font-bold text-[#005151] mb-6">
                Clinic Information
              </h3>

              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#006b6b]/10 flex items-center justify-center text-[#005151] shrink-0">
                    <span className="material-symbols-outlined text-2xl">location_on</span>
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-sm text-[#181c1c] mb-1">Address</h4>
                    <p className="font-sans text-sm text-[#3e4948]">
                      {CLINIC_INFO.address}
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#006b6b]/10 flex items-center justify-center text-[#005151] shrink-0">
                    <span className="material-symbols-outlined text-2xl">call</span>
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-sm text-[#181c1c] mb-1">Phone</h4>
                    <p className="font-sans text-sm text-[#3e4948]">
                      {CLINIC_INFO.phone}
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#006b6b]/10 flex items-center justify-center text-[#005151] shrink-0">
                    <span className="material-symbols-outlined text-2xl">mail</span>
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-sm text-[#181c1c] mb-1">Email</h4>
                    <p className="font-sans text-sm text-[#3e4948]">
                      {CLINIC_INFO.email}
                    </p>
                  </div>
                </div>

                {/* Operating Hours */}
                <div className="flex items-start gap-4 pt-4 border-t border-[#bec9c8]/30">
                  <div className="w-12 h-12 rounded-full bg-[#bde9ff]/30 flex items-center justify-center text-[#396476] shrink-0">
                    <span className="material-symbols-outlined text-2xl">schedule</span>
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-sm text-[#181c1c] mb-1">Operating Hours</h4>
                    <ul className="font-sans text-sm text-[#3e4948] space-y-1">
                      <li className="flex justify-between w-52">
                        <span>Mon - Sat:</span>
                        <span>9:00 AM - 8:00 PM</span>
                      </li>
                      <li className="flex justify-between w-52 text-[#ba1a1a] font-semibold">
                        <span>Sunday:</span>
                        <span>Emergency Only</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Card */}
            <div className="rounded-2xl overflow-hidden soft-shadow h-[280px] lg:h-[320px] relative bg-[#ebeeee] border border-[#e0e3e2] group">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${IMAGES.mapRaipur})` }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent pointer-events-none"></div>

              <div className="absolute bottom-4 left-4 right-4 glass-panel p-4 rounded-xl flex items-center justify-between shadow-sm">
                <span className="font-sans font-bold text-sm text-[#005151]">
                  View on Google Maps
                </span>
                <a
                  href="https://maps.google.com/?q=Apollo+Dental+Raipur"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full bg-[#005151] text-white flex items-center justify-center hover:bg-[#006b6b] transition-colors cursor-pointer"
                  aria-label="Open in Google Maps"
                >
                  <span className="material-symbols-outlined text-lg">open_in_new</span>
                </a>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl p-8 md:p-12 soft-shadow border border-[#e0e3e2] h-full flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-3xl font-bold text-[#005151] mb-2">
                  Send an Inquiry
                </h3>
                <p className="font-sans text-sm md:text-base text-[#3e4948] mb-8">
                  Fill out the form below and our care team will get back to you within 2 hours during working hours.
                </p>

                {isSubmitted ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-[#005151]/10 text-[#005151] flex items-center justify-center mx-auto">
                      <span className="material-symbols-outlined text-4xl fill">mark_email_read</span>
                    </div>
                    <h4 className="font-serif text-2xl font-bold text-[#005151]">
                      Inquiry Sent Successfully!
                    </h4>
                    <p className="font-sans text-sm text-[#3e4948] max-w-md mx-auto">
                      Thank you, <strong>{firstName}</strong>. We have received your inquiry and our clinic coordinator in Raipur will respond to <strong>{email || phone}</strong> shortly.
                    </p>
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFirstName('');
                        setLastName('');
                        setEmail('');
                        setPhone('');
                        setMessage('');
                      }}
                      className="mt-4 px-6 py-2 rounded-full border border-[#005151] text-[#005151] text-sm font-semibold hover:bg-[#005151]/5"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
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
                          className="w-full bg-[#f1f4f3] rounded-lg px-4 py-3 text-sm text-[#181c1c] border border-transparent focus:border-[#005151] focus:outline-none transition-colors"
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
                          className="w-full bg-[#f1f4f3] rounded-lg px-4 py-3 text-sm text-[#181c1c] border border-transparent focus:border-[#005151] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block font-sans font-bold text-xs text-[#181c1c] uppercase tracking-wider mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="john@example.com"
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
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91"
                          className="w-full bg-[#f1f4f3] rounded-lg px-4 py-3 text-sm text-[#181c1c] border border-transparent focus:border-[#005151] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-sans font-bold text-xs text-[#181c1c] uppercase tracking-wider mb-2">
                        Service Needed (Optional)
                      </label>
                      <select
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full bg-[#f1f4f3] rounded-lg px-4 py-3 text-sm text-[#181c1c] border border-transparent focus:border-[#005151] focus:outline-none transition-colors"
                      >
                        <option value="">Select a service...</option>
                        <option value="General Checkup">General Checkup</option>
                        <option value="Cosmetic Dentistry">Cosmetic Dentistry</option>
                        <option value="Dental Implants">Dental Implants</option>
                        <option value="Orthodontics">Orthodontics (Braces / Aligners)</option>
                        <option value="Emergency Care">Emergency Care</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-sans font-bold text-xs text-[#181c1c] uppercase tracking-wider mb-2">
                        Your Message
                      </label>
                      <textarea
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="How can we help you?"
                        className="w-full bg-[#f1f4f3] rounded-lg px-4 py-3 text-sm text-[#181c1c] border border-transparent focus:border-[#005151] focus:outline-none transition-colors resize-none"
                      ></textarea>
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full md:w-auto bg-[#005151] text-white font-sans font-semibold text-sm px-8 py-4 rounded-full hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>Send Message</span>
                        <span className="material-symbols-outlined text-sm">send</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
