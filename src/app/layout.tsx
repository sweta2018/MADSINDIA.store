import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "M.A.D.S. India — BANIJYIQ & VIPER BYTE",
  description:
    "M.A.D.S. India is the parent studio behind BANIJYIQ (billing & stock inventory software) and VIPER BYTE (retro snake game & secret Signal-encrypted chat).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Petrona:ital,wght@0,500;0,600;0,700;1,500;1,600;1,700&display=swap"
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
