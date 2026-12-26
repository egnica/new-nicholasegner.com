import IntroductionVideo from "./IntroductionVideo";
import AssignmentNav from "./AssignmentNav";
import { videoContent } from "./videoContent";
import styles from "./application.module.css";

export const metadata = {
  title: "Nicholas Egner | Gold Standard Herbs",
  description: "Marketing Coordinator application for Gold Standard Herbs.",
  robots: { index: false, follow: false },
};

const relatedWork = [
  {
    "href": "/blog/building-my-own-social-media-hub",
    "image": "https://latestartbucket.s3.us-east-2.amazonaws.com/mobile-phone/hub-hero-1791234815856-c645ebef.webp",
    "title": "Building My Own Social Media Hub",
    "description": "Bringing content planning, scheduling and publishing together in one place.",
    "cta": "Read More"
  },
  {
    "href": "/blog/video-seo-trifecta",
    "image": "https://nciholasegner.s3.us-east-2.amazonaws.com/images/video_seo_thumbnail.png",
    "title": "The Video SEO Trifecta",
    "description": "How video, website content and SEO work together to increase visibility.",
    "cta": "Read More"
  },
  {
    "href": "/projects/youtube-video-production",
    "image": "https://nciholasegner.s3.us-east-2.amazonaws.com/blog/who_his_dad_thumb.webp",
    "title": "From an Idea to 70,000+ YouTube Views",
    "description": "A look at my approach to storytelling, video production and audience growth.",
    "cta": "View Project"
  }
];

