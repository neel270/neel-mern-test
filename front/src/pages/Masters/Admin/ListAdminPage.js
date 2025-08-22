/* eslint-disable react/no-unknown-property */
import { faClose } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Formik } from 'formik';
import moment from 'moment';
import PropTypes from 'prop-types';
import { useEffect, useMemo, useState } from 'react';
import { Form, Row, Col, Button } from 'react-bootstrap';
import { confirmAlert } from 'react-confirm-alert';
import { useNavigate } from 'react-router-dom';
import Select from 'react-select';
import { toast } from 'react-toastify';

import {
  TNBreadCrumb,
  TNButton,
  TNDatePicker,
  TNTable,
} from 'common/components';
import {
  customSelectStyles,
  dateFormatCommon,
  formatPhoneNumber,
  setFormatUtcDate,
} from 'helpers';
import {
  useAdminList,
  useAdminUserDelete,
  useAdminUserStatusChange,
} from 'hooks';

import validationSchema from './StatusUpdateValidations';

const ListAdminPage = ({ t }) => {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  /**
   * setting state values to local storage,
   */
  const [currentPage, setCurrentPage] = useState(
    localStorage.adminUserTable !== undefined &&
      localStorage.adminUserTable !== ''
      ? JSON.parse(localStorage.adminUserTable).currentPage
      : 1
  );
  const [searchText, setSearchText] = useState(
    localStorage.adminUserTable !== undefined &&
      localStorage.adminUserTable !== ''
      ? JSON.parse(localStorage.adminUserTable).searchText
      : ''
  );
  const [paginationData, setPaginationData] = useState(null);
  const [selectedAdminStatus, setSelectedAdminStatus] = useState(
    localStorage.adminUserTable !== undefined &&
      localStorage.adminUserTable !== ''
      ? JSON.parse(localStorage.adminUserTable).selectedAdminStatus
      : ''
  );
  const [selectedProfileStatus, setSelectedProfileStatus] = useState(
    localStorage.adminUserTable !== undefined &&
      localStorage.adminUserTable !== ''
      ? JSON.parse(localStorage.adminUserTable).selectedProfileStatus
      : ''
  );
  const [fromDate, setFromDate] = useState(
    localStorage.adminUserTable !== undefined &&
      localStorage.adminUserTable !== '' &&
      JSON.parse(localStorage.adminUserTable).fromDate !== ''
      ? new Date(JSON.parse(localStorage.adminUserTable).fromDate)
      : ''
  );
  const [toDate, setToDate] = useState(
    localStorage.adminUserTable !== undefined &&
      localStorage.adminUserTable !== '' &&
      JSON.parse(localStorage.adminUserTable).toDate !== ''
      ? new Date(JSON.parse(localStorage.adminUserTable).toDate)
      : ''
  );

  /**
   * Default Options for Admin Status
   */
  const adminOptions = [
    { value: '', label: `${t('page.admin_select_admin_status')}` },
    { value: 1, label: `${t('page.admin_active_status_name')}` },
    { value: 2, label: `${t('page.admin_in_active_status_name')}` },
  ];
  useEffect(() => {
    const adminUserTable = {
      searchText: searchText,
      currentPage: currentPage,
      selectedAdminStatus: selectedAdminStatus,
      selectedProfileStatus: selectedProfileStatus,
      fromDate: fromDate,
      toDate: toDate,
    };
    localStorage.adminUserTable = JSON.stringify(adminUserTable);
  }, [
    currentPage,
    searchText,
    selectedAdminStatus,
    selectedProfileStatus,
    fromDate,
    toDate,
  ]);

  /**
   * !This block will call on click clear Data and it will clear all the data including date
   */
  const handleClearFilter = () => {
    setSearchText('');
    setCurrentPage(1);
    setSelectedAdminStatus('');
    setSelectedProfileStatus('');
    localStorage.removeItem('adminUserTable');
  };
  /**
   * !This block will call on click clear date
   */
  const clearDateFilter = () => {
    setFromDate('');
    setToDate('');
    setCurrentPage(1);
  };
  /**
   * BreadCum labels and links
   */ const breadCrumbArray = [
    {
      label: t('page.admin_user_list_label'),
      link: '/admin/list',
      active: '',
    },
  ];

  /**
   * !This Function will call when user clicks on Edit Button
   * @param {*} tData which is current element of button
   */
  const handleEditClick = tData => {
    const user_id = tData.currentTarget.getAttribute('user_id');
    navigate(`/admin/user/edit/${user_id}`);
  };

  /**
   * !This Function will call when user clicks on Edit Button
   * @param {*} tData which is current element of button
   */
  const handleViewClick = tData => {
    const user_id = tData.currentTarget.getAttribute('user_id');
    navigate(`/admin/user/view/${user_id}`);
  };

  /**
   * This function will call on Add User button and will take user to the add page of Admin Users
   */
  const addUsers = () => {
    navigate('/admin/user/add');
  };

  /**
   * This function will call on status click, and will display alert,
   * and will call status update API after confirmation
   */
  const handleStatusClick = tData => {
    const user_id = tData.currentTarget.getAttribute('user_id');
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
              <h2>{t('page.admin_user_status_alert_popup_message')}</h2>
              <Formik
                initialValues={{ reason: '' }}
                enableReinitialize
                validationSchema={validationSchema}
                onSubmit={async values => {
                  const reason = values.reason;
                  doUpdateAdminStatusAdmin({ user_id, reason });
                  onClose();
                  setCurrentPage(1);
                }}
              >
                {({
                  handleSubmit,
                  values,
                  touched,
                  errors,
                  handleChange,
                  handleBlur,
                }) => {
                  return (
                    <Form onSubmit={handleSubmit}>
                      <Form.Group>
                        <Form.Control
                          placeholder="Mension reason"
                          className={`mt-3 mb-2 ${
                            touched.reason && errors.reason
                              ? 'form-field-error'
                              : touched.reason && !errors.reason
                                ? 'form-field-success'
                                : ''
                          }`}
                          name="reason"
                          type="text"
                          as="textarea"
                          row={4}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          value={values?.reason}
                        />
                        <div className="form-field-error-text text-start">
                          {touched.reason && errors.reason ? (
                            <div>{t(errors.reason)}</div>
                          ) : null}
                        </div>
                      </Form.Group>
                      <Button type="submit" className="table-delete-button">
                        {t('page.admin_user_alert_popup_yes_button')}
                      </Button>
                      <Button
                        className="table-primary-button"
                        onClick={onClose}
                      >
                        {t('page.admin_user_alert_popup_no_button')}
                      </Button>
                    </Form>
                  );
                }}
              </Formik>
            </div>
          </div>
        );
      },
    });
  };

  /**
   * This function will call on click of delete button, and will display alert,
   * and will call status update API after confirmation
   */
  const handleDeleteClick = tData => {
    const user_id = tData.currentTarget.getAttribute('user_id');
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
              <h2>{t('page.delete_user_alert_popup_message')}</h2>
              <Button
                className="table-delete-button"
                onClick={() => {
                  doDeleteAdmin({ user_id });
                  onClose();
                }}
              >
                {t('page.alert_popup_yes_button')}
              </Button>
              <Button className="table-primary-button" onClick={onClose}>
                {t('page.alert_popup_no_button')}
              </Button>
            </div>
          </div>
        );
      },
    });
  };

  /**
   * !This Block is making Headers for the column
   * @param Not Required
   */

  const columnsjson = [
    {
      header: `${t('page.cms_created_at')}`,
      accessorKey: 'created_at_tz',
      id: 'created_at_tz',
      disableSortBy: false,
      cell: ({ row }) => {
        return <span>{setFormatUtcDate(row.original.created_at_tz)}</span>;
      },
    },
    {
      header: `${t('page.admin_user_full_name_label')}`,
      accessorKey: 'first_name',
      id: 'first_name',
      disableSortBy: true,
      cell: ({ row }) => {
        return (
          <span>
            {row.original.first_name} {row.original.last_name}
          </span>
        );
      },
    },
    {
      header: `${t('page.admin_user_email_label')}`,
      accessorKey: 'email',
      id: 'email',
      disableSortBy: true,
    },
    {
      header: `${t('page.admin_user_phone_label')}`,
      accessorKey: 'phone',
      id: 'phone',
      disableSortBy: true,
      cell: ({ row }) =>
        row.original.phone && (
          <span>{`+${row.original.countries.phone_code} - ${formatPhoneNumber(
            row.original.phone
          )}`}</span>
        ),
    },
    {
      header: <span>{t('page.admin_admin_status_label')}</span>,
      accessorKey: 'admin_status',
      id: 'admin_status',
      disableSortBy: true,
      cell: ({ row }) => {
        return (
          <div>
            <span
              className={
                row.original.admin_status === 1
                  ? 'status-active'
                  : 'status-inactive'
              }
              type="user"
              user_id={row.original.user_id}
              onClick={handleStatusClick.bind(this)}
            >
              {t(
                row.original.admin_status === 1
                  ? 'page.admin_user_active_status_name'
                  : 'page.admin_user_in_active_status_name'
              )}
            </span>
          </div>
        );
      },
    },
    {
      header: `${t('page.admin_action_column')}`,
      accessorKey: 'user_id',
      id: 'user_id',
      cell: ({ row }) => {
        return (
          <div className="action_btn">
            <TNButton
              className="table-primary-button"
              user_id={row.original.user_id}
              onClick={handleViewClick.bind(this)}
            >
              {t('page.admin_user_action_button_text_view')}
            </TNButton>
            <TNButton
              className="table-primary-button"
              user_id={row.original.user_id}
              onClick={handleEditClick.bind(this)}
            >
              {t('page.admin_user_action_button_text_edit')}
            </TNButton>
            <TNButton
              className="table-delete-button btn btn-primary"
              user_id={row.original.user_id}
              onClick={handleDeleteClick.bind(this)}
            >
              {t('page.admin_user_action_button_text_delete')}
            </TNButton>
          </div>
        );
      },
      disableSortBy: true,
    },
  ];

  /**
   * !This API will call while Page Load and set data. Once data load we are updating State
   */
  const { refetch, isLoading } = useAdminList(
    {
      page: currentPage,
      search_text: searchText,
      admin_status: selectedAdminStatus,
      profile_status: selectedProfileStatus,
      from_date: fromDate !== '' ? moment(fromDate).format('YYYY-MM-DD') : '',
      to_date: toDate !== '' ? moment(toDate).format('YYYY-MM-DD') : '',
    },
    res => {
      setData(res.data.admin_list);
      setPaginationData(res.data.pagination);
    }
  );

  /**
   * !This API will call when user clicks on Status Button, and will update the state after suceess API call
   */
  const { mutate: doUpdateAdminStatusAdmin } = useAdminUserStatusChange(
    response => {
      toast.success(response.message);
      setTimeout(function () {
        refetch();
      }, 500);
    }
  );

  /**
   * !This API will call when user clicks on Status Button, and will update the state after suceess API call
   */
  const { mutate: doDeleteAdmin } = useAdminUserDelete(response => {
    toast.success(response.message);
    setTimeout(function () {
      refetch();
    }, 500);
  });

  const columns = useMemo(() => columnsjson, []);
  /**
   * This function will set current page of table
   */
  const pageIndexHandle = pageIndex => {
    setCurrentPage(pageIndex + 1);
  };
  /**
   * This function will run when user enter something in search input
   */
  const handleSearch = search_text => {
    setSearchText(search_text.target.value);
    setCurrentPage(1);
  };

  return (
    <>
      <TNBreadCrumb breadCrumbArray={breadCrumbArray} />
      <Row>
        <Col lg={12}>
          <div className="filter">
            <Form.Group controlId="search" className="filter-field-space">
              <Form.Control
                placeholder={t('page.admin_users_search_placeholder')}
                className="filter-column form-field"
                onKeyUp={handleSearch}
                onChange={handleSearch}
                value={searchText}
              />
            </Form.Group>
            <Button
              type="button"
              onClick={handleClearFilter}
              className="secondary-remove-button filter-field-space ml-0"
            >
              {t('page.admin_users_cancel_search_button')}
            </Button>
            <div className="table-add-button filter-field-space">
              <TNButton loading={false} type="button" onClick={addUsers}>
                {t('page.admin_users_add_button')}
              </TNButton>
            </div>
          </div>
        </Col>
        <Col lg={12}>
          <div className="filter">
            <Form.Group className="filter-field-space">
              <Select
                styles={customSelectStyles}
                className="filter-column"
                options={adminOptions}
                value={adminOptions.filter(
                  option => option.value === selectedAdminStatus
                )}
                onChange={selectedOption => {
                  setSelectedAdminStatus(selectedOption.value);
                  setCurrentPage(1);
                }}
              />
            </Form.Group>
          </div>
          <div className="filter">
            <Form.Label className="field-label date-picker-label">
              {t('page.admin_users_from_date_label')}
            </Form.Label>
            <Form.Group className="filter-field-space">
              <TNDatePicker
                className="form-control filter-column"
                placeholderText={dateFormatCommon().toUpperCase()}
                selected={fromDate ? new Date(fromDate) : ''}
                onChange={date => {
                  setFromDate(date);
                  setCurrentPage(1);
                }}
                maxDate={
                  toDate !== '' && toDate !== undefined ? toDate : new Date()
                }
              />
            </Form.Group>
            <Form.Label className="field-label date-picker-label">
              {t('page.admin_users_to_date_label')}
            </Form.Label>
            <Form.Group className="filter-field-space">
              <TNDatePicker
                className="form-control filter-column"
                placeholderText={dateFormatCommon().toUpperCase()}
                minDate={fromDate ? new Date(fromDate) : new Date()}
                selected={toDate ? new Date(toDate) : ''}
                onChange={date => {
                  setToDate(date);
                  setCurrentPage(1);
                }}
              />
            </Form.Group>
            <Button
              type="button"
              onClick={clearDateFilter}
              className="secondary-remove-button filter-field-space ml-0"
            >
              {t('page.admin_users_clear_date_search_button')}
            </Button>
          </div>
        </Col>
      </Row>
      <h1>{t('page.admin_users_list_label')}</h1>
      <TNTable
        columns={columns}
        data={data}
        paginationData={paginationData}
        onSelectPage={pageIndexHandle}
        t={t}
        pageIndexGet={currentPage - 1}
        key={Math.floor(Math.random() * (1000 - 1 + 1) + 1)}
        isLoading={isLoading}
      />
    </>
  );
};
ListAdminPage.propTypes = {
  columns: PropTypes.any,
  data: PropTypes.any,
  paginationData: PropTypes.any,
  t: PropTypes.func,
  value: PropTypes.any,
  row: PropTypes.any,
};
export default ListAdminPage;
