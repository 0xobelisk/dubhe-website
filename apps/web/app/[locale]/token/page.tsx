"use client"

import { useEffect, useState } from "react"
import { m as motion } from "framer-motion"


import { Coins } from "lucide-react"

export default function TokenPage() {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  return (
    <>

      {/* Hero Section */}
      <div className="relative min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 overflow-hidden pt-16">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-blue-500/30 to-purple-500/40 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-gradient-to-br from-purple-600/30 to-cyan-600/40 rounded-full blur-3xl"></div>

          {/* Floating token elements */}
          <div className="absolute inset-0 overflow-hidden">
            {isClient && Array.from({ length: 25 }).map((_, i) => {
              // Use deterministic values based on index to avoid hydration mismatch
              const topPositions = [8, 16, 24, 32, 40, 48, 56, 64, 72, 80, 88, 96, 12, 20, 28, 36, 44, 52, 60, 68, 76, 84, 92, 4, 84];
              const leftPositions = [5, 15, 25, 35, 45, 55, 65, 75, 85, 95, 10, 20, 30, 40, 50, 60, 70, 80, 90, 18, 38, 58, 78, 98, 22];
              const durations = [3, 4, 5, 3.5, 4.5, 3.2, 4.2, 5.2, 3.8, 4.8, 3.3, 4.3, 5.3, 3.7, 4.7, 3.1, 4.1, 5.1, 3.6, 4.6, 3.4, 4.4, 5.4, 3.9, 4.9];
              const delays = [0, 0.5, 1, 1.5, 2, 0.2, 0.7, 1.2, 1.7, 0.3, 0.8, 1.3, 1.8, 0.1, 0.6, 1.1, 1.6, 0.4, 0.9, 1.4, 1.9, 0.15, 0.65, 1.15, 1.65];

              return (
                <div
                  key={`token-${i}`}
                  className="absolute text-blue-300/20 text-2xl"
                  style={{
                    top: `${topPositions[i] || 50}%`,
                    left: `${leftPositions[i] || 50}%`,
                    animation: `float ${durations[i] || 3}s ease-in-out infinite ${delays[i] || 0}s`
                  }}
                >
                  {i % 2 === 0 ? '💎' : '⭐'}
                </div>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 min-h-screen flex items-center">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
            <div className="text-center">

              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-block bg-blue-500/10 text-blue-400 px-4 py-2 rounded-full text-sm font-medium mb-8 border border-blue-500/20"
              >
                <Coins className="w-4 h-4 inline mr-2" />
                Dual Token Economy
              </motion.div>

              {/* Token quantities and availability are not published without verified terms. */}
              {/* Main Headline */}
              <div className="space-y-6 max-w-5xl mx-auto">
                <motion.h1
                  className="text-5xl lg:text-7xl font-bold text-white leading-tight"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  DUBHE & STARS
                  <br />
                  <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    Token Ecosystem
                  </span>
                </motion.h1>


              </div>

              <a href="https://dubhe.mintlify.app" className="inline-block mt-8 text-blue-400 hover:underline">Documentation</a>
            </div>
          </div>
        </div>
      </div>

    </>
  )
}