export default function GoldStandardHerbsPage() {
  return (
    <main className={styles.page}>

<div className={styles.shell} id="top">
  <header className={styles.mast}>
    <a className={styles.brand} href="#top">Nicholas Egner</a>
    <div className={styles.mastAside}>
      <span className={styles.mastLabel}>Prepared for Gold Standard Herbs</span>
      <a className={styles.homeLogo} href="/" aria-label="Visit Nicholas Egner’s main website">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/gold-standard-herbs/ne-logo-green.svg" alt="NE" width="52" height="32" />
      </a>
    </div>
  </header>
  <section className={styles.hero} aria-labelledby="welcome-heading">
    <div className={styles.heroGrid}>
      <div className={styles.heroText}>
        <p className={styles.eyebrow}>Marketing Coordinator Application</p>
        <h1 id="welcome-heading">Hello, Steve and Heather.</h1>
        <p className={styles.heroIntro}>A little about me, the work I do, and one idea I’d love to explore with Gold Standard Herbs.</p>
        <div className={styles["hero-foot"]}>
          <span>Nicholas Egner · Minneapolis, Minnesota</span>
          <a href="/gold-standard-herbs/email">View my original email →</a>
        </div>
      </div>
      <figure className={styles.heroPhoto}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="https://nciholasegner.s3.us-east-2.amazonaws.com/website_content/dogs-and-me.webp" alt="Nicholas with Marty and Woody" fetchPriority="high" />
      </figure>
    </div>
  </section>
</div>
<AssignmentNav />
<section className={styles.section} id="video" aria-labelledby="video-heading">
  <div className={styles.shell}>
    <div className={styles["section-head"]}>
      <p className={styles.eyebrow}>Assignment 01</p>
      <h2 id="video-heading">Personal Introduction &amp; Marketing Project</h2>
      <p>A video introducing myself, my professional background, and a marketing project I’m proud of, including my role, the goal and the outcome.</p>
    </div>
    <IntroductionVideo />
  </div>
</section>
<section className={styles.section} id="blog" aria-labelledby="blog-heading"><div className={styles.shell}><div className={styles["section-head"]}><p className={styles.eyebrow}>Assignment 02</p>
<h2 id="blog-heading">300-Word Product Blog Post</h2>
<p>A customer-centered article featuring Original Adoptrex, followed by the creative approach and long-term organic search strategy behind it.</p>
</div>
<article className={styles.article}><div className={styles.narrow}><div className={styles.series}><strong>Behind the Bowl</strong><em>Real Dogs, Real Stories</em></div>
<h2>Life After Pancreatitis in Dogs: One Owner’s Story</h2>
<div className={styles["article-meta"]}>Customer spotlight · Original Adoptrex · Sample article</div>
<p>Every dog owner knows the feeling. Something isn’t quite right with our four-legged buddy.</p>
<p>For Robin, that feeling became a frightening reality when her dog suddenly began vomiting, experiencing diarrhea, and showing signs of lethargy.</p>
<p>What she had previously considered a nervous stomach turned out to be something much more serious: pancreatitis.</p>
<h3>Supporting digestive health after pancreatitis</h3>
<p>Following veterinary treatment, Robin began researching ways to support her dog&apos;s digestive health and manage his condition long term.</p>
<p>Through an online community led by Dr. Judy Morgan, she discovered Adoptrex from Gold Standard Herbs.</p>
<p>Adoptrex is an enhanced magnolia and ginger herbal formula described by Gold Standard Herbs as supporting normal gut and pancreatic function in dogs.</p>
<p>Robin incorporated Adoptrex into her dog&apos;s daily routine alongside dietary management, another supplement, and careful monitoring of his condition.</p>
<h3>Managing her dog&apos;s health long term</h3>
<p>Robin shared that her dog had gone more than a year without another pancreatitis flare-up.</p>
<p>She credited his progress to a combination of factors, including Adoptrex, diet, and the attention she paid to his health.</p>
<p>Robin returned to share another update, describing Adoptrex as a “true game changer.”</p>
<h3>Supporting the dogs we love</h3>
<p>Every dog&apos;s health journey is different. Robin&apos;s experience illustrates the dedication that goes into caring for a dog with ongoing digestive health concerns.</p>
<p>At Gold Standard Herbs, Behind the Bowl is an opportunity to share those experiences, celebrate the bond between dogs and their owners, and help pet parents discover resources for supporting their companions.</p>
<div className={styles["article-call"]}><h3>Curious about Adoptrex?</h3>
<p>Explore Original Adoptrex and speak with your veterinarian about whether it may be appropriate for your dog&apos;s individual needs.</p>
</div>
<p className={styles.small}>Concept based on two published reviews by Robin S. Illustrative visuals would feature Marty, not Robin&apos;s dog. Individual experiences vary.</p>
</div>
</article>
<div className={styles["strategy-grid"]}><div><p className={styles.eyebrow}>The thought behind the post</p>
<h3>Start with the customer.</h3>
<p>Rather than rewrite a product description, I wanted to explore how existing customer reviews could become the foundation for a meaningful story. Robin shared two updates about her dog’s experience. Those reviews provided a starting point for this writing sample.</p>
<p>In practice, I’d interview Robin directly, gather photos and obtain her approval before sharing her story.</p>
</div>
<div><p className={styles.eyebrow}>Organic search and long-term value</p>
<h3>Make each story discoverable.</h3>
<p>I would identify relevant long-tail search queries around each customer’s experience, then connect the resulting article to related educational content and the appropriate product page. Over time, the series could become a library of searchable resources.</p>
<div className={styles.search}><strong>Example search topics to validate</strong><span>Life after pancreatitis in dogs</span><span>Dog pancreatitis recovery story</span><span>Gold Standard Herbs Adoptrex reviews</span></div>
</div>
</div>
</div>
</section>
<section className={styles["section"] + " " + styles["social-section"]} id="social-post" aria-labelledby="social-heading"><span id="social" className={styles.legacyAnchor} aria-hidden="true" /><div className={styles.shell}><div className={styles["section-head"]}><p className={styles.eyebrow}>Assignment 03</p>
<h2 id="social-heading">Value-Forward Social Media Post</h2>
<p>A health and wellness post designed to provide value, encourage engagement and start a conversation among dog owners.</p>
</div>
<div className={styles["social-grid"]}>{videoContent.socialVideoUrl ? (
  <video className={styles.socialVideo} src={videoContent.socialVideoUrl} poster={videoContent.socialPosterUrl || undefined} controls playsInline preload="metadata" aria-label="Behind the Bowl social media video" />
) : (
  <div className={styles.vertical} aria-label="Vertical social video placeholder"><div className={styles["vertical-copy"]}><p className={styles.eyebrow}>Behind the Bowl</p>
<h3>What does your dog do to let you know they’re not feeling their best?</h3>
<p>Social video in production</p>
</div>
</div>
)}<div><h3>Nobody knows your dog quite like you do.</h3>
<p>This short vertical video invites dog owners to share what they notice about their dogs, instead of asking them to buy a product.</p>
<div className={styles["caption-box"]}><p className={styles.eyebrow}>Post caption</p>
<p><strong>Nobody knows your dog quite like you do.</strong></p>
<p>The little changes in their everyday behavior can be easy to miss. Paying attention to those changes gives us something to share with our veterinarian.</p>
<p>What does your dog do to let you know they’re not feeling their best? Tell us in the comments.</p>
<p className={styles.small}>Demonstration based on a published customer review, portrayed by Kristen with Marty.</p>
</div>
</div>
</div>
</div>
</section>
<section className={styles["section"] + " " + styles["closing"]} id="approach"><div className={styles.shell}><div className={styles["closing-grid"]}><div><p className={styles.eyebrow}>Beyond the Assignments</p>
<h2>One Interview. Multiple Opportunities.</h2>
<p>I would love to interview a Gold Standard Herbs customer or influencer, meet their dog, and let them tell their story in their own words.</p>
<p>From that conversation, we can create a customer spotlight blog post, a full customer-story video, a feature in the newsletter, and short social media clips. Each piece serves a different purpose while bringing the story together.</p>
</div>
<div className={styles.diagram}><svg role="img" aria-label="One customer interview produces a blog, video, newsletter and social clips, all leading to product education and discovery" fontFamily="-apple-system-body, ui-sans-serif, -apple-system, system-ui, &quot;Segoe UI&quot;, Helvetica, &quot;Apple Color Emoji&quot;, Arial, sans-serif, &quot;Segoe UI Emoji&quot;, &quot;Segoe UI Symbol&quot;" fontWeight="400" fill="currentColor" style={{ color: "#244c3d" }} viewBox="0 0 340 270" width="100%" xmlns="http://www.w3.org/2000/svg"><rect x="85" y="8" width="170" height="50" rx="9" fill="#28785a"/><text x="170" y="29" fontSize="13" fontWeight="bold" fill="white" textAnchor="middle">Customer interview</text><text x="170" y="44" fontSize="10" fill="white" textAnchor="middle">One 20-minute conversation</text><path d="M170 58 V80 H43 V99" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth="1.5"/><path d="M39 94 L43 100 L47 94" fill="none" stroke="currentColor" strokeOpacity=".5"/><path d="M170 58 V80 H128 V99" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth="1.5"/><path d="M124 94 L128 100 L132 94" fill="none" stroke="currentColor" strokeOpacity=".5"/><path d="M170 58 V80 H212 V99" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth="1.5"/><path d="M208 94 L212 100 L216 94" fill="none" stroke="currentColor" strokeOpacity=".5"/><path d="M170 58 V80 H297 V99" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth="1.5"/><path d="M293 94 L297 100 L301 94" fill="none" stroke="currentColor" strokeOpacity=".5"/><rect x="3" y="101" width="80" height="58" rx="7" fill="#28785a" fillOpacity=".09" stroke="#28785a" strokeOpacity=".5"/><text x="43" y="124" fontSize="12" fontWeight="bold" textAnchor="middle" fill="currentColor">Blog</text><text x="43" y="140" fontSize="9.5" textAnchor="middle" fill="currentColor">300 words</text><path d="M43 159 V182 H170 V200" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth="1.5"/><rect x="88" y="101" width="80" height="58" rx="7" fill="#28785a" fillOpacity=".09" stroke="#28785a" strokeOpacity=".5"/><text x="128" y="124" fontSize="12" fontWeight="bold" textAnchor="middle" fill="currentColor">Video</text><text x="128" y="140" fontSize="9.5" textAnchor="middle" fill="currentColor">Customer story</text><path d="M128 159 V182 H170 V200" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth="1.5"/><rect x="172" y="101" width="80" height="58" rx="7" fill="#28785a" fillOpacity=".09" stroke="#28785a" strokeOpacity=".5"/><text x="212" y="124" fontSize="12" fontWeight="bold" textAnchor="middle" fill="currentColor">Email</text><text x="212" y="140" fontSize="9.5" textAnchor="middle" fill="currentColor">Newsletter</text><path d="M212 159 V182 H170 V200" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth="1.5"/><rect x="257" y="101" width="80" height="58" rx="7" fill="#28785a" fillOpacity=".09" stroke="#28785a" strokeOpacity=".5"/><text x="297" y="124" fontSize="12" fontWeight="bold" textAnchor="middle" fill="currentColor">Social</text><text x="297" y="140" fontSize="9.5" textAnchor="middle" fill="currentColor">Short clips</text><path d="M297 159 V182 H170 V200" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth="1.5"/><rect x="78" y="200" width="184" height="54" rx="8" fill="#28785a" fillOpacity=".13" stroke="#28785a"/><text x="170" y="222" fontSize="13" fontWeight="bold" textAnchor="middle" fill="currentColor">Adoptrex product page</text><text x="170" y="239" fontSize="10" textAnchor="middle" fill="currentColor">Product education and discovery</text></svg></div>
</div>
<p className={styles["closing-message"]}>This is just one idea I’d love to explore with you. I’m excited to learn more about your customers, your goals, and the direction you and your coach have in mind.</p>
</div>
</section>
<section className={styles.contactSection} aria-labelledby="contact-heading">
  <div className={styles.narrow}>
    <h2 id="contact-heading">I’d love to keep the conversation going.</h2>
    <p>Thank you, Steve and Heather, for taking the time to get to know me.</p>
    <p className={styles.signature}>Nicholas Egner</p>
    <a className={styles.contactButton} href="mailto:nick@nicholasegner.com">Contact Me</a>
    <a className={styles.contactEmail} href="mailto:nick@nicholasegner.com">nick@nicholasegner.com</a>
  </div>
</section>
<section className={styles.relatedSection} aria-labelledby="related-heading">
  <div className={styles.shell}>
    <div className={styles["section-head"]}>
      <h2 id="related-heading">More of My Work</h2>
      <p>A few things I’ve been working on.</p>
    </div>
    <div className={styles.relatedGrid}>
      {relatedWork.map((item) => (
        <article className={styles.relatedArticle} key={item.href}>
          <a className={styles.relatedImage} href={item.href}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.image} alt={item.title} loading="lazy" />
          </a>
          <h3><a href={item.href}>{item.title}</a></h3>
          <p>{item.description}</p>
          <a className={styles.relatedLink} href={item.href}>{item.cta} →</a>
        </article>
      ))}
    </div>
  </div>
</section>
<div className={styles.shell}>
  <footer className={styles.footer}>
    <span>Nicholas Egner · Minneapolis, Minnesota</span>
    <a href="#top">Back to top ↑</a>
  </footer>
</div>
    </main>
  );
}
