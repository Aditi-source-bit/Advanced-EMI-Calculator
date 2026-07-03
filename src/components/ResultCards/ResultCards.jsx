import React, { useEffect, useMemo, useState } from 'react';
import { FiCreditCard, FiDollarSign, FiPercent, FiPieChart, FiTrendingUp } from 'react-icons/fi';
import { formatCurrency, formatPercent } from '../../utils/currency';

function useAnimatedNumber(value) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const targetValue = Number(value) || 0;
    const startTime = performance.now();
    const duration = 650;
    let frameId;

    const animate = (timestamp) => {
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(targetValue * eased);

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [value]);

  return displayValue;
}

function ResultCard({ icon: Icon, label, value, accent, isPercent }) {
  const animatedValue = useAnimatedNumber(value);

  return (
    <article className="result-card" style={{ '--card-accent': accent }}>
      <span className="result-card__icon" aria-hidden="true">
        <Icon />
      </span>
      <div>
        <h3>{label}</h3>
        <p>{isPercent ? formatPercent(animatedValue) : formatCurrency(animatedValue)}</p>
      </div>
    </article>
  );
}

function ResultCards({ summary }) {
  const cards = useMemo(() => {
    if (!summary) {
      return [];
    }

    return [
      { icon: FiCreditCard, label: 'Monthly EMI', value: summary.emi, accent: '#22c55e' },
      { icon: FiDollarSign, label: 'Principal Amount', value: summary.principal, accent: '#38bdf8' },
      { icon: FiTrendingUp, label: 'Total Interest', value: summary.totalInterest, accent: '#f59e0b' },
      { icon: FiPieChart, label: 'Total Payment', value: summary.totalPayment, accent: '#8b5cf6' },
      { icon: FiPercent, label: 'Interest Percentage', value: summary.interestPercentage, accent: '#ef4444', isPercent: true },
    ];
  }, [summary]);

  if (!summary) {
    return (
      <section className="results-grid" aria-label="EMI results">
        <article className="result-card result-card--empty">
          <h3>Enter valid loan details</h3>
          <p>Your EMI summary will appear here.</p>
        </article>
      </section>
    );
  }

  return (
    <section className="results-grid" aria-label="EMI results">
      {cards.map((card) => (
        <ResultCard key={card.label} {...card} />
      ))}
    </section>
  );
}

export default React.memo(ResultCards);
