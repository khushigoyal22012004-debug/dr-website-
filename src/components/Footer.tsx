import React from 'react';
import { CLINIC_INFO } from '../data';
import { NavTab } from '../types';

interface FooterProps {
  onSelectTab: (tab: NavTab) => void;
  onOpenPrivacy?: () => void;
  onOpenTerms?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectTab }) => {
  return (
    <footer className="bg-[#005151] text-white w-full py-16 md:py-20">
      <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
        {/* Brand Column */}
        <div className="md:col-span-1">
          <div className="font-serif text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-3xl">dentistry</span>
            <span>{CLINIC_INFO.name}</span>
          </div>
          <p className="text-white/80 font-sans text-sm md:text-base leading-relaxed mb-6">
            Premium dental care in Raipur, blending advanced technology with compassionate service.
          </p>
          <div className="flex space-x-3">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <span className="material-symbols-outlined text-lg fill">public</span>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <span className="material-symbols-outlined text-lg fill">photo_camera</span>
            </a>
          </div>
        </div>

        {/* Clinic Column */}
        <div className="md:col-span-1">
          <h4 className="font-sans font-bold text-white mb-4 uppercase tracking-wider text-sm">
            Quick Links
          </h4>
          <ul className="space-y-3 font-sans text-sm md:text-base text-white/80">
            <li>
              <button
                onClick={() => {
                  onSelectTab('home');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-white hover:underline transition-all cursor-pointer"
              >
                Home
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  onSelectTab('about');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-white hover:underline transition-all cursor-pointer"
              >
                About Us
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  onSelectTab('services');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-white hover:underline transition-all cursor-pointer"
              >
                Our Services
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  onSelectTab('technology');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-white hover:underline transition-all cursor-pointer"
              >
                Technology
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  onSelectTab('testimonials');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-white hover:underline transition-all cursor-pointer"
              >
                Testimonials
              </button>
            </li>
          </ul>
        </div>

        {/* Resources Column */}
        <div className="md:col-span-1">
          <h4 className="font-sans font-bold text-white mb-4 uppercase tracking-wider text-sm">
            Patient Resources
          </h4>
          <ul className="space-y-3 font-sans text-sm md:text-base text-white/80">
            <li>
              <a href="#privacy" onClick={(e) => { e.preventDefault(); alert('Apollo Dental adheres to stringent patient confidentiality and HIPAA-compliant data practices.'); }} className="hover:text-white hover:underline transition-all">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#terms" onClick={(e) => { e.preventDefault(); alert('Terms of Service: Standard clinical consent and scheduling policies apply.'); }} className="hover:text-white hover:underline transition-all">
                Terms of Service
              </a>
            </li>
            <li>
              <a href="#portal" onClick={(e) => { e.preventDefault(); alert('Patient portal authentication is currently available in-clinic or upon appointment booking confirmation.'); }} className="hover:text-white hover:underline transition-all">
                Patient Portal
              </a>
            </li>
            <li>
              <button
                onClick={() => {
                  onSelectTab('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-white hover:underline transition-all text-left cursor-pointer"
              >
                Emergency Care
              </button>
            </li>
          </ul>
        </div>

        {/* Contact Column */}
        <div className="md:col-span-1">
          <h4 className="font-sans font-bold text-white mb-4 uppercase tracking-wider text-sm">
            Contact Us
          </h4>
          <ul className="space-y-3 font-sans text-sm md:text-base text-white/80">
            <li className="flex items-start gap-2">
              <span className="material-symbols-outlined text-[18px] mt-0.5 shrink-0">location_on</span>
              <span>123 Health Avenue, Medical Hub<br />Raipur, Chhattisgarh 492001</span>
            </li>
            <li className="flex items-center gap-2 pt-2">
              <span className="material-symbols-outlined text-[18px] shrink-0">call</span>
              <a href={`tel:${CLINIC_INFO.displayPhone}`} className="hover:text-white transition-colors">
                {CLINIC_INFO.displayPhone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px] shrink-0">mail</span>
              <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-white transition-colors">
                {CLINIC_INFO.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Copyright Divider */}
        <div className="col-span-1 md:col-span-4 border-t border-white/20 mt-8 pt-8 text-center text-white/60 font-sans text-sm">
          © 2024 Apollo Dental Clinic. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
