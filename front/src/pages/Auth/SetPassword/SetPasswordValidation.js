import * as Yup from 'yup';
const validationSchema = Yup.object({
  new_password: Yup.string()
    .required('page.admin_user_set_password_password_validation_required')
    .matches(
      /^(?=.*[A-Za-z])(?=.*\d)(?=.*)[A-Za-z\d@$!%*#?&]{6,}$/,
      'page.admin_user_set_password_password_validation_matches'
    ),
  confirm_password: Yup.string()
    .required(
      'page.admin_user_set_confirm_password_confirm_validation_required'
    )
    .matches(
      /^(?=.*[A-Za-z])(?=.*\d)(?=.*)[A-Za-z\d@$!%*#?&]{6,}$/,
      'page.admin_user_set_password_confirm_password_validation_matches'
    )
    .oneOf(
      [Yup.ref('new_password'), null],
      'page.admin_user_set_password_confirm_password_validation_oneOf'
    ),
});

export default validationSchema;
