import PropTypes from 'prop-types';
import { React, useState } from 'react';
import { Col, Row } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router';
import { io } from 'socket.io-client';

import { Header } from 'common/layouts/Header/Header';
import { Sidebar } from 'common/layouts/Sidebar/Sidebar';
import { CHAT_URL } from 'config';
import { loggedUser } from 'store/features/authSlice';

const PrivateLayout = props => {
  const { t } = useTranslation();
  const checkLoggedInUser = useSelector(loggedUser);
  const [isActive, setActive] = useState(false);
  /**
   * This function will set active to InActive and vice versa
   */
  const toggleClass = () => {
    setActive(!isActive);
  };
  const bodyElement = document.getElementsByTagName('body')[0];
  bodyElement.className = isActive ? 'overly bg-white' : 'bg-white';

  if (!window.socket) {
    window.socket = io.connect(CHAT_URL, {
      secure: true,
      transports: ['websocket', 'polling'],
    });
    window.socket.on('disconnect', () => {
      window.socket.emit('user_disconnect', {
        user_id: checkLoggedInUser.user.user_id,
      });
    }); // prints "transport close"
  }

  const route = useLocation();
  const location = route.pathname.split('/');
  return (
    <div {...props}>
      <Header toggleClass={toggleClass} t={t} />
      <div
        id={!location.includes('chat') ? `wrapper` : ``}
        className={isActive ? 'toggled' : ''}
      >
        {!location.includes('chat') && (
          <Sidebar toggleClass={toggleClass} active={props.active} t={t} />
        )}

        <section id="content-wrapper" onClick={isActive ? toggleClass : null}>
          <Row>
            <Col lg={12}>{props.children}</Col>
          </Row>
        </section>
      </div>
    </div>
  );
};

PrivateLayout.propTypes = {
  children: PropTypes.any.isRequired,
  active: PropTypes.string,
};

export { PrivateLayout };
