import { LazyLoadImage } from 'react-lazy-load-image-component';
import { useSelector } from 'react-redux';

import userIcon from 'assets/images/admin-telepath-logo.png';
import { settingData } from 'store/features';
export const LogoUrl = () => {
  /**
   * This will provide  general information from redux store, like logos, and titles
   */
  const getSettingData = useSelector(settingData);
  return (
    <LazyLoadImage
      key={
        getSettingData.home_page_general_header_logo
          ? getSettingData.home_page_general_header_logo
          : userIcon
      }
      placeholderSrc={userIcon}
      src={
        getSettingData.home_page_general_header_logo
          ? getSettingData.home_page_general_header_logo
          : userIcon
      }
      alt="telepathlogo"
      // width={'100%'}
      className="nav-brand"
    />
  );
};
export const LogoUrlFront = () => {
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
