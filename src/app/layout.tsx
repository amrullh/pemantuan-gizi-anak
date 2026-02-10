import type { Metadata } from 'next'
import { Inter, Noto_Sans_JP } from 'next/font/google'
import '../globals.css'
import { AuthProvider } from '@/components/shared/AuthProvider'

const inter = Inter({ subsets: ['latin'] })
const notoSansJP = Noto_Sans_JP({
  subsets: ['latin'],
  variable: '--font-noto-sans-jp',
})

export const metadata: Metadata = {
  title: 'GiziAnak - Monitoring Gizi Anak',
  description: 'Aplikasi pemantauan gizi anak bersama puskesmas',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className={`${inter.className} ${notoSansJP.variable}`}>
      <body className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-blue-50">
        <AuthProvider>
          <div className="min-h-screen">
            {children}
          </div>
        </AuthProvider>
      </body>
    </html>
  )
}