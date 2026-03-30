import styles from "./cancel.module.css";
import { XCircle } from "lucide-react";

export const metadata = {
  title: "Payment Cancelled",
  description: "Your payment was cancelled",
};

export default function CancelPage() {
  return (
    <section className={styles.page}>
      <div className={styles.box}>
        <div className={styles.iconWrap}>
          <XCircle size={48} strokeWidth={1.5} />
        </div>
        <h1 className={styles.title}>Payment Cancelled</h1>
        <p className={styles.sub}>
          No money was deducted. You can go back and try again anytime.
        </p>
        <a href="/" className={styles.btn}>
          ← Back to Store
        </a>
      </div>
    </section>
  );
}