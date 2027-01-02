"use client"

import { z } from 'zod'
import { useEffect, useState } from "react"
import { m as motion } from "framer-motion"
import { Mail, MessageSquare, Send, MapPin, Clock } from "lucide-react"
import Link from "next/link"
import { useTranslations } from 'next-intl'

const contactReply = z.object({
  success: z.boolean().optional(),
  error: z.string().optional(),
  details: z.array(z.union([z.string(), z.object({ message: z.string() })])).optional(),
}).catch({})

export default function ContactPage() {
  const t = useTranslations('contact')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isHydrated, setIsHydrated] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [notification, setNotification] = useState<{ type: 'success' | 'error', message: string } | null>(null)

  useEffect(() => {
    setIsHydrated(true)
  }, [])

  const getCharacterCountColor = (count: number): string => {
    if (count >= 4000) return 'text-red-500'
    if (count >= 3600) return 'text-orange-500'
    return 'text-gray-400'
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    
    // Prevent input beyond 4000 characters for message field
    if (name === 'message' && value.length > 4000) {
      return
    }
    
    setFormData({
      ...formData,
      [name]: value
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)
    
    console.log('Submitting form with data:', formData)
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = contactReply.parse(await response.json())
      console.log('Response status:', response.status, 'Response data:', data)

      if (response.ok && data.success) {
        console.log('Form submitted successfully')
        setSubmitted(true)
        setFormData({ name: '', email: '', subject: '', message: '' })
        setNotification({ type: 'success', message: t('form.success.message') })
        // Show success message for 5 seconds then reset
        setTimeout(() => {
          setSubmitted(false)
          setNotification(null)
        }, 5000)
      } else {
        console.error('Form submission failed:', data)
        let errorMsg = ''
        if (data.details && Array.isArray(data.details)) {
          // 显示验证错误详情
          const errorMessages = data.details.map((err) => typeof err === 'string' ? err : err.message).join(', ')
          errorMsg = `${t('form.validationError')}: ${errorMessages}`
        } else {
          errorMsg = data.error || t('form.sendError')
        }
        setError(errorMsg)
        setNotification({ type: 'error', message: errorMsg })
        setTimeout(() => setNotification(null), 5000)
      }
    } catch (err) {
      console.error('Error sending message:', err)
      const errorMsg = t('form.networkError')
      setError(errorMsg)
      setNotification({ type: 'error', message: errorMsg })
      setTimeout(() => setNotification(null), 5000)
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: t('info.email.title'),
      content: "hello@obelisk.build",
      link: "mailto:hello@obelisk.build"
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: t('info.business.title'), 
      content: "dubhe@obelisk.build",
      link: "mailto:dubhe@obelisk.build"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: t('info.location.title'),
      content: t('info.location.content'),
      link: null
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: t('info.responseTime.title'),
      content: t('info.responseTime.content'),
      link: null
    }
  ]

  return (
    <>
      {/* Fixed Notification */}
      {notification && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          className={`fixed top-20 left-1/2 transform -translate-x-1/2 z-50 px-6 py-3 rounded-lg shadow-lg ${
            notification.type === 'success' 
              ? 'bg-green-500 text-white' 
              : 'bg-red-500 text-white'
          }`}
        >
          <div className="flex items-center gap-2">
            {notification.type === 'success' ? (
              <Send className="w-5 h-5" />
            ) : (
              <span className="text-xl">⚠️</span>
            )}
            <span>{notification.message}</span>
          </div>
        </motion.div>
      )}
      
      {/* Hero Section */}
      <div className="relative bg-[#060711] overflow-hidden py-16 sm:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div className="text-center">
            <div className="inline-flex items-center bg-violet-500/10 text-violet-300 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-violet-400/25">
              <Mail className="w-4 h-4 inline mr-2" />
              {t('hero.badge')}
            </div>

            <div className="space-y-5 max-w-3xl mx-auto">
              <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
                {t('hero.title1')}
                <br />
                <span className="bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text text-transparent">
                  {t('hero.title2')}
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
                {t('hero.subtitle')}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Form and Info Section */}
      <div className="py-16 sm:py-20 px-6 lg:px-8 bg-[#060711]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            
            {/* Contact Form */}
            <div>
              <div className="bg-white/[0.03] rounded-2xl p-8 border border-white/10">
                <h2 className="text-3xl font-bold text-white mb-6">{t('form.title')}</h2>
                
                {submitted ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Send className="w-8 h-8 text-green-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">{t('form.success.title')}</h3>
                    <p className="text-gray-300">{t('form.success.message')}</p>
                    <button 
                      onClick={() => {
                        setSubmitted(false)
                        setError(null)
                      }}
                      className="mt-4 text-violet-300 hover:text-white transition-colors"
                    >
                      {t('form.success.sendAnother')}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {error && (
                      <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
                        <p className="text-red-400 text-sm">{error}</p>
                      </div>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                          {t('form.fields.name.label')} *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          disabled={!isHydrated}
                          required
                          className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                          placeholder={t('form.fields.name.placeholder')}
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                          {t('form.fields.email.label')} *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          disabled={!isHydrated}
                          required
                          className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                          placeholder={t('form.fields.email.placeholder')}
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                        {t('form.fields.subject.label')} *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        disabled={!isHydrated}
                        required
                        className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-green-500 transition-colors"
                      >
                        <option value="">{t('form.fields.subject.placeholder')}</option>
                        <option value="general">{t('form.fields.subject.options.general')}</option>
                        <option value="partnership">{t('form.fields.subject.options.partnership')}</option>
                        <option value="investment">{t('form.fields.subject.options.investment')}</option>
                        <option value="grants">{t('form.fields.subject.options.grants')}</option>
                        <option value="foundation-jobs">{t('form.fields.subject.options.foundationJobs')}</option>
                        <option value="technical">{t('form.fields.subject.options.technical')}</option>
                        <option value="media">{t('form.fields.subject.options.media')}</option>
                      </select>
                    </div>
                    
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                        {t('form.fields.message.label')} *
                      </label>
                      <div className="relative">
                        <textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          disabled={!isHydrated}
                          required
                          rows={6}
                          maxLength={4000}
                          className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors resize-none"
                          placeholder={t('form.fields.message.placeholder')}
                        />
                        <div className={`text-sm ${getCharacterCountColor(formData.message.length)} absolute bottom-2 right-3`}>
                          {formData.message.length}/4000
                        </div>
                      </div>
                    </div>
                    
                    <button
                      type="submit"
                      disabled={!isHydrated || isSubmitting}
                      className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-400 hover:to-blue-400 disabled:from-gray-500 disabled:to-gray-600 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                          {t('form.sending')}
                        </>
                      ) : (
                        <>
                          {t('form.submit')}
                          <Send className="w-5 h-5" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-white mb-6">{t('info.title')}</h2>
                <p className="text-slate-300 leading-relaxed mb-8">
                  {t('info.description')}
                </p>
              </div>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-violet-500/15 border border-violet-400/25 rounded-xl flex items-center justify-center text-violet-200 flex-shrink-0">
                      {info.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">{info.title}</h3>
                      {info.link ? (
                        <a 
                          href={info.link}
                          className="text-slate-300 hover:text-white transition-colors underline underline-offset-4"
                        >
                          {info.content}
                        </a>
                      ) : (
                        <p className="text-slate-300">{info.content}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Additional Contact Options */}
              <div className="bg-white/[0.03] rounded-2xl p-6 border border-white/10">
                <h3 className="text-xl font-semibold text-white mb-4">{t('quickLinks.title')}</h3>
                <div className="space-y-3">
                  <Link 
                    href="/engine" 
                    className="block text-slate-300 hover:text-white transition-colors"
                  >
                    → Dubhe Engine
                  </Link>
                  <Link 
                    href="/channel" 
                    className="block text-slate-300 hover:text-white transition-colors"
                  >
                    → Dubhe Channel (Preview)
                  </Link>
                  <Link 
                    href="/wallet" 
                    className="block text-slate-300 hover:text-white transition-colors"
                  >
                    → Dubhe Wallet
                  </Link>
                  <a 
                    href="https://dubhe.mintlify.app" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-slate-300 hover:text-white transition-colors"
                  >
                    → {t('quickLinks.documentation')}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </>
  )
}
