import { SpacePage, isSpaceLocale } from "@/components/deep-space/SpacePage"
import type { Metadata } from "next"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { getTranslations } from "next-intl/server"

type Props = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Pick<Props, "params">): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "productOverview.wallet" })
  const title = "Dubhe Wallet"
  const url = "/wallet"
  return {
    title,
    description: t("metaDescription"),
    keywords: [title, t("features.1"), t("recoverTitle")],
    openGraph: {
      title,
      description: t("metaDescription"),
      url,
      type: "website",
      images: [{ url: "/og-card.png", width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: t("metaDescription"),
      images: ["/og-card.png"],
    },
    alternates: { canonical: url },
  }
}

export default async function WalletLayout({ children, params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "productOverview.wallet" })
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Dubhe Wallet",
            description: t("metaDescription"),
            url: "https://dubhe.obelisk.build/wallet",
            applicationCategory: "FinanceApplication",
            operatingSystem: "Web",
            provider: { "@type": "Organization", name: "Obelisk Labs", url: "https://obelisk.build" },
            featureList: [0, 1, 2, 3].map((index) => t(`features.${index}`)),
          }),
        }}
      />
      {isSpaceLocale(locale) ? (<SpacePage locale={locale} page="wallet">{children}</SpacePage>) : (<>
      <Navigation />
      <main className="pt-16">{children}</main>
      <Footer />
      </>)}
    </>
  )
}
