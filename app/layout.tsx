import { Inter } from "next/font/google";
import { CurrencyProvider } from "@/components/CurrencyProvider";
import { COMPANY } from "@/lib/constants";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: {
    default: `${COMPANY.name} | Car Hire in Zimbabwe`,
    template: `%s | ${COMPANY.name}`,
  },
  description:
    "Premium sedans and mid-SUVs for returning Zimbabweans and corporate clients. Free delivery to RG Mugabe and Joshua Mqabuko Nkomo International Airports.",
  appleWebApp: {
    capable: true,
    title: COMPANY.name,
    statusBarStyle: "default",
  },
  formatDetection: {
    telephone: true,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0a2239" },
    { media: "(prefers-color-scheme: dark)", color: "#0a2239" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`} suppressHydrationWarning>
      <body
        className="bg-white font-sans text-ink antialiased [-webkit-tap-highlight-color:transparent]"
        suppressHydrationWarning
      >
        <CurrencyProvider>{children}</CurrencyProvider>
      </body>
    </html>
  );
}
