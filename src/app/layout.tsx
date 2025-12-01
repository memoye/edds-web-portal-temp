import Providers from "@/api/StoreProviderWrapper";
import { Toaster } from "@/app/components/ui/Stepper/Toast/Toast";
import { defaultMetadata } from "@/config/metadata";
import { cn } from "@/utils/cn";
import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "next-themes";
import { Lato as FontSans } from "next/font/google";
import "./globals.css";

const lato = FontSans({
  subsets: ["latin"],
  weight: ["400", "700", "100", "300", "900"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = defaultMetadata;

export const viewport: Viewport = {
  initialScale: 1,
  width: "device-width",
  maximumScale: 1,
  userScalable: false,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0A" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(lato.variable, "antialiased")}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <Providers>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem={false}
          >
            {children}
            <Toaster />
          </ThemeProvider>
        </Providers>
      </body>
    </html>
  );
}
