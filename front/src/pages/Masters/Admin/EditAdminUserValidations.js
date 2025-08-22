import Yup from 'helpers/customValidation';

const validationSchema = Yup.object({
  first_name: Yup.string('page.admin_user_first_name_required').required(
    'page.admin_user_first_name_required'
  ),
  last_name: Yup.string('page.admin_user_last_name_required').required(
    'page.admin_user_last_name_required'
  ),
  email: Yup.string('page.admin_user_email_required')
    .required('page.admin_user_email_required')
    .email('page.admin_user_email_valid_validation'),
  phone: Yup.string()
    .required('page.admin_user_phone_required')
    .phonecheck('page.admin_user_mobile_number_match'),
  permission_ids: Yup.string(
    'page.admin_user_permission_ids_required'
  ).required('page.admin_user_permission_ids_required'),
  country_id: Yup.string('page.admin_user_country_id_required').required(
    'page.admin_user_country_id_required'
  ),
});

export default validationSchema;
