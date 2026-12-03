import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES, SKILL_GROUPS } from '../data/portfolioData';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  return (
    <section id="services" className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-blue-700 mb-2">Services & Capabilities</p>
          <h2
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
            style={{ textWrap: 'balance' }}
          >
            Practical business support across finance, data, marketing, and operations.
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Every service is backed by formal academic coursework in Accounting and Information Systems, certified spreadsheet training, and hands-on event leadership.
          </p>
        </div>

        {/* Editorial 2x2 Services Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="bg-white border border-slate-200 rounded-lg p-6 lg:p-8 flex flex-col justify-between transition-colors hover:border-slate-300"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-slate-100">
                  <span className="font-mono text-xs font-medium text-blue-700 tabular-nums">
                    {service.index}.
                  </span>
                  <span className="text-xs text-slate-500 text-right truncate">
                    {service.tools}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-slate-900 tracking-tight">
                  {service.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-600">{service.subtitle}</p>
                <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                  {service.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="text-sm text-slate-700 flex items-start gap-2.5"
                    >
                      <span className="text-blue-700 font-mono text-xs mt-1" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-blue-700 hover:text-blue-800 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  <span>Inquire about this service</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Core Toolkit Matrix */}
        <div className="mt-14 pt-12 border-t border-slate-200">
          <h3 className="font-display text-lg font-semibold text-slate-900 mb-6">
            Core Toolkit & Domain Competencies
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {SKILL_GROUPS.map((group) => (
              <div key={group.category} className="space-y-3">
                <h4 className="text-xs font-semibold text-slate-900 pb-2 border-b border-slate-200">
                  {group.category}
                </h4>
                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="text-sm text-slate-600 leading-snug">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
