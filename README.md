# SOLANA ATTACK SIMULATOR

An interactive, production-ready Web3 educational SaaS platform for learning Anchor smart contract security through visual demonstrations and practical challenges.

## Features

- **Interactive Attack Simulations** - Watch real-time simulations of Solana smart contract exploits
- **Security Challenge Mode** - Test knowledge with Anchor-specific vulnerability quizzes
- **Real-Time Risk Dashboard** - Track security awareness metrics and learning progress
- **Comprehensive Learning Center** - Master Anchor framework security patterns
- **Security Checklist** - Pre-deployment security validation checklist
- **Learning Report** - Personalized progress analytics and recommendations

## Technology Stack

- **Framework**: Next.js 16+ (App Router)
- **UI Library**: React with TypeScript
- **Styling**: Tailwind CSS with custom cybersecurity theme
- **State Management**: React hooks (SWR for data sync across components)
- **Icons**: Lucide React
- **Components**: shadcn/ui

## Project Structure

```
/app
  /layout.tsx              # Root layout with metadata
  /page.tsx                # Home page
  /simulator/page.tsx      # Attack Simulator
  /challenge/page.tsx      # Challenge Mode
  /dashboard/page.tsx      # Security Dashboard
  /learn/page.tsx          # Learning Center
  /checklist/page.tsx      # Security Checklist
  /report/page.tsx         # Learning Report
  /globals.css             # Global styles & design tokens

/components
  /layout/
    main-layout.tsx        # Persistent navigation sidebar
  /simulator/
    security-scan-loader.tsx    # Loading animation
    simulation-panel.tsx        # Vulnerability flow display
    flow-comparison-panel.tsx   # Secure vs vulnerable comparison
    code-comparison-tabs.tsx    # Anchor code examples
  /security-glossary-tooltip.tsx # Reusable term tooltips

/components/ui/            # shadcn/ui components (pre-installed)
```

## Design System

### Color Palette
- **Background**: #0b0f19 (Dark navy)
- **Primary**: #00ff88 (Neon green)
- **Secondary**: #ff9f1c (Orange)
- **Accent**: #ff3b3b (Red)
- **Borders**: Subtle glow effects at 30% opacity

### Typography
- **Heading Font**: Inter
- **Body Font**: Inter
- **Code Font**: JetBrains Mono
- **Sizes**: Scale from 12px to 60px

### Key Classes
- `.neon-text` - Green text styling
- `.glow-green/red/orange` - Border glow effects
- `.smooth-transition` - Transition utilities
- `.hover-glow` - Interactive hover effects
- `.terminal-text` - Monospace code styling

## Content Overview

### Home Page
Hero section with feature highlights and CTA buttons directing to simulator and challenge modes.

### Attack Simulator (6 Vulnerabilities)
1. **Missing Signer Validation** - #[account(signer)] enforcement
2. **UncheckedAccount Usage** - Account validation risks
3. **Unsafe CPI Invocation** - Program ID validation
4. **PDA Seed Mismatch** - Deterministic address hijacking
5. **Missing Owner Validation** - Account ownership checks
6. **Missing Constraint Checks** - Anchor constraint patterns

Each vulnerability includes:
- Live simulation with animated flow diagrams
- Side-by-side secure vs vulnerable code comparison
- Real Anchor Rust examples
- Visual attack prevention demonstration

### Challenge Mode
6 interactive quizzes testing knowledge on:
- Signer validation patterns
- Owner validation importance
- PDA seed derivation
- CPI safety measures
- Constraint system usage
- Security best practices

Features:
- Multiple choice questions with Anchor code snippets
- Immediate feedback with explanations
- Score tracking
- Progressive difficulty

### Security Dashboard
Analytics display showing:
- Vulnerabilities covered (6/6)
- Simulations completed
- Challenges passed
- Security score percentage
- Maturity level progression (Beginner → Intermediate → Advanced)
- Achievement system with badges
- Learning recommendations

### Learn Center
Educational content covering:
- Solana account model visualization
- Signer, PDA, CPI, Owner concepts
- Real-world vulnerability patterns
- Essential Anchor concepts
- Interactive glossary tooltips

### Security Checklist
Comprehensive pre-deployment checklist organized by category:
- Account Validation (4 items)
- Program Derived Addresses (4 items)
- Cross-Program Invocation (4 items)
- Anchor Best Practices (4 items)
- Data Integrity (4 items)
- Testing & Deployment (4 items)

Features:
- Checkmark progress tracking
- Priority badges (Critical/High/Medium)
- Download as text file
- Reset functionality

### Learning Report
Analytics and insights including:
- Simulations/Challenges completed
- Security score percentage
- Strongest/weakest concepts
- Mastery analysis with progress bars
- Personalized learning path
- Recommended next steps
- Learning journey timeline

## Running Locally

### Prerequisites
- Node.js 18+
- pnpm (or npm/yarn)

### Installation

1. Clone or download the project:
```bash
git clone <repository-url>
cd solana-attack-simulator
```

2. Install dependencies:
```bash
pnpm install
```

3. Run the development server:
```bash
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

The application will hot-reload as you make changes.

## Deployment to Vercel

### Method 1: Using Vercel CLI
```bash
pnpm install -g vercel
vercel
```

### Method 2: GitHub Integration
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Select your GitHub repository
5. Click "Deploy"

Vercel will automatically detect Next.js and deploy with zero configuration.

### Environment Setup
This project requires no environment variables as it's a fully client-side educational platform with no backend or database.

## Building for Production

```bash
pnpm build
pnpm start
```

The production build optimizes all pages and components for maximum performance.

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Android)

## Architecture Decisions

### No Backend/Database
This is an intentional design choice. The application is a pure educational platform with no data persistence required. All state is managed client-side using React hooks.

### Modular Components
Each page is self-contained with no shared state to prevent duplication and ensure clean separation of concerns. Components are reusable across multiple pages where beneficial.

### Solana Anchor-Specific
All code examples, vulnerabilities, and educational content are specifically tailored to Solana's Anchor framework. No generic web2 security concepts are included.

### Professional SaaS Tone
The design, language, and interactions follow cybersecurity SaaS standards while remaining educational and welcoming to learners.

## Customization

### Adding New Vulnerabilities
Edit the vulnerabilities array in `/app/simulator/page.tsx` and add corresponding code examples in `/components/simulator/code-comparison-tabs.tsx`.

### Updating Colors
Modify the CSS variables in `/app/globals.css` under the `:root` selector. Update both light and dark mode values.

### Adding New Challenges
Add questions to the challenges array in `/app/challenge/page.tsx` following the existing structure.

## Performance Optimization

- Static components where possible
- Code splitting via Next.js dynamic imports
- Image optimization with Next.js Image component
- Tailwind CSS purging for minimal bundle size
- React hooks for efficient state management

## Accessibility

- Semantic HTML elements
- ARIA attributes for interactive components
- Color contrast ratios meeting WCAG AA standards
- Keyboard navigation support
- Screen reader friendly with sr-only text where needed

## Future Enhancement Ideas

- User authentication and progress persistence
- Real-time multiplayer challenge mode
- Video tutorials for each vulnerability
- Integration with Solana devnet testing
- Certificate generation upon completion
- Community forum for discussions
- Advanced analytics and insights

## License

[Add your license here]

## Support

For issues or questions:
1. Check existing documentation in the Learning Center
2. Review the Security Glossary for term definitions
3. Try the Challenge Mode to reinforce concepts
4. Consult the Security Checklist for practical guidance

---

**Last Updated**: 2026-02-16
**Version**: 1.0.0
**Status**: Production Ready
