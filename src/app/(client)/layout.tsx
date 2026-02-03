import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Rappi Lockers",
  description: "Rappi",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return children
}
