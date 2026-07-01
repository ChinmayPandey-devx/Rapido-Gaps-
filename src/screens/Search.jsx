import React, { useState } from 'react';
import { ArrowLeft, Search, MapPin, Clock } from 'lucide-react';

export default function SearchScreen({ setScreen }) {
  const [pickup, setPickup] = useState('Current Location');
  const [drop, setDrop] = useState('');

  const recentPlaces = [
    { name: 'Manyata Tech Park', addr: 'Hebbal, Bengaluru', dist: '12 km' },
    { name: 'Nexus Mall', addr: 'Koramangala, Bengaluru', dist: '2.5 km' },
    { name: 'Indiranagar Metro Station', addr: 'CMH Road', dist: '5.2 km' }
  ];

  return (
    <div className="h-full w-full bg-white flex flex-col pt-10 relative z-20">
      {/* Header */}
      <div className="flex items-center gap-4 p-4 shadow-sm bg-white">
        <button onClick={() => setScreen('home')} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
          <ArrowLeft size={24} />
        </button>
        <h1 className="font-bold text-lg">Your Route</h1>
      </div>

      {/* Search Inputs */}
      <div className="p-4 bg-gray-50 border-b border-gray-200">
        <div className="relative flex gap-3">
          {/* Timeline dots */}
          <div className="flex flex-col items-center mt-3">
            <div className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_0_3px_rgba(34,197,94,0.2)]"></div>
            <div className="w-0.5 h-10 bg-gray-300 border-l-[1.5px] border-dashed border-gray-400 my-1"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_0_3px_rgba(239,68,68,0.2)]"></div>
          </div>
          
          <div className="flex-1 space-y-3">
            <div className="bg-white rounded-lg border border-gray-300 px-3 py-2.5 flex items-center shadow-sm">
              <input 
                type="text" 
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                className="w-full text-sm font-medium outline-none text-gray-800"
              />
            </div>
            <div className="bg-white rounded-lg border border-gray-300 px-3 py-2.5 flex items-center shadow-sm focus-within:border-black focus-within:ring-1 focus-within:ring-black">
              <input 
                type="text" 
                placeholder="Enter drop location"
                value={drop}
                onChange={(e) => setDrop(e.target.value)}
                autoFocus
                className="w-full text-sm font-medium outline-none placeholder-gray-400"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Recent places */}
      <div className="flex-1 overflow-y-auto">
        <div className="px-4 py-3 bg-gray-100">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Recent Searches</h3>
        </div>
        
        <div className="divide-y divide-gray-100">
          {recentPlaces.map((place, idx) => (
            <div 
              key={idx} 
              className="p-4 flex items-center gap-4 hover:bg-gray-50 cursor-pointer transition-colors active:bg-gray-100"
              onClick={() => setScreen('booking')}
            >
              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                <Clock size={18} />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-[15px]">{place.name}</h4>
                <p className="text-xs text-gray-500 truncate">{place.addr}</p>
              </div>
              <span className="text-xs font-medium text-gray-400">{place.dist}</span>
            </div>
          ))}
        </div>
        
        {/* On Map selection */}
        <div 
          className="p-4 flex items-center gap-4 hover:bg-gray-50 cursor-pointer mt-2 border-t border-gray-100"
          onClick={() => setScreen('booking')}
        >
          <div className="w-10 h-10 rounded-full bg-rapido-yellow/20 flex items-center justify-center text-rapido-dark">
            <MapPin size={18} />
          </div>
          <h4 className="font-semibold text-[15px]">Choose on Map</h4>
        </div>
      </div>
    </div>
  );
}
