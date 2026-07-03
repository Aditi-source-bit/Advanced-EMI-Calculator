import React from 'react';

function InputField({ id, label, hint, error, prefix, suffix, ...props }) {
  const describedBy = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(' ') || undefined;

  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      <div className={`field__control ${error ? 'field__control--invalid' : ''}`}>
        {prefix ? <span className="field__affix">{prefix}</span> : null}
        <input
          id={id}
          className="field__input"
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          inputMode="decimal"
          min="0"
          {...props}
        />
        {suffix ? <span className="field__affix">{suffix}</span> : null}
      </div>
      {hint ? (
        <p className="field__hint" id={`${id}-hint`}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p className="field__error" id={`${id}-error`} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default React.memo(InputField);
