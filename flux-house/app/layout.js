import './globals.css';

export const metadata = {
  metadataBase: new URL('https://flux-house.vercel.app'),
  title: {
    default: 'FLUX HOUSE — Spatial Architecture & Event Orchestration',
    template: '%s | FLUX HOUSE',
  },
  description: 'PT Flux House Creative Indonesia designs physical spatial environments and architectural experiences. Home of the Solstice spatial intelligence platform.',
  keywords: [
    'Flux House',
    'Solstice Spatial OS',
    'Spatial Architecture',
    'Event Orchestration',
    'Minimalist Architecture Indonesia',
    'PT Flux House Creative Indonesia',
    'Jakarta Tokyo Zurich',
  ],
  authors: [{ name: 'PT Flux House Creative Indonesia' }],
  creator: 'FLUX HOUSE',
  publisher: 'PT Flux House Creative Indonesia',
  openGraph: {
    title: 'FLUX HOUSE — Spatial Architecture & Event Orchestration',
    description: 'Minimalist physical spaces, spatial orchestration, and Solstice platform by PT Flux House Creative Indonesia.',
    url: 'https://flux-house.vercel.app',
    siteName: 'FLUX HOUSE',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FLUX HOUSE — Spatial Architecture & Event Orchestration',
    description: 'Minimalist physical spaces, spatial orchestration, and Solstice platform.',
    creator: '@fluxhouse',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: 'https://flux-house.vercel.app',
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'PT Flux House Creative Indonesia',
    alternateName: 'FLUX HOUSE',
    url: 'https://flux-house.vercel.app',
    description: 'Minimalist spatial design, physical architectural environments, and real-time experience production.',
    subOrganization: {
      '@type': 'Organization',
      name: 'Solstice',
      url: 'https://flux-house.vercel.app/solstice',
      description: 'Spatial computing and autonomous kinetic hardware orchestration engine.',
    },
  };

  return (
    <html lang="en" className="scroll-smooth antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#FFFFFF] text-[#1A1C1C] selection:bg-[#000000] selection:text-[#FFFFFF] font-sans">
        {children}
      </body>
    </html>
  );
}
