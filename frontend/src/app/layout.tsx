import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { Header } from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";


const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Jewels. | Modern Luxury",
  description: "Handcrafted gold and diamond jewellery.",
  icons: {
    // The path here should be relative to your "public" folder
    icon: "/user/Homepage/Favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

  if (!clientId) {
    console.error("Google Client ID is missing. Check your .env.local file.");
  }

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased bg-stone-50 text-stone-900">
        <GoogleOAuthProvider clientId={clientId || ""}>
          <Header />
          {/* Replaced mt-20 pt-20 with a single, larger padding to clear the 2-row header */}
          <main className="pt-35 lg:pt-40 min-h-screen">{children}</main>
        </GoogleOAuthProvider>
        <Footer />
      </body>
    </html>
  );
}
