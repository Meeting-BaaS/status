"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { useSession } from "@/hooks/use-session"

interface LayoutRootProps {
  children: React.ReactNode
}

export default function LayoutRoot({ children }: LayoutRootProps) {
  const session = useSession()

  return (
    <>
      <Header user={session?.user} />
      <main className="flex grow flex-col">{children}</main>
      <Footer />
    </>
  )
}
