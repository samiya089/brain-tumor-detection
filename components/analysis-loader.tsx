"use client"

import { Brain } from "lucide-react"
import { useEffect, useState } from "react"

const loadingSteps = [
  "Initializing neural network...",
  "Processing MRI image...",
  "Analyzing neural patterns...",
  "Detecting anomalies...",
  "Generating prediction...",
]

export function AnalysisLoader() {
  const [currentStep, setCurrentStep] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % loadingSteps.length)
    }, 800)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex flex-col items-center justify-center py-12">
      {/* Brain Animation */}
      <div className="relative mb-8">
        <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center animate-pulse-glow">
          <Brain className="h-12 w-12 text-primary animate-pulse" />
        </div>
        
        {/* Scanning Ring */}
        <div className="absolute inset-0 rounded-full border-2 border-primary/30 animate-ping" />
        <div className="absolute inset-[-8px] rounded-full border border-accent/20 animate-spin" style={{ animationDuration: '3s' }} />
        <div className="absolute inset-[-16px] rounded-full border border-primary/10 animate-spin" style={{ animationDuration: '5s', animationDirection: 'reverse' }} />
      </div>

      {/* Progress Bar */}
      <div className="w-64 h-1 bg-secondary rounded-full overflow-hidden mb-4">
        <div className="h-full bg-gradient-to-r from-primary to-accent animate-progress" 
          style={{
            animation: 'progress 2s ease-in-out infinite',
          }}
        />
      </div>

      {/* Loading Text */}
      <p className="text-lg text-foreground font-medium mb-2 animate-pulse">
        Analyzing...
      </p>
      <p className="text-sm text-primary h-5 transition-all duration-300">
        {loadingSteps[currentStep]}
      </p>

      <style jsx>{`
        @keyframes progress {
          0% {
            width: 0%;
            margin-left: 0%;
          }
          50% {
            width: 60%;
            margin-left: 20%;
          }
          100% {
            width: 0%;
            margin-left: 100%;
          }
        }
      `}</style>
    </div>
  )
}
