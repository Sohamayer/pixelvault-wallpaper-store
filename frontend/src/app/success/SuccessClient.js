"use client";
import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle, XCircle, Loader } from "lucide-react";
import styles from "./success.module.css";

function SuccessContent() {
  const searchParams = useSearchParams();
  const session_id = searchParams.get("session_id");
  const [status, setStatus] = useState("verifying");

  useEffect(() => {
    if (!session_id) return;
    fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/payment/verify-payment?session_id=${session_id}`
    )
      .then((res) => res.json())
      .then((data) => setStatus(data.success ? "paid" : "failed"))
      .catch(() => setStatus("failed"));
  }, [session_id]);

  if (status === "verifying") {
    return (
      <div className={styles.box}>
        <div className={styles.iconWrap}>
          <Loader size={48} strokeWidth={1.5} className={styles.iconSpin} />
        </div>
        <h2 className={styles.title}>Verifying Payment...</h2>
        <p className={styles.sub}>Please wait while we confirm your order.</p>
      </div>
    );
  }

  if (status === "paid") {
    return (
      <div className={styles.box}>
        <div className={`${styles.iconWrap} ${styles.iconGreen}`}>
          <CheckCircle size={48} strokeWidth={1.5} />
        </div>
        <h1 className={styles.title}>Payment Successful!</h1>
        <p className={styles.sub}>
          Thank you for your purchase. Your wallpaper pack is ready!
        </p>
        <div className={styles.details}>
          <p>✅ Payment confirmed</p>
          <p>📦 Pack unlocked</p>
          <p>💜 Enjoy your wallpapers!</p>
        </div>
        <a href="/" className={styles.btn}>
          ← Back to Store
        </a>
      </div>
    );
  }

  return (
    <div className={styles.box}>
      <div className={`${styles.iconWrap} ${styles.iconRed}`}>
        <XCircle size={48} strokeWidth={1.5} />
      </div>
      <h1 className={styles.title}>Payment Failed</h1>
      <p className={styles.sub}>
        Something went wrong. No money was deducted. Please try again.
      </p>
      <a href="/" className={styles.btn}>
        ← Try Again
      </a>
    </div>
  );
}

export default function SuccessClient() {
  return (
    <section className={styles.page}>
      <Suspense fallback={<div>Loading...</div>}>
        <SuccessContent />
      </Suspense>
    </section>
  );
}