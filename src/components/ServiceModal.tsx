import React from 'react';
import { X, CheckCircle, ArrowRight, BadgeCheck, Layers } from 'lucide-react';
import { ServiceItem } from '../data/companyData';
import { DynamicIcon } from './DynamicIcon';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onEnquire: (serviceTitle: string) => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({ service, onClose, onEnquire }) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-fadeIn">
      <div
        className="relative w-full max-w-2xl bg-[#091226] border border-blue-500/30 rounded-2xl p-6 sm:p-8 shadow-2xl shadow-blue-950/60 my-8 text-left text-slate-100"
        role="dialog"
        aria-modal="true"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        {/* Header with Icon and Category */}
        <div className="flex items-start gap-4 pr-12">
          <div className="w-14 h-14 rounded-2xl bg-blue-600/20 border border-blue-500/40 p-3 flex items-center justify-center text-blue-400 shrink-0">
            <DynamicIcon name={service.iconName} size={28} />
          </div>
          <div>
            <span className="text-xs font-semibold tracking-wider uppercase text-blue-400">
              {service.category === 'it'
                ? 'IT & Software Service'
                : service.category === 'marketing'
                ? 'Digital Marketing Service'
                : 'Flagship Business Product'}
            </span>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mt-1">
              {service.title}
            </h3>
            <p className="text-sm text-slate-400 mt-1">{service.subtitle}</p>
          </div>
        </div>

        {/* Detailed Description */}
        <div className="mt-6 pt-6 border-t border-slate-800">
          <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-2">
            Overview
          </h4>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            {service.fullDescription}
          </p>
        </div>

        {/* Deliverables Checklist */}
        <div className="mt-6">
          <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
            <Layers size={16} className="text-blue-400" />
            <span>Key Deliverables &amp; Capabilities</span>
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {service.deliverables.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80 text-xs sm:text-sm text-slate-300"
              >
                <CheckCircle size={16} className="text-blue-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Business Outcome */}
        <div className="mt-6 p-4 rounded-xl bg-blue-950/40 border border-blue-600/20">
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-300 uppercase tracking-wider">
            <BadgeCheck size={14} className="text-blue-400" />
            <span>Expected Business Outcome</span>
          </div>
          <p className="text-sm text-slate-200 mt-1">{service.businessOutcome}</p>
        </div>

        {/* Tech Stack Tags */}
        <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <span className="font-medium text-slate-500">Tech &amp; Tools:</span>
          {service.techStack.map((tech, index) => (
            <span
              key={index}
              className="px-2.5 py-1 rounded-md bg-slate-800/80 text-slate-300 border border-slate-700/60"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Modal Actions */}
        <div className="mt-8 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer text-center"
          >
            Close
          </button>
          <button
            onClick={() => {
              onClose();
              onEnquire(service.title);
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-600/30 transition-all cursor-pointer"
          >
            <span>Enquire About This Service</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
