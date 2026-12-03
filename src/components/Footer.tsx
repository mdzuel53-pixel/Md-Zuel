import React from 'react';
import { PROFILE } from '../data/portfolioData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 py-10">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <div className="font-display text-sm font-bold text-slate-900">{PROFILE.name}</div>
          <p className="text-xs text-slate-500 mt-1">
            Accounting & Information Systems <span aria-hidden="true">·</span> {PROFILE.location}
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-6 text-xs text-slate-600">
          <a href="#services" className="hover:text-slate-900 transition-colors">
            Services
          </a>
          <a href="#portfolio" className="hover:text-slate-900 transition-colors">
            Portfolio
          </a>
          <a href="#experience" className="hover:text-slate-900 transition-colors">
            Experience
          </a>
          <a href="#credentials" className="hover:text-slate-900 transition-colors">
            Credentials
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-900 transition-colors"
          >
            LinkedIn
          </a>
        </nav>

        <div className="text-xs text-slate-500 tabular-nums">
          © 2026 {PROFILE.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
