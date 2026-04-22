import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import Scene from './components/Scene.jsx'

export default function App() {
  const [ready, setReady] = useState(false)
  const [showHint, setShowHint] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 300)
    const hintTimer = setTimeout(() => setShowHint(false), 7000)
    return () => {
      clearTimeout(t)
      clearTimeout(hintTimer)
    }
  }, [])

  return (
    <div className="fixed inset-0 w-screen h-screen overflow-hidden bg-[#c8c6f0]">
      <Scene />

      <AnimatePresence>
        {ready && (
          <motion.div
            key="name"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute top-6 left-8 text-[#3a2d6b] pointer-events-none select-none"
          >
            <div className="text-[10px] uppercase tracking-[0.3em] opacity-60">Portfolio</div>
            <div className="font-semibold text-lg mt-0.5">Aayush Sarda</div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showHint && ready && (
          <motion.div
            key="hint"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.6 }}
            className="absolute bottom-6 right-8 text-[#3a2d6b] text-xs opacity-70 pointer-events-none select-none text-right"
          >
            <div>Drag to look around</div>
            <div className="opacity-60">Click the mouse · hover the robot</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
