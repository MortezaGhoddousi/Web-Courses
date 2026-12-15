import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
    return (
        <main className={styles.container}>
            <div className={styles.glow} />

            <div className={styles.content}>
                <div className={styles.symbol}>✧</div>

                <p className={styles.label}>SECRET SOCIETY</p>

                <h1 className={styles.error}>404</h1>

                <div className={styles.divider}>
                    <span />
                    <span>✦</span>
                    <span />
                </div>

                <h2 className={styles.title}>
                    You've Entered
                    <br />
                    The Unknown
                </h2>

                <p className={styles.description}>
                    This page doesn't exist, or perhaps it was never meant to be
                    discovered. Return to the society and continue your journey.
                </p>

                <Link href="/" className={styles.button}>
                    <span>RETURN TO THE SOCIETY</span>
                    <span>→</span>
                </Link>

                <p className={styles.footer}>
                    SOME SECRETS ARE BETTER LEFT UNFOUND
                </p>
            </div>
        </main>
    );
}
