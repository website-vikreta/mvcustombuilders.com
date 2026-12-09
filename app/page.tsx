import type { Metadata } from "next";

import HomePage, { FAQ_ITEMS } from "@/components/ui/home-page";
import SiteFooter from "@/components/ui/site-footer";
import SiteHeader from "@/components/ui/site-header";

export const metadata: Metadata = {
  title: "MV Custom Builders | Home & Commercial Renovation, Belleville NJ",
  description:
    "Licensed renovation contractor serving North & Central Jersey since 2022. Kitchens, baths, basements, additions, exteriors, and commercial build-outs.",
  openGraph: {
    title: "MV Custom Builders | Home & Commercial Renovation, Belleville NJ",
    description:
      "Licensed renovation contractor serving North & Central Jersey since 2022.",
  },
};

const LOCAL_BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  name: "MV Custom Builders",
  telephone: "+1-201-256-5288",
  address: {
    "@type": "PostalAddress",
    streetAddress: "31 Bridge St",
    addressLocality: "Belleville",
    addressRegion: "NJ",
    postalCode: "07109",
    addressCountry: "US",
  },
  areaServed: ["North Jersey", "Central Jersey"],
  foundingDate: "2022",
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(LOCAL_BUSINESS_SCHEMA),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(FAQ_SCHEMA),
        }}
      />
      <SiteHeader />
      <main>
        <HomePage />
      </main>
      <SiteFooter />
    </>
  );
}
