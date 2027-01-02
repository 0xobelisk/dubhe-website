"use client"

import { useTranslations } from 'next-intl'
import { FileText, Scale, Shield, AlertTriangle, CheckCircle, Globe } from "lucide-react"

export default function TermsPage() {
  const t = useTranslations('terms')
  const sections = [
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: t('sections.acceptance.title'),
      content: [
        t('sections.acceptance.items.0'),
        t('sections.acceptance.items.1'),
        t('sections.acceptance.items.2'),
        t('sections.acceptance.items.3')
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
      icon: <Scale className="w-6 h-6" />,
      title: t('sections.intellectual.title'),
      content: [
        t('sections.intellectual.items.0'),
        t('sections.intellectual.items.1'),
        t('sections.intellectual.items.2'),
        t('sections.intellectual.items.3')
      ]
    },
    {
      icon: <AlertTriangle className="w-6 h-6" />,
      title: t('sections.disclaimers.title'),
      content: [
        t('sections.disclaimers.items.0'),
        t('sections.disclaimers.items.1'),
        t('sections.disclaimers.items.2'),
        t('sections.disclaimers.items.3')
      ]
    }
  ]

  return (
    <div className="bg-[#060711] text-white">
      <div className="py-16 sm:py-24 px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center bg-violet-500/10 text-violet-300 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-violet-400/25">
            <FileText className="w-4 h-4 inline mr-2" />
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
            <h2 className="text-2xl font-bold text-white mb-4">Agreement Overview</h2>
            <p className="text-slate-300 leading-relaxed mb-4">
              Welcome to Dubhe! These Terms of Service (&quot;Terms&quot;) form a legally binding agreement between you and
              Obelisk Labs (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) regarding your use of our websites, open-source developer tools,
              and related services.
            </p>
            <p className="text-slate-300 leading-relaxed">
              By using our services, you acknowledge that you have read, understood, and agree to be bound by these Terms
              and our Privacy Policy. If you are using our services on behalf of an organization, you represent that you
              have the authority to bind that organization to these Terms.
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
              <Scale className="w-7 h-7 text-violet-300" />
              <h3 className="text-2xl font-bold text-white">Blockchain-Specific Terms</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-lg font-semibold text-white mb-3">{t('blockchain.participation.title')}</h4>
                <ul className="space-y-2 text-slate-300">
                  <li>• {t('blockchain.participation.items.0')}</li>
                  <li>• {t('blockchain.participation.items.1')}</li>
                  <li>• {t('blockchain.participation.items.2')}</li>
                  <li>• {t('blockchain.participation.items.3')}</li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white mb-3">{t('blockchain.risks.title')}</h4>
                <ul className="space-y-2 text-slate-300">
                  <li>• {t('blockchain.risks.items.0')}</li>
                  <li>• {t('blockchain.risks.items.1')}</li>
                  <li>• {t('blockchain.risks.items.2')}</li>
                  <li>• {t('blockchain.risks.items.3')}</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white/[0.03] rounded-2xl p-8 border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-6">{t('governance.title')}</h3>
            <div className="space-y-4 text-slate-300">
              <p>{t('governance.law')}</p>
              <p>{t('governance.disputes')}</p>
              <p>{t('governance.modifications')}</p>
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