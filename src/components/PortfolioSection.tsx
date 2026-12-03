import React, { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  PORTFOLIO_CASES,
  type PortfolioCase,
  type PortfolioCategory,
} from '../data/portfolioData';
import { CaseVisual } from './CaseVisual';

const CATEGORIES: PortfolioCategory[] = [
  'All Work',
  'Operations & Events',
  'Excel & Finance',
  'Digital Marketing',
];

interface PortfolioSectionProps {
  onRequestSimilar: (topic: string) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onRequestSimilar }) => {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All Work');
  const [selectedCase, setSelectedCase] = useState<PortfolioCase | null>(null);

  const filteredCases =
    activeCategory === 'All Work'
      ? PORTFOLIO_CASES
      : PORTFOLIO_CASES.filter((item) => item.category === activeCategory);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCase(null);
      }
    };
    if (selectedCase) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedCase]);

  return (
    <section id="portfolio" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-blue-700 mb-2">Selected Portfolio</p>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
              style={{ textWrap: 'balance' }}
            >
              Documented operations leadership, financial workbooks, and digital frameworks.
            </h2>
          </div>

          {/* Interactive Filter Segmented Control */}
          <div
            role="tablist"
            aria-label="Filter portfolio by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-700 ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCases.map((item, idx) => {
            const isFeatured = activeCategory === 'All Work' && idx === 0;
            return (
              <article
                key={item.id}
                className={`border border-slate-200 rounded-lg bg-white overflow-hidden flex flex-col justify-between transition-colors hover:border-slate-300 ${
                  isFeatured ? 'lg:col-span-2' : ''
                }`}
              >
                <div>
                  <CaseVisual type={item.visualType} />
                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                      <span className="font-medium text-slate-700">{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.timeframe}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.organization}</span>
                    </div>

                    <h3 className="mt-3 font-display text-lg lg:text-xl font-semibold text-slate-900 tracking-tight">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-slate-700 truncate">
                    {item.impactHighlight}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedCase(item)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                  >
                    <span>View Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      {selectedCase && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-xs"
          onClick={() => setSelectedCase(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-lg shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
              <div className="text-xs text-slate-500 truncate">
                <span className="font-medium text-slate-800">{selectedCase.category}</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span className="tabular-nums">{selectedCase.timeframe}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                aria-label="Close case study modal"
                className="inline-flex items-center justify-center w-9 h-9 text-slate-500 hover:text-slate-900 rounded-md hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <CaseVisual type={selectedCase.visualType} />

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h3
                  id="case-modal-title"
                  className="font-display text-2xl font-bold text-slate-900 tracking-tight"
                >
                  {selectedCase.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-500">
                  {selectedCase.role} <span aria-hidden="true">·</span> {selectedCase.organization}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-slate-900">Context & Scope</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{selectedCase.challenge}</p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-slate-900">Execution Approach</h4>
                <ul className="space-y-2">
                  {selectedCase.execution.map((step) => (
                    <li key={step} className="text-sm text-slate-600 flex items-start gap-2.5">
                      <span className="text-blue-700 font-mono text-xs mt-1" aria-hidden="true">
                        —
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-200">
                <div>
                  <h4 className="text-xs font-semibold text-slate-900 mb-2">Key Deliverables</h4>
                  <ul className="space-y-1.5">
                    {selectedCase.deliverables.map((del) => (
                      <li key={del} className="text-xs text-slate-600">
                        {del}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-900 mb-2">Tools & Methods</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{selectedCase.tools}</p>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs font-medium text-slate-700">
                  Outcome: {selectedCase.impactHighlight}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const topic = selectedCase.title;
                    setSelectedCase(null);
                    onRequestSimilar(topic);
                  }}
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  Request Similar Engagement
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
