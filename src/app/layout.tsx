import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"

export const metadata: Metadata = {
  title: 'Agentforge Portal',
  description: 'Official registration portal for Agentforge 2026, the Salesforce Agentforce Bootcamp & Hackathon by Vardhaman College of Engineering.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="video-background"
        >
          <source
            src="https://firebasestorage.googleapis.com/v0/b/agentforge-af647.firebasestorage.app/o/Logos%2F4779866-hd_1920_1080_30fps.mp4?alt=media&token=78ea1805-65d7-4d76-b352-74c38b0a88a1"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
        <div className="relative z-0">
          {children}
        </div>
        <Toaster />
      </body>
    </html>
  );
}
