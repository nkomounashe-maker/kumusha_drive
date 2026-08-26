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
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-white font-sans text-ink">
        <CurrencyProvider>{children}</CurrencyProvider>
      </body>
    </html>
  );
}
