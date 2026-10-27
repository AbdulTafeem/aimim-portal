'use client';

import React from 'react';

interface StatCardProps {
  label: string;
  value: number | string;
  type?: 'default' | 'primary';
  progress?: number;
  active?: boolean;
  onClick?: () => void;
}

export function StatCard({ label, value, type = 'default', progress = 0, active = false, onClick }: StatCardProps) {
  const radius = 15;
  const circumference = 2 * Math.PI * radius; // ≈ 94.25
  const strokeOffset = circumference * (1 - progress / 100);

  if (type === 'primary') {
    return (
      <div 
        onClick={onClick}
        className={`bg-white/40 backdrop-blur-md border border-white/60 rounded-[32px] p-5 flex items-center justify-between cursor-pointer transition-all active:scale-[0.98] select-none shadow-[0_4px_12px_rgba(0,0,0,0.05),inset_0_1px_1px_rgba(255,255,255,0.9)] ${
          active ? 'ring-2 ring-emerald-500 bg-white/70' : ''
        }`}
      >
        <div className="flex items-center gap-4">
          <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r={radius} fill="none" stroke="rgba(16,185,129,0.15)" strokeWidth="3.5" />
              <circle 
                cx="18" cy="18" r={radius} fill="none" stroke="#10b981" strokeWidth="3.5"
                strokeDasharray={circumference} strokeDashoffset={strokeOffset} strokeLinecap="round" 
                className="transition-all duration-700 ease-out"
              />
            </svg>
            <span className="absolute text-[11px] font-black text-slate-900">{progress}%</span>
          </div>
          <div>
            <p className="text-[11px] text-emerald-700 font-black uppercase tracking-wider mb-0.5">{label}</p>
            <h3 className="text-3xl font-black text-slate-900 tracking-tight font-heading">{value}</h3>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Completion Index</span>
          </div>
        </div>
      </div>
    );
  }

  let textColor = "text-slate-500";
  if (label.toLowerCase().includes('pending')) textColor = "text-amber-600";
  if (label.toLowerCase().includes('approved')) textColor = "text-emerald-600";
  if (label.toLowerCase().includes('rejected')) textColor = "text-red-600";

  return (
    <div 
      onClick={onClick}
      className={`bg-white/40 backdrop-blur-md border border-white/60 rounded-[32px] p-5 cursor-pointer transition-all active:scale-[0.98] select-none flex flex-col justify-between shadow-[0_4px_12px_rgba(0,0,0,0.05),inset_0_1px_1px_rgba(255,255,255,0.9)] ${
        active ? 'ring-2 ring-emerald-500 bg-white/70' : ''
      }`}
    >
      <p className={`text-[11px] font-black uppercase tracking-wider ${textColor}`}>{label}</p>
      <h3 className="text-3xl font-black text-slate-900 tracking-tight font-heading mt-2">{value}</h3>
    </div>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const lower = status.toLowerCase();
  if (lower.includes('approve') || lower.includes('done') || lower.includes('new')) {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-emerald-500/10 text-emerald-800 border border-emerald-500/20 backdrop-blur-md">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
        Approved
      </span>
    );
  }
  if (lower.includes('reject')) {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-red-500/10 text-red-800 border border-red-500/20 backdrop-blur-md">
        <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
        Rejected
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-amber-500/10 text-amber-800 border border-amber-500/20 backdrop-blur-md">
      <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
      Pending
    </span>
  );
}

export function FormTypeBadge({ type }: { type: string }) {
  const isForm6 = type.toLowerCase().includes('6') || type.toLowerCase().includes('new');
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-black tracking-wider uppercase border backdrop-blur-md ${
      isForm6 ? 'bg-indigo-500/10 text-indigo-800 border-indigo-500/20' : 'bg-purple-500/10 text-purple-800 border-purple-500/20'
    }`}>
      {isForm6 ? 'Form 6' : 'Form 8'}
    </span>
  );
}