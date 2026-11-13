"use client"

import { useState, useEffect } from "react"
import { m as motion } from "framer-motion"
import Section from "../ui/Section"
import Card from "../ui/Card"

/**
 * 团队成员数据 (基于Deck第34页)
 */
const teamMembers = [
  {
    name: "Henry",
    avatar: "👨‍💻",
    color: "from-blue-500 to-cyan-500"
  },
  {
    name: "Bob", 
    avatar: "👨‍🔬",
    color: "from-purple-500 to-pink-500"
  },
  {
    name: "Frank",
    avatar: "👨‍💼",
    color: "from-green-500 to-emerald-500"
  },
  {
    name: "Jason C",
    avatar: "👨‍💼",
    color: "from-orange-500 to-yellow-500"
  }
]

/**
 * TeamExecution组件 - 团队实力和执行能力展示
 */
export default function TeamExecution() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <Section
      title="Team Information"
      label="TEAM & EXECUTION"  
      maxWidth="xl"
      paddingY="xl"
      showBackground={true}
      backgroundVariant="gradient"
    >
      <div className={`transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>

        {/* 团队成员展示 */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card variant="glass" padding="lg" className="h-full">
                  <div className="flex items-start gap-4">
                    <div className={`w-16 h-16 bg-gradient-to-r ${member.color} rounded-2xl flex items-center justify-center text-2xl flex-shrink-0`}>
                      {member.avatar}
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-xl font-bold text-white mb-2">
                        {member.name}
                      </h3>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </Section>
  )
}
