import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from '@clerk/nextjs'
import { ClientLayout } from "@/components/layout/ClientLayout";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "7Steps Salon Spa & Wellness",
  description: "Premium beauty, laser, and wellness services.",
};

import { CartProvider } from "@/context/CartContext"
import { Toaster } from "sonner"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" className="scroll-smooth">
        <body className={outfit.className}>
          <CartProvider>
            <ClientLayout>
              {children}
            </ClientLayout>
            <Toaster position="top-center" />
          </CartProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
