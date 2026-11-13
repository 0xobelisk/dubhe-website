"use client"

import { useState, useEffect } from "react"
import { m as motion } from "framer-motion"
import { Calendar, TrendingUp, Mail, Phone, Download, ArrowRight } from "lucide-react"
import { Button } from "@workspace/ui/components/button"
import Section from "../ui/Section"
import Card from "../ui/Card"
import GradientText from "../ui/GradientText"

/**
 * 投资相关链接
 */
const investmentLinks = {
  deck: "https://docsend.com/view/iqua3sqswib2jbnv",
  scheduleMeeting: "https://calendly.com/dubheengine/30min"
}

/**
 * 联系信息
 */
const contactInfo = {
  primary: "dubhe@obelisk.build",
  telegram: "@dubheengine", 
  website: "https://dubhe.mintlify.app"
}

/**
 * InvestmentOpportunity组件 - 投资机会详情展示
 */
export default function InvestmentOpportunity() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <Section
      title="Investment Opportunity"
      subtitle="Join us in building the foundational infrastructure for the Move ecosystem"
      label="INVESTOR CONTACT"
      maxWidth="xl" 
      paddingY="xl"
      showBackground={true}
      backgroundVariant="gradient"
      className="relative"
    >
      <div className={`transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>

        {/* 联系与行动 */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Card variant="glass" padding="lg" className="max-w-5xl mx-auto">
            <GradientText
              preset="orange-yellow"
              size="3xl"
              weight="bold"
              className="mb-6"
            >
              Let&apos;s Build the Future Together
            </GradientText>

            {/* CTA按钮组 */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
              <a
                href={investmentLinks.deck}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-500 hover:to-blue-500 text-white border-0 px-10 py-4 text-xl font-bold rounded-full shadow-2xl shadow-green-500/25 w-full"
                >
                  <Download className="w-6 h-6 mr-3" />
                  Check Investment Deck
                  <ArrowRight className="w-6 h-6 ml-3" />
                </Button>
              </a>

              <a
                href={investmentLinks.scheduleMeeting}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-gray-600 hover:border-blue-500 bg-gray-900/50 hover:bg-gray-800 text-gray-300 hover:text-white px-10 py-4 text-xl font-bold rounded-full transition-all duration-300 w-full"
                >
                  <Calendar className="w-6 h-6 mr-3" />
                  Schedule Meeting
                </Button>
              </a>
            </div>

            {/* 联系信息 */}
            <div className="border-t border-gray-700 pt-8">
              <h4 className="text-lg font-semibold text-white mb-6">Get in Touch</h4>
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center text-gray-300">
                <a 
                  href={`mailto:${contactInfo.primary}`}
                  className="flex items-center gap-2 hover:text-blue-400 transition-colors duration-200"
                >
                  <Mail className="w-5 h-5" />
                  {contactInfo.primary}
                </a>
                <a 
                  href={`https://t.me/${contactInfo.telegram.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-blue-400 transition-colors duration-200"
                >
                  <Phone className="w-5 h-5" />
                  {contactInfo.telegram}
                </a>
                <a 
                  href={contactInfo.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-blue-400 transition-colors duration-200"
                >
                  <TrendingUp className="w-5 h-5" />
                  Documentation
                </a>
              </div>
            </div>

          </Card>
        </motion.div>

      </div>
    </Section>
  )
}
