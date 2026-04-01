# Shell Construction Inc - Website + Job Tracker

## Project Overview
Build a professional construction company website with a job tracking system for Shell Construction Inc, a 25-year-old construction company in Newnan, GA.

## Company Info
- **Name:** Shell Construction Inc
- **Owner:** Simon Shell
- **Address:** 177 N Alexander Creek Rd, Newnan, GA 30263
- **Phone:** (404) 328-5239
- **Email:** shellco177@gmail.com
- **Est:** 2001 (25 years in business)
- **Services:** Renovations, New Construction, Commercial Building
- **Education:** University of West GA / West GA Tech

## Tech Stack
- Next.js 15 (App Router)
- Tailwind CSS v4
- TypeScript
- JSON file-based storage for now (no database needed for demo)

## Design Requirements
- **RUGGED CONSTRUCTION LOOK** — not clean/minimal. Think:
  - Dark, earthy color palette (charcoal, rust/amber, concrete gray, safety yellow accents)
  - Bold, heavy fonts (use Google Fonts — something industrial like Oswald or Bebas Neue for headings)
  - Textured backgrounds (concrete, steel, wood grain feel via CSS)
  - Construction imagery placeholders (hardhat icons, tools, steel beams)
  - Strong geometric shapes, thick borders
  - Think "boots on the ground" not "Silicon Valley startup"

## Pages Needed

### Public Pages
1. **Home** — Hero with company tagline, 25 years of experience badge, services overview, CTA to contact
2. **About** — Company story, Simon Shell bio, years in business, values
3. **Services** — Renovations, New Construction, Commercial with descriptions
4. **Contact** — Contact form (name, email, phone, message), company info, embedded map placeholder
5. **Job Tracker (Public)** — Customers can look up their job by a tracking code and see progress/status/updates

### Admin Pages (protected with simple password)
6. **Admin Dashboard** — Overview of all jobs, stats
7. **Job Management** — Create/edit/delete jobs with:
   - Job name/title
   - Customer name & contact info
   - Tracking code (auto-generated)
   - Status (Quoted, Scheduled, In Progress, On Hold, Completed)
   - Start date, estimated completion
   - Progress percentage (0-100)
   - Photo upload support (store in public folder)
   - Timeline/updates log (date + note entries)
8. **Admin Login** — Simple password-based auth (env var or hardcoded "shell2025" for demo)

## Job Tracking Features
- Each job gets a unique tracking code (e.g., "SHELL-2025-001")
- Customers enter their code on the public tracking page
- They see: job status, progress bar, timeline of updates, any photos
- Admin can add updates with timestamps that customers see
- Status badges with construction-themed colors

## File Structure
Store jobs in `data/jobs.json` with this shape:
```json
{
  "jobs": [
    {
      "id": "uuid",
      "trackingCode": "SHELL-2025-001",
      "title": "Kitchen Renovation",
      "customer": { "name": "John Doe", "email": "john@example.com", "phone": "555-0123" },
      "status": "in-progress",
      "progress": 65,
      "startDate": "2025-01-15",
      "estimatedCompletion": "2025-03-01",
      "description": "Full kitchen remodel including cabinets, countertops, and flooring",
      "updates": [
        { "date": "2025-01-15", "note": "Demo completed, starting framing" },
        { "date": "2025-02-01", "note": "Cabinets installed, waiting on countertops" }
      ],
      "photos": [],
      "createdAt": "2025-01-10"
    }
  ]
}
```

## Sample Data
Pre-populate with 3-4 sample jobs to make the demo look real:
1. Kitchen renovation (65% complete, in-progress)
2. Commercial office buildout (30% complete, in-progress)
3. Bathroom remodel (100% complete, completed)
4. New garage construction (0% complete, scheduled)

## Deployment
- Push to GitHub repo: 0xdeadd/shell-construction
- Deploy to Vercel
- Make sure it builds cleanly

## Key Notes
- This is a DEMO/SAMPLE site to show the client
- Keep it self-contained — no external DB dependencies
- Make it look IMPRESSIVE — this needs to sell the client on getting a real website
- The rugged aesthetic is critical — construction workers should look at this and think "that's MY kind of site"
- Use lucide-react for icons (hardhats, wrenches, etc.)
- Responsive/mobile-first
