import React from 'react';
import { Settings2, X } from 'lucide-react';

export default function DemoMenu({ 
  currentScreen,
  commuteModeDetected,
  captainFamiliarity,
  setScreen, 
  setCommuteModeDetected, 
  setCaptainFamiliarity 
}) {
  const [isOpen, setIsOpen] = React.useState(true); // Open by default for demo

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed top-4 right-4 bg-rapido-dark text-white p-3 rounded-full shadow-lg z-[100] flex items-center gap-2 hover:bg-black transition-colors"
      >
        <Settings2 size={20} />
        <span className="text-sm font-semibold hidden md:block">Prototype Menu</span>
      </button>
    );
  }

  return (
    <div className="fixed top-4 right-4 w-80 bg-white rounded-xl shadow-2xl z-[100] border border-gray-200 overflow-hidden font-sans">
      <div className="bg-rapido-dark text-white p-4 flex justify-between items-center">
        <h3 className="font-semibold flex items-center gap-2">
          <Settings2 size={18} className="text-rapido-yellow" /> Prototype Demo
        </h3>
        <button onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white">
          <X size={20} />
        </button>
      </div>
      
      <div className="p-4 space-y-6 max-h-[80vh] overflow-y-auto">
        <div>
          <h4 className="text-xs font-bold text-gray-400 uppercase mb-2 tracking-wider">Feature 1: Commute Mode</h4>
          <div className="space-y-1">
            <button 
              onClick={() => {
                setCommuteModeDetected(true);
                setScreen('home');
              }}
              className={`w-full text-left px-3 py-2 text-sm rounded-md transition-colors flex justify-between items-center ${commuteModeDetected && currentScreen === 'home' ? 'bg-rapido-yellow/20 font-medium' : 'hover:bg-gray-100'}`}
            >
              <span>Home (Pattern Detected)</span>
              {commuteModeDetected && currentScreen === 'home' && <span className="w-2 h-2 rounded-full bg-green-500"></span>}
            </button>
            <button 
              onClick={() => {
                setCommuteModeDetected(false);
                setScreen('home');
              }}
              className={`w-full text-left px-3 py-2 text-sm rounded-md transition-colors flex justify-between items-center ${!commuteModeDetected && currentScreen === 'home' ? 'bg-rapido-yellow/20 font-medium' : 'hover:bg-gray-100'}`}
            >
              <span>Home (Not Detected)</span>
              {!commuteModeDetected && currentScreen === 'home' && <span className="w-2 h-2 rounded-full bg-green-500"></span>}
            </button>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-bold text-gray-400 uppercase mb-2 tracking-wider">Feature 2: Area Familiarity</h4>
          <div className="space-y-1">
            <button 
              onClick={() => {
                setCaptainFamiliarity('high');
                setScreen('tracking');
              }}
              className={`w-full text-left px-3 py-2 text-sm rounded-md transition-colors flex justify-between items-center ${captainFamiliarity === 'high' && currentScreen === 'tracking' ? 'bg-rapido-yellow/20 font-medium' : 'hover:bg-gray-100'}`}
            >
              <span>Tracking (High Familiarity)</span>
              {captainFamiliarity === 'high' && currentScreen === 'tracking' && <span className="w-2 h-2 rounded-full bg-green-500"></span>}
            </button>
            <button 
              onClick={() => {
                setCaptainFamiliarity('low');
                setScreen('tracking');
              }}
              className={`w-full text-left px-3 py-2 text-sm rounded-md transition-colors flex justify-between items-center ${captainFamiliarity === 'low' && currentScreen === 'tracking' ? 'bg-rapido-yellow/20 font-medium' : 'hover:bg-gray-100'}`}
            >
              <span>Tracking (Low Familiarity)</span>
              {captainFamiliarity === 'low' && currentScreen === 'tracking' && <span className="w-2 h-2 rounded-full bg-green-500"></span>}
            </button>
          </div>
        </div>
        
        <div className="pt-4 border-t border-gray-100">
           <p className="text-xs text-gray-500 leading-relaxed">
             This menu is a shortcut for demo purposes. You can also click through the prototype naturally.
           </p>
        </div>
      </div>
    </div>
  );
}
