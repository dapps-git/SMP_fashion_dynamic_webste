import './globals.css';

export const metadata = {
  title: 'SMP - Super Master Products | Luxury Footwear, Watches & Handbags',
  description: 'Curated luxury fashion in the UAE. Discover premium handcrafted footwear, Swiss precision watches, and designer leather handbags. Free delivery across the UAE with inspect-before-payment guarantee.',
  keywords: 'luxury fashion UAE, handbags dubai, luxury watches UAE, designer footwear, SMP super master products, whatsapp order fashion',
  openGraph: {
    title: 'SMP Super Master Products | Curated Luxury Fashion',
    description: 'Explore curated footwear, watches, and handbags with direct WhatsApp ordering and inspect before payment delivery.',
    images: ['/smp-logo.png']
  }
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/smp-logo.png" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, shrink-to-fit=no" />
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400;1,500&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
