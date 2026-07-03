import React, { useMemo, useState } from 'react';
import { FiChevronLeft, FiChevronRight, FiDownload } from 'react-icons/fi';
import Button from '../Button/Button';
import { formatCurrency } from '../../utils/currency';

const PAGE_SIZE = 12;

function AmortizationTable({ schedule, onExport }) {
  const [page, setPage] = useState(1);
  const pageCount = Math.max(1, Math.ceil(schedule.length / PAGE_SIZE));
  const visibleRows = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return schedule.slice(start, start + PAGE_SIZE);
  }, [page, schedule]);

  const exportPdf = async () => {
    const { default: jsPDF } = await import('jspdf');
    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    const margin = 40;
    let y = 58;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.text('EMI Amortization Schedule', margin, y);
    y += 32;
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text('Month', margin, y);
    doc.text('EMI', margin + 70, y);
    doc.text('Principal Paid', margin + 170, y);
    doc.text('Interest Paid', margin + 300, y);
    doc.text('Remaining Balance', margin + 420, y);
    y += 16;
    doc.setFont('helvetica', 'normal');

    schedule.forEach((row) => {
      if (y > 760) {
        doc.addPage();
        y = 50;
      }

      doc.text(String(row.month), margin, y);
      doc.text(formatCurrency(row.emi), margin + 70, y);
      doc.text(formatCurrency(row.principalPaid), margin + 170, y);
      doc.text(formatCurrency(row.interestPaid), margin + 300, y);
      doc.text(formatCurrency(row.remainingBalance), margin + 420, y);
      y += 18;
    });

    doc.save('emi-amortization-schedule.pdf');
    onExport();
  };

  return (
    <section className="table-card" id="schedule" aria-labelledby="schedule-heading">
      <div className="table-card__header">
        <div className="section-heading">
          <p className="eyebrow">Month by month</p>
          <h2 id="schedule-heading">Amortization schedule</h2>
          <p>Track how every EMI reduces your balance over the life of the loan.</p>
        </div>
        <Button type="button" icon={FiDownload} onClick={exportPdf} disabled={!schedule.length}>
          Download PDF
        </Button>
      </div>

      <div className="table-wrap">
        <table>
          <caption className="sr-only">Monthly amortization schedule with EMI, principal, interest, and balance.</caption>
          <thead>
            <tr>
              <th scope="col">Month</th>
              <th scope="col">EMI</th>
              <th scope="col">Principal Paid</th>
              <th scope="col">Interest Paid</th>
              <th scope="col">Remaining Balance</th>
            </tr>
          </thead>
          <tbody>
            {visibleRows.length ? (
              visibleRows.map((row) => (
                <tr key={row.month}>
                  <td>{row.month}</td>
                  <td>{formatCurrency(row.emi)}</td>
                  <td>{formatCurrency(row.principalPaid)}</td>
                  <td>{formatCurrency(row.interestPaid)}</td>
                  <td>{formatCurrency(row.remainingBalance)}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">Enter valid loan details to generate the amortization schedule.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="pagination" aria-label="Amortization pagination">
        <button type="button" onClick={() => setPage((current) => Math.max(1, current - 1))} disabled={page === 1}>
          <FiChevronLeft aria-hidden="true" />
          Previous
        </button>
        <span aria-live="polite">
          Page {page} of {pageCount}
        </span>
        <button type="button" onClick={() => setPage((current) => Math.min(pageCount, current + 1))} disabled={page === pageCount}>
          Next
          <FiChevronRight aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

export default React.memo(AmortizationTable);
