import { LIMITS } from './constants';
import { tenureToMonths } from './emi';

function isBlank(value) {
  return String(value).trim() === '';
}

export function validateInputs(values) {
  const errors = {};
  const loanAmount = Number(values.loanAmount);
  const interestRate = Number(values.interestRate);
  const tenure = Number(values.tenure);
  const tenureMonths = tenureToMonths(values.tenure, values.tenureUnit);

  if (isBlank(values.loanAmount)) {
    errors.loanAmount = 'Enter a loan amount to calculate your EMI.';
  } else if (!Number.isFinite(loanAmount) || loanAmount <= 0) {
    errors.loanAmount = 'Loan amount must be greater than zero.';
  } else if (loanAmount > LIMITS.maxLoanAmount) {
    errors.loanAmount = 'Loan amount is too large for a reliable calculation.';
  }

  if (isBlank(values.interestRate)) {
    errors.interestRate = 'Enter the annual interest rate.';
  } else if (!Number.isFinite(interestRate) || interestRate < LIMITS.minInterestRate) {
    errors.interestRate = 'Interest rate must be a positive annual percentage.';
  } else if (interestRate > LIMITS.maxInterestRate) {
    errors.interestRate = 'Interest rate looks unusually high. Use a value below 60%.';
  }

  if (isBlank(values.tenure)) {
    errors.tenure = 'Enter the loan tenure.';
  } else if (!Number.isFinite(tenure) || tenure <= 0) {
    errors.tenure = 'Loan tenure must be greater than zero.';
  } else if (tenureMonths < LIMITS.minTenureMonths) {
    errors.tenure = 'Tenure must be at least one month.';
  } else if (tenureMonths > LIMITS.maxTenureMonths) {
    errors.tenure = 'Tenure cannot exceed 50 years.';
  }

  return errors;
}

export function hasValidationErrors(errors) {
  return Object.keys(errors).length > 0;
}
