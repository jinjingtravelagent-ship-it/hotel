import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Travel Scout",
  description: "Your Private Ghibli Journal Companion",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-[#FDFBF7] text-[#2C3E35] antialiased">
        {children}
      </body>
    </html>
  );
}
