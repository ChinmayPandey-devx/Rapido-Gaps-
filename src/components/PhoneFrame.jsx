import React from 'react';

export default function PhoneFrame({ children }) {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4 font-sans">
      {/* Phone container */}
      <div 
        className="relative bg-white overflow-hidden shadow-2xl"
        style={{ width: '390px', height: '844px', borderRadius: '40px', border: '14px solid #1f2937' }}
      >
        {/* Status bar */}
        <div className="absolute top-0 w-full h-10 flex justify-between items-center px-6 z-[60] text-[13px] font-medium text-black/90 pointer-events-none">
          <span>10:00</span>
          <div className="flex gap-2 items-center">
             <span className="font-bold">LTE</span>
             <div className="w-5 h-3 border-2 border-black rounded-sm relative">
                <div className="absolute inset-[1px] bg-black"></div>
             </div>
          </div>
        </div>

        {/* Content */}
        <div className="h-full w-full relative overflow-hidden bg-[#F5F5F5]">
          {children}
        </div>

        {/* Android Nav Bar */}
        <div className="absolute bottom-0 w-full h-6 bg-transparent flex justify-center items-center z-[60] pointer-events-none">
           <div className="w-32 h-1.5 bg-black rounded-full mb-2"></div>
        </div>
      </div>
    </div>
  );
}
