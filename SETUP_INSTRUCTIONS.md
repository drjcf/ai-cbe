# AI Program Assessment Platforms - Setup Instructions

## Project Structure Created

```
ai-assessment-platform/
├── app/
│   ├── page.tsx                    # Home page with links to both platforms
│   ├── trust-assessment/
│   │   └── page.tsx               # Trust Mechanism Assessment Platform
│   ├── quality-improvement/
│   │   └── page.tsx               # Quality Improvement Platform
│   └── layout.tsx
├── components/
│   ├── ui/                        # Reusable UI components
│   │   ├── card.tsx
│   │   ├── alert.tsx
│   │   └── tabs.tsx
│   └── platforms/                 # Platform-specific components (add here)
├── lib/
│   └── utils.ts                   # Utility functions
├── public/
│   └── exports/                   # For exported reports
└── package.json
```

## Next Steps

### 1. Add Platform Components

Copy the platform component code into the respective page files:

**For Trust Assessment:**
- Open `app/trust-assessment/page.tsx`
- Replace the placeholder with your TrustAssessmentPlatform component

**For Quality Improvement:**
- Open `app/quality-improvement/page.tsx`
- Replace the placeholder with your QualityImprovementPlatform component

### 2. Run Development Server

```bash
npm run dev
```

Visit http://localhost:3000 to see your application.

### 3. Build for Production

```bash
npm run build
npm start
```

## Deployment Options

### Option 1: Vercel (Recommended - Free)
```bash
npm install -g vercel
vercel
```

### Option 2: Netlify
1. Push to GitHub
2. Connect repository to Netlify
3. Deploy automatically

### Option 3: Docker
```bash
# Create Dockerfile
docker build -t ai-assessment-platform .
docker run -p 3000:3000 ai-assessment-platform
```

## Features Included

✅ Next.js 14 with App Router
✅ TypeScript for type safety
✅ Tailwind CSS for styling
✅ Recharts for data visualization
✅ Lucide React for icons
✅ Shadcn/ui components
✅ Responsive design
✅ Export functionality

## Environment Variables (if needed)

Create `.env.local` for any API keys or configuration:

```env
NEXT_PUBLIC_API_URL=your_api_url_here
```

## Troubleshooting

### Port already in use
```bash
# Kill process on port 3000
npx kill-port 3000
```

### Dependencies issues
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build errors
```bash
npm run build
# Check error messages and fix TypeScript/ESLint issues
```

## Adding New Features

### Add a new page
```bash
mkdir -p app/new-feature
touch app/new-feature/page.tsx
```

### Add a new component
```bash
touch components/ui/new-component.tsx
```

## Support

For issues or questions:
- Check Next.js documentation: https://nextjs.org/docs
- Recharts documentation: https://recharts.org/
- Tailwind CSS: https://tailwindcss.com/docs

