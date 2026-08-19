import React from 'react';
import { ServiceItem } from '../types';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBookService: (serviceTitle: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onBookService,
}) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="bg-white rounded-2xl max-w-lg w-full p-6 md:p-8 soft-shadow border border-[#e0e3e2] relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-[#3e4948] hover:text-[#005151] p-1 rounded-full hover:bg-[#ebeeee] transition-colors cursor-pointer"
          aria-label="Close dialog"
        >
          <span className="material-symbols-outlined text-2xl">close</span>
        </button>

        <div className="flex items-center gap-4 mb-4">
          <div className="w-14 h-14 rounded-full bg-[#bde9ff]/30 flex items-center justify-center text-[#005151]">
            <span className="material-symbols-outlined text-3xl">{service.icon}</span>
          </div>
          <div>
            <h3 className="font-serif text-2xl font-bold text-[#005151]">
              {service.title}
            </h3>
            {service.duration && (
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#ebeeee] text-[#3e4948]">
                Typical duration: {service.duration}
              </span>
            )}
          </div>
        </div>

        <p className="text-[#3e4948] font-sans text-base leading-relaxed mb-6">
          {service.description}
        </p>

        {service.benefits && service.benefits.length > 0 && (
          <div className="mb-6">
            <h4 className="font-sans font-bold text-sm uppercase tracking-wider text-[#005151] mb-3">
              Key Treatment Benefits
            </h4>
            <ul className="space-y-2.5">
              {service.benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-[#3e4948]">
                  <span className="material-symbols-outlined text-[#005151] text-lg shrink-0 mt-0.5 fill">
                    check_circle
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {service.features && service.features.length > 0 && (
          <div className="mb-6">
            <h4 className="font-sans font-bold text-sm uppercase tracking-wider text-[#005151] mb-3">
              Procedures Included
            </h4>
            <div className="flex flex-wrap gap-2">
              {service.features.map((feat, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 rounded-full bg-[#f1f4f3] border border-[#e0e3e2] text-xs font-medium text-[#181c1c]"
                >
                  {feat}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#e0e3e2]">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-full border border-[#bec9c8] text-[#3e4948] hover:bg-[#ebeeee] font-sans font-semibold text-sm transition-colors cursor-pointer"
          >
            Close
          </button>
          <button
            onClick={() => {
              onBookService(service.title);
              onClose();
            }}
            className="px-6 py-2.5 rounded-full bg-[#005151] text-white hover:bg-[#006b6b] font-sans font-semibold text-sm shadow-sm hover:shadow-md transition-all flex items-center gap-2 cursor-pointer"
          >
            <span>Book Appointment</span>
            <span className="material-symbols-outlined text-xs">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
};
