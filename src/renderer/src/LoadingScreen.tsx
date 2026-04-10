import { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import anime from 'animejs'
import { cn } from './utils'

export default function LoadingScreen({ onFinished }) {
  const [status, setStatus] = useState("Preparing clinical workspace...")
  const [progress, setProgress] = useState(0)
  const logoRef = useRef(null)

  useEffect(() => {
    // Logo Stroke Animation
    const animation = anime.timeline({
      easing: 'easeInOutSine',
      complete: () => {
        // Start fading out after the progress bar is full
      }
    });

    animation
      .add({
        targets: '#path-1, #path-2',
        strokeDashoffset: [anime.setDashoffset, 0],
        duration: 1500,
        delay: 500
      })
      .add({
        targets: '#path-3',
        strokeDashoffset: [anime.setDashoffset, 0],
        duration: 2000,
        offset: '-=1000'
      })
      .add({
        targets: '#logo-dot',
        opacity: [0, 1],
        scale: [0, 1.5, 1],
        duration: 800
      });

    // Status sequence
    const messages = [
      { text: "Analyzing clinical modules...", progress: 30 },
      { text: "Optimizing transcription engine...", progress: 60 },
      { text: "Loading orthodontic templates...", progress: 85 },
      { text: "Securing local workspace...", progress: 100 }
    ];

    let currentMsg = 0;
    const interval = setInterval(() => {
      if (currentMsg < messages.length) {
        setStatus(messages[currentMsg].text);
        setProgress(messages[currentMsg].progress);
        currentMsg++;
      } else {
        clearInterval(interval);
        setTimeout(onFinished, 1000); // Give it a beat before entering
      }
    }, 1200);

    return () => clearInterval(interval);
  }, [onFinished]);

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Mesh Background */}
      <div className="absolute inset-0 z-[-1]">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] opacity-30"
          style={{
            background: 'radial-gradient(circle at center, rgba(59, 130, 246, 0.05) 0%, transparent 50%), radial-gradient(circle at 30% 30%, rgba(16, 185, 129, 0.04) 0%, transparent 40%)'
          }}
        />
      </div>

      <div className="flex flex-col items-center gap-12">
        <svg 
          ref={logoRef}
          className="w-24 h-24" 
          viewBox="0 0 100 100" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path id="path-1" d="M30 50 H70" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round"/>
          <path id="path-2" d="M50 30 V70" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round"/>
          <path id="path-3" d="M50 50 M20 20 C20 10 30 10 30 20 V80 C30 90 20 90 20 80 V20" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
          <circle id="logo-dot" cx="50" cy="50" r="1.5" fill="#3B82F6" opacity="0"/>
        </svg>

        <div className="text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-xl font-display font-semibold uppercase tracking-[0.2em] text-charcoal mb-4"
          >
            MedScript Pro
          </motion.h1>
          
          <div className="status h-6 mb-4">
            <AnimatePresence mode="wait">
              <motion.p
                key={status}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 0.6, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="text-sm text-charcoal-muted"
              >
                {status}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="w-48 h-[2px] bg-charcoal/5 rounded-full overflow-hidden mx-auto">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-accent-blue"
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}
