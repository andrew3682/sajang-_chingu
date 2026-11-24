import React from 'react';
import { ChevronLeft } from 'lucide-react';

export default function TopHeader({ title, subtitle, showBack = false, onBack, rightAction }) {
  // If no title is specified, return null so pages don't render redundant headers
  if (!title && !showBack && !rightAction) {
    return null;
  }

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-slate-200/80 gap-3">
      <div className="flex items-center space-x-3">
        {showBack && (
          <button
            onClick={onBack}
            className="p-2 -ml-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 transition flex items-center space-x-1"
            aria-label="뒤로가기"
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="text-xs font-bold sm:inline hidden">뒤로가기</span>
          </button>
        )}

        <div>
          {subtitle && (
            <p className="text-xs font-bold text-blue-600 mb-0.5">{subtitle}</p>
          )}
          {title && (
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              {title}
            </h1>
          )}
        </div>
      </div>

      {rightAction && (
        <div className="flex items-center space-x-2">
          {rightAction}
        </div>
      )}
    </div>
  );
}
