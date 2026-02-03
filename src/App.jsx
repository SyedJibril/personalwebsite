import React, { useState, useRef, useEffect } from 'react';
import Cloud from './components/Cloud';
import Window from './components/Window';
import HomeContent from './components/windows/HomeContent';
import AboutContent from './components/windows/AboutContent';
import ProjectContent from './components/windows/ProjectContent';
import WorkContent from './components/windows/WorkContent';
import FAQContent from './components/windows/FAQContent';
import ContactContent from './components/windows/ContactContent';
import clickSound from './assets/www.cabinet-avocat-cadet.fr - Mouse Click Sound Effect.mp3';
import closeSound from './assets/Wood Placing_Breaking (Nr. 4 _ Minecraft Sound) - Sound Effect for.mp3';
import bird1 from './assets/bird1.png';
import bird2 from './assets/bird2.png';
import { FaInstagram, FaGithub, FaLinkedin } from 'react-icons/fa';

function App() {
  const [openWindows, setOpenWindows] = useState(['home']);
  const [darkMode, setDarkMode] = useState(false);
  const [windowPositions, setWindowPositions] = useState({});
  const [windowSizes, setWindowSizes] = useState({});
  const [currentBird, setCurrentBird] = useState(bird2);

  // Use refs to keep audio instances persistent
  const clickAudioRef = useRef(null);
  const closeAudioRef = useRef(null);

  // Initialize and preload audio once
  useEffect(() => {
    clickAudioRef.current = new Audio(clickSound);
    clickAudioRef.current.volume = 0.5;
    clickAudioRef.current.playbackRate = 2.0;
    clickAudioRef.current.load(); // Force preload

    closeAudioRef.current = new Audio(closeSound);
    closeAudioRef.current.volume = 0.5;
    closeAudioRef.current.playbackRate = 2.0;
    closeAudioRef.current.load(); // Force preload
  }, []);

  const playClickSound = () => {
    if (clickAudioRef.current) {
      clickAudioRef.current.currentTime = 0;
      clickAudioRef.current.play().catch(e => console.log('Click sound failed:', e));
    }
  };

  const playCloseSound = () => {
    if (closeAudioRef.current) {
      closeAudioRef.current.currentTime = 0;
      closeAudioRef.current.play().catch(e => console.log('Close sound failed:', e));
    }
  };

  const openWindow = (windowName) => {
    playClickSound(); // Play sound EVERY time icon is clicked
    if (!openWindows.includes(windowName)) {
      setOpenWindows([...openWindows, windowName]);
    }
  };

  const closeWindow = (windowName) => {
    playCloseSound(); // Play wood sound when closing window
    setOpenWindows(openWindows.filter(w => w !== windowName));
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const reorganizeWindows = () => {
    playClickSound(); // Play sound when reorganizing
    
    // Change to bird1 when clicked
    setCurrentBird(bird1);
    
    // Change back to bird2 after a delay
    setTimeout(() => {
      setCurrentBird(bird2);
    }, 300);
    
    const numWindows = openWindows.length;
    if (numWindows === 0) return;

    // Calculate grid layout based on number of windows
    const cols = Math.ceil(Math.sqrt(numWindows));
    const rows = Math.ceil(numWindows / cols);

    // Calculate available space (considering margins)
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;
    const margin = 20;
    
    // Make all windows the same size during reorganization
    const newSizes = {};
    const uniformWidth = 600;
    const uniformHeight = 400;
    openWindows.forEach((windowName) => {
      newSizes[windowName] = { width: uniformWidth, height: uniformHeight };
    });
    
    // Calculate positions for each window (treat all windows as same size for grid layout)
    const newPositions = {};
    openWindows.forEach((windowName, index) => {
      const col = index % cols;
      const row = Math.floor(index / cols);
      
      // Calculate grid cell size
      const cellWidth = (screenWidth - margin * (cols + 1)) / cols;
      const cellHeight = (screenHeight - margin * (rows + 1)) / rows;
      
      // Center window in its cell and adjust relative to screen center
      const x = (col * (cellWidth + margin) + margin + cellWidth / 2) - screenWidth / 2;
      const y = (row * (cellHeight + margin) + margin + cellHeight / 2) - screenHeight / 2;
      
      newPositions[windowName] = { x, y };
    });
    
    setWindowSizes(newSizes);
    setWindowPositions(newPositions);
  };

  const getWindowContent = (windowName) => {
    const contentMap = {
      home: <HomeContent openWindow={openWindow} />,
      about: <AboutContent />,
      projects: <ProjectContent />,
      work: <WorkContent />,
      faq: <FAQContent />,
      contact: <ContactContent />,
    };
    return contentMap[windowName] || null;
  };

  return (
    <div 
      className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden transition-colors duration-700"
      style={{ backgroundColor: darkMode ? '#1a3a52' : '#aaddff' }}
    >
      {/* Static/Slow Clouds - Background layer (barely moving) */}
      <Cloud size={250} style={{ position: 'absolute', top: '10%', left: '10%', zIndex: 0 }} animationDuration="120s" delay="0s" direction="left" />
      <Cloud size={250} style={{ position: 'absolute', top: '20%', right: '15%', zIndex: 0 }} animationDuration="130s" delay="10s" direction="right" />
      <Cloud size={250} style={{ position: 'absolute', bottom: '25%', left: '20%', zIndex: 0 }} animationDuration="125s" delay="20s" direction="left" />
      <Cloud size={250} style={{ position: 'absolute', bottom: '15%', right: '18%', zIndex: 0 }} animationDuration="135s" delay="30s" direction="right" />

      {/* Decorative Clouds - Moving slowly from Left to Right */}
      <Cloud size={240} style={{ position: 'absolute', top: '5%', left: '-15%', zIndex: 0 }} animationDuration="90s" delay="0s" direction="left" />
      <Cloud size={220} style={{ position: 'absolute', top: '40%', left: '-15%', zIndex: 0 }} animationDuration="100s" delay="10s" direction="left" />
      <Cloud size={200} style={{ position: 'absolute', bottom: '20%', left: '-15%', zIndex: 0 }} animationDuration="95s" delay="20s" direction="left" />
      
      {/* Decorative Clouds - Moving slowly from Right to Left */}
      <Cloud size={230} style={{ position: 'absolute', top: '15%', right: '-15%', zIndex: 0 }} animationDuration="105s" delay="5s" direction="right" />
      <Cloud size={210} style={{ position: 'absolute', top: '50%', right: '-15%', zIndex: 0 }} animationDuration="110s" delay="15s" direction="right" />
      <Cloud size={225} style={{ position: 'absolute', bottom: '10%', right: '-15%', zIndex: 0 }} animationDuration="100s" delay="25s" direction="right" />

      {/* Sun/Moon - Fully visible in top right corner */}
      <div 
        className="absolute top-0 right-0 translate-x-[0%] -translate-y-[15%] text-[200px] z-5 cursor-pointer transition-transform duration-300 hover:scale-110"
        onClick={toggleDarkMode}
      >
        {darkMode ? '🌙' : '☀'}
      </div>

      {/* Header Icons */}
      <div className="absolute top-5 left-5 flex gap-2.5 text-2xl cursor-pointer z-10">
        <span>🔊</span>
      </div>

      {/* Render all open windows */}
      {openWindows.map((windowName, index) => {
        const defaultWidth = windowName === 'projects' ? 750 : 600;
        const defaultHeight = windowName === 'projects' ? 550 : 400;
        const currentSize = windowSizes[windowName];
        
        return (
          <Window
            key={windowName}
            title={windowName}
            onClose={() => closeWindow(windowName)}
            initialX={index * 30}
            initialY={index * 30}
            zIndex={10 + index}
            width={currentSize ? currentSize.width : defaultWidth}
            height={currentSize ? currentSize.height : defaultHeight}
            controlledPosition={windowPositions[windowName]}
          >
            {getWindowContent(windowName)}
          </Window>
        );
      })}

      {/* Footer Socials */}
      <div className="absolute bottom-10 flex gap-4 justify-center w-full z-10">
        <a 
          href="https://instagram.com/yourprofile" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-10 h-10 bg-[#333] rounded-full flex items-center justify-center text-white text-xl cursor-pointer hover:bg-[#E4405F] transition-colors"
        >
          <FaInstagram />
        </a>
        <a 
          href="https://github.com/SyedJibril" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-10 h-10 bg-[#333] rounded-full flex items-center justify-center text-white text-xl cursor-pointer hover:bg-[#333] hover:brightness-150 transition-all"
        >
          <FaGithub />
        </a>
        <a 
          href="https://www.linkedin.com/in/syedjibril/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-10 h-10 bg-[#333] rounded-full flex items-center justify-center text-white text-xl cursor-pointer hover:bg-[#0077B5] transition-colors"
        >
          <FaLinkedin />
        </a>
      </div>
      
      {/* Copyright */}
      <div className="absolute bottom-2.5 w-full text-center text-[10px] text-[#555] z-10">
        © 2025 Syed Jibril
      </div>

      {/* Bird Image */}
      <img 
        src={currentBird} 
        alt="Bird" 
        className="absolute bottom-4 right-4 w-32 h-32 object-contain z-10 cursor-pointer hover:scale-110 transition-transform duration-300"
        style={{
          animation: 'float 3s ease-in-out infinite'
        }}
        onClick={reorganizeWindows}
        title="Click to organize windows"
      />
    </div>
  );
}

export default App;
