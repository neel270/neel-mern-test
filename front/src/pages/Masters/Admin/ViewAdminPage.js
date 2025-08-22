import PropTypes from 'prop-types';
import React from 'react';
import { Card, Col, Form, Row } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';

import { TNBreadCrumb } from 'common/components';
import { useAdminUserView } from 'hooks';

const ViewAdminPage = ({ t }) => {
  const { user_id } = useParams();
  const navigate = useNavigate();

  // Initial Values
  let initialValues = {
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
  };

  /**
   * !This API will call when page set. When response came we are setting up data into the form
   */
  const { isLoading: isLoadingData, data: admin_user_data } =
    useAdminUserView(user_id);
  if (!isLoadingData && admin_user_data) {
    initialValues = {
      first_name: admin_user_data.data.first_name,
      last_name: admin_user_data.data.last_name,
      email: admin_user_data.data.email,
      phone: admin_user_data.data.phone,
    };
    let permission = [];
    if (admin_user_data.data.users_permission) {
      permission = admin_user_data.data.users_permission.map(data => {
        return data?.users_module?.name;
      });
    }
    initialValues.permission = permission.join(',') || '';
  }

  /**
   * BreadCum labels and links
   */
  const breadCrumbArray = [
    {
      label: t('page.admin_user_list_label'),
      link: '/admin/list',
      active: '',
    },
    {
      label: t('page.view_admin_user_label'),
      active: 'active',
    },
  ];

  /**
   * This function will call on cancel button click, and user will be redirected to teh listing page
   */
  const handleCancel = () => {
    navigate(`/admin/list`);
  };

  return (
    <>
      <TNBreadCrumb breadCrumbArray={breadCrumbArray} />
      <Card className="inner-box">
        <Card.Body>
          <h1 className="page-heading-center ">
            {t('page.view_admin_user_label')}
          </h1>
          <Row>
            <Col lg={6} md={12} sm={12}>
              <Row>
                <Col lg={6} xs={6}>
                  <Form.Label className="field-label">
                    {t('page.admin_user_first_name_label')}
                  </Form.Label>
                </Col>
                <Col lg={1} xs={1}>
                  :
                </Col>
                <Col lg={5} xs={5}>
                  <span>{initialValues.first_name || ''}</span>
                </Col>
              </Row>
            </Col>
            <Col lg={6} md={12} sm={12}>
              <Row>
                <Col lg={6} xs={6}>
                  <Form.Label className="field-label">
                    {t('page.admin_user_last_name_label')}
                  </Form.Label>
                </Col>
                <Col lg={1} xs={1}>
                  :
                </Col>
                <Col lg={5} xs={5}>
                  <span>{initialValues.last_name || ''}</span>
                </Col>
              </Row>
            </Col>
            <Col lg={6} md={12} sm={12}>
              <Row>
                <Col lg={6} xs={6}>
                  <Form.Label className="field-label">
                    {t('page.admin_users_email_label')}
                  </Form.Label>
                </Col>
                <Col lg={1} xs={1}>
                  :
                </Col>
                <Col lg={5} xs={5}>
                  <span>{initialValues.email || ''}</span>
                </Col>
              </Row>
            </Col>
            <Col lg={6} md={12} sm={12}>
              <Row>
                <Col lg={6} xs={6}>
                  <Form.Label className="field-label">
                    {t('page.admin_user_phone_label')}
                  </Form.Label>
                </Col>
                <Col lg={1} xs={1}>
                  :
                </Col>
                <Col lg={5} xs={5}>
                  <span>{initialValues.phone || ''}</span>
                </Col>
              </Row>
            </Col>
            <Col lg={6} md={12} sm={12}>
              <Row>
                <Col lg={6} xs={6}>
                  <Form.Label className="field-label">
                    {t('page.admin_user_module_label')}
                  </Form.Label>
                </Col>
                <Col lg={1} xs={1}>
                  :
                </Col>
                <Col lg={5} xs={5}>
                  <span>{initialValues.permission}</span>
                </Col>
              </Row>
            </Col>
          </Row>
          <div className="primary-button">
            <span className="link-center" onClick={handleCancel}>
              {t('page.cancel_button_text')}
            </span>
          </div>
        </Card.Body>
      </Card>
    </>
  );
};
ViewAdminPage.propTypes = {
  columns: PropTypes.any,
  data: PropTypes.any,
  paginationData: PropTypes.any,
  t: PropTypes.func,
};
export default ViewAdminPage;
