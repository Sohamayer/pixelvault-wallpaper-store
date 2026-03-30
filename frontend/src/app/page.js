import styles from "./page.module.css";
import HomeClient from "./HomeClient";

export const metadata = {
  title: "PixelVault — Unlock Premium Wallpapers",
  description: "Buy premium HD wallpaper packs. High quality Nature, Space, Abstract and Minimal wallpapers for desktop and mobile.",
  keywords: ["wallpapers", "HD wallpapers", "premium wallpaper packs", "4K wallpapers"],
  openGraph: {
    title: "PixelVault — Unlock Premium Wallpapers",
    description: "Buy premium HD wallpaper packs for desktop and mobile.",
    type: "website",
  },
};

export default function Home() {
  return <HomeClient />;
}