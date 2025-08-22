const createError = require('http-errors');
// Removed i18next dependency
const jwt = require('jsonwebtoken');
const { isEmpty } = require('lodash');

const { log } = require('../helpers/logs.helper');
const models = require('../models/index');
// const { errorResponse } = require('../helpers/response.helper');

const accessToken = payload =>
  new Promise((resolve, reject) => {
    const options = {
      expiresIn: process.env.JWT_ACCESS_TOKEN_EXPIRY,
      issuer: process.env.APP_DOMAIN,
    };

    jwt.sign(
      payload,
      process.env.JWT_ACCESS_TOKEN_SECRET,
      options,
      (error, token) => {
        console.log(error, 'JWT generation error');
        if (error) {
          reject(createError.InternalServerError());
        }
        resolve(token);
      }
    );
  });

const refreshToken = payload =>
  new Promise((resolve, reject) => {
    const options = {
      // expiresIn: process.env.JWT_REFRESH_TOKEN_EXPIRY,
      issuer: process.env.APP_DOMAIN,
    };
    jwt.sign(
      payload,
      process.env.JWT_REFRESH_TOKEN_SECRET,
      options,
      (error, token) => {
        if (error) {
          reject(createError.InternalServerError());
        }
        resolve(token);
      }
    );
  });

const verifyAccessToken = async (req, res, next) => {
  if (!req.headers.authorization) {
    return next(createError.Unauthorized('Authentication required'));
  }

  const authHeader = req.headers.authorization || '';
  const organization_id = req.headers.clinicid || '';
  const user_type = req.headers.usertype || '';
  const bearerToken = authHeader.split(' ');
  const token = bearerToken[1] || '';
  let payload_data = {};
  let message = 'Unauthorized';
  let isAccess = true;
  jwt.verify(token, process.env.JWT_ACCESS_TOKEN_SECRET, (error, payload) => {
    if (error) {
      isAccess = false;
      if (error.name === 'TokenExpiredError') {
        message = 'Token expired';
      } else if (error.name === 'JsonWebTokenError') {
        message = 'Unauthorized';
      } else {
        message = error.message;
      }
    }
    payload_data = payload;
    if (organization_id && payload.user.user_type !== 2) {
      payload_data.user.organization_id = organization_id;
    }
    if (user_type) {
      payload_data.user.selected_user_type = user_type;
    }

    return payload_data;
  });
  if (!isAccess) {
    return next(createError(401, message));
  }
  if (Object.values(payload_data).length !== 0) {
    req.payload = payload_data;
    if (payload_data) {
      const user = await models.Users.findById(payload_data.user.user_id);
      if (!user) {
        return next(createError(414, 'Account not found'));
      }
    }
  }
  return next();
};
const verifyCustomToken = async (req, res, next) => {
  if (!req.headers.authorization) {
    return next(createError.Unauthorized('Authentication required'));
  }
  const authHeader = req.headers.authorization || '';
  const bearerToken = authHeader.split(' ');
  const tokens = bearerToken[1] || '';
  const parseJwt = token => {
    try {
      return JSON.parse(atob(token.split('.')[1]));
    } catch (error) {
      log('JWT_ERROR', 'Failed to parse JWT', {
        error: error.message,
        token: tokens,
      });
      return next(createError.Unauthorized('Authentication required'));
    }
  };
  const decodedJwt = parseJwt(tokens);
  req.payload = decodedJwt;
  return next();
};
const verifyTokenAndByPass = async (req, res, next) => {
  if (isEmpty(req.headers.authorization)) return next();
  console.log(req.headers.authorization, 'req.headers.authorization');
  const authHeader = req.headers.authorization || '';
  const bearerToken = authHeader.split(' ');
  const token = bearerToken[1] || '';
  let payload_data = {};
  let isAccess = true;
  jwt.verify(token, process.env.JWT_ACCESS_TOKEN_SECRET, (error, payload) => {
    if (error) {
      isAccess = false;
    }
    payload_data = payload;
    return payload_data;
  });
  if (!isAccess) {
    return next();
  }
  console.log(payload_data);
  if (!isEmpty(payload_data) && !isEmpty(payload_data.user)) {
    req.payload = payload_data;
    if (payload_data) {
      const user = await models.Users.findById(payload_data.user.user_id);
      if (!user) {
        return next();
      }
    }
  }
  return next();
};
const verifyRefreshToken = refreshTokenData =>
  new Promise((resolve, reject) => {
    jwt.verify(
      refreshTokenData,
      process.env.JWT_REFRESH_TOKEN_SECRET,
      (error, payload) => {
        if (error) {
          reject(createError.Unauthorized());
        }
        resolve(payload);
      }
    );
  });

/**
 * Generate User Token Payload
 */
const generateUserTokenPayload = async user => {
  const payload = {
    user: {
      user_id: user.user_id || user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
    },
    created_at: new Date(),
  };
  return payload;
};

module.exports = {
  accessToken,
  verifyAccessToken,
  refreshToken,
  verifyTokenAndByPass,
  verifyRefreshToken,
  generateUserTokenPayload,
  verifyCustomToken,
};
