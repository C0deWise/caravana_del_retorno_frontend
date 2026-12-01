import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ErrorBoundary from "@/components/feedback/ErrorBoundary";
import AuthWrapper from "@/auth/providers/AuthWrapper";
import AccessibilityWrapper from "@/features/accessibility/providers/AccessibilityWrapper";
import { ToastProvider } from "@/components/feedback/Toast";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#024059",
  maximumScale: 1,
  userScalable: false,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: "Caravana del Retorno - Inicio",
  description:
    "¡Bienvenidos a la página web oficial de la Caravana del Retorno, Florencia, Cauca, Colombia!",
  icons: {
    icon: "/home/Caravana-Del-Retorno-Icon.svg",
  },
  openGraph: {
    images: ["/home/Caravana-Del-Retorno-Text.svg"],
    type: "website",
  },
};

import { DevProvider } from "@/features/dev/context/DevContext";
import DevToolbox from "@/features/dev/components/DevToolbox";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="antialiased">
        <DevProvider>
          <AuthWrapper>
            <DevToolbox />
            <ToastProvider>
              <ErrorBoundary
                fallback={
                  <div className="flex justify-center items-center w-auto my-90 mx-200 h-auto p-4 bg-red-100 text-red-800 rounded-xl">
                    Error en contenido
                  </div>
                }
              >
                <AccessibilityWrapper>{children}</AccessibilityWrapper>
              </ErrorBoundary>
            </ToastProvider>
          </AuthWrapper>
        </DevProvider>
      </body>
    </html>
  );
}

