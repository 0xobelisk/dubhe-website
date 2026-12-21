import { isSpaceLocale } from "@/components/deep-space/locales"
import { ArrowUpRight, Fingerprint, KeyRound, ScanLine, Wallet } from "lucide-react"

import { getTranslations } from "next-intl/server"

const walletUrl = "https://wallet.dubhe.obelisk.build"
const walletStepIcons = [Fingerprint, Wallet, ScanLine] as const

type WalletPageProps = {
  params: Promise<{ locale: string }>
}

export default async function WalletPage({ params }: WalletPageProps) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "productOverview.wallet" })

  const space = isSpaceLocale(locale)
  return (
    <div className={space ? "wallet-guidance" : "min-h-screen bg-slate-950 text-white"}>
      {space ? (
      <div className="mx-auto flex max-w-7xl flex-wrap gap-6 px-6 pt-12 lg:px-8">
        <a href={walletUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-emerald-300">{t("open")}</a>
        <a href="#wallet-recovery" className="font-medium text-violet-200">{t("recoverTitle")}</a>
      </div>) : (
      <section className="border-b border-slate-800 bg-[radial-gradient(ellipse_at_top_right,_#153a39,_transparent_55%),radial-gradient(ellipse_at_bottom_left,_#14214b,_transparent_70%)] px-6 py-16 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-200">
            <Wallet className="h-4 w-4" aria-hidden />Dubhe Wallet
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">{t("title")}</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">{t("description")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={walletUrl} target="_blank" rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-emerald-400 px-5 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-300">
              {t("open")}<ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden />
            </a>
            <a href="#wallet-recovery" className="inline-flex min-h-11 items-center rounded-lg border border-slate-500 px-5 py-2 text-sm font-semibold text-slate-100 hover:bg-slate-800">
              {t("recoverTitle")}
            </a>
          </div>
        </div>
      </section>)}

      <section aria-labelledby="wallet-connect-title" className="mx-auto max-w-7xl px-6 py-14 sm:py-16 lg:px-8">
        <h2 id="wallet-connect-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">{t("workflow")}</h2>
        <ol className="mt-7 grid gap-4 lg:grid-cols-3">
          {([0, 1, 2] as const).map((index) => {
            const title = t(`steps.${index}.0`)
            const description = t(`steps.${index}.1`)
            const Icon = walletStepIcons[index]
            return (
              <li key={title} className="rounded-2xl border border-slate-800 bg-slate-900 p-5 sm:p-6">
                <div className="inline-flex rounded-lg bg-emerald-500/10 p-2.5">
                  <Icon className="h-5 w-5 text-emerald-300" aria-hidden />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{description}</p>
              </li>
            )
          })}
        </ol>
      </section>

      <section id="wallet-recovery" aria-labelledby="wallet-recovery-title" className="scroll-mt-24 border-y border-slate-800 bg-slate-900 px-6 py-14 sm:py-16 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-7 lg:grid-cols-2 lg:gap-14">
          <div>
            <KeyRound className="h-6 w-6 text-emerald-300" aria-hidden />
            <h2 id="wallet-recovery-title" className="mt-3 text-3xl font-semibold tracking-tight">{t("recoverTitle")}</h2>
            <p className="mt-3 max-w-lg leading-7 text-slate-300">{t("recoverDescription")}</p>
          </div>
          <ul className="space-y-4 self-center">
            {([0, 1] as const).map((index) => (
              <li key={index} className="rounded-xl border border-slate-700 bg-slate-950 p-4 text-sm leading-6 text-slate-200">
                {t(`recoverItems.${index}`)}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="wallet-demo-title" className="mx-auto max-w-7xl px-6 py-14 sm:py-16 lg:px-8">
        <div className="flex flex-col items-start gap-5 rounded-2xl border border-violet-400/30 bg-violet-500/10 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 id="wallet-demo-title" className="text-2xl font-semibold">{t("tryTitle")}</h2>
            <p className="mt-2 max-w-lg text-sm leading-6 text-slate-300">{t("tryDescription")}</p>
          </div>
          <a href="https://numeron.world/messages" target="_blank" rel="noopener noreferrer"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg border border-violet-400/50 px-4 py-2 text-sm font-semibold text-violet-100 hover:bg-violet-500/15">
            {t("tryLink")}<ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden />
          </a>
        </div>
      </section>
    </div>
  )
}
