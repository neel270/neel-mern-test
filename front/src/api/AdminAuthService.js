import client from 'libs/HttpClient';

class AdminAuthService {
  static login(loginData) {
    return client.post(`auth/login`, loginData);
  }
  static forgotPassword(request) {
    return client.put(`auth/forgot-password`, request);
  }
  static resendOtp(request) {
    return client.put(`auth/forgot-password/resend-otp`, request);
  }
  static otpVerify(request) {
    return client.put(`auth/verify-forgot-otp`, request);
  }
  static resetPassword(request) {
    return client.patch(`auth/reset-password`, request);
  }
  static genrateRefreshToken(request) {
    return client.get('common/generate-refresh-token', request);
  }
  static setPassword(request) {
    return client.patch('auth/set-password', request);
  }
}

export { AdminAuthService };
