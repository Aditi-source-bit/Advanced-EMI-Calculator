import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { FiArrowUp, FiBarChart, FiClock, FiFileText, FiShield } from 'react-icons/fi';
import EMIForm from './components/EMIForm/EMIForm';
import Footer from './components/Footer/Footer';
import Header from './components/Header/Header';
import ResultCards from './components/ResultCards/ResultCards';
import { useEMICalculator } from './hooks/useEMICalculator';
import { useLocalStorage } from './hooks/useLocalStorage';
import { formatCurrency, formatPercent } from './utils/currency';

const AmortizationTable = lazy(() => import('./components/AmortizationTable/AmortizationTable'));
const PieChartCard = lazy(() => import('./components/PieChartCard/PieChartCard'));

function resolveInitialTheme(savedTheme) {
  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme;
  }

  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function App() {
  const [savedTheme, setSavedTheme] = useLocalStorage('emi-theme', 'system');
  const [isLoading, setIsLoading] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const theme = useMemo(() => resolveInitialTheme(savedTheme), [savedTheme]);
  const { inputs, errors, summary, schedule, shareUrl, toast, updateInput, showToast } = useEMICalculator();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const timerId = window.setTimeout(() => setIsLoading(false), 450);
    const handleScroll = () => setShowScrollTop(window.scrollY > 540);

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.clearTimeout(timerId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    setSavedTheme((currentTheme) => (resolveInitialTheme(currentTheme) === 'dark' ? 'light' : 'dark'));
  }, [setSavedTheme]);

  const copyResults = useCallback(async () => {
    if (!summary) {
      showToast('Add valid loan details before copying.');
      return;
    }

    const content = [
      `Monthly EMI: ${formatCurrency(summary.emi)}`,
      `Principal Amount: ${formatCurrency(summary.principal)}`,
      `Total Interest: ${formatCurrency(summary.totalInterest)}`,
      `Total Payment: ${formatCurrency(summary.totalPayment)}`,
      `Interest Percentage: ${formatPercent(summary.interestPercentage)}`,
      `Share: ${shareUrl}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(content);
      showToast('Results copied to clipboard.');
    } catch {
      showToast('Clipboard permission is unavailable in this browser.');
    }
  }, [shareUrl, showToast, summary]);

  const shareCalculation = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      window.history.replaceState(null, '', shareUrl);
      showToast('Shareable URL copied.');
    } catch {
      window.history.replaceState(null, '', shareUrl);
      showToast('Shareable URL added to the address bar.');
    }
  }, [shareUrl, showToast]);

  const features = [
    { icon: FiClock, title: 'Live calculation', text: 'Instant EMI updates with validation as you type.' },
    { icon: FiBarChart, title: 'Visual insights', text: 'Charts reveal the exact principal and interest split.' },
    { icon: FiFileText, title: 'PDF schedule', text: 'Export a monthly repayment schedule for records.' },
    { icon: FiShield, title: 'Private by design', text: 'Runs locally in your browser with no paid services.' },
  ];

  return (
    <div className="app" id="top">
      {isLoading ? (
        <div className="loader" role="status" aria-live="polite">
          <span className="spinner" aria-hidden="true" />
          <span className="sr-only">Loading EMI calculator</span>
        </div>
      ) : null}

      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__content">
            <p className="eyebrow">Advanced loan planning</p>
            <h1 id="hero-title">A faster, clearer way to understand your EMI.</h1>
            <p>
              Model repayments, inspect interest impact, export schedules, and share calculations from a polished fintech-grade
              dashboard.
            </p>
            <a className="button button--primary hero__cta" href="#calculator">
              Start calculating
            </a>
          </div>
          <div className="hero__panel" aria-label="Example EMI insight">
            <span>Estimated EMI</span>
            <strong>{summary ? formatCurrency(summary.emi) : '₹43,391.00'}</strong>
            <small>{summary ? `${summary.tenureMonths} months repayment plan` : 'Live preview updates below'}</small>
          </div>
        </section>

        <section className="feature-grid" id="features" aria-label="Feature highlights">
          {features.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <feature.icon aria-hidden="true" />
              <h2>{feature.title}</h2>
              <p>{feature.text}</p>
            </article>
          ))}
        </section>

        <section className="workspace" id="calculator" aria-label="EMI calculator workspace">
          <EMIForm
            inputs={inputs}
            errors={errors}
            shareUrl={shareUrl}
            onInputChange={updateInput}
            onCopyResults={copyResults}
            onShare={shareCalculation}
          />
          <div className="workspace__results">
            <ResultCards summary={summary} />
            <Suspense fallback={<div className="skeleton-card" aria-label="Loading chart" />}>
              <PieChartCard summary={summary} />
            </Suspense>
          </div>
        </section>

        <Suspense fallback={<div className="skeleton-card skeleton-card--table" aria-label="Loading amortization schedule" />}>
          <AmortizationTable schedule={schedule} onExport={() => showToast('PDF download started.')} />
        </Suspense>
      </main>

      <Footer />

      {toast ? (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      ) : null}

      <button
        className={`scroll-top ${showScrollTop ? 'is-visible' : ''}`}
        type="button"
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <FiArrowUp aria-hidden="true" />
      </button>
    </div>
  );
}

export default App;
