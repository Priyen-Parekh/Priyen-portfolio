import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Common'
import { profile } from '@/content/profile'
import './globals.css'
import './inner.css'
const sans = localFont({
  src: '../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2',
  display: 'swap',
  weight: '100 900',
  variable: '--sans',
})
const mono = localFont({
  src: '../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2',
  display: 'swap',
  weight: '100 800',
  variable: '--code',
  preload: false,
})
export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  icons: { icon: '/pp.svg' },
  authors: [{ name: profile.name }],
  applicationName: profile.name,
}
const theme =
  "try{if(localStorage.getItem('priyen-theme')==='light')document.documentElement.dataset.theme='light'}catch{}"
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable + ' ' + mono.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: theme }} />
      </head>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
