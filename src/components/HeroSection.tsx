import React, { useState } from 'react';
import { ArrowDownRight, FileText, User } from 'lucide-react';
import { KEY_METRICS, PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onContactClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onContactClick }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-14 lg:py-20">
        {/* Balanced 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Proposition & Primary Action */}
          <div className="lg:col-span-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-wide text-slate-500 mb-4">
                Accounting & Information Systems <span aria-hidden="true">·</span> {PROFILE.location}
              </p>

              <h1
                className="font-display font-bold tracking-tight text-slate-900 leading-[1.08] max-w-2xl"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
                  textWrap: 'balance',
                }}
              >
                {PROFILE.headline}
              </h1>

              <p className="mt-6 text-base lg:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {PROFILE.subheadline}
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-slate-200 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 cursor-pointer"
              >
                <span>Schedule Consultation</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <FileText className="w-4 h-4 text-slate-600" aria-hidden="true" />
                <span>View CV (PDF)</span>
              </a>

              <span className="text-xs text-slate-500 sm:ml-auto">
                {PROFILE.availability}
              </span>
            </div>
          </div>

          {/* Right Column: Editorial Portrait Frame */}
          <div className="lg:col-span-4 flex flex-col border border-slate-200 bg-slate-50 rounded-lg overflow-hidden">
            <div className="relative flex-1 min-h-[280px] bg-slate-100 flex items-center justify-center overflow-hidden">
              {!imgError ? (
                <img
                  src={PROFILE.portraitUrl}
                  alt="Portrait of Md. Zuel"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-slate-500 bg-slate-100">
                  <User className="w-12 h-12 mb-3 text-slate-400" aria-hidden="true" />
                  <span className="text-sm font-medium text-slate-700">{PROFILE.name}</span>
                </div>
              )}
            </div>
            <div className="p-4 bg-white border-t border-slate-200">
              <div className="text-sm font-semibold text-slate-900">{PROFILE.name}</div>
              <div className="text-xs text-slate-500 mt-1">
                BBA (Accounting & Information Systems) <span aria-hidden="true">·</span> JKKNIU
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                Senior Executive, Operations Team <span aria-hidden="true">·</span> SDC
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Factual Snapshot Row */}
        <div className="mt-12 pt-10 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {KEY_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <div className="font-display text-2xl lg:text-3xl font-bold text-slate-900 tabular-nums tracking-tight">
                {metric.value}
              </div>
              <div className="text-sm font-medium text-slate-800">{metric.label}</div>
              <div className="text-xs text-slate-500">{metric.context}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
