import { Playfair_Display, Inter, Cormorant_Garamond } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppCTA from '@/components/WhatsAppCTA';
import CinematicPreloader from '@/components/CinematicPreloader';

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

export const metadata = {
  title: {
    default: 'Manish Khatri Photography | Premium Wedding Photography in Nagpur',
    template: '%s | Manish Khatri Photography',
  },
  description:
    'Award-winning wedding photographer in Nagpur, Maharashtra. Specializing in cinematic wedding photography, pre-wedding shoots, and destination weddings across Vidarbha and India. Book your dream wedding coverage today.',
  keywords: [
    'wedding photographer nagpur',
    'wedding photography nagpur',
    'best wedding photographer nagpur',
    'pre wedding shoot nagpur',
    'cinematic wedding photography',
    'vidarbha wedding photographer',
    'wedding photographer maharashtra',
    'Manish Khatri Photography',
    'Hotel Centre Point wedding',
    'Radisson Blu Nagpur wedding',
  ],
  authors: [{ name: 'Manish Khatri Photography' }],
  openGraph: {
    title: 'Manish Khatri Photography | Premium Wedding Photography in Nagpur',
    description:
      'Capturing timeless moments of love. Premium cinematic wedding photography in Nagpur & across India.',
    url: 'https://manishkhatri.com',
    siteName: 'Manish Khatri Photography',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Manish Khatri Photography',
    description: 'Premium Wedding Photography in Nagpur, Maharashtra',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${cormorant.variable} antialiased`}
    >
      <head>
        {/* Structured Data - LocalBusiness */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'Manish Khatri Photography',
              description: 'Premium wedding photography in Nagpur, Maharashtra',
              url: 'https://manishkhatri.com',
              telephone: '+91-9876543210',
              email: 'hello@manishkhatri.com',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Civil Lines',
                addressLocality: 'Nagpur',
                addressRegion: 'Maharashtra',
                postalCode: '440001',
                addressCountry: 'IN',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: 21.1458,
                longitude: 79.0882,
              },
              priceRange: '₹₹₹',
              image: '/images/hero-bg.png',
              sameAs: [
                'https://instagram.com/manishkhatriphotography',
                'https://youtube.com/@manishkhatriphotography',
                'https://facebook.com/manishkhatriphotography',
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <CinematicPreloader />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppCTA />
      </body>
    </html>
  );
}
