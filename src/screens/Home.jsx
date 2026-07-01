import React, { useState } from 'react';
import { 
  Menu, Search, MapPin, Bike, Car, MoreHorizontal, 
  Home as HomeIcon, FileText, Wallet, User, Info, Navigation2, X
} from 'lucide-react';

export default function Home({ 
  commuteModeDetected, 
  setScreen,
  scheduledForTomorrow,
  setScheduledForTomorrow
}) {
  const [showInfo, setShowInfo] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleScheduleToggle = () => {
    const newVal = !scheduledForTomorrow;
    setScheduledForTomorrow(newVal);
    if (newVal) {
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
  };

  return (
    <div className="h-full w-full bg-white flex flex-col relative">
      {/* Header */}
      <div className="pt-12 pb-4 px-4 flex items-center justify-between bg-white z-10 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center border border-gray-200">
            <User size={20} className="text-gray-600" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">Rapido</h1>
            <p className="text-xs text-gray-500 flex items-center gap-1">
              <MapPin size={10} /> 5th Block, Koramangala
            </p>
          </div>
        </div>
        <button className="p-2">
          <Menu size={24} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-24 pt-4 space-y-6">
        
        {/* COMMUTE MODE FEATURE */}
        <div className="relative">
          {/* Subtle New Feature Indicator */}
          <div className="absolute -left-4 top-0 bottom-0 w-1 bg-rapido-yellow rounded-r-md"></div>
          
          <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm relative overflow-hidden">
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-2">
                <span className="bg-rapido-yellow/20 text-rapido-dark text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-wide">
                  {commuteModeDetected ? 'We noticed a pattern' : 'Commute Mode'}
                </span>
              </div>
              <button onClick={() => setShowInfo(true)} className="text-gray-400 hover:text-gray-600">
                <Info size={18} />
              </button>
            </div>

            {commuteModeDetected ? (
              <>
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex flex-col items-center">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    <div className="w-0.5 h-6 bg-dashed bg-gray-300 border-l border-dashed border-gray-300"></div>
                    <div className="w-2 h-2 rounded-full bg-red-500"></div>
                  </div>
                  <div className="flex-1 text-sm font-medium">
                    <div className="pb-2 border-b border-gray-100">Koramangala 5th Block</div>
                    <div className="pt-2">Manyata Tech Park</div>
                  </div>
                </div>

                <button 
                  onClick={() => setScreen('tracking')} // Jump straight to booking
                  className="w-full bg-rapido-yellow hover:bg-yellow-400 text-black font-bold py-3.5 rounded-xl shadow-sm transition-transform active:scale-95 flex items-center justify-center gap-2"
                >
                  <Navigation2 size={18} />
                  Book my usual — arriving in 4 min
                </button>

                <div className="mt-4 flex items-center justify-between pt-3 border-t border-gray-100">
                  <span className="text-sm text-gray-600 font-medium">Schedule for tomorrow, 8:15 AM</span>
                  <button 
                    onClick={handleScheduleToggle}
                    className={`w-12 h-6 rounded-full transition-colors relative ${scheduledForTomorrow ? 'bg-black' : 'bg-gray-300'}`}
                  >
                    <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${scheduledForTomorrow ? 'left-7' : 'left-1'}`}></div>
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-3 py-2">
                <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center border border-dashed border-gray-300">
                  <Navigation2 size={20} className="text-gray-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Set up your usual route</h4>
                  <p className="text-xs text-gray-500 mt-0.5">2 more rides on this route to activate one-tap booking.</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Regular Search */}
        <div 
          onClick={() => setScreen('search')}
          className="bg-gray-100 rounded-xl p-4 flex items-center gap-3 cursor-pointer shadow-inner border border-gray-200/50"
        >
          <Search size={20} className="text-gray-500" />
          <span className="text-gray-500 font-medium flex-1">Where are you going?</span>
        </div>

        {/* Ride Shortcuts */}
        <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 snap-x">
          {['Bike', 'Auto', 'Cab', 'Parcel'].map((type, i) => (
            <div key={type} className="snap-start shrink-0 w-24 bg-white rounded-2xl border border-gray-200 p-3 shadow-sm flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-1">
                {i === 0 ? <Bike size={24} className="text-gray-700"/> : 
                 i === 1 ? <div className="text-2xl font-bold text-gray-700">🛺</div> : 
                 i === 2 ? <Car size={24} className="text-gray-700"/> : 
                 <MoreHorizontal size={24} className="text-gray-700"/>}
              </div>
              <span className="font-semibold text-sm text-gray-700">{type}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="absolute bottom-0 w-full bg-white border-t border-gray-200 pb-6 pt-3 px-6 flex justify-between items-center z-20">
        <div className="flex flex-col items-center gap-1 text-rapido-dark">
          <HomeIcon size={24} className="fill-rapido-yellow stroke-rapido-dark" />
          <span className="text-[10px] font-bold">Home</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-gray-400">
          <FileText size={24} />
          <span className="text-[10px] font-medium">Activity</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-gray-400">
          <Wallet size={24} />
          <span className="text-[10px] font-medium">Wallet</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-gray-400">
          <User size={24} />
          <span className="text-[10px] font-medium">Account</span>
        </div>
      </div>

      {/* Info Bottom Sheet */}
      {showInfo && (
        <>
          <div className="absolute inset-0 bg-black/50 z-40" onClick={() => setShowInfo(false)}></div>
          <div className="absolute bottom-0 w-full bg-white rounded-t-3xl p-6 z-50 animate-slide-up">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Why you're seeing this</h2>
              <button onClick={() => setShowInfo(false)} className="bg-gray-100 p-2 rounded-full">
                <X size={20} />
              </button>
            </div>
            <div className="space-y-4 text-gray-600">
              <p>
                <strong>Commute Mode</strong> converts a daily decision into a daily habit.
              </p>
              <p>
                Daily commuters re-type the same pickup and drop locations every morning. 
                By auto-detecting this pattern and offering a 1-tap booking (or auto-scheduling), 
                we turn repeat riders into retained users instead of losing them to other options.
              </p>
            </div>
            <button 
              onClick={() => setShowInfo(false)}
              className="w-full bg-black text-white font-bold py-3.5 rounded-xl mt-6"
            >
              Got it
            </button>
          </div>
        </>
      )}

      {/* Toast */}
      {showToast && (
        <div className="absolute top-14 left-4 right-4 bg-gray-900 text-white p-4 rounded-xl shadow-lg z-50 animate-fade-in flex items-start gap-3">
          <div className="bg-green-500/20 p-1 rounded-full text-green-400 mt-0.5">
            <Info size={16} />
          </div>
          <p className="text-sm font-medium leading-snug">
            Your ride is scheduled. We'll auto-book a captain 5 min before departure and notify you.
          </p>
        </div>
      )}
    </div>
  );
}
