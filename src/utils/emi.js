export function tenureToMonths(tenure, tenureUnit) {
  const numericTenure = Number(tenure);
  return tenureUnit === 'years' ? Math.round(numericTenure * 12) : Math.round(numericTenure);
}

export function calculateEMI(loanAmount, annualRate, tenureMonths) {
  const principal = Number(loanAmount);
  const monthlyRate = Number(annualRate) / 12 / 100;
  const months = Number(tenureMonths);

  if (monthlyRate === 0) {
    return principal / months;
  }

  const compoundFactor = Math.pow(1 + monthlyRate, months);
  return (principal * monthlyRate * compoundFactor) / (compoundFactor - 1);
}

export function calculateLoanSummary({ loanAmount, interestRate, tenure, tenureUnit }) {
  const principal = Number(loanAmount);
  const months = tenureToMonths(tenure, tenureUnit);
  const emi = calculateEMI(principal, Number(interestRate), months);
  const totalPayment = emi * months;
  const totalInterest = totalPayment - principal;
  const interestPercentage = totalPayment > 0 ? (totalInterest / totalPayment) * 100 : 0;

  return {
    emi,
    principal,
    totalInterest,
    totalPayment,
    interestPercentage,
    tenureMonths: months,
  };
}

export function buildAmortizationSchedule({ loanAmount, interestRate, tenure, tenureUnit }) {
  const principal = Number(loanAmount);
  const months = tenureToMonths(tenure, tenureUnit);
  const monthlyRate = Number(interestRate) / 12 / 100;
  const emi = calculateEMI(principal, Number(interestRate), months);
  let remainingBalance = principal;

  return Array.from({ length: months }, (_, index) => {
    const interestPaid = remainingBalance * monthlyRate;
    const principalPaid = Math.min(emi - interestPaid, remainingBalance);
    const closingBalance = Math.max(remainingBalance - principalPaid, 0);
    const row = {
      month: index + 1,
      emi: index === months - 1 ? principalPaid + interestPaid : emi,
      principalPaid,
      interestPaid,
      remainingBalance: closingBalance,
    };

    remainingBalance = closingBalance;
    return row;
  });
}
