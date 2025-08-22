import * as Yup from 'yup';
const validationSchema = Yup.object({
  reason: Yup.string('page.admin_user_status_update_reason_required')
    .required('page.admin_user_status_update_reason_required')
    .min(5, 'page.admin_user_status_update_reason_validation_min'),
});

export default validationSchema;
