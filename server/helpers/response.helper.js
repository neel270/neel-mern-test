const {
  removeNullDataInResponse,
  translationTextMessage,
} = require('./common.helper');

const successResponse = (req, res, msg, getData = {}, code = 200) => {
  const responseData = removeNullDataInResponse(getData);
  res.status(code).send({
    message: translationTextMessage(msg),
    data: responseData,
  });
};
const errorResponse = async (req, res, msg, getData = {}, code = 422) => {
  if (req.route && code !== 422) {
    if (req.body.password) delete req.body.password;
    if (req.query.password) delete req.query.password;
    // System logging removed - using MongoDB now
    console.log(`Error: ${msg}`, {
      body: req.body,
      query: req.query,
      route: req.route,
    });
  }
  console.log(translationTextMessage(msg), 'errorResponse');
  res.status(code).send({
    message: translationTextMessage(msg),
    data: getData,
  });
};
const errorHandler = error => {
  const { request, response } = error;
  if (response) {
    console.log(response.data);
    if (typeof response.data === 'string') {
      return {
        message: response.data,
        status: response.status,
      };
    }
    const {
      message,
      error_description,
      ModelState,
      errors,
      error: errorMessage,
    } = response.data;
    const { status } = response;
    if (!message && error_description) {
      return {
        message: error_description,
        status,
      };
    }
    console.log(errors, 'dsfsdf');
    console.log(error, 'error');
    if (ModelState && Object.keys(ModelState).length > 0)
      return {
        message: ModelState[Object.keys(ModelState)[0]][0],
        status,
      };
    if (errorMessage)
      return {
        message: errorMessage,
        status,
      };
    return {
      message,
      status,
    };
  }
  if (!response && error instanceof SyntaxError) {
    return {
      message: error.message,
      status: 503,
    };
  }
  if (!response && error.message) {
    return {
      message: error.message,
      status: 503,
    };
  }

  if (request) {
    // request sent but no response received
    return {
      message: 'server time out',
      status: 503,
    };
  }
  if (error && error.message) {
    return { message: error.message.toString(), status: 419 };
  }
  // Something happened in setting up the request that triggered an Error
  return { message: 'opps! something went wrong while setting up request' };
};
const commonResponse = (req, res, params) => {
  if (params.code) {
    return errorResponse(req, res, params.message, params.data, params.code);
  }
  return successResponse(req, res, params.message, params.data, 200);
};
module.exports = {
  successResponse,
  errorResponse,
  errorHandler,
  commonResponse,
};
