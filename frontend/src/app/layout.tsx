import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CareerKit Local',
  description: 'Private job application assistant',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      {/* Browser extensions (e.g. one adding data-atm-ext-installed) inject attributes
          on <body> before React hydrates; ignore those attribute-only mismatches here. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}
