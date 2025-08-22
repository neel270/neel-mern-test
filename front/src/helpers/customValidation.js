import * as Yup from 'yup';
Yup.addMethod(Yup.string, 'phonecheck', function (errorMessage) {
  return this.test(`test-phone`, errorMessage, function (value) {
    const phoneRegExp = /^\(\d{3}\) \d{3}-\d{4}$/;
    if (value) {
      return (
        (phoneRegExp.test(value) && value.length === 14) ||
        (/^\d+$/.test(value) && value.length === 10)
      );
    }
    return true;
  });
});
Yup.addMethod(Yup.mixed, 'file_type', function (errorMessage) {
  return this.test(`test-file_type`, errorMessage, function (value) {
    if (typeof value === 'string') {
      return true;
    }
    const isValid = ['image/jpg', 'image/jpeg', 'image/png'];
    if (value !== undefined) {
      return value && isValid.includes(value.type);
    }
  });
});
Yup.addMethod(Yup.mixed, 'multiple_file_check', function (errorMessage) {
  return this.test(`test-multiple_file_check`, errorMessage, function (value) {
    const isValid = ['image/jpg', 'image/jpeg', 'image/png'];
    const checkarr = [];
    if (!value) return true;
    for (const key in value) {
      if (
        value[key].image !== undefined &&
        typeof value[key].image === 'string'
      ) {
        checkarr.push(true);
      } else {
        checkarr.push(value && isValid.includes(value[key].type));
      }
    }
    if (checkarr.filter((item, i, ar) => ar.indexOf(item) === i).length > 1) {
      return false;
    }
    return true;
  });
});
Yup.addMethod(Yup.string, 'maxlength', function (errorMessage) {
  return this.test(`text-maxlength`, errorMessage, function (value) {
    if (value > 999 || value < 0) {
      return false;
    } else {
      return true;
    }
  });
});
Yup.addMethod(Yup.string, 'priceValidation', function (errorMessage) {
  return this.test(`test-priceValidation`, errorMessage, function (value) {
    const priceValidationRegExp = /^\d{1,3}(\.\d{1,8})?$/;
    if (value && value.length > 0) {
      return priceValidationRegExp.test(value);
    }
    return true;
  });
});
Yup.addMethod(Yup.string, 'maxlengthPriceShippingfee', function (errorMessage) {
  return this.test(`text-maxlength`, errorMessage, function (value) {
    if (value > 999 || value < 0) {
      return false;
    } else {
      return true;
    }
  });
});
Yup.addMethod(
  Yup.string,
  'priceShippingfeeValidation',
  function (errorMessage) {
    return this.test(`test-priceValidation`, errorMessage, function (value) {
      const priceValidationRegExp = /^\d{1,3}(\.\d{1,8})?$/;
      if (value && value.length > 0) {
        return priceValidationRegExp.test(value);
      }
      return true;
    });
  }
);
export default Yup;
