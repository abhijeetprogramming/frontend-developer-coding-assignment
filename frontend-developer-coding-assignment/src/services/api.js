const API_BASE_URL = 'https://dummyjson.com';

export const api = {
  // Get all users with pagination
  getUsers: async (limit = 10, skip = 0) => {
    const response = await fetch(`${API_BASE_URL}/users?limit=${limit}&skip=${skip}`);
    if (!response.ok) throw new Error('Failed to fetch users');
    return response.json();
  },

  // Search users
  searchUsers: async (query) => {
    const response = await fetch(`${API_BASE_URL}/users/search?q=${query}`);
    if (!response.ok) throw new Error('Failed to search users');
    return response.json();
  },

  // Get single user
  getUser: async (id) => {
    const response = await fetch(`${API_BASE_URL}/users/${id}`);
    if (!response.ok) throw new Error('Failed to fetch user');
    return response.json();
  },

  // Add new user
  addUser: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/users/add`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    if (!response.ok) throw new Error('Failed to add user');
    return response.json();
  },

  // Update user
  updateUser: async (id, userData) => {
    const response = await fetch(`${API_BASE_URL}/users/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    if (!response.ok) throw new Error('Failed to update user');
    return response.json();
  },

  // Delete user
  deleteUser: async (id) => {
    const response = await fetch(`${API_BASE_URL}/users/${id}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Failed to delete user');
    return response.json();
  }
};
