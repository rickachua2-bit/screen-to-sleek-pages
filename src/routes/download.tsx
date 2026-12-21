import { useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Apple, ArrowRight, ArrowUpRight, Check, Globe2, ReceiptText, ShieldCheck, Smartphone, Wallet } from "lucide-react";
import { APP_SIGNIN, MarketingShell } from "@/components/marketing/shell";
import { Faq, SectionHead, StepsRow } from "@/components/marketing/widgets";
import { ANDROID_APP_URL, IOS_APP_URL, deviceAppUrl } from "@/lib/app-download";
import personalImg from "@/assets/marketing/mkt-personal.png";
import remittanceImg from "@/assets/marketing/mkt-remittance.png";
import billsImg from "@/assets/marketing/mkt-bills.png";
import securityImg from "@/assets/marketing/mkt-security.png";

export const Route = createFileRoute("/download")({
  head: () => ({ meta: [
    { title: "Download the Slikcash app" },
    { name: "description", content: "Sign up and sign in to your personal Slikcash account on iPhone or Android. Download the official mobile app." },
    { property: "og:title", content: "Download the Slikcash app" },
    { property: "og:description", content: "Personal banking is available exclusively in the Slikcash mobile app." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: DownloadPage,
});

function StoreButtons() {
  return <div className="mkt-app-store-actions">
    <a href={IOS_APP_URL} className="mkt-btn-ghost mkt-app-store" aria-label="Download Slikcash for iPhone from the App Store">
      <Apple className="h-7 w-7" /><span><small>Download on the</small><strong>App Store</strong></span><ArrowUpRight className="h-4 w-4" />
    </a>
    <a href={ANDROID_APP_URL} className="mkt-btn-ghost mkt-app-store" aria-label="Download Slikcash for Android from Google Play">
      <Smartphone className="h-7 w-7" /><span><small>Get it on</small><strong>Google Play</strong></span><ArrowUpRight className="h-4 w-4" />
    </a>
  </div>;
}

function DownloadPage() {
  useEffect(() => {
    const url = deviceAppUrl(navigator.userAgent, navigator.platform, navigator.maxTouchPoints);
    if (url) window.location.replace(url);
  }, []);
  return <MarketingShell active="/personal">
    <section className="mkt-download-hero" aria-labelledby="download-title">
      <div className="mkt-container">
        <div className="mkt-download-banner">
          <div className="mkt-download-copy">
            <span className="mkt-kicker"><Smartphone className="h-4 w-4" /> Your everyday money companion</span>
            <h1 id="download-title">Big possibilities.<br /><span className="mkt-grad-text">Pocket-sized.</span></h1>
            <p>At home. On the move. Across borders. Take Slikcash with you and make your next money move from your phone.</p>
            <StoreButtons />
            <span className="mkt-app-download-note">Official Slikcash app · Available for iPhone & Android</span>
            <ul className="mkt-download-checks"><li><Check className="h-4 w-4" /> Sign up in the app</li><li><Check className="h-4 w-4" /> Already a member? Sign in there too</li></ul>
          </div>
          <div className="mkt-download-visual">
            <span className="mkt-download-orbit" aria-hidden="true" />
            <img src={personalImg} alt="A mobile wallet surrounded by green and blue coins and savings illustrations" width={1024} height={1024} fetchPriority="high" />
            <span className="mkt-download-float"><Wallet className="h-5 w-5" /><span>Your wallet.<strong>Always with you.</strong></span></span>
          </div>
        </div>
        <div className="mkt-download-platforms"><span><Apple className="h-5 w-5" /> Made for iPhone</span><span><Smartphone className="h-5 w-5" /> Ready for Android</span><span><ShieldCheck className="h-5 w-5" /> Download from official stores</span></div>
      </div>
    </section>

    <section className="mkt-section">
      <div className="mkt-container">
        <SectionHead kicker="One app. More possibilities." title="Less switching. More living." sub="Keep your everyday money essentials together, wherever life takes you. Available services depend on your country and account verification." />
        <div className="mkt-download-features">
          {[{ icon: Wallet, title: "Your money, together", text: "Explore your wallet, view your activity and keep track of your money in one place.", image: personalImg, alt: "Mobile wallet and savings illustration" }, { icon: Globe2, title: "Beyond borders", text: "Explore supported international transfers and currency options in the app.", image: remittanceImg, alt: "Globe with international money-transfer routes" }, { icon: ReceiptText, title: "Everyday payments", text: "Discover airtime, data and bill payments without jumping between apps.", image: billsImg, alt: "Phone, electricity and television bill-payment illustration" }].map(({ icon: Icon, title, text, image, alt }) => <article key={title} className="mkt-card mkt-download-feature mkt-reveal">
            <img src={image} alt={alt} width={1024} height={1024} loading="lazy" />
            <span className="mkt-feature-icon"><Icon className="h-5 w-5" /></span><h3>{title}</h3><p>{text}</p>
          </article>)}
        </div>
      </div>
    </section>

    <section className="mkt-section">
      <div className="mkt-container">
        <SectionHead kicker="From download to everyday" title="Your next chapter starts here." />
        <StepsRow steps={[
          { title: "Choose your store", text: "Download the official Slikcash app from the App Store for iPhone or Google Play for Android." },
          { title: "Make yourself at home", text: "Open the app to create your personal account, or sign in if you already have one." },
          { title: "Get ready to move", text: "Follow the verification steps in the app, then explore the services available to your account." },
        ]} />
      </div>
    </section>

    <section className="mkt-section">
      <div className="mkt-container">
        <div className="mkt-download-care mkt-reveal">
          <div><span className="mkt-kicker"><ShieldCheck className="h-4 w-4" /> A smarter start</span><h2>Your money deserves<br />a little extra care.</h2><p>Use only the official store links on this page. Keep your sign-in details and verification codes private, and complete account verification inside the app.</p><Link to="/security" className="mkt-btn-ghost">Explore our security approach <ArrowRight className="h-4 w-4" /></Link></div>
          <img src={securityImg} alt="Shield and lock representing account security" width={1024} height={1024} loading="lazy" />
        </div>
      </div>
    </section>

    <section className="mkt-section">
      <div className="mkt-container mkt-download-faq">
        <div><SectionHead kicker="Good to know" title="A few answers before you go." /><Link to="/contact" className="mkt-btn-ghost">Need a hand? Contact us <ArrowRight className="h-4 w-4" /></Link></div>
        <Faq items={[
          { q: "Where can I download the Slikcash app?", a: "Use the App Store button for iPhone or the Google Play button for Android. On a supported phone, this page takes you directly to the appropriate official store." },
          { q: "Can I sign up or sign in on the website?", a: "Personal accounts are mobile-only. Download the app to create your account or sign in. Business customers can continue to use the business website." },
          { q: "Do I need to verify my account?", a: "Follow the verification instructions shown in the app. The services available to you depend on your location and account verification." },
          { q: "I already have a Slikcash account. What next?", a: "Install the official app, open it and choose sign in. Use your existing account details and follow any verification prompts." },
        ]} />
      </div>
    </section>

    <section className="mkt-section">
      <div className="mkt-container">
        <div className="mkt-download-final mkt-reveal"><span className="mkt-kicker">Take your next step</span><h2>Your world moves.<br /><span className="mkt-grad-text">Your money should too.</span></h2><p>Download Slikcash and keep your personal wallet close.</p><StoreButtons /><div className="mkt-download-business">Here for your business? <a href={APP_SIGNIN}>Business web sign-in <ArrowUpRight className="h-4 w-4" /></a></div></div>
      </div>
    </section>
  </MarketingShell>;
}
