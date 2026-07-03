import { useCallback, useEffect, useMemo, useState } from 'react';
import { DEFAULT_INPUTS } from '../utils/constants';
import { buildAmortizationSchedule, calculateLoanSummary } from '../utils/emi';
import { hasValidationErrors, validateInputs } from '../utils/validation';

function readInputsFromUrl() {
  if (typeof window === 'undefined') {
    return DEFAULT_INPUTS;
  }

  const params = new URLSearchParams(window.location.search);
  return {
    loanAmount: params.get('amount') || DEFAULT_INPUTS.loanAmount,
    interestRate: params.get('rate') || DEFAULT_INPUTS.interestRate,
    tenure: params.get('tenure') || DEFAULT_INPUTS.tenure,
    tenureUnit: params.get('unit') === 'months' ? 'months' : DEFAULT_INPUTS.tenureUnit,
  };
}

export function useEMICalculator() {
  const [inputs, setInputs] = useState(readInputsFromUrl);
  const [toast, setToast] = useState('');
  const errors = useMemo(() => validateInputs(inputs), [inputs]);
  const isValid = useMemo(() => !hasValidationErrors(errors), [errors]);

  const summary = useMemo(() => {
    if (!isValid) {
      return null;
    }

    return calculateLoanSummary(inputs);
  }, [inputs, isValid]);

  const schedule = useMemo(() => {
    if (!isValid) {
      return [];
    }

    return buildAmortizationSchedule(inputs);
  }, [inputs, isValid]);

  const updateInput = useCallback((name, value) => {
    setInputs((currentInputs) => ({
      ...currentInputs,
      [name]: value,
    }));
  }, []);

  const showToast = useCallback((message) => {
    setToast(message);
  }, []);

  const clearToast = useCallback(() => {
    setToast('');
  }, []);

  const shareUrl = useMemo(() => {
    if (typeof window === 'undefined') {
      return '';
    }

    const params = new URLSearchParams({
      amount: inputs.loanAmount,
      rate: inputs.interestRate,
      tenure: inputs.tenure,
      unit: inputs.tenureUnit,
    });

    return `${window.location.origin}${window.location.pathname}?${params.toString()}`;
  }, [inputs]);

  useEffect(() => {
    if (!toast) {
      return undefined;
    }

    const timerId = window.setTimeout(clearToast, 2800);
    return () => window.clearTimeout(timerId);
  }, [clearToast, toast]);

  return {
    inputs,
    errors,
    isValid,
    summary,
    schedule,
    shareUrl,
    toast,
    updateInput,
    showToast,
    clearToast,
  };
}
