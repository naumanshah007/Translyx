# Translyx website

The public website for Translyx Limited (www.translyx.co.nz). Next.js 15, React 19, TypeScript and Tailwind CSS, hosted on Vercel.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Where things are

| Path | What it holds |
| --- | --- |
| `app/` | One folder per page |
| `components/site/blocks.tsx` | Shared page blocks: hero, sections, steps, icon grids, closing call to action |
| `components/ui/LiveIcon.tsx` | The animated icon set |
| `components/ui/buttonStyles.ts` | The one button style |
| `components/home/`, `components/privexa/` | The interactive privacy demos |
| `config/` | Navigation, product status, news and site details |
| `tailwind.config.ts` | Colours and type sizes |

## Design rules

- White ground. Solid blue (`brand`) and navy (`ink`) shapes carry the contrast. Green marks "approved".
- Blue and green come from the Translyx logo.
- Headings use `text-display`, `text-hero`, `text-product` or `text-title`. Nothing is smaller than 15px.
- Icons play once when they appear, and again on hover. They stay still when a visitor asks for reduced motion.

## Before changing product wording

Status labels live in `config/portfolio.ts` and `config/privexa.ts`. Change a status only when it has really changed.
CerviGrade is under clinical validation and must never be described as approved, certified or endorsed.
