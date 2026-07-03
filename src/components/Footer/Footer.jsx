import React from 'react';
import { FiExternalLink } from 'react-icons/fi';
import { OWNER } from '../../utils/constants';

function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <p className="site-footer__eyebrow">Full Name:</p>
        <p className="site-footer__value">{OWNER.name}</p>
      </div>
      <div>
        <p className="site-footer__eyebrow">Email:</p>
        <p className="site-footer__value">{OWNER.email}</p>
      </div>
      <a className="button button--primary site-footer__button" href={OWNER.portfolioUrl} target="_blank" rel="noreferrer">
        <FiExternalLink aria-hidden="true" className="button__icon" />
        <span>Built for Digital Heroes</span>
      </a>
    </footer>
  );
}

export default React.memo(Footer);
