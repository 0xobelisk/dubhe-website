"use client"

import { Coins } from "lucide-react"
import GradientText from "@/components/ui/GradientText"

// Do not publish mock balances, addresses or reward schedules as account data.
export default function FoundationPage() {
  return (
    <>
      <div className="min-h-screen bg-black text-white pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <Coins className="w-10 h-10 text-white" />
            </div>
          </div>
          <GradientText
            as="h1"
            size="4xl"
            weight="bold"
            preset="blue-purple"
            className="mb-4"
          >
            Foundation Portal
          </GradientText>
        </div>

        <div className="text-center">
          <a href="https://dubhe.mintlify.app" className="text-blue-400 hover:underline">Documentation</a>
        </div>
      </div>
    </div>
    </>
  )
}
