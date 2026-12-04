"use client"

import { lazy, Suspense } from "react"
import dynamic from "next/dynamic"
import "./styles.css"

import HeroSection from "./HeroSection"
import ProductOverview from "./ProductOverview"

const CommunitySection = dynamic(() => import("./CommunitySection"), {
  loading: () => <div className="min-h-[400px] bg-gradient-to-br from-indigo-50 via-white to-purple-50" />,
})
const Ecosystem = lazy(() => import("../ecosystem"))
const Footer = lazy(() => import("../footer"))

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <ProductOverview />
      <Suspense fallback={<div className="min-h-[400px] bg-slate-50" />}>
        <Ecosystem />
      </Suspense>
      <CommunitySection />
      <Suspense fallback={<div className="min-h-24 bg-slate-900" />}>
        <Footer />
      </Suspense>
    </div>
  )
}
