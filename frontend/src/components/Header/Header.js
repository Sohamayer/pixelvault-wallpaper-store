"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import styles from "./Header.module.css";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.inner}>

        <Link href="/" className={styles.logo}>
          <div className={styles.logoMark}>
            <span className={styles.logoMarkInner}></span>
          </div>
          <span className={styles.logoText}>
            Pixel<span className={styles.logoAccent}>Vault</span>
          </span>
        </Link>

        <nav className={styles.nav}>
          <Link href="#hero" className={styles.navLink}>Home</Link>
          <Link href="#packs" className={styles.navLink}>Packs</Link>
          <Link href="#features" className={styles.navLink}>Features</Link>
          <Link href="#faq" className={styles.navLink}>FAQ</Link>
        </nav>

        <div className={styles.right}>
          <Link href="#packs" className={styles.ctaBtn}>
            Browse Packs
            <span className={styles.ctaArrow}>→</span>
          </Link>

          {/* Lucide Hamburger Icon */}
          <button
            className={styles.hamburger}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen
              ? <X size={20} strokeWidth={1.8} color="#ffffff" />
              : <Menu size={20} strokeWidth={1.8} color="#ffffff" />
            }
          </button>
        </div>

      </div>

      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ""}`}>
        <nav className={styles.mobileNav}>
          <Link href="#hero" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>Home</Link>
          <Link href="#packs" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>Packs</Link>
          <Link href="#features" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>Features</Link>
          <Link href="#faq" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>FAQ</Link>
          <Link href="#packs" className={styles.mobileCta} onClick={() => setMenuOpen(false)}>
            Browse Packs →
          </Link>
        </nav>
      </div>
    </header>
  );
}