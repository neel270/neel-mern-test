import * as Yup from 'yup';
const validationSchema = Yup.object({
  old_password: Yup.string().required(
    'page.change_old_password_validation_required'
  ),
  new_password: Yup.string()
    .required('page.change_new_password_validation_required')
    .matches(
      /^(?=.*[A-Z])(?=.*?[a-z])(?=.*\d)(?=.*[#?!@$%^&*-])[A-Za-z\d#?!@$%^&*-]{8,}$/,
      'page.change_new_password_validation_matches'
    ),
  confirm_password: Yup.string()
    .required('page.change_confirm_password_validation_required')
    .matches(
      /^(?=.*[A-Z])(?=.*?[a-z])(?=.*\d)(?=.*[#?!@$%^&*-])[A-Za-z\d#?!@$%^&*-]{8,}$/,
      'page.change_confirm_password_validation_matches'
    )
    .oneOf(
      [Yup.ref('new_password'), null],
      'page.change_confirm_password_validation_oneOf'
    ),
});

export default validationSchema;
