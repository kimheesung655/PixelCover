import { PixelCoverApp } from "../components/PixelCoverApp";

export default function Home() {
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "PixelCover",
    url: "https://pixelcover-3ei.pages.dev/",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
      <PixelCoverApp />
    </>
  );
}
