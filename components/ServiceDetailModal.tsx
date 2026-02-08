import React from 'react';
import type { Service } from '../data/services';

interface ServiceDetailModalProps {
  service: Service | null;
  isOpen: boolean;
  onClose: () => void;
}

const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({ service, isOpen, onClose }) => {
  if (!isOpen || !service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-8">
          <div className="flex justify-between items-start mb-6">
            <div className="text-electric-blue">{service.icon}</div>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-800 text-2xl leading-none transition-colors"
              aria-label="Close"
            >
              ×
            </button>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">{service.title}</h2>
          <p className="text-gray-600 mb-6">{service.shortDescription}</p>
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">What you get:</h3>
            <ul className="space-y-2">
              {service.simpleExplanation.map((point, index) => (
                <li key={index} className="flex items-start gap-3 text-gray-600">
                  <span className="text-electric-blue mt-1">✓</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <a
            href="/contact"
            className="mt-8 block w-full text-center btn-primary py-4 rounded-lg"
          >
            Get This Service
          </a>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetailModal;
