import PropTypes from 'prop-types';
import { React, useState } from 'react';
import { Col, Row } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { io } from 'socket.io-client';

import { Header } from 'common/layouts/Header/Header';
import { CHAT_URL } from 'config';
import { loggedUser } from 'store/features/authSlice';
import { settingData } from 'store/features/settingSlice';

const ChatLogoUrlFront = () => {
  /**
   * This will provide  general information from redux store, like logos, and titles
   */
  const getSettingData = useSelector(settingData);
  return (
    <img
      src={getSettingData.home_page_general_header_logo}
      alt="telepathlogo"
      width={'100%'}
      className="nav-brand"
    />
  );
};

const ChatLayout = props => {
  const { t } = useTranslation();
  const checkLoggedInUser = useSelector(loggedUser);
  const [isActive, setActive] = useState(false);
  /**
   * This function will set active to InActive and vice versa
   */
  const toggleClass = () => {
    setActive(!isActive);
  };
  let bodyElement = document.getElementsByTagName('body')[0];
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
    }); //prints "transport close"
  }

  return (
    <>
      <div {...props}>
        <Header toggleClass={toggleClass} t={t} />
        <div className={isActive ? 'toggled' : ''}>
          <section
            id="chat-content-wrapper"
            className="pt-0"
            onClick={isActive ? toggleClass : null}
          >
            <Row>
              <Col lg={12}>{props.children}</Col>
            </Row>
          </section>
        </div>
      </div>
    </>
  );
};

ChatLayout.propTypes = {
  children: PropTypes.any.isRequired,
  active: PropTypes.string,
};

export { ChatLayout, ChatLogoUrlFront };
