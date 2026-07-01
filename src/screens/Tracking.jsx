import React, { useState } from 'react';
import { ArrowLeft, Phone, MessageSquare, Shield, Info, Compass, AlertTriangle, X, Share2, MoreVertical } from 'lucide-react';

export default function TrackingScreen({ setScreen, captainFamiliarity }) {
  const [showFamiliarityInfo, setShowFamiliarityInfo] = useState(false);
  const isHigh = captainFamiliarity === 'high';

  return (
    <div className="h-full w-full bg-gray-200 flex flex-col relative z-20">
      {/* Dynamic Top Banner for Low Familiarity */}
      {!isHigh && (
        <div className="absolute top-10 left-4 right-4 bg-orange-50 border border-orange-200 rounded-lg p-2.5 shadow-sm z-30 flex items-start gap-2 animate-fade-in">
          <AlertTriangle size={16} className="text-orange-500 mt-0.5 shrink-0" />
          <p className="text-[11px] font-medium text-orange-800 leading-snug">
            This route is well-mapped — live turn-by-turn guidance active for your captain.
          </p>
        </div>
      )}

      {/* Map Placeholder (Full bleed) */}
      <div className="absolute inset-0 bg-[#e5e3df] z-0 overflow-hidden">
        <svg width="100%" height="100%" className="opacity-40">
          <pattern id="grid2" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#9ca3af" strokeWidth="1"/>
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid2)" />
          {/* Active Route */}
          <path d="M 150 300 C 180 350, 160 380, 250 450" fill="none" stroke="#3b82f6" strokeWidth="6" strokeLinecap="round" />
          {/* Captain Pin */}
          <circle cx="150" cy="300" r="10" fill="white" stroke="#3b82f6" strokeWidth="4" />
          <text x="165" y="305" fontSize="12" fontWeight="bold" fill="#1f2937">3 min</text>
        </svg>

        {/* Back button */}
        <button 
          onClick={() => setScreen('home')}
          className="absolute top-12 left-4 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center z-10 hover:bg-gray-50"
          style={{ top: isHigh ? '3rem' : '6rem' }}
        >
          <ArrowLeft size={20} />
        </button>
      </div>

      {/* Bottom Sheet - Captain Assigned */}
      <div className="absolute bottom-0 w-full bg-white rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.1)] z-10 flex flex-col animate-slide-up">
        {/* OTP Bar */}
        <div className="bg-rapido-dark text-white rounded-t-3xl px-6 py-3 flex justify-between items-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1/3 h-full bg-rapido-yellow/20 skew-x-12 -ml-4"></div>
          <span className="font-semibold text-sm relative z-10">PIN for this ride</span>
          <div className="flex gap-1 relative z-10">
            {['4', '0', '9', '2'].map((digit, i) => (
              <span key={i} className="bg-white/20 px-2 py-1 rounded text-lg font-bold">{digit}</span>
            ))}
          </div>
        </div>

        <div className="p-5">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-14 h-14 bg-gray-200 rounded-full border-2 border-white shadow-sm overflow-hidden">
                   <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Ramesh&backgroundColor=e5e7eb" alt="Captain" className="w-full h-full object-cover"/>
                </div>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-white rounded-full px-1.5 py-0.5 shadow-sm border border-gray-100 flex items-center gap-1">
                  <span className="text-[10px] font-bold">4.8</span>
                  <span className="text-yellow-400 text-[10px]">★</span>
                </div>
              </div>
              
              <div>
                <h3 className="font-bold text-lg">Ramesh Kumar</h3>
                <div className="bg-gray-100 px-2 py-1 rounded flex items-center gap-2 mt-1 w-max border border-gray-200">
                  <span className="font-bold text-sm tracking-widest text-gray-800">KA 01 EK 4321</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">White Honda Activa</p>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-rapido-dark hover:bg-gray-200">
                <MessageSquare size={18} />
              </button>
              <button className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 hover:bg-green-200">
                <Phone size={18} />
              </button>
            </div>
          </div>

          {/* FAMILIARITY SCORE FEATURE */}
          <div className="relative mb-5 mt-2">
            <div className="absolute -left-5 top-0 bottom-0 w-1 bg-rapido-yellow rounded-r-md"></div>
            
            <div className={`rounded-xl p-3 border flex items-start gap-3 relative transition-colors ${
              isHigh ? 'bg-blue-50 border-blue-100' : 'bg-orange-50 border-orange-100'
            }`}>
              <div className="mt-0.5">
                {isHigh ? (
                  <Compass size={20} className="text-blue-600" />
                ) : (
                  <AlertTriangle size={20} className="text-orange-600" />
                )}
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-1.5">
                  <h4 className={`font-bold text-sm ${isHigh ? 'text-blue-900' : 'text-orange-900'}`}>
                    {isHigh ? '92% Local Expert — HSR Layout' : 'New to this area'}
                  </h4>
                  <button onClick={() => setShowFamiliarityInfo(true)}>
                    <Info size={14} className={isHigh ? 'text-blue-400 hover:text-blue-600' : 'text-orange-400 hover:text-orange-600'} />
                  </button>
                </div>
                <p className={`text-[11px] mt-0.5 ${isHigh ? 'text-blue-700' : 'text-orange-700'}`}>
                  {isHigh 
                    ? 'Completed 140+ rides in this area recently.' 
                    : 'Only 12 rides here. Captain briefed on route & live navigation enabled.'
                  }
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-gray-100 pt-4 mt-2">
            <div className="flex items-center gap-4">
              <button className="flex flex-col items-center gap-1 text-gray-500 hover:text-gray-800">
                <Shield size={20} />
                <span className="text-[10px] font-medium">Safety</span>
              </button>
              <button className="flex flex-col items-center gap-1 text-gray-500 hover:text-gray-800">
                <Share2 size={20} />
                <span className="text-[10px] font-medium">Share</span>
              </button>
            </div>
            
            <button className="bg-gray-100 text-gray-800 px-4 py-2 rounded-full text-sm font-semibold hover:bg-gray-200">
              Cancel Ride
            </button>
          </div>
        </div>
      </div>

      {/* Info Bottom Sheet */}
      {showFamiliarityInfo && (
        <>
          <div className="absolute inset-0 bg-black/50 z-40 transition-opacity" onClick={() => setShowFamiliarityInfo(false)}></div>
          <div className="absolute bottom-0 w-full bg-white rounded-t-3xl p-6 z-50 animate-slide-up pb-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Area Familiarity Score</h2>
              <button onClick={() => setShowFamiliarityInfo(false)} className="bg-gray-100 p-2 rounded-full">
                <X size={20} />
              </button>
            </div>
            <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
              <p>
                <strong>Why you're seeing this:</strong> Captain star ratings (like 4.8★) are global. They don't tell you if the captain actually knows the specific area or route you're taking.
              </p>
              <p>
                A highly-rated captain from across the city might struggle with local lanes, leading to anxious GPS-narration rides.
              </p>
              <p>
                This new <strong>Route-Familiarity Score</strong> is calculated from the captain's completed ride history in <em>this specific locality</em>. It sets the right expectation upfront and proactively enables navigation assistance when needed.
              </p>
            </div>
            <button 
              onClick={() => setShowFamiliarityInfo(false)}
              className="w-full bg-black text-white font-bold py-3.5 rounded-xl mt-6 active:scale-95 transition-transform"
            >
              Got it
            </button>
          </div>
        </>
      )}
    </div>
  );
}
