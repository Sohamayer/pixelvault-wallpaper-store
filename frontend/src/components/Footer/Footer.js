import Link from "next/link";
import { Share2, Link2, Code2 } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.glowLine}></div>
      <div className={styles.inner}>
        <div className={styles.top}>

          <div className={styles.brand}>
            <div className={styles.logo}>
              <div className={styles.logoMark}>
                <span className={styles.logoMarkInner}></span>
              </div>
              <span className={styles.logoText}>
                Pixel<span className={styles.logoAccent}>Vault</span>
              </span>
            </div>
            <p className={styles.brandDesc}>
              Premium wallpaper packs for creators, designers and everyone who loves beautiful screens.
            </p>
            <div className={styles.socials}>
              <a href="#" className={styles.socialBtn} aria-label="Twitter">
                <Share2 size={16} strokeWidth={1.8} />
              </a>
              <a href="#" className={styles.socialBtn} aria-label="Instagram">
                <Link2 size={16} strokeWidth={1.8} />
              </a>
              <a href="#" className={styles.socialBtn} aria-label="GitHub">
                <Code2 size={16} strokeWidth={1.8} />
              </a>   
            </div>
          </div>

          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Product</h4>
            <ul className={styles.columnList}>
              <li><Link href="#packs" className={styles.columnLink}>Browse Packs</Link></li>
              <li><Link href="#features" className={styles.columnLink}>Features</Link></li>
              <li><Link href="#faq" className={styles.columnLink}>FAQ</Link></li>
            </ul>
          </div>

          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Categories</h4>
            <ul className={styles.columnList}>
              <li><Link href="#packs" className={styles.columnLink}>Space & Galaxy</Link></li>
              <li><Link href="#packs" className={styles.columnLink}>Abstract & Minimal</Link></li>
              <li><Link href="#packs" className={styles.columnLink}>Nature & Landscapes</Link></li>
              <li><Link href="#packs" className={styles.columnLink}>Neon & Dark</Link></li>
            </ul>
          </div>

          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Support</h4>
            <ul className={styles.columnList}>
              <li><Link href="#" className={styles.columnLink}>Contact Us</Link></li>
              <li><Link href="#" className={styles.columnLink}>Privacy Policy</Link></li>
              <li><Link href="#" className={styles.columnLink}>Terms of Service</Link></li>
              <li><Link href="#" className={styles.columnLink}>Refund Policy</Link></li>
            </ul>
          </div>

        </div>

        <div className={styles.divider}></div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>© 2025 PixelVault. All rights reserved.</p>
          <div className={styles.bottomLinks}>
            <Link href="#" className={styles.bottomLink}>Privacy</Link>
            <Link href="#" className={styles.bottomLink}>Terms</Link>
            <Link href="#" className={styles.bottomLink}>Cookies</Link>
          </div>
          <p className={styles.madeWith}>Made with 💜 using Next.js & Stripe</p>
        </div>

      </div>
    </footer>
  );
}