import { useState, useEffect, useCallback } from 'react'
import catSvg from '../assets/images/cat.svg'
import '../styles/animations.css'

const DancingCat = () => {
  const [isAnimating, setIsAnimating] = useState(false)
  const [animationSpeed, setAnimationSpeed] = useState('normal')
  const [autoMode, setAutoMode] = useState(false)

  const toggleAnimation = useCallback(() => {
    setIsAnimating(prev => !prev)
  }, [])

  const handleSpeedChange = (speed) => {
    setAnimationSpeed(speed)
  }

  const toggleAutoMode = () => {
    setAutoMode(prev => !prev)
  }

  // Keyboard controls
  useEffect(() => {
    const handleKeyPress = (event) => {
      switch (event.key.toLowerCase()) {
        case ' ': // Spacebar
        case 'enter':
          event.preventDefault()
          toggleAnimation()
          break
        case 's':
          handleSpeedChange('slow')
          break
        case 'n':
          handleSpeedChange('normal')
          break
        case 'f':
          handleSpeedChange('fast')
          break
        case 'a':
          toggleAutoMode()
          break
        default:
          break
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [toggleAnimation])

  // Auto mode functionality
  useEffect(() => {
    if (autoMode) {
      const interval = setInterval(() => {
        setIsAnimating(prev => !prev)
      }, 3000)
      return () => clearInterval(interval)
    }
  }, [autoMode])

  return (
    <div className="dancing-cat-container">
      <div className={`cat-wrapper ${isAnimating ? 'dancing' : ''} speed-${animationSpeed}`}>
        <img
          src={catSvg}
          alt="Dancing Cat"
          className="cat-image"
          tabIndex="0"
        />
        {autoMode && (
          <div className="auto-mode-indicator">
            🤖 AUTO MODE
          </div>
        )}
      </div>

      <div className="controls">
        <div className="primary-controls">
          <button
            onClick={toggleAnimation}
            className="dance-button primary"
            aria-label={isAnimating ? 'Stop dancing animation' : 'Start dancing animation'}
          >
            {isAnimating ? '🛑 Stop Dancing' : '💃 Start Dancing'}
          </button>
        </div>

        <div className="secondary-controls">
          <div className="speed-controls">
            <label className="control-label">Animation Speed:</label>
            <div className="speed-buttons">
              <button
                onClick={() => handleSpeedChange('slow')}
                className={`speed-button ${animationSpeed === 'slow' ? 'active' : ''}`}
                aria-label="Slow speed"
              >
                🐌 Slow
              </button>
              <button
                onClick={() => handleSpeedChange('normal')}
                className={`speed-button ${animationSpeed === 'normal' ? 'active' : ''}`}
                aria-label="Normal speed"
              >
                🚶 Normal
              </button>
              <button
                onClick={() => handleSpeedChange('fast')}
                className={`speed-button ${animationSpeed === 'fast' ? 'active' : ''}`}
                aria-label="Fast speed"
              >
                🏃 Fast
              </button>
            </div>
          </div>

          <button
            onClick={toggleAutoMode}
            className={`auto-button ${autoMode ? 'active' : ''}`}
            aria-label={autoMode ? 'Disable auto mode' : 'Enable auto mode'}
          >
            {autoMode ? '🤖 Auto: ON' : '🎮 Auto: OFF'}
          </button>
        </div>

        <div className="keyboard-hints">
          <p className="hint-text">
            ⌨️ Keyboard shortcuts: <strong>Space/Enter</strong> = Toggle |
            <strong>S/N/F</strong> = Speed | <strong>A</strong> = Auto mode
          </p>
        </div>
      </div>
    </div>
  )
}

export default DancingCat