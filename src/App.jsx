import React, { useState } from 'react';
import PhoneFrame from './components/PhoneFrame';
import DemoMenu from './components/DemoMenu';
import Home from './screens/Home';
import SearchScreen from './screens/Search';
import BookingScreen from './screens/Booking';
import TrackingScreen from './screens/Tracking';

function App() {
  const [currentScreen, setCurrentScreen] = useState('home'); // home, search, booking, tracking
  const [commuteModeDetected, setCommuteModeDetected] = useState(true);
  const [captainFamiliarity, setCaptainFamiliarity] = useState('high'); // high, low
  const [scheduledForTomorrow, setScheduledForTomorrow] = useState(false);

  // Simple router
  const renderScreen = () => {
    switch(currentScreen) {
      case 'home':
        return <Home 
          setScreen={setCurrentScreen} 
          commuteModeDetected={commuteModeDetected}
          scheduledForTomorrow={scheduledForTomorrow}
          setScheduledForTomorrow={setScheduledForTomorrow}
        />;
      case 'search':
        return <SearchScreen setScreen={setCurrentScreen} />;
      case 'booking':
        return <BookingScreen setScreen={setCurrentScreen} />;
      case 'tracking':
        return <TrackingScreen 
          setScreen={setCurrentScreen} 
          captainFamiliarity={captainFamiliarity}
        />;
      default:
        return <Home setScreen={setCurrentScreen} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center font-sans">
      <DemoMenu 
        currentScreen={currentScreen}
        commuteModeDetected={commuteModeDetected}
        captainFamiliarity={captainFamiliarity}
        setScreen={setCurrentScreen}
        setCommuteModeDetected={setCommuteModeDetected}
        setCaptainFamiliarity={setCaptainFamiliarity}
      />
      
      <PhoneFrame>
        {/* Simple crossfade/slide transition container could go here. 
            For now, relying on in-component animations and instant cuts 
            as React state updates quickly. */}
        <div className="h-full w-full relative animate-fade-in">
          {renderScreen()}
        </div>
      </PhoneFrame>
    </div>
  );
}

export default App;
