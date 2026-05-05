import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TimeSync — Schedule meetings across global remote teams intelligently',
  description: 'Maps team timezones, finds optimal meeting windows, considers work preferences, integrates with calendars. Built for remote team managers and distributed companies.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9fbf60ad-5558-4ecd-a124-b5257bfa9df0"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
