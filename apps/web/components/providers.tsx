"use client"

import * as React from "react"
import { usePathname, useRouter } from "next/navigation"
import { ThemeProvider as NextThemesProvider } from "next-themes"
import { installRecordDirector } from "@/lib/record-channel"

export function Providers({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()

  React.useEffect(() => {
    return installRecordDirector({
      product: "dubhe-website",
      enabledByEnv: process.env.NEXT_PUBLIC_RECORD_CHANNEL === "true",
      navigate: (path) => {
        router.push(path)
        return true
      },
      getRoute: () => pathname || "/",
    })
  }, [router, pathname])

  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
      enableColorScheme
    >
      {children}
    </NextThemesProvider>
  )
}
