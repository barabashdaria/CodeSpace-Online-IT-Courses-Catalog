import { request } from '../api/http.js';

export class ItemService {
  async list() { return request('/topic5/courses'); }
  async one(id) { return request(`/topic5/courses/${encodeURIComponent(id)}`); }
  async categories() { return request('/topic5/categories'); }
  async enroll(payload) { return request('/topic5/enrollments', { method: 'POST', data: payload }); }
  async like(item) {
    return request(`/topic5/courses/${item.id}`, { method: 'PATCH', data: { likes: item.likes } });
  }
}
