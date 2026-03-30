import "./globals.css";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";

export const metadata = {
  title: {
    default: "PixelVault — Unlock Premium Wallpapers",
    template: "%s | PixelVault",
  },
  description: "Buy premium HD wallpaper packs. High quality Nature, Space, Abstract and Minimal wallpapers for desktop and mobile.",
  keywords: ["wallpapers", "HD wallpapers", "premium wallpaper packs", "4K wallpapers", "desktop wallpapers"],
  authors: [{ name: "PixelVault" }],
  openGraph: {
    title: "PixelVault — Unlock Premium Wallpapers",
    description: "Buy premium HD wallpaper packs for desktop and mobile.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}