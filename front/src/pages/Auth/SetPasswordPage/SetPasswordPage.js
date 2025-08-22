import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useFormik } from 'formik';
import PropTypes from 'prop-types';
import React, { useState } from 'react';
import { Form, InputGroup, Container } from 'react-bootstrap';
import { useNavigate, Link, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

import { TNButton } from 'common/components';
import { LogoUrl } from 'common/layouts';
import { decryptValues } from 'helpers';
import { useSetPassword } from 'hooks';

import validationSchema from './SetPasswordValidation';

const SetPasswordPage = ({ t }) => {
  let { user_id } = useParams();
  const navigate = useNavigate();
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // const currentTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  /**
   * This block will click when user click on set Password API call. If success then we are moving to Login Page
   */
  const { mutate: doSetPassword, isLoading } = useSetPassword(res => {
    setTimeout(() => {
      navigate('/login');
    }, 1000);

    toast.success(res.message);
  });
  /**
   * This Block will execute on Form Submit, provides form fields and validations for that
   */
  const formik = useFormik({
    initialValues: {
      new_password: '',
      confirm_password: '',
    },
    validationSchema,
    onSubmit: values => {
      values.user_id = decryptValues(user_id);
      // values.timezone = currentTimezone;
      doSetPassword(values);
    },
  });

  return (
    <>
      <Container>
        <div className="background-box">
          <div className="admin-login">
            <div className="brand-logo">
              <LogoUrl />
            </div>
            <div>
              <h1 className="page-heading-center">
                {t('page.admin_user_set_password_text')}
              </h1>
            </div>
            <div>
              <Form onSubmit={formik.handleSubmit} className="auth-form">
                <Form.Group className="password-form-group">
                  <InputGroup>
                    <Form.Control
                      name="new_password"
                      placeholder={t(
                        'page.admin_user_set_new_password_placeholder'
                      )}
                      type={showNewPassword ? 'text' : 'password'}
                      className={
                        'auth-icon-field ' +
                        (formik.touched.new_password &&
                        formik.errors.new_password
                          ? 'icon-field-error'
                          : formik.touched.new_password &&
                              !formik.errors.new_password
                            ? 'icon-field-success'
                            : '')
                      }
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.new_password}
                    />
                    <InputGroup.Text
                      className={
                        'auth-input-icon ' +
                        (formik.touched.new_password &&
                        formik.errors.new_password
                          ? 'input-icon-error'
                          : formik.touched.new_password &&
                              !formik.errors.new_password
                            ? 'input-icon-success'
                            : '')
                      }
                    >
                      <FontAwesomeIcon
                        onClick={() =>
                          setShowNewPassword(prevState => !prevState)
                        }
                        icon={showNewPassword ? faEye : faEyeSlash}
                      />
                    </InputGroup.Text>
                  </InputGroup>
                </Form.Group>
                <div className="form-field-error-text">
                  {formik.touched.new_password && formik.errors.new_password ? (
                    <div className="input-error-message">
                      {t(formik.errors.new_password)}
                    </div>
                  ) : null}
                </div>
                <Form.Group className="password-form-group mt-2">
                  <InputGroup>
                    <Form.Control
                      name="confirm_password"
                      placeholder={t(
                        'page.admin_user_set_confirm_password_placeholder'
                      )}
                      type={showConfirmPassword ? 'text' : 'password'}
                      className={
                        'auth-icon-field ' +
                        (formik.touched.confirm_password &&
                        formik.errors.confirm_password
                          ? 'icon-field-error'
                          : formik.touched.confirm_password &&
                              !formik.errors.confirm_password
                            ? 'icon-field-success'
                            : '')
                      }
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.confirm_password}
                    />
                    <InputGroup.Text
                      className={
                        'auth-input-icon ' +
                        (formik.touched.confirm_password &&
                        formik.errors.confirm_password
                          ? 'input-icon-error'
                          : formik.touched.confirm_password &&
                              !formik.errors.confirm_password
                            ? 'input-icon-success'
                            : '')
                      }
                    >
                      <FontAwesomeIcon
                        onClick={() =>
                          setShowConfirmPassword(prevState => !prevState)
                        }
                        icon={showConfirmPassword ? faEye : faEyeSlash}
                      />
                    </InputGroup.Text>
                  </InputGroup>
                </Form.Group>
                <div className="form-field-error-text">
                  {formik.touched.confirm_password &&
                  formik.errors.confirm_password ? (
                    <div className="input-error-message">
                      {t(formik.errors.confirm_password)}
                    </div>
                  ) : null}
                </div>
                <div className="primary-button">
                  <Link to="/login" className="link-center">
                    {t('page.admin_user_set_password_cancel_button_text')}
                  </Link>
                  <TNButton
                    loading={isLoading}
                    className="btn button-rounded auth-submit-button"
                    type="submit"
                  >
                    {t('page.admin_user_set_password_button_text')}
                  </TNButton>
                </div>
              </Form>
            </div>
          </div>
        </div>
      </Container>
    </>
  );
};
SetPasswordPage.propTypes = {
  t: PropTypes.func,
};
export { SetPasswordPage };
