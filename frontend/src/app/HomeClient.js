"use client";
import { useState } from "react";
import {
  ImageIcon,
  Zap,
  ShieldCheck,
  Infinity,
  Palette,
  Smartphone,
  Package,
  Check,
  ChevronDown,
} from "lucide-react";
import styles from "./page.module.css";

export default function HomeClient() {
    const packs = [
  {
    id: 1,
    name: "Cosmic Dreams",
    category: "Space & Galaxy",
    price: 299,
    count: 20,
    tag: "Bestseller",
    tagColor: "gold",
    description: "Journey through nebulas, galaxies and deep space. Perfect for those who love the cosmos.",
    previewStyle: {
      background: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
      boxShadow: "inset 0 0 60px rgba(124, 58, 237, 0.3)",
    },
    stars: true,
  },
  {
    id: 2,
    name: "Urban Minimal",
    category: "Abstract & Minimal",
    price: 249,
    count: 15,
    tag: null,
    tagColor: null,
    description: "Clean lines, minimal forms and bold geometry. Designed for the modern minimalist.",
    previewStyle: {
      background: "linear-gradient(160deg, #0a0a0a 0%, #1a1a2e 60%, #16213e 100%)",
      boxShadow: "inset 0 0 40px rgba(30, 30, 60, 0.5)",
    },
    stars: false,
  },
  {
    id: 3,
    name: "Into the Wild",
    category: "Nature & Landscapes",
    price: 199,
    count: 18,
    tag: null,
    tagColor: null,
    description: "Breathtaking mountains, forests and oceans captured in stunning 4K resolution.",
    previewStyle: {
      background: "linear-gradient(135deg, #0a3d1f 0%, #1a5c2e 40%, #0d3b1a 100%)",
      boxShadow: "inset 0 0 60px rgba(34, 197, 94, 0.1)",
    },
    stars: false,
  },
  {
    id: 4,
    name: "Neon Nights",
    category: "Abstract & Neon",
    price: 349,
    count: 25,
    tag: "Popular",
    tagColor: "purple",
    description: "Vibrant neon lights, cyberpunk aesthetics and electric colors for bold screens.",
    previewStyle: {
      background: "linear-gradient(135deg, #0d0221 0%, #1a0533 50%, #0d1b2a 100%)",
      boxShadow: "inset 0 0 60px rgba(168, 85, 247, 0.25)",
    },
    stars: false,
  },
  {
    id: 5,
    name: "Zen Collection",
    category: "Minimal & Calm",
    price: 149,
    count: 12,
    tag: null,
    tagColor: null,
    description: "Soft tones, peaceful textures and calming visuals for a distraction-free workspace.",
    previewStyle: {
      background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
      boxShadow: "inset 0 0 40px rgba(99, 91, 255, 0.1)",
    },
    stars: false,
  },
  {
    id: 6,
    name: "Ultimate Bundle",
    category: "All Categories",
    price: 799,
    count: 90,
    tag: "Best Value",
    tagColor: "green",
    description: "Get all 5 packs in one. 90+ wallpapers across every category at a massive discount.",
    previewStyle: {
      background: "linear-gradient(135deg, #1a0533 0%, #0f0c29 40%, #0a1628 100%)",
      boxShadow: "inset 0 0 80px rgba(124, 58, 237, 0.2)",
    },
    stars: true,
  },
];

const faqs = [
  {
    id: 1,
    question: "What formats are the wallpapers available in?",
    answer: "All wallpapers are available in high quality JPG and PNG formats. Each wallpaper is optimized for both desktop and mobile screens at 4K resolution.",
  },
  {
    id: 2,
    question: "How do I download my pack after purchase?",
    answer: "After successful payment you will be redirected to a confirmation page with your download link. The link is also sent to your email instantly.",
  },
  {
    id: 3,
    question: "Is this a one time payment or subscription?",
    answer: "Completely one time payment. You pay once and own the pack forever. No hidden fees, no renewals, no subscriptions — ever.",
  },
  {
    id: 4,
    question: "Can I use these wallpapers commercially?",
    answer: "PixelVault wallpapers are licensed for personal use only. Commercial use, redistribution or reselling of the wallpapers is not permitted.",
  },
  {
    id: 5,
    question: "What payment methods are accepted?",
    answer: "We accept all major credit and debit cards via Stripe. Your payment is fully encrypted and secure. We never store your card details.",
  },
  {
    id: 6,
    question: "Can I get a refund if I am not satisfied?",
    answer: "Since these are digital products, we generally do not offer refunds after download. However if you face any technical issues please contact our support team.",
  },
];

const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (id) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  const handleBuyNow = async (pack) => {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/payment/create-checkout-session`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          packName: pack.name,
          amount: pack.price,
        }),
      }
    );
    const data = await res.json();
    if (data.url) {
      window.location.href = data.url; // redirect to Stripe
    }
  } catch (err) {
    console.error("Payment error:", err);
    alert("Something went wrong. Please try again.");
  }
};
  return (
    <main className={styles.main}>

      {/* ── Hero Section ── */}
      <section className={styles.hero} id="hero">
        <div className={styles.blobLeft}></div>
        <div className={styles.blobRight}></div>

        <div className={styles.heroInner}>
          <div className={styles.badge}>
            ✦ Premium Wallpaper Packs
          </div>

          <h1 className={styles.heroTitle}>
            Unlock Stunning
            <span className={styles.heroTitleAccent}> Wallpapers </span>
            For Every Screen
          </h1>

          <p className={styles.heroSub}>
            Hand-curated HD wallpaper packs — Space, Nature, Abstract & more.
            One time payment. Instant download. No subscription.
          </p>

          <div className={styles.heroButtons}>
            <a href="#packs" className={styles.heroBtnPrimary}>
              Browse Packs
              <span className={styles.btnArrow}>→</span>
            </a>
            <a href="#features" className={styles.heroBtnSecondary}>
              See Features
            </a>
          </div>

          <div className={styles.statsRow}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>500+</span>
              <span className={styles.statLabel}>Wallpapers</span>
            </div>
            <div className={styles.statDivider}></div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>6</span>
              <span className={styles.statLabel}>Packs</span>
            </div>
            <div className={styles.statDivider}></div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>4K</span>
              <span className={styles.statLabel}>Resolution</span>
            </div>
            <div className={styles.statDivider}></div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>₹149</span>
              <span className={styles.statLabel}>Starting at</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features Section ── */}
      <section className={styles.features} id="features">
        <div className={styles.featuresInner}>

          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>Why PixelVault</span>
            <h2 className={styles.sectionTitle}>Everything you need in one pack</h2>
            <p className={styles.sectionSub}>
              No subscriptions. No watermarks. Just beautiful wallpapers — yours forever.
            </p>
          </div>

          <div className={styles.featuresGrid}>

            <div className={styles.featureCard}>
              <div className={styles.featureIconWrap}>
                <ImageIcon size={22} strokeWidth={1.5} />
              </div>
              <h3 className={styles.featureTitle}>Ultra HD Quality</h3>
              <p className={styles.featureDesc}>
                Every wallpaper is handpicked and available in 4K resolution. Crystal clear on any screen — desktop, tablet or mobile.
              </p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIconWrap}>
                <Zap size={22} strokeWidth={1.5} />
              </div>
              <h3 className={styles.featureTitle}>Instant Download</h3>
              <p className={styles.featureDesc}>
                Pay once and get instant access. No waiting, no approval process. Your pack is ready the moment payment is confirmed.
              </p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIconWrap}>
                <ShieldCheck size={22} strokeWidth={1.5} />
              </div>
              <h3 className={styles.featureTitle}>Secure Payment</h3>
              <p className={styles.featureDesc}>
                All payments are processed securely via Stripe. Your card details are never stored on our servers.
              </p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIconWrap}>
                <Infinity size={22} strokeWidth={1.5} />
              </div>
              <h3 className={styles.featureTitle}>Lifetime Access</h3>
              <p className={styles.featureDesc}>
                Buy once, own forever. No recurring fees, no expiry dates. Your wallpapers are yours for life.
              </p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIconWrap}>
                <Palette size={22} strokeWidth={1.5} />
              </div>
              <h3 className={styles.featureTitle}>Hand Curated</h3>
              <p className={styles.featureDesc}>
                Every single wallpaper is carefully selected by our team. No AI generated filler — only premium quality artwork.
              </p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIconWrap}>
                <Smartphone size={22} strokeWidth={1.5} />
              </div>
              <h3 className={styles.featureTitle}>All Devices</h3>
              <p className={styles.featureDesc}>
                Each pack includes wallpapers optimized for desktop, tablet and mobile screens. One pack covers everything.
              </p>
            </div>

          </div>
        </div>
      </section>

        {/* ── Packs Section ── */}
<section className={styles.packs} id="packs">
  <div className={styles.packsInner}>

    <div className={styles.sectionHeader}>
      <span className={styles.sectionBadge}>Our Collection</span>
      <h2 className={styles.sectionTitle}>Choose Your Pack</h2>
      <p className={styles.sectionSub}>
        One time payment. Instant access. No hidden fees ever.
      </p>
    </div>

    <div className={styles.packsGrid}>
      {packs.map((pack) => (
        <div key={pack.id} className={styles.packCard}>

          {/* Card Preview */}
            <div
            className={styles.packPreview}
            style={pack.previewStyle}
            >
            {/* Animated orbs for visual depth */}
            <div className={styles.previewOrb1}></div>
            <div className={styles.previewOrb2}></div>

            {/* Stars effect for space/bundle packs */}
            {pack.stars && (
              <div className={styles.previewStars}>
                {[
                  { top: "15%", left: "20%", size: "2px", delay: "0s" },
                  { top: "25%", left: "55%", size: "1px", delay: "0.5s" },
                  { top: "40%", left: "80%", size: "2px", delay: "1s" },
                  { top: "60%", left: "35%", size: "1px", delay: "1.5s" },
                  { top: "70%", left: "70%", size: "2px", delay: "2s" },
                  { top: "80%", left: "15%", size: "1px", delay: "0.8s" },
                  { top: "20%", left: "40%", size: "1px", delay: "1.2s" },
                  { top: "50%", left: "60%", size: "2px", delay: "0.3s" },
                  { top: "35%", left: "25%", size: "1px", delay: "1.8s" },
                  { top: "65%", left: "85%", size: "2px", delay: "2.5s" },
                  { top: "85%", left: "50%", size: "1px", delay: "0.6s" },
                  { top: "10%", left: "75%", size: "2px", delay: "1.4s" },
                ].map((star, i) => (
                  <div
                    key={i}
                    className={styles.previewStar}
                    style={{
                      top: star.top,
                      left: star.left,
                      width: star.size,
                      height: star.size,
                      animationDelay: star.delay,
                    }}
                  ></div>
                ))}
              </div>
            )}

            {/* Tag */}
            {pack.tag && (
                <span className={`${styles.packTag} ${styles[`tag${pack.tagColor}`]}`}>
                {pack.tag}
                </span>
            )}

            {/* Center Icon */}
            <div className={styles.packPreviewIcon}>
                <Package size={36} strokeWidth={1} />
            </div>

            {/* Count Badge */}
            <div className={styles.packCount}>
                <ImageIcon size={11} strokeWidth={2} />
                <span>{pack.count} wallpapers</span>
            </div>
            </div>

          {/* Card Body */}
          <div className={styles.packBody}>
            <span className={styles.packCategory}>{pack.category}</span>
            <h3 className={styles.packName}>{pack.name}</h3>
            <p className={styles.packDesc}>{pack.description}</p>

            {/* Includes */}
            <ul className={styles.packIncludes}>
              <li className={styles.packIncludeItem}>
                <Check size={13} strokeWidth={2.5} className={styles.checkIcon} />
                <span>{pack.count} HD Wallpapers</span>
              </li>
              <li className={styles.packIncludeItem}>
                <Check size={13} strokeWidth={2.5} className={styles.checkIcon} />
                <span>4K Resolution</span>
              </li>
              <li className={styles.packIncludeItem}>
                <Check size={13} strokeWidth={2.5} className={styles.checkIcon} />
                <span>Lifetime Access</span>
              </li>
            </ul>

            {/* Price + Button */}
            <div className={styles.packFooter}>
              <div className={styles.packPrice}>
                <span className={styles.packPriceAmount}>
                  ₹{pack.price}
                </span>
                <span className={styles.packPriceLabel}>one time</span>
              </div>
              <button className={styles.packBuyBtn} onClick={() => handleBuyNow(pack)}>
                Buy Now
              </button>
            </div>
          </div>

        </div>
      ))}
    </div>

  </div>
</section>

{/* ── FAQ Section ── */}
<section className={styles.faq} id="faq">
  <div className={styles.faqInner}>

    <div className={styles.sectionHeader}>
      <span className={styles.sectionBadge}>Got Questions</span>
      <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
      <p className={styles.sectionSub}>
        Everything you need to know about PixelVault and our wallpaper packs.
      </p>
    </div>

    <div className={styles.faqGrid}>
      {faqs.map((faq) => (
        <div
          key={faq.id}
          className={`${styles.faqItem} ${openFaq === faq.id ? styles.faqItemOpen : ""}`}
        >
          <button
            className={styles.faqQuestion}
            onClick={() => toggleFaq(faq.id)}
          >
            <span>{faq.question}</span>
            <ChevronDown
              size={18}
              strokeWidth={2}
              className={`${styles.faqIcon} ${openFaq === faq.id ? styles.faqIconOpen : ""}`}
            />
          </button>
          <div className={`${styles.faqAnswer} ${openFaq === faq.id ? styles.faqAnswerOpen : ""}`}>
            <p>{faq.answer}</p>
          </div>
        </div>
      ))}
    </div>

    {/* Bottom CTA */}
    <div className={styles.faqCta}>
      <p className={styles.faqCtaText}>Still have questions?</p>
      <a href="mailto:support@pixelvault.com" className={styles.faqCtaBtn}>
        Contact Support
      </a>
    </div>

  </div>
</section>
    </main>
  );
}