"use client"

import { useTranslations } from 'next-intl'
import { Shield, Eye, Lock, Users, Database, Globe } from "lucide-react"

export default function PrivacyPage() {
  const t = useTranslations('privacy')
  const sections = [
    {
      icon: <Database className="w-6 h-6" />,
      title: t('sections.collection.title'),
      content: [
        t('sections.collection.items.0'),
        t('sections.collection.items.1'), 
        t('sections.collection.items.2'),
        t('sections.collection.items.3')
      ]
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: t('sections.usage.title'),
      content: [
        t('sections.usage.items.0'),
        t('sections.usage.items.1'),
        t('sections.usage.items.2'),
        t('sections.usage.items.3')
      ]
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: t('sections.protection.title'),
      content: [
        t('sections.protection.items.0'),
        t('sections.protection.items.1'),
        t('sections.protection.items.2'),
        t('sections.protection.items.3')
      ]
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: t('sections.sharing.title'),
      content: [
        t('sections.sharing.items.0'),
        t('sections.sharing.items.1'),
        t('sections.sharing.items.2'),
        t('sections.sharing.items.3')
      ]
    }
  ]

  return (
    <div className="bg-[#060711] text-white">
      <div className="py-16 sm:py-24 px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center bg-violet-500/10 text-violet-300 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-violet-400/25">
            <Shield className="w-4 h-4 inline mr-2" />
            {t('badge')}
          </div>
          <div className="space-y-5">
            <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
              {t('hero.title')}
              <br />
              <span className="bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text text-transparent">
                {t('hero.titleHighlight')}
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              {t('hero.subtitle')}
            </p>
            <p className="text-sm text-slate-400">
              {t('hero.lastUpdated')}
            </p>
          </div>
        </div>
      </div>

      <div className="py-16 sm:py-20 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="bg-white/[0.03] rounded-2xl p-8 border border-white/10">
            <h2 className="text-2xl font-bold text-white mb-4">Introduction</h2>
            <p className="text-slate-300 leading-relaxed">
              At Obelisk Labs (maintainers of Dubhe Engine, Dubhe Channel, and Dubhe Wallet), we are committed to protecting your privacy and ensuring the security of your information.
              This Privacy Policy explains how we collect, use, disclose, and safeguard data when you use our websites, developer tools, and applications.
            </p>
          </div>

          {sections.map((section, index) => (
            <div
              key={index}
              className="bg-white/[0.03] rounded-2xl p-8 border border-white/10"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 bg-violet-500/15 border border-violet-400/25 rounded-xl flex items-center justify-center text-violet-200">
                  {section.icon}
                </div>
                <h3 className="text-2xl font-bold text-white">{section.title}</h3>
              </div>
              <ul className="space-y-3">
                {section.content.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start gap-3 text-slate-300">
                    <div className="w-2 h-2 bg-violet-400 rounded-full mt-2 flex-shrink-0"></div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="bg-white/[0.04] rounded-2xl p-8 border border-violet-400/20">
            <div className="flex items-center gap-3 mb-6">
              <Eye className="w-7 h-7 text-violet-300" />
              <h3 className="text-2xl font-bold text-white">Your Privacy Rights</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-lg font-semibold text-white mb-3">{t('rights.access.title')}</h4>
                <ul className="space-y-2 text-slate-300">
                  <li>• {t('rights.access.items.0')}</li>
                  <li>• {t('rights.access.items.1')}</li>
                  <li>• {t('rights.access.items.2')}</li>
                  <li>• {t('rights.access.items.3')}</li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white mb-3">{t('rights.communication.title')}</h4>
                <ul className="space-y-2 text-slate-300">
                  <li>• {t('rights.communication.items.0')}</li>
                  <li>• {t('rights.communication.items.1')}</li>
                  <li>• {t('rights.communication.items.2')}</li>
                  <li>• {t('rights.communication.items.3')}</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white/[0.03] rounded-2xl p-8 border border-white/10 text-center">
            <Globe className="w-10 h-10 text-violet-300 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-3">{t('contact.title')}</h3>
            <p className="text-slate-300 mb-6">
              {t('contact.description')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="mailto:hello@obelisk.build"
                className="bg-violet-600 hover:bg-violet-500 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                hello@obelisk.build
              </a>
              <a 
                href="mailto:dubhe@obelisk.build"
                className="border border-white/20 hover:border-white/40 text-slate-200 hover:text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                dubhe@obelisk.build
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}