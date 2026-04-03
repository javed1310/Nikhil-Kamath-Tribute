import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nikhil Kamath — The Outlier | Interactive Tribute",
  description:
    "An interactive, scroll-driven tribute to Nikhil Kamath — India's youngest self-made billionaire, co-founder of Zerodha, hedge fund operator, podcaster, and youngest Indian signatory of the Giving Pledge. From ₹4 to ₹27,000 Crore.",
  keywords: [
    "Nikhil Kamath",
    "Zerodha",
    "True Beacon",
    "Giving Pledge",
    "Indian billionaire",
    "WTF is podcast",
    "Gruhas",
    "fintech India",
  ],
  openGraph: {
    title: "Nikhil Kamath — The Outlier",
    description: "₹4 to ₹27,000 Crore. The interactive story of India's youngest self-made billionaire.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-mode="kata" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400;1,600&family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Rock+Salt&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
