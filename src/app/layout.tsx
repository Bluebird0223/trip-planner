import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './global.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { StarsBackground } from './components/StarsBackground'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
    title: 'Mayamii - AI-Powered Travel Planning Within Your Budget',
    description: 'Discover local, domestic, and international trips tailored to your budget. AI-powered travel recommendations with real expense breakdowns.',
    keywords: ['travel', 'budget', 'ai', 'destinations', 'trips', 'travel planner'],
    openGraph: {
        type: 'website',
        title: 'Mayamii - AI-Powered Travel Planning',
        description: 'Find perfect trips within your budget with AI-powered recommendations',
    },
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" className="dark">
            <body className={`${inter.className} min-h-screen flex flex-col`}>
                <StarsBackground />
                <Navbar />
                <main className="flex-1 container mx-auto px-4 md:px-6 py-8 relative z-10">
                    {children}
                </main>
                <Footer />
            </body>
        </html>
    )
}