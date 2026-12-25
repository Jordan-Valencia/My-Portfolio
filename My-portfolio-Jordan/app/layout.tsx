import type { Metadata, Viewport } from 'next'
import './globals.css'

const SITE_URL = 'https://jordan-valencia.com'
const SITE_TITLE = 'Jordan Valencia | Desarrollador Full-Stack'
const SITE_DESCRIPTION =
  'Portafolio de Jordan Valencia, desarrollador full-stack especializado en React, Angular, Node.js, NestJS, Django y Cloudflare. Conoce mis proyectos y contáctame.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: '%s | Jordan Valencia',
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'Jordan Valencia',
    'Desarrollador Full-Stack',
    'React',
    'Angular',
    'Node.js',
    'NestJS',
    'Django',
    'PostgreSQL',
    'Cloudflare Workers',
    'Portafolio',
  ],
  authors: [{ name: 'Jordan Valencia', url: SITE_URL }],
  creator: 'Jordan Valencia',
  publisher: 'Jordan Valencia',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    url: SITE_URL,
    siteName: 'Jordan Valencia',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Jordan Valencia, Desarrollador Full-Stack',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: '/og-image.png', alt: 'Jordan Valencia, Desarrollador Full-Stack' }],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48', type: 'image/x-icon' },
      { url: '/icon.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/site.webmanifest',
  category: 'portfolio',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#111827' },
  ],
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Jordan Valencia',
  url: SITE_URL,
  image: `${SITE_URL}/images/profile.png`,
  jobTitle: 'Desarrollador Full-Stack',
  description: SITE_DESCRIPTION,
  email: 'mailto:jordanvalenciadev@gmail.com',
  telephone: '+573011186124',
  sameAs: [
    'https://github.com/Jordan-Valencia',
    'https://www.linkedin.com/in/jordan-valencia-dev-7944a9331/',
  ],
  knowsAbout: [
    'React',
    'Angular',
    'TypeScript',
    'Node.js',
    'NestJS',
    'Django',
    'PostgreSQL',
    'Tailwind CSS',
    'Cloudflare Workers',
  ],
}

// Aplica el tema antes del primer paint para evitar destello de tema claro.
const themeBootstrap = `(function(){try{var s=localStorage.getItem('theme');var d=s?s==='dark':!window.matchMedia('(prefers-color-scheme: light)').matches;document.documentElement.classList.toggle('dark',d);}catch(e){document.documentElement.classList.add('dark');}})();`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Saltar al contenido principal
        </a>
        {children}
      </body>
    </html>
  )
}
