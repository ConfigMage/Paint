# Paint Calculator

A modern, professional paint calculation web application built with Next.js 14, TypeScript, and Tailwind CSS. This tool helps users accurately calculate paint requirements for their painting projects with precision estimates for quantities, costs, and shopping lists.

![Paint Calculator](https://img.shields.io/badge/Next.js-14-black?logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-cyan?logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel&logoColor=white)

## Features

### 🏠 Room Calculator
- Input fields for room dimensions (length, width, height)
- Support for multiple rooms
- Door and window calculations with standard or custom sizes
- Ceiling area calculation option
- Real-time area calculations

### 🎨 Paint Specifications
- Paint type selection (primer, flat, eggshell, semi-gloss, gloss)
- Number of coats (1-5)
- Coverage options (standard 350 sq ft/gallon, premium 400 sq ft/gallon)
- Container size preferences (quart, gallon, 5-gallon bucket)
- Adjustable waste factor (5-50%)
- Optional cost estimation with price input

### 📊 Results & Shopping List
- Total square footage breakdown
- Paint requirements in gallons and liters
- Optimized container breakdown for cost efficiency
- Complete shopping list with supplies
- Estimated cost calculations
- Print and download functionality

### 💾 Data Management
- Save/load calculations to localStorage
- Export calculations as text files
- Calculation history tracking

### 🎨 User Experience
- Responsive design (mobile-first)
- Dark/light/system theme support
- Step-by-step wizard interface
- Real-time calculation updates
- Form validation with helpful error messages
- Professional UI with smooth animations

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Forms**: React Hook Form with Zod validation
- **UI Components**: Custom components with Radix UI patterns
- **Icons**: Lucide React
- **Testing**: Jest with React Testing Library
- **Deployment**: Optimized for Vercel

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Modern web browser

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd paint-calculator
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm test` - Run unit tests
- `npm run test:watch` - Run tests in watch mode

## Project Structure

```
src/
├── app/                 # Next.js App Router pages
│   ├── globals.css     # Global styles and CSS variables
│   ├── layout.tsx      # Root layout with theme support
│   └── page.tsx        # Main application page
├── components/         # React components
│   ├── ui/            # Reusable UI components
│   ├── ErrorBoundary.tsx
│   ├── PaintSpecifications.tsx
│   ├── ResultsDisplay.tsx
│   ├── RoomCalculator.tsx
│   └── ThemeToggle.tsx
├── hooks/             # Custom React hooks
│   ├── useLocalStorage.ts
│   ├── usePaintCalculator.ts
│   └── useTheme.ts
├── lib/               # Utility libraries
│   ├── constants.ts   # Application constants
│   ├── schemas.ts     # Zod validation schemas
│   └── utils.ts       # Utility functions
├── types/             # TypeScript type definitions
│   └── index.ts
├── utils/             # Business logic utilities
│   └── calculations.ts
└── __tests__/         # Unit tests
    ├── calculations.test.ts
    └── utils.test.ts
```

## Key Components

### Room Calculator
- Multi-step form for room dimensions
- Dynamic door/window management
- Real-time validation and calculations

### Paint Specifications
- Comprehensive paint configuration
- Industry-standard coverage rates
- Waste factor calculations

### Results Display
- Professional calculation breakdown
- Shopping list generation
- Export and print functionality

### Theme System
- Light/dark/system theme support
- CSS custom properties
- Smooth theme transitions

## Calculations

The application uses industry-standard formulas:

- **Wall Area**: `2 × (length × height) + 2 × (width × height)`
- **Ceiling Area**: `length × width` (if included)
- **Paintable Area**: `Total Area - Doors - Windows`
- **Paint Needed**: `(Area × Coats ÷ Coverage) × (1 + Waste Factor)`

## Testing

Comprehensive unit tests cover:
- All calculation functions
- Edge cases and error handling
- Utility functions
- Component behavior

Run tests with:
```bash
npm test
```

## Deployment

### Vercel (Recommended)

1. Connect your repository to Vercel
2. Deploy automatically on push to main branch
3. Environment variables are managed through Vercel dashboard

### Manual Deployment

1. Build the application:
```bash
npm run build
```

2. Deploy the `out/` directory to your hosting provider

## Performance

- **Core Web Vitals**: Optimized for excellent performance scores
- **Bundle Size**: Tree-shaken and optimized builds
- **Loading**: Fast initial page load with Next.js optimizations
- **Caching**: Proper cache headers for static assets

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Run tests and linting
6. Submit a pull request

## License

This project is licensed under the MIT License. See LICENSE file for details.

## Acknowledgments

- Industry paint coverage standards
- Professional painting best practices
- Accessibility guidelines compliance
- Modern web development patterns

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS