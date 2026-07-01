import React, { useState } from 'react';
import { ArrowLeft, ChevronRight, Bike, Shield, Info } from 'lucide-react';

export default function BookingScreen({ setScreen }) {
  const [selectedType, setSelectedType] = useState('bike');

  return (
    <div className="h-full w-full bg-gray-200 flex flex-col relative z-20">
      {/* Map Placeholder (Full bleed) */}
      <div className="absolute inset-0 bg-[#e5e3df] z-0 overflow-hidden">
        {/* Simple map texture/lines mock */}
        <svg width="100%" height="100%" className="opacity-30">
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#9ca3af" strokeWidth="1"/>
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
          {/* Route line */}
          <path d="M 120 200 C 180 250, 150 400, 250 450" fill="none" stroke="#10b981" strokeWidth="4" strokeDasharray="6,6" />
          {/* Pickup Pin */}
          <circle cx="120" cy="200" r="8" fill="#22c55e" stroke="white" strokeWidth="2" />
          {/* Drop Pin */}
          <circle cx="250" cy="450" r="8" fill="#ef4444" stroke="white" strokeWidth="2" />
        </svg>

        {/* Back button over map */}
        <button 
          onClick={() => setScreen('home')}
          className="absolute top-12 left-4 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center z-10 hover:bg-gray-50"
        >
          <ArrowLeft size={20} />
        </button>
      </div>

      {/* Bottom Sheet - Ride Selection */}
      <div className="absolute bottom-0 w-full bg-white rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.1)] z-10 flex flex-col animate-slide-up max-h-[60vh]">
        {/* Drag handle */}
        <div className="w-full flex justify-center pt-3 pb-2">
          <div className="w-12 h-1.5 bg-gray-300 rounded-full"></div>
        </div>

        <div className="px-5 pb-3 border-b border-gray-100 flex justify-between items-center">
          <h2 className="font-bold text-lg">Select Ride</h2>
          <div className="bg-gray-100 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 cursor-pointer">
            Cash <ChevronRight size={14} />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {/* Ride Options */}
          {[
            { id: 'bike', name: 'Bike', price: '₹54', time: '3 min', drop: '8:45 AM', tag: 'Fastest', icon: <Bike size={28}/> },
            { id: 'auto', name: 'Auto', price: '₹89', time: '5 min', drop: '8:48 AM', icon: <div className="text-3xl">🛺</div> },
            { id: 'cab', name: 'Cab', price: '₹142', time: '8 min', drop: '8:55 AM', icon: <div className="text-3xl">🚕</div> }
          ].map(ride => (
            <div 
              key={ride.id}
              onClick={() => setSelectedType(ride.id)}
              className={`p-3 rounded-2xl border-2 transition-all cursor-pointer flex items-center gap-4 ${
                selectedType === ride.id ? 'border-rapido-yellow bg-yellow-50/30' : 'border-transparent bg-white hover:bg-gray-50'
              }`}
            >
              <div className="w-16 flex justify-center items-center relative">
                 {ride.icon}
                 {ride.tag && (
                   <span className="absolute -bottom-2 bg-green-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wide border border-white">
                     {ride.tag}
                   </span>
                 )}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-[17px]">{ride.name}</h3>
                  <span className="font-bold text-[17px]">{ride.price}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                  <span className="text-black font-medium">{ride.time}</span>
                  <span>•</span>
                  <span>Drop {ride.drop}</span>
                </div>
              </div>
            </div>
          ))}

          {/* Insurance Banner */}
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 flex items-start gap-3 mt-4">
            <Shield className="text-blue-500 mt-0.5" size={18} />
            <div>
              <h4 className="text-xs font-bold text-blue-900">Ride Insured</h4>
              <p className="text-[10px] text-blue-700 mt-0.5">Your ride is insured against accidents for ₹5 lakhs.</p>
            </div>
          </div>
        </div>

        {/* Book Button */}
        <div className="p-4 bg-white border-t border-gray-100 pb-8">
          <button 
            onClick={() => setScreen('tracking')}
            className="w-full bg-rapido-yellow hover:bg-yellow-400 text-black font-bold text-lg py-4 rounded-xl shadow-md transition-transform active:scale-95"
          >
            Book {selectedType.charAt(0).toUpperCase() + selectedType.slice(1)}
          </button>
        </div>
      </div>
    </div>
  );
}
