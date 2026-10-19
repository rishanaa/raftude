# Raftude search setup

Canonical production origin: https://raftude.vercel.app

The project includes unique titles/descriptions, per-page canonicals, Open Graph and Twitter metadata, a public sitemap and robots file, the original Home carousel headings, business/location copy on /bag-manufacturing-kerala, and LocalBusiness/WebSite JSON-LD. Business data comes from the supplied brochure, terms and Maps listing. No unverified opening hours, invented product ratings, or self-serving review rich-result markup is included.

After redeploying this project to Vercel:

1. Verify https://raftude.vercel.app in Google Search Console using an owner account. URL-prefix verification can use Google's HTML verification file under public/ or its meta verification value; no verification token has been supplied yet.
2. Submit https://raftude.vercel.app/sitemap.xml.
3. Inspect Home, Services, About and Contact in Search Console and request indexing where appropriate.
4. Validate Home in Google's Rich Results Test and check indexing/queries in Search Console.
5. Set the Google Business Profile website to https://raftude.vercel.app and keep the business details consistent.

These code changes require redeployment before Google can see them. Search Console setup and Google Business Profile edits require access to their owner accounts and have not been performed. Rankings and rich-result appearance are not guaranteed.

If the production domain changes, update lib/seo.ts and redirect the old domain to the new canonical site. Deploy preview copies with noindex using the hosting provider's preview settings.

The manufacturing introduction is on /bag-manufacturing-kerala and is excluded from header/footer menus. It remains publicly accessible and included in the sitemap. It is not hidden text on Home.
