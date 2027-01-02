import { useLocale, useTranslations } from "next-intl"
import { ArrowRight, ArrowUpRight, BookOpen, Code2, Database, ReceiptText, Wallet } from "lucide-react"

import { Link } from "@/i18n/navigation"

const release = "dubhe-ip-test-20261202-v1"
const scan = "https://scan.obelisk.build"
const assetLicense = "https://testnet.suivision.xyz/txblock/B8ahtceBBU7QKSWLWUhMbumu8zH1DJAqQv6CDwQN2rQp"
const receipts = [
  { kind: "ad", digest: "e4be296265c84d0b4ee23e467a2c8577ef7ed256281949b65ea16558046ef6f6" },
  { kind: "purchase", digest: "10f7f418d05472ccd5648706a69593be64779c6ba2e243a8424f4eb6e664de58" },
] as const

export default function ProductOverview({space=false}: {space?:boolean} = {}) {
  const t = useTranslations("productOverview.home")
  const locale = useLocale()
  const direction = locale === "ur" || locale === "ar" ? "rtl" : undefined
  const products = [
    { name: "Dubhe Engine", description: t("engine"), href: "/engine", icon: Code2 },
    { name: "Dubhe Wallet", description: t("wallet"), href: "/wallet", icon: Wallet },
    { name: "Obelisk Scan", description: t("scan"), href: scan, icon: ReceiptText },
    { name: "Indexer Lab", description: t("indexer"), href: "https://obelisk.build/dashboard/organization/indexer-lab", icon: Database },
  ]

  return (
    <>
      <section id="magic-brothers" dir={direction} aria-labelledby="magic-brothers-title" className="scroll-mt-20 bg-slate-950 px-6 py-16 text-white sm:py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-14">
            <div>
              <p className="text-sm font-semibold text-violet-300">{t("caseLabel")}</p>
              <h2 id="magic-brothers-title" className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{t("caseTitle")}</h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">{t("caseDescription")}</p>
              <a href="https://numeron.world/games/magic-brothers" target="_blank" rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg border border-violet-400/40 px-4 py-2 text-sm font-semibold text-violet-100 hover:bg-violet-400/10">
                {t("game")}<ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden />
              </a>
            </div>
            <div aria-hidden="true"
              className="relative isolate aspect-video overflow-hidden rounded-2xl border border-violet-500/25 bg-slate-900 bg-[url('/marketing/magic-brothers/arena-sunfall.png')] bg-cover bg-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/70 via-transparent to-violet-700/10" />
              <div className="absolute inset-0 bg-[url('/marketing/magic-brothers/hero-thunder-scribe.png')] bg-[length:26%_auto] bg-center bg-no-repeat [image-rendering:pixelated]" />
            </div>
          </div>

          <div className="mt-9 grid gap-6 rounded-2xl border border-slate-800 bg-slate-900/75 p-5 sm:p-7 lg:grid-cols-2 lg:gap-12">
            <div>
              <dl className="grid content-start gap-5">
                <div className="border-b border-slate-800 pb-4">
                  <dt className="text-sm text-slate-400">{t("version")}</dt>
                  <dd><code dir="ltr" className="mt-1 block break-all text-sm text-violet-100">{release}</code></dd>
                </div>
                <div>
                  <dt className="text-sm text-slate-400">{t("split")}</dt>
                  <dd className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-200">
                    <span>{t("developer")} <strong><bdi>60%</bdi></strong></span>
                    <span>{t("ipOwner")} <strong><bdi>30%</bdi></strong></span>
                    <span>{t("platform")} <strong><bdi>10%</bdi></strong></span>
                  </dd>
                </div>
              </dl>
              <a href={assetLicense} target="_blank" rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-violet-300 underline decoration-violet-400/50 underline-offset-4 hover:text-white">
                {t("license")}<ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden />
              </a>
            </div>
            <div>
              <h3 className="text-lg font-semibold">{t("receipts")}</h3>
              <p className="mt-1 text-sm leading-6 text-slate-400">{t("testNote")}</p>
              <ul className="mt-4 space-y-2">
                {receipts.map(({ kind, digest }) => (
                  <li key={kind}>
                    <a href={scan + "/obelisk/tx/" + digest} target="_blank" rel="noopener noreferrer"
                      className="flex min-h-11 items-center gap-3 rounded-lg border border-slate-700 px-3 py-2 text-sm font-medium text-slate-100 hover:border-violet-400 hover:bg-slate-800">
                      <ReceiptText className="h-4 w-4 shrink-0 text-violet-300" aria-hidden />
                      {t(kind)}<ArrowUpRight className="ms-auto h-4 w-4 shrink-0 text-violet-300" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section dir={direction} aria-labelledby="developer-tools-title" className={space ? "space-tools px-6 py-16 text-white sm:py-20 lg:px-8" : "bg-slate-50 px-6 py-16 text-slate-950 sm:py-20 lg:px-8"}>
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="developer-tools-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">{t("toolsTitle")}</h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">{t("toolsDescription")}</p>
            </div>
            <a href="https://dubhe.mintlify.app/quickstart" target="_blank" rel="noopener noreferrer"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg bg-violet-700 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-800">
              <BookOpen className="h-4 w-4 shrink-0" aria-hidden />{t("quickStart")}<ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden />
            </a>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {products.map(({ name, description, href, icon: Icon }) => (
              <Link key={name} href={href} className="block rounded-xl border border-slate-200 bg-white p-5 hover:border-violet-400 hover:shadow-sm">
                <div className="flex items-center justify-between">
                  <Icon className="h-5 w-5 text-violet-700" aria-hidden /><ArrowRight className="h-4 w-4 text-slate-500" aria-hidden />
                </div>
                <h3 className="mt-4 font-semibold">{name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
