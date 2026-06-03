import React, { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Envelope from './components/Envelope'
import MainContent from './components/MainContent'
import AudioPlayer from './components/AudioPlayer'
import Sparkles from './components/Sparkles'
import Decorations from './components/Decorations'
import InteractiveMascot from './components/InteractiveMascot'
import PoppingBubbles from './components/PoppingBubbles'
import MagicTrail from './components/MagicTrail'
import './App.css'

function App() {
  const [isOpened, setIsOpened] = useState(false);

  const handleEnvelopeOpen = () => {
    setIsOpened(true);
  };

  return (
    <div className="app-container">
      {/* Global festive elements */}
      <MagicTrail />
      <Sparkles />
      <Decorations />
      {isOpened && <PoppingBubbles />}
      {isOpened && <InteractiveMascot />}
      <AudioPlayer isVisible={isOpened} />

      <AnimatePresence mode="wait">
        {!isOpened && (
          <Envelope key="envelope" onOpen={handleEnvelopeOpen} />
        )}
      </AnimatePresence>

      {isOpened && (
        <MainContent />
      )}
    </div>
  )
}

export default App
