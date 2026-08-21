import type { Metadata } from 'next';
import './globals.css';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';

export const metadata: Metadata = {
  title: 'SmartRoad AI - Intelligent Urban Mobility & Emergency Network',
  description: 'AI-powered mobility platform balancing road health, flood risks, event congestion, carbon footprint, and emergency green corridors.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-background text-gray-100 flex flex-col h-screen overflow-hidden antialiased">
        <Header />
        <div className="flex flex-1 overflow-hidden relative">
          <Sidebar />
          <main className="flex-1 overflow-y-auto p-6 bg-slate-950/40 relative">
            {/* Subtle background glow elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none"></div>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
