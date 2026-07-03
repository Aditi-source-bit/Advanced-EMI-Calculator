import React from 'react';
import { FiCopy, FiShare2 } from 'react-icons/fi';
import Button from '../Button/Button';
import InputField from '../InputField/InputField';

function EMIForm({ inputs, errors, shareUrl, onInputChange, onCopyResults, onShare }) {
  const handleChange = (event) => {
    onInputChange(event.target.name, event.target.value);
  };

  const handleUnitChange = (unit) => {
    onInputChange('tenureUnit', unit);
  };

  return (
    <section className="calculator-card" aria-labelledby="form-heading">
      <div className="section-heading">
        <p className="eyebrow">Loan planner</p>
        <h2 id="form-heading">Calculate EMI instantly</h2>
        <p>Adjust the values and watch your repayment profile update in real time.</p>
      </div>

      <form className="emi-form" noValidate>
        <InputField
          id="loanAmount"
          name="loanAmount"
          type="number"
          label="Loan Amount"
          prefix="₹"
          value={inputs.loanAmount}
          onChange={handleChange}
          error={errors.loanAmount}
          hint="Enter the total amount you plan to borrow."
        />
        <InputField
          id="interestRate"
          name="interestRate"
          type="number"
          step="0.01"
          label="Interest Rate"
          suffix="% p.a."
          value={inputs.interestRate}
          onChange={handleChange}
          error={errors.interestRate}
          hint="Annual interest rate charged by the lender."
        />
        <div className="field-group">
          <InputField
            id="tenure"
            name="tenure"
            type="number"
            label="Loan Tenure"
            suffix={inputs.tenureUnit}
            value={inputs.tenure}
            onChange={handleChange}
            error={errors.tenure}
            hint="Choose years or months for repayment duration."
          />
          <div className="segmented-control" role="group" aria-label="Select tenure unit">
            <button
              type="button"
              className={inputs.tenureUnit === 'years' ? 'is-active' : ''}
              onClick={() => handleUnitChange('years')}
              aria-pressed={inputs.tenureUnit === 'years'}
            >
              Years
            </button>
            <button
              type="button"
              className={inputs.tenureUnit === 'months' ? 'is-active' : ''}
              onClick={() => handleUnitChange('months')}
              aria-pressed={inputs.tenureUnit === 'months'}
            >
              Months
            </button>
          </div>
        </div>
        <div className="form-actions">
          <Button type="button" icon={FiCopy} variant="secondary" onClick={onCopyResults}>
            Copy results
          </Button>
          <Button type="button" icon={FiShare2} onClick={onShare} title={shareUrl}>
            Share calculation
          </Button>
        </div>
      </form>
    </section>
  );
}

export default React.memo(EMIForm);
