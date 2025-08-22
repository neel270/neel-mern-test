import PropTypes from 'prop-types';
import React, { useEffect } from 'react';

import 'assets/scss/_custom.scss';
// eslint-disable-next-line import/no-unresolved
import { Footer } from 'common/layouts/Footer/Footer';

const PublicLayout = props => {
  // Adding class in body
  useEffect(() => {
    document.body.classList.add('bg-box');
  }, []);
  return (
    <div {...props} className="auth-pages">
      {props.children}
      <Footer />
    </div>
  );
};

PublicLayout.propTypes = {
  children: PropTypes.any.isRequired,
};

export { PublicLayout };
