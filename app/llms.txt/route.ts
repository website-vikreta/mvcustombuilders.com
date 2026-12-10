import { IS_INDEXABLE, SITE_URL } from "@/lib/site";
import { SERVICES } from "@/lib/services";

export function GET() {
  const body = IS_INDEXABLE
    ? `# MV Custom Builders

> Licensed renovation contractor in Belleville, NJ, serving North & Central Jersey since 2022. Interior and exterior renovations for homes and commercial spaces.

## Contact
- Phone: +1 (201) 256-5288
- Address: 31 Bridge St, Belleville, NJ 07109
- Hours: Mon–Sat, 8:00 AM–5:00 PM
- Credentials: NJ DCA license #13VH12948300, SBE certification #SBE202409, OSHA certified, fully insured

## Pages
- [Home](${SITE_URL}/): overview, process, service area, FAQ
- [About](${SITE_URL}/about)
- [Services](${SITE_URL}/services)
- [Portfolio](${SITE_URL}/portfolio)
- [Certifications](${SITE_URL}/certifications)
- [Contact](${SITE_URL}/contact): request a consultation

## Services
${SERVICES.map((s) => `- [${s.title}](${SITE_URL}/services/${s.slug})`).join("\n")}
`
    : "# Not for indexing\n";
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
