import { faBars } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import PropTypes from 'prop-types';
import React from 'react';
import { Container, NavDropdown, Navbar } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, NavLink } from 'react-router-dom';

import { adminPermission } from 'helpers';
import { useChatUnreadCount } from 'hooks';
import { logoutSuccess, loggedUser } from 'store/features/authSlice';
import { updateChatData, chat } from 'store/features/chatSlice';

import { LogoUrlFront } from '../Logo';

const Header = props => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  /**
   * This function will call on edit profile link and take user to the edit profilr page
   */
  const handleEditProfile = () => {
    navigate('/edit-profile');
  };
  /**
   * This function will call on log out button, after that user will be logged out from system
   */
  const handleLogout = () => {
    dispatch(logoutSuccess());
    navigate('/login');
  };
  /**
   * This will provide data from redux store, weather user is Logged in or not
   */
  const checkLoggedInUser = useSelector(loggedUser);
  const chat_data = useSelector(chat);
  const { t } = props;
  const socket = window.socket;

  socket.emit('admin_connect', {
    from_user_id: checkLoggedInUser.user.user_id,
    user_chat_room_id: '',
    type: 'admin',
  });

  socket.on('disconnect', () => {
    socket.emit('user_disconnect', { user_id: checkLoggedInUser.user.user_id });
  }); // prints "transport close"
  /**
   * This is Icon which works as dropdown, and will displays sub links on click of Icon
   */

  const UserMenu = (
    <svg
      width="9"
      height="21"
      viewBox="0 0 9 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse
        cx="4.44691"
        cy="4.49619"
        rx="1.44691"
        ry="1.49619"
        fill="#9592A6"
      />
      <ellipse
        cx="4.44691"
        cy="10.4886"
        rx="1.44691"
        ry="1.49619"
        fill="#9592A6"
      />
      <ellipse
        cx="4.44691"
        cy="16.4809"
        rx="1.44691"
        ry="1.49619"
        fill="#9592A6"
      />
    </svg>
  );

  const { refetch: chatMessageRefetch } = useChatUnreadCount({}, res => {
    dispatch(updateChatData(res.data.unreadCount));
  });
  socket.on('admin_check_message', () => {
    chatMessageRefetch();
  });
  const isChatPage = window.location.pathname.includes('/chat');

  return (
    <Navbar className="sticky-top navbar-section">
      <Container fluid className="container-section">
        <Navbar.Brand className="dashboard-logo">
          <LogoUrlFront />
        </Navbar.Brand>

        <div className="header-setting-menu">
          {adminPermission(checkLoggedInUser, 'Chat') && (
            <div className="me-2">
              <NavLink to="/chat" target="_blank" className="position-relative">
                {/* <ChatLogo className="chat-logo me-lg-2 mt-1" /> */}
                {chat_data.chat.unreadCount > 0 && (
                  <span
                    className={`message-item-number message-counter-header ${
                      chat_data.chat.unreadCount === 0 ||
                      chat_data.chat.unreadCount <= 99
                        ? 'itm-for-zero'
                        : ''
                    } ${chat_data.chat.unreadCount >= 100 ? 'itm-more-99' : ''}`}
                  >
                    {chat_data.chat.unreadCount >= 100
                      ? '99+'
                      : chat_data.chat.unreadCount > 0 &&
                          chat_data.chat.unreadCount < 10
                        ? `0${chat_data.chat.unreadCount}`
                        : chat_data.chat.unreadCount === 0
                          ? '0'
                          : `${chat_data.chat.unreadCount}`}
                  </span>
                )}

                <svg
                  className="chat-logo me-lg-2 mt-2"
                  fill="#67636d"
                  height="26px"
                  width="26px"
                  version="1.1"
                  id="Capa_1"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 66 66"
                >
                  <path
                    fill="#67636D"
                    d="M30,1.5c-16.542,0-30,12.112-30,27c0,5.205,1.647,10.246,4.768,14.604c-0.591,6.537-2.175,11.39-4.475,13.689
                                c-0.304,0.304-0.38,0.769-0.188,1.153C0.276,58.289,0.625,58.5,1,58.5c0.046,0,0.093-0.003,0.14-0.01
                                c0.405-0.057,9.813-1.412,16.617-5.338C21.622,54.711,25.738,55.5,30,55.5c16.542,0,30-12.112,30-27S46.542,1.5,30,1.5z"
                  ></path>
                </svg>
              </NavLink>
            </div>
          )}
          {!isChatPage && (
            <div className="dashboard-toggle-btn">
              <FontAwesomeIcon icon={faBars} onClick={props.toggleClass} />
            </div>
          )}
          <div className="desktop-login-name">
            <span>
              {`${checkLoggedInUser.user.first_name} ${
                checkLoggedInUser.user.last_name
              }`}
            </span>
          </div>
          <div className="profile-img">
            <img
              src={checkLoggedInUser.user.profile_image}
              width="40px"
              height="40px"
              alt="profile_img"
            />
          </div>
          <NavDropdown title={UserMenu}>
            <div className="mobile-login-name">
              <span>
                {`${checkLoggedInUser.user.first_name} ${
                  checkLoggedInUser.user.last_name
                }`}
              </span>
              <NavDropdown.Divider className="separator" />
            </div>
            <NavDropdown.Item
              className="setting-items"
              onClick={handleEditProfile}
            >
              {t('page.header_editprofile')}
            </NavDropdown.Item>
            <NavDropdown.Item className="setting-items" onClick={handleLogout}>
              {t('page.header_logout')}
            </NavDropdown.Item>
          </NavDropdown>
        </div>
      </Container>
    </Navbar>
  );
};

Header.propTypes = {
  toggleClass: PropTypes.any.isRequired,
  t: PropTypes.func,
};

export { Header };
