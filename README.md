# OH26 Ambassador Page - IT Dev Recruitment

Live Preview: https://oh-26-it-dev-recruitment.vercel.app/

## Tech Stack
- Next.js
- Tailwind CSS
- TypeScript
- Bun (Package Manager)

## How to Run Locally
1. Clone this repository
2. Install dependencies using Bun:
   `bun install`
3. Run the development server:
   `bun dev`
4. Open [http://localhost:3000](http://localhost:3000) with your browser.

## some notes & workarounds

i had to make a few tweaks while building this since some things were either not in the design system (DS) or behaving a bit weirdly:

- **hero section date position**: the "pendaftaran dibuka pada 22 agustus 2029" text placement was kinda arbitrary in the design. i decided to anchor it right on top of the buttons instead.
- **counter component**: the counter from the DS didn't have the ":" between the circles. i didn't want to overcomplicate it, so i just used the one provided in the DS.
- **counter rings**: i added the rings around the counter circles by editing the `Countdown` component to accept a custom `ringImage` prop.
- **projector cards**: the stat cards on the projector (in the about section) weren't in the DS. i ended up exporting them as SVGs and putting them onto the projector. used CSS grid to make them fit perfectly side-by-side.
- **sparkle & fog effect**: the effects in the about section doesn't look like how it looks in figma after putting it in the webpage (barely visible tbh), but i still put them where they are supposed to.
- **footer demo issue**: i commented out the entire footer demo file because it was throwing a weird error during the run checks.
- **commit names**: i accidentally didn't commit with the right name for a few commits. "Level 2: Implement About Ambassador Section" -> "Level 2: Implement About Section", "Level 3: Implement About Ambassador Section" -> "Level 3: Implement Archive Section".
