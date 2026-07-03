export const DEFAULT_INPUTS = {
  loanAmount: '5000000',
  interestRate: '8.5',
  tenure: '20',
  tenureUnit: 'years',
};

export const LIMITS = {
  minLoanAmount: 1,
  maxLoanAmount: 1000000000,
  minInterestRate: 0.01,
  maxInterestRate: 60,
  minTenureMonths: 1,
  maxTenureMonths: 600,
};

export const RESULT_LABELS = {
  emi: 'Monthly EMI',
  principal: 'Principal Amount',
  totalInterest: 'Total Interest',
  totalPayment: 'Total Payment',
  interestPercentage: 'Interest Percentage',
};

export const CHART_COLORS = {
  principal: '#22c55e',
  interest: '#38bdf8',
};

export const OWNER = {
  name: "Aditi Awasthi",
  email: "awasthiaditi63@gmail.com",
  portfolioUrl: "https://digitalheroesco.com",
};
