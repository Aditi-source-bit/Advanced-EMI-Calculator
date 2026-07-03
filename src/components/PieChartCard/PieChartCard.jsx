import React, { useMemo } from 'react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { CHART_COLORS } from '../../utils/constants';
import { formatCurrency } from '../../utils/currency';

function PieChartCard({ summary }) {
  const chartData = useMemo(() => {
    if (!summary) {
      return [];
    }

    return [
      { name: 'Principal', value: summary.principal, color: CHART_COLORS.principal },
      { name: 'Interest', value: summary.totalInterest, color: CHART_COLORS.interest },
    ];
  }, [summary]);

  return (
    <section className="chart-card" aria-labelledby="chart-heading">
      <div className="section-heading">
        <p className="eyebrow">Payment split</p>
        <h2 id="chart-heading">Principal vs interest</h2>
      </div>
      <div className="chart-card__body">
        {summary ? (
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={chartData} innerRadius={72} outerRadius={106} paddingAngle={4} dataKey="value" nameKey="name">
                {chartData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatCurrency(value)} />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="chart-card__empty">Chart appears after valid inputs.</div>
        )}
        <div className="chart-legend" aria-label="Chart legend">
          {chartData.map((entry) => (
            <span key={entry.name}>
              <i style={{ background: entry.color }} aria-hidden="true" />
              {entry.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default React.memo(PieChartCard);
