import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  REFERENCES,
  type CertificationItem,
} from '../data/portfolioData';

type CertFilter = 'All' | CertificationItem['category'];

const CERT_FILTERS: CertFilter[] = [
  'All',
  'Excel & Office',
  'Digital & E-Commerce',
  'Customer & Business',
];

export const CredentialsSection: React.FC = () => {
  const [certFilter, setCertFilter] = useState<CertFilter>('All');

  const filteredCerts =
    certFilter === 'All'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((cert) => cert.category === certFilter);

  return (
    <section id="experience" className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 space-y-20">
        {/* Experience & Leadership + Education Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Leadership & Experience */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-blue-700 mb-2">Experience & Leadership</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Proven execution in university & national operations.
            </h2>

            <div className="mt-8 divide-y divide-slate-200 border-t border-b border-slate-200">
              {EXPERIENCES.map((exp) => (
                <article key={exp.id} className="py-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-slate-900">
                      {exp.role}
                    </h3>
                    <span className="font-mono text-xs text-slate-500 tabular-nums">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {exp.organization} <span aria-hidden="true">·</span> {exp.location}
                  </p>
                  <ul className="mt-3 space-y-1.5">
                    {exp.points.map((pt) => (
                      <li key={pt} className="text-sm text-slate-600 leading-relaxed flex gap-2.5">
                        <span className="text-slate-400 font-mono text-xs mt-1" aria-hidden="true">
                          —
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          {/* Academic Foundation */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-blue-700 mb-2">Academic Foundation</p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              Education
            </h2>

            <div className="mt-8 space-y-4">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="bg-white border border-slate-200 rounded-lg p-5 space-y-1.5"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-sm font-semibold text-slate-900">
                      {edu.degree}
                    </h3>
                    <span className="font-mono text-xs text-blue-700 font-medium tabular-nums shrink-0">
                      {edu.result}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-slate-700">{edu.majorOrGroup}</p>
                  <p className="text-xs text-slate-500">{edu.institution}</p>
                  <p className="font-mono text-[11px] text-slate-400 pt-1 tabular-nums">
                    {edu.period}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications & Training */}
        <div id="credentials" className="pt-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-xs font-medium text-blue-700 mb-2">
                Certifications & Training
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Verified credentials across Excel, digital marketing, and CX.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter certifications"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start md:self-auto"
            >
              {CERT_FILTERS.map((filter) => {
                const active = certFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCertFilter(filter)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
            <div className="divide-y divide-slate-200">
              {filteredCerts.map((cert) => (
                <div
                  key={`${cert.title}-${cert.credentialDetail}`}
                  className="p-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors"
                >
                  <div className="space-y-1">
                    <div className="text-sm font-semibold text-slate-900">{cert.title}</div>
                    <div className="text-xs text-slate-500">
                      {cert.issuer} <span aria-hidden="true">·</span> {cert.category}
                    </div>
                  </div>
                  <div className="flex flex-col sm:items-end gap-1 shrink-0">
                    <span className="font-mono text-xs text-slate-700 tabular-nums">
                      {cert.date}
                    </span>
                    <div className="flex items-center gap-2 text-xs font-mono text-slate-500 tabular-nums">
                      <span>{cert.credentialDetail}</span>
                      {cert.verifyUrl && (
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-blue-700 hover:text-blue-800 font-sans font-medium"
                        >
                          <span>Verify</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Professional & Academic References */}
        <div className="pt-4">
          <h3 className="font-display text-lg font-semibold text-slate-900 mb-6">
            Academic & Industry References
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {REFERENCES.map((ref) => (
              <div
                key={ref.email}
                className="bg-white border border-slate-200 rounded-lg p-6 space-y-2"
              >
                <div className="font-display text-base font-semibold text-slate-900">
                  {ref.name}
                </div>
                <div className="text-sm text-slate-600">
                  {ref.title} <span aria-hidden="true">·</span> {ref.organization}
                </div>
                <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500 font-mono tabular-nums">
                  <a href={`tel:${ref.phone}`} className="hover:text-slate-900">
                    {ref.phone}
                  </a>
                  <a href={`mailto:${ref.email}`} className="hover:text-blue-700">
                    {ref.email}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
