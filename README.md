# Advanced EMI Calculator

A production-ready React + Vite EMI calculator built with plain CSS for a professional portfolio. It provides live EMI calculations, amortization schedules, charts, PDF export, dark mode, shareable URLs, and accessible responsive UI.

## Features

- Live EMI calculation while typing
- Indian Rupee currency formatting
- Principal, interest, total payment, and interest percentage outputs
- Animated result counters
- Interactive principal vs interest pie chart
- Paginated monthly amortization schedule
- Download amortization schedule as PDF
- Copy results to clipboard
- Share calculations using URL parameters
- System-aware dark mode with manual toggle and local storage persistence
- Responsive desktop, tablet, and mobile layout
- Semantic HTML, ARIA support, keyboard navigation, and visible focus states
- SEO meta tags, Open Graph tags, favicon, robots.txt, sitemap.xml, and custom 404 page
- Vercel-ready build

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Production Build

```bash
npm run build
```

## Preview Build

```bash
npm run preview
```

## Deployment to Vercel

1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Keep the default Vite settings:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Deploy.

No additional configuration is required.

## Folder Structure

```text
src/
  components/
    Header/
    Footer/
    EMIForm/
    ResultCards/
    PieChartCard/
    AmortizationTable/
    ThemeToggle/
    Button/
    InputField/
  hooks/
    useEMICalculator.js
    useLocalStorage.js
  utils/
    emi.js
    currency.js
    validation.js
    constants.js
  styles/
    global.css
    variables.css
  App.jsx
  main.jsx
```

## Screenshots

Add screenshots after running the app locally:

- Desktop dashboard
- Mobile calculator
- Dark mode
- Amortization schedule

## License

MIT License
