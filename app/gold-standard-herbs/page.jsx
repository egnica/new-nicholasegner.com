import IntroductionVideo from "./IntroductionVideo";
import styles from "./application.module.css";

export const metadata = {
  title: "Nicholas Egner | Gold Standard Herbs",
  description: "Marketing Coordinator application for Gold Standard Herbs.",
  robots: { index: false, follow: false },
};

export default function GoldStandardHerbsPage() {
  return (
    <main className={styles.page}>
      <header>
        <p>Marketing Coordinator application</p>
        <h1>Nicholas Egner <span>for Gold Standard Herbs</span></h1>
        <p>Watch my introduction or jump to either writing sample below.</p>
        <nav className={styles.links} aria-label="Application materials">
          <a href="#video">Introduction video</a>
          <a href="#blog">Product article</a>
          <a href="#social">Social post</a>
        </nav>
      </header>
      <section id="video">
        <h2>Introduction video</h2>
        <IntroductionVideo />
        <a href="/gold-standard-herbs/email" target="_blank" rel="noopener noreferrer">
          Read my December 14 application email
        </a>
      </section>
      <section id="blog">
        <h2>Product article</h2>
        <p>Writing sample in progress.</p>
      </section>
      <section id="social">
        <h2>Social post</h2>
        <p>Writing sample in progress.</p>
      </section>
    </main>
  );
}
