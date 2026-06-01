import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { APP_DATA } from "@/helpers/config";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  title: {
    default: APP_DATA.name,
    template: `%s - ${APP_DATA.name}`,
  },
  applicationName: APP_DATA.name,
  description: APP_DATA.description,
  openGraph: {
    title: APP_DATA.name,
    description: APP_DATA.description,
    siteName: APP_DATA.name,
    locale: "fr_FR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${montserrat.variable} ${montserrat.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster />
      </body>
    </html>
  );
}

export default RootLayout;
