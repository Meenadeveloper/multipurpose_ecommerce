import Aside from '@/components/aside'
import '@/styles/tailwind.css'
import { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import GlobalClient from './GlobalClient'

const poppins = Poppins({
  subsets: ['latin'],
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: {
    template: '%s - Multipurpose E‑Commerce',
    default: 'Multipurpose E‑Commerce',
  },
  description:
    'A flexible, multipurpose e-commerce starter built with Next.js, Tailwind CSS, and TypeScript. Includes reusable components, accessible patterns, and performance optimizations for online stores, marketplaces, and catalogs.',
  keywords: [
    'ecommerce',
    'online store',
    'marketplace',
    'Next.js',
    'Tailwind CSS',
    'TypeScript',
    'multipurpose',
    'shop',
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.className}>
      <body className="bg-white text-neutral-900 dark:bg-neutral-900 dark:text-neutral-200">
        <Aside.Provider>
          {children}

          {/* Client component: Toaster, ... */}
          <GlobalClient />
        </Aside.Provider>
      </body>
    </html>
  )
}
