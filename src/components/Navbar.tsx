import React, { useState, useEffect } from 'react';
import { NavTab } from '../types';
import { CLINIC_INFO } from '../data';

interface NavbarProps {
  currentTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onBookClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  onBookClick,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: NavTab; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'technology', label: 'Technology' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'contact', label: 'Contact Us' },
  ];

  return (
    <header
      id="mainNav"
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#f7faf9]/95 backdrop-blur-md shadow-sm border-b border-[#bec9c8]/30 py-3'
          : 'bg-[#f7faf9]/80 backdrop-blur-sm border-b border-[#bec9c8]/20 py-4'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 flex justify-between items-center h-16 md:h-20">
        {/* Brand */}
        <button
          onClick={() => {
            onSelectTab('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-serif text-2xl md:text-3xl font-bold text-[#005151] flex items-center gap-2 group text-left cursor-pointer transition-opacity hover:opacity-90"
        >
          <span className="material-symbols-outlined text-3xl group-hover:rotate-12 transition-transform duration-300">
            dentistry
          </span>
          <span>{CLINIC_INFO.name}</span>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center space-x-7 lg:space-x-8 h-full">
          {navItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelectTab(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`font-sans font-medium transition-all duration-200 cursor-pointer h-full flex items-center relative py-1 text-[15px] lg:text-[16px] ${
                  isActive
                    ? 'text-[#005151] font-bold border-b-2 border-[#005151]'
                    : 'text-[#3e4948] hover:text-[#005151] hover:scale-105'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={onBookClick}
            className="bg-[#005151] text-white font-sans font-semibold text-[15px] md:text-[16px] px-5 md:px-6 py-2.5 md:py-3 rounded-full hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2 cursor-pointer"
          >
            <span>Book Appointment</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-[#005151] p-2 focus:outline-none cursor-pointer rounded-lg hover:bg-[#e0e3e2]/50"
            aria-label="Toggle navigation menu"
          >
            <span className="material-symbols-outlined text-3xl">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#f7faf9] border-b border-[#bec9c8]/40 px-6 py-5 shadow-lg animate-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col space-y-3">
            {navItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onSelectTab(item.id);
                    setMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`text-left py-2 px-3 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#005151]/10 text-[#005151] font-bold'
                      : 'text-[#3e4948] hover:bg-[#e0e3e2]/40'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
