import { faClose } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useFormik } from 'formik';
import PropTypes from 'prop-types';
import React from 'react';
import { Button, Card, Col, Form, Row } from 'react-bootstrap';
import { confirmAlert } from 'react-confirm-alert';
import { useNavigate, useParams } from 'react-router-dom';
import Select from 'react-select';
import { toast } from 'react-toastify';

import { TNButton, PhoneNumberInput, TNBreadCrumb } from 'common/components';
import { customSelectStyles, defaultValue } from 'helpers';
import {
  useGetCountryCodeList,
  useUsersModule,
  useAdminUserUpdate,
  useAdminUserView,
} from 'hooks';

import validationSchema from './EditAdminUserValidations';

const EditAdminPage = ({ t }) => {
  const navigate = useNavigate();
  const { user_id } = useParams();
  /**
   * !This API will call when user click on Submit Button
   */
  const { mutate: doUpdateAdminUser, isPending: isLoading } =
    useAdminUserUpdate(response => {
      toast.success(response.message);
      navigate('/admin/list');
    });

  const formik = useFormik({
    initialValues: {
      first_name: '',
      last_name: '',
      email: '',
      country_id: '',
      phone: '',
      permission_ids: '',
    },
    validationSchema,
    onSubmit: async values => {
      values.user_id = user_id;
      doUpdateAdminUser(values);
    },
  });

  /**
   * !This API will call when page set. When response came we are Admin User Add data into the form
   */
  useAdminUserView(user_id, ({ data: admin_data }) => {
    if (admin_data) {
      formik.values.first_name = admin_data.first_name;
      formik.values.last_name = admin_data.last_name;
      formik.values.email = admin_data.email;
      formik.values.phone = admin_data.phone;
      formik.values.country_id = admin_data.country_id;
      const module_id = admin_data.users_permission.map(
        data => data.user_module_id
      );
      formik.values.permission_ids = module_id.join(',');
    }
  });

  /**
   * BreadCum Label and Links
   */
  const breadCrumbArray = [
    {
      label: t('page.admin_user_list_label'),
      link: '/admin/list',
      active: '',
    },
    {
      label: t('page.edit_admin_user_label'),
      link: '/admin/user/edit',
      active: 'active',
    },
  ];

  const handleCancel = () => {
    if (formik.dirty && formik.dirty !== undefined) {
      confirmAlert({
        customUI: ({ onClose }) => {
          return (
            <div className="alert-box">
              <FontAwesomeIcon
                className="alert-close"
                icon={faClose}
                onClick={() => {
                  onClose();
                }}
              />
              <div className="alert-popup">
                <h2
                  dangerouslySetInnerHTML={{
                    __html: t('page.reset_alert_popup_message'),
                  }}
                ></h2>
                <Button
                  className="table-delete-button"
                  onClick={() => {
                    onClose();
                    navigate(`/admin/list`);
                  }}
                >
                  {t('page.admin_user_alert_popup_yes_button')}
                </Button>
                <Button className="table-primary-button" onClick={onClose}>
                  {t('page.admin_user_alert_popup_no_button')}
                </Button>
              </div>
            </div>
          );
        },
      });
    } else {
      navigate(`/admin/list`);
    }
  };

  /**
   * This api call will gives List of country code
   */
  const { isLoading: countryIsLoad, data: countryCodeList } =
    useGetCountryCodeList();

  if (formik.values.country_id !== null) {
    formik.values.country_id = 227;
  }
  const optionsCountry = [];
  if (countryCodeList !== undefined) {
    countryCodeList.data.map(val => {
      return optionsCountry.push({
        value: val.country_id,
        label: `${val.phone_code} (${val.name})`,
      });
    });
  }

  /**
   * This api call will gives List of user module
   */
  const { data: userModuleList } = useUsersModule();
  const optionsUserModule = [];
  if (userModuleList !== undefined) {
    userModuleList.data.map(val => {
      return optionsUserModule.push({
        value: val.user_module_id,
        label: val.name,
      });
    });
  }
  return (
    <>
      <TNBreadCrumb breadCrumbArray={breadCrumbArray} />
      <Card className="inner-box">
        <h1 className="page-heading-center ">
          {t('page.edit_admin_user_label')}
        </h1>
        <div>
          <Form className="edit-profile-form" onSubmit={formik.handleSubmit}>
            <Row>
              <Col lg={6}>
                <Form.Group>
                  <Form.Label className="field-label field-label-top">
                    {t('page.admin_user_first_name_label')}
                  </Form.Label>
                  <Form.Control
                    className={`form-field-height ${
                      formik.touched.first_name && formik.errors.first_name
                        ? 'form-field-error'
                        : formik.touched.first_name && !formik.errors.first_name
                          ? 'form-field-success'
                          : ''
                    }`}
                    type="text"
                    name="first_name"
                    placeholder={t('page.admin_user_first_name_placeholder')}
                    onChange={formik.handleChange}
                    onBlur={formik.onBlur}
                    value={formik.values.first_name}
                  />
                  <div className="form-field-error-text">
                    {formik.touched.first_name && formik.errors.first_name ? (
                      <div>{t(formik.errors.first_name)}</div>
                    ) : null}
                  </div>
                </Form.Group>
              </Col>
              <Col lg={6}>
                <Form.Group>
                  <Form.Label className="field-label field-label-top">
                    {t('page.admin_user_last_name_label')}
                  </Form.Label>
                  <Form.Control
                    className={`form-field-height ${
                      formik.touched.last_name && formik.errors.last_name
                        ? 'form-field-error'
                        : formik.touched.last_name && !formik.errors.last_name
                          ? 'form-field-success'
                          : ''
                    }`}
                    type="text"
                    name="last_name"
                    placeholder={t('page.admin_user_last_name_placeholder')}
                    onChange={formik.handleChange}
                    onBlur={formik.onBlur}
                    value={formik.values.last_name}
                  />
                  <div className="form-field-error-text">
                    {formik.touched.last_name && formik.errors.last_name ? (
                      <div>{t(formik.errors.last_name)}</div>
                    ) : null}
                  </div>
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col lg={6}>
                <Form.Group>
                  <Form.Label className="field-label field-label-top">
                    {t('page.admin_users_email_label')}
                  </Form.Label>
                  <Form.Control
                    className={`form-field-height ${
                      formik.touched.email && formik.errors.email
                        ? 'form-field-error'
                        : formik.touched.email && !formik.errors.email
                          ? 'form-field-success'
                          : ''
                    }`}
                    type="text"
                    name="email"
                    placeholder={t('page.admin_users_email_placeholder')}
                    onChange={formik.handleChange}
                    onBlur={formik.onBlur}
                    value={formik.values.email}
                  />
                  <div className="form-field-error-text">
                    {formik.touched.email && formik.errors.email ? (
                      <div>{t(formik.errors.email)}</div>
                    ) : null}
                  </div>
                </Form.Group>
              </Col>
              <Col lg={6}>
                <Form.Group>
                  <Form.Label className="field-label field-label-top">
                    {t('page.admin_user_phone_label')}
                  </Form.Label>
                  <Row>
                    <Col lg={6} xs={6}>
                      <Select
                        styles={customSelectStyles}
                        name="country_id"
                        value={defaultValue(
                          optionsCountry,
                          formik.values.country_id
                        )}
                        defaultValue={formik.values.country_id}
                        onChange={selectedOption => {
                          if (selectedOption !== null) {
                            formik.setFieldValue(
                              'country_id',
                              selectedOption.value
                            );
                          } else {
                            formik.setFieldValue('country_id', '');
                          }
                        }}
                        className={`contry-code${
                          formik.touched.country_id && formik.errors.country_id
                            ? 'form-field-error'
                            : formik.touched.country_id &&
                                !formik.errors.country_id
                              ? 'form-field-success'
                              : ''
                        }`}
                        options={
                          countryIsLoad ? optionsCountry : optionsCountry
                        }
                      />
                      <div className="form-field-error-text">
                        {formik.touched.country_id &&
                        formik.errors.country_id ? (
                          <div>{t(formik.errors.country_id)}</div>
                        ) : null}
                      </div>
                    </Col>
                    <Col lg={6} xs={6}>
                      <PhoneNumberInput
                        className={`contant-number ${
                          formik.touched.phone && formik.errors.phone
                            ? 'form-field-error'
                            : formik.touched.phone && !formik.errors.phone
                              ? 'form-field-success'
                              : ''
                        }`}
                        type="text"
                        name="phone"
                        placeholder={t('page.admin_user_phone_placeholder')}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.phone}
                      />
                      <div className="form-field-error-text">
                        {formik.touched.phone && formik.errors.phone ? (
                          <div>{t(formik.errors.phone)}</div>
                        ) : null}
                      </div>
                    </Col>
                  </Row>
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col lg={6}>
                <Form.Group className={'mb-4'}>
                  <Form.Label className="field-label field-label-top">
                    {t('page.admin_user_module_label')}
                  </Form.Label>
                  <Select
                    name="permission_ids"
                    options={optionsUserModule}
                    isMulti={true}
                    styles={customSelectStyles}
                    value={defaultValue(
                      optionsUserModule,
                      formik.values.permission_ids.split(',')
                    )}
                    onChange={selectedOption => {
                      const permissionArr = [];
                      selectedOption &&
                        selectedOption?.map(op => {
                          permissionArr.push(op.value);
                          return permissionArr;
                        });
                      const strVal = permissionArr.join(',');
                      formik.setFieldValue('permission_ids', strVal);
                    }}
                  />
                  <div className="form-field-error-text">
                    {formik.touched.permission_ids &&
                    formik.errors.permission_ids ? (
                      <div className="input-error-message">
                        {t(formik.errors.permission_ids)}
                      </div>
                    ) : null}
                  </div>
                </Form.Group>
              </Col>
            </Row>
            <div className="primary-button">
              <span className="link-center" onClick={handleCancel}>
                {t('page.admin_user_cancel_button_text')}
              </span>
              <TNButton
                type="submit"
                loading={isLoading}
                isdirtyform={formik.dirty && formik.dirty !== undefined ? 1 : 0}
              >
                {t('page.admin_user_save_button_text')}
              </TNButton>
            </div>
          </Form>
        </div>
      </Card>
    </>
  );
};
EditAdminPage.propTypes = {
  columns: PropTypes.any,
  data: PropTypes.any,
  paginationData: PropTypes.any,
  t: PropTypes.func,
};
export default EditAdminPage;
