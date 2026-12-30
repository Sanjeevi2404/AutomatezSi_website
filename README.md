# AutomatezSI CRM — Animated Marketing Website (Electric Violet & Midnight Obsidian Theme)

A production-ready Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion marketing website for **AutomatezSI CRM**, focused exclusively on its three unified capabilities:

1. **WhatsApp CRM** (WhatsApp only, multi-number account isolation)
2. **Workflow Automation**
3. **AI Agents**

## Local Setup

1. Extract `AutomatezSI-crm-website.zip` and open the folder in your terminal:
   ```bash
   cd AutomatezSI-crm-website
   ```
2. Install dependencies (Node.js 18.17+ recommended):
   ```bash
   npm install
   ```
3. Configure optional environment variables:
   ```bash
   cp .env.example .env.local
   ```
   - Set `NEXT_PUBLIC_DEMO_API_ENDPOINT` to your secure backend POST endpoint when ready to receive Demo Booking enquiries.
   - If left blank, the form validates inputs cleanly and transparently lets visitors copy their enquiry summary without simulating a fake backend submission.
4. Run the local development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.
5. Build for production:
   ```bash
   npm run build
   npm start
   ```

## Project Structure

- `src/app/layout.tsx` — Google Fonts (`Space Grotesk`, `Inter`), SEO metadata, Open Graph tags, JSON-LD structured data.
- `src/app/globals.css` — Electric Violet (`#7A39EB` / `#8B5CF6`), Orchid Glow (`#C084FC` / `#EE6FFA`), and Midnight Obsidian (`#07040F`–`#181330`) with vertical fluted glass columns gradient system, glassmorphism, border-beam animations, reduced-motion support.
- `src/app/robots.ts` & `src/app/sitemap.ts` — Next.js App Router SEO routes.
- `src/data/demoData.ts` — Fictional demonstration data for multi-number WhatsApp accounts, workflows, AI scripted conversation, industries, and FAQs.
- `src/components/` — Modular interactive sections (`HeroSection`, `PlatformSection`, `WhatsAppSection`, `WorkflowSection`, `AIAgentsSection`, `StorytellingSection`, `PlaygroundSection`, `BenefitsAndIndustries`, `AboutAndFAQ`, `ContactAndFooter`, `Navbar`, `EffectsAndUI`).
