import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import '@/styles/variables.css';
import '@/styles/style.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const outfit = Outfit({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: "Bytemagix | Digital Transformation Agency",
  description: "We build high-performance, modern websites and applications for forward-thinking brands.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={outfit.className}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
