# Raftude implementation

Active project: C:\Users\pc\raftude

Run `npm run dev` and visit http://localhost:3000.

- Home implements the supplied desktop and mobile PDF references with locally extracted artwork.
- The shared header and footer follow Home and appear on all four routes.
- About implements the supplied HTML reference.
- Services implements the desktop and mobile PDFs, using desktop copy and statistics on both layouts. Contact still awaits its design export.
- Enquiry, category and service links open WhatsApp for +91 8848645002 with relevant enquiry text. No message is sent automatically.
- Category cards open on click or keyboard activation. Escape dismisses a focused detail panel.
- All three hero panels use the supplied designs. Slide 2 opens Top Categories; slides 1 and 3 open a WhatsApp enquiry.
- Terms & Conditions opens a WhatsApp request for order terms; no legal policy was supplied.
- Original starter files are retained in starter-backup.
- public/images/home/asset-manifest.json records the extracted PDF artwork regions.


- Services includes three attributed Google review excerpts and the 4.9/128-review snapshot checked on 18 October 2026; these are static, not an automatically updating feed.
- Download Brochure uses Google Drive file 1MinNwF32MJA-glzsDJJOwy028Kl8Sz7J. Replace it through Manage versions in Drive to update the brochure without redeploying.
- The hero cycles every four seconds. Service panels reveal on hover or tap with prefilled WhatsApp enquiry links.
