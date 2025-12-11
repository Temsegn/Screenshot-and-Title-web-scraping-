import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
    title: 'Puppeteer Web Scraper',
    description: 'Scrape webpage titles and screenshots using Puppeteer',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    )
}
