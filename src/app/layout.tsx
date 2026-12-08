import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import InteractiveBackground from '@/components/InteractiveBackground';
import CustomCursor from '@/components/CustomCursor';
import SecurityShield from '@/components/SecurityShield';

export const metadata: Metadata = {
  title: 'Prajjwal Shrimal | Full Stack Developer, AI & LLM Integration & Operations',
  description:
    'Portfolio of Prajjwal Shrimal — Full Stack Web Developer, AI & LLM Integration Specialist, and Operations & Business Support Professional with 3+ years of experience.',
  icons: {
    icon: '/logo.png',
  },
  keywords: [
    'Prajjwal Shrimal',
    'Full Stack Developer',
    'AI & LLM Integration',
    'OpenAI API',
    'Prompt Engineering',
    'Operations & Business Support',
    'Next.js',
    'React',
    'Laravel',
    'PHP',
    'Portfolio',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-[#131420] text-white min-h-screen flex flex-col selection:bg-[#1cdce8]/30 selection:text-white relative overflow-x-hidden">
        <CustomCursor />
        <SecurityShield />
        <InteractiveBackground />
        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
