import type { Metadata } from "next"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { getProductOverviewCopy } from "@/lib/product-overview-copy"

type Props = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Pick<Props, "params">): Promise<Metadata> {
  const { locale } = await params
  const { wallet: t } = getProductOverviewCopy(locale)
  const title = "Dubhe Wallet"
  const url = "/wallet"
  return {
    title,
    description: t.metaDescription,
    keywords: ["Dubhe Wallet", "Move wallet", "Sui wallet", "passkey", "wallet recovery"],
    openGraph: { title, description: t.metaDescription, url, type: "website" },
    twitter: { title, description: t.metaDescription },
    alternates: { canonical: url },
  }
}

export default async function WalletLayout({ children, params }: Props) {
  const { locale } = await params
  const { wallet: t } = getProductOverviewCopy(locale)
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Dubhe Wallet",
            description: t.metaDescription,
            url: "https://dubhe.obelisk.build/wallet",
            applicationCategory: "FinanceApplication",
            operatingSystem: "Web",
            provider: { "@type": "Organization", name: "Dubhe Foundation" },
            featureList: t.features,
          }),
        }}
      />
      <Navigation />
      <main className="pt-16">{children}</main>
      <Footer />
    </>
  )
}
