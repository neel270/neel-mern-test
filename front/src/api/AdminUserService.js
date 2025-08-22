import client from 'libs/HttpClient';

class AdminUserService {
  static listAdminUser(params) {
    return client.get(`admin/list`, { params });
  }
  static updateStatusAdminUser(request) {
    return client.put(`admin/update-status/`, request);
  }
  static listAdminUserModule(params) {
    return client.get(`admin/users-module`, { params });
  }
  static addAdminUser(request) {
    return client.put('admin/add', request);
  }
  static updateAdminUser(request) {
    return client.put('admin/update', request);
  }
  static deleteAdminUser(request) {
    return client.put('admin/delete', request);
  }
  static viewAdminUser({ user_id }) {
    return client.get(`admin/get/${user_id}`);
  }
}
export { AdminUserService };
