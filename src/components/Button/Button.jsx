import React from 'react';

function Button({ children, className = '', icon: Icon, variant = 'primary', ...props }) {
  return (
    <button className={`button button--${variant} ${className}`} {...props}>
      {Icon ? <Icon aria-hidden="true" className="button__icon" /> : null}
      <span>{children}</span>
    </button>
  );
}

export default React.memo(Button);
