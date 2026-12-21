import { useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Apple, Smartphone } from "lucide-react";
import { MarketingShell } from "@/components/marketing/shell";
import { ANDROID_APP_URL, IOS_APP_URL, deviceAppUrl } from "@/lib/app-download";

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

function DownloadPage() {
  useEffect(() => {
    const url = deviceAppUrl(navigator.userAgent, navigator.platform, navigator.maxTouchPoints);
    if (url) window.location.replace(url);
  }, []);
  return <MarketingShell active="/personal">
    <section className="mkt-pagehero">
      <div className="mkt-container mx-auto max-w-3xl text-center">
        <span className="mkt-kicker">Personal banking · Mobile only</span>
        <h1>Your wallet belongs <span className="mkt-grad-text">in your pocket.</span></h1>
        <p>Personal sign-up and sign-in are available only in the Slikcash mobile app. On iPhone or Android, we’ll take you to the right app store. Otherwise, choose your phone below.</p>
        <div className="mkt-hero-actions justify-center">
          <a href={IOS_APP_URL} className="mkt-btn-primary"><Apple className="h-5 w-5" /> Download on the App Store</a>
          <a href={ANDROID_APP_URL} className="mkt-btn-ghost"><Smartphone className="h-5 w-5" /> Get it on Google Play</a>
        </div>
        <p className="mt-6 text-sm">Looking for business banking? <Link to="/auth" className="font-bold underline">Business web sign-in</Link></p>
      </div>
    </section>
  </MarketingShell>;
}
