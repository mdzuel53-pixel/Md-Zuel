import React from 'react';
import type { PortfolioCase } from '../data/portfolioData';

interface CaseVisualProps {
  type: PortfolioCase['visualType'];
}

export const CaseVisual: React.FC<CaseVisualProps> = ({ type }) => {
  if (type === 'mou') {
    return (
      <div className="w-full h-48 bg-slate-900 text-slate-100 p-5 flex flex-col justify-between border-b border-slate-200 select-none overflow-hidden">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>FBA · JKKNIU</span>
          <span className="tabular-nums">300+ ATTENDEES</span>
        </div>
        <div className="grid grid-cols-3 gap-2.5 my-auto">
          <div className="border border-slate-700 bg-slate-800/70 p-2.5">
            <div className="text-[10px] font-mono text-slate-400">STAGE 01</div>
            <div className="text-xs font-medium text-white mt-1">Registration</div>
            <div className="mt-2 h-1 w-full bg-blue-600" />
          </div>
          <div className="border border-slate-700 bg-slate-800/70 p-2.5">
            <div className="text-[10px] font-mono text-slate-400">STAGE 02</div>
            <div className="text-xs font-medium text-white mt-1">MOU Protocol</div>
            <div className="mt-2 h-1 w-4/5 bg-blue-500" />
          </div>
          <div className="border border-slate-700 bg-slate-800/70 p-2.5">
            <div className="text-[10px] font-mono text-slate-400">STAGE 03</div>
            <div className="text-xs font-medium text-white mt-1">Seminar Ops</div>
            <div className="mt-2 h-1 w-full bg-slate-400" />
          </div>
        </div>
        <div className="flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-800 pt-2">
          <span>Faculty & External Liaison</span>
          <span className="font-mono tabular-nums">MAY 2026</span>
        </div>
      </div>
    );
  }

  if (type === 'bizcase') {
    return (
      <div className="w-full h-48 bg-slate-100 text-slate-900 p-5 flex flex-col justify-between border-b border-slate-200 select-none overflow-hidden">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
          <span>NATIONAL COMPETITION</span>
          <span>SDC · JKKNIU</span>
        </div>
        <div className="space-y-2 my-auto">
          <div className="flex items-center justify-between bg-white border border-slate-200 px-3 py-2">
            <span className="text-xs font-medium text-slate-800">Tier 1 · Registration & Screening</span>
            <span className="text-[11px] font-mono text-blue-700 tabular-nums">100%</span>
          </div>
          <div className="flex items-center justify-between bg-white border border-slate-200 px-3 py-2">
            <span className="text-xs font-medium text-slate-800">Tier 2 · Multi-Judge Evaluation</span>
            <span className="text-[11px] font-mono text-slate-600 tabular-nums">SCHEDULED</span>
          </div>
          <div className="flex items-center justify-between bg-white border border-slate-200 px-3 py-2">
            <span className="text-xs font-medium text-slate-800">Sponsors · SR Dream IT & Monno Ceramic</span>
            <span className="text-[11px] font-mono text-slate-600">PARTNERS</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'excel') {
    return (
      <div className="w-full h-48 bg-white text-slate-900 p-5 flex flex-col justify-between border-b border-slate-200 select-none overflow-hidden">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
          <span>=SUMIFS(Ledger, Category, &quot;Ops&quot;)</span>
          <span className="text-blue-700 font-medium">EXCEL SUITE</span>
        </div>
        <div className="border border-slate-200 text-[11px] font-mono tabular-nums">
          <div className="grid grid-cols-4 bg-slate-100 border-b border-slate-200 px-2.5 py-1.5 text-slate-600 font-medium">
            <span>ACCOUNT</span>
            <span className="text-right">DEBIT</span>
            <span className="text-right">CREDIT</span>
            <span className="text-right">STATUS</span>
          </div>
          <div className="grid grid-cols-4 border-b border-slate-100 px-2.5 py-1.5 text-slate-800">
            <span>Operating Rev</span>
            <span className="text-right">—</span>
            <span className="text-right">142,500</span>
            <span className="text-right text-blue-700">BALANCED</span>
          </div>
          <div className="grid grid-cols-4 border-b border-slate-100 px-2.5 py-1.5 text-slate-800">
            <span>Direct Cost</span>
            <span className="text-right">64,200</span>
            <span className="text-right">—</span>
            <span className="text-right text-slate-500">VERIFIED</span>
          </div>
          <div className="grid grid-cols-4 bg-slate-50 px-2.5 py-1.5 font-semibold text-slate-900">
            <span>Net Variance</span>
            <span className="text-right">—</span>
            <span className="text-right">78,300</span>
            <span className="text-right text-blue-700">AUDITED</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'ecommerce') {
    return (
      <div className="w-full h-48 bg-slate-50 text-slate-900 p-5 flex flex-col justify-between border-b border-slate-200 select-none overflow-hidden">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
          <span>E-COMMERCE · SEO · CX</span>
          <span>LEVEL 7 CIQ</span>
        </div>
        <div className="grid grid-cols-4 gap-2 items-end h-24 pt-2">
          <div className="flex flex-col justify-end h-full">
            <div className="bg-slate-300 w-full h-14" />
            <span className="text-[10px] font-mono text-slate-600 mt-1.5 truncate">Social</span>
          </div>
          <div className="flex flex-col justify-end h-full">
            <div className="bg-slate-400 w-full h-16" />
            <span className="text-[10px] font-mono text-slate-600 mt-1.5 truncate">SEO</span>
          </div>
          <div className="flex flex-col justify-end h-full">
            <div className="bg-blue-600 w-full h-20" />
            <span className="text-[10px] font-mono text-slate-700 mt-1.5 truncate">Storefront</span>
          </div>
          <div className="flex flex-col justify-end h-full">
            <div className="bg-slate-900 w-full h-24" />
            <span className="text-[10px] font-mono text-slate-900 font-medium mt-1.5 truncate">CX Loop</span>
          </div>
        </div>
        <div className="text-[11px] text-slate-500 border-t border-slate-200 pt-2 flex justify-between">
          <span>Acquisition to Retention Architecture</span>
          <span className="font-mono">2025</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-48 bg-slate-900 text-slate-100 p-5 flex flex-col justify-between border-b border-slate-200 select-none overflow-hidden">
      <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
        <span>LEADERSHIP PROGRESSION</span>
        <span className="tabular-nums">2024 – 2026</span>
      </div>
      <div className="space-y-2.5 my-auto">
        <div className="flex items-center justify-between text-xs border-b border-slate-800 pb-1.5">
          <span className="text-slate-300">General Member</span>
          <span className="font-mono text-[11px] text-slate-400">FEB 2024</span>
        </div>
        <div className="flex items-center justify-between text-xs border-b border-slate-800 pb-1.5">
          <span className="text-slate-200">MTO · Finance Management Team</span>
          <span className="font-mono text-[11px] text-slate-400">OCT 2024</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-white font-semibold">Senior Executive · Operations</span>
          <span className="font-mono text-[11px] text-blue-400">2024–2026</span>
        </div>
      </div>
    </div>
  );
};
