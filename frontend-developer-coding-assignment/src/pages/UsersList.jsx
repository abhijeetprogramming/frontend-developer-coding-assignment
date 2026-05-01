import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import Modal from '../components/Modal';
import UserForm from '../components/UserForm';
import ConfirmDialog from '../components/ConfirmDialog';
import Toast from '../components/Toast';
import SkeletonLoader from '../components/SkeletonLoader';
import './UsersList.css';

const UsersList = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterGender, setFilterGender] = useState('');
  const [filterRole, setFilterRole] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalUsers, setTotalUsers] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState({ isOpen: false, user: null });
  const [toast, setToast] = useState(null);

  const usersPerPage = 10;

  useEffect(() => {
    fetchUsers();
  }, [currentPage]);

  useEffect(() => {
    applyFiltersAndSort();
  }, [users, searchQuery, filterGender, filterRole, sortBy]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const skip = (currentPage - 1) * usersPerPage;
      const data = await api.getUsers(usersPerPage, skip);
      setUsers(data.users);
      setTotalUsers(data.total);
    } catch (err) {
      setError(err.message);
      showToast('Failed to load users', 'error');
    } finally {
      setLoading(false);
    }
  };

  const applyFiltersAndSort = () => {
    let result = [...users];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(user =>
        user.firstName.toLowerCase().includes(query) ||
        user.lastName.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query)
      );
    }

    // Gender filter
    if (filterGender) {
      result = result.filter(user => user.gender === filterGender);
    }

    // Role filter
    if (filterRole) {
      result = result.filter(user => user.role === filterRole);
    }

    // Sorting
    if (sortBy === 'name-asc') {
      result.sort((a, b) => a.firstName.localeCompare(b.firstName));
    } else if (sortBy === 'name-desc') {
      result.sort((a, b) => b.firstName.localeCompare(a.firstName));
    } else if (sortBy === 'age-asc') {
      result.sort((a, b) => a.age - b.age);
    } else if (sortBy === 'age-desc') {
      result.sort((a, b) => b.age - a.age);
    }

    setFilteredUsers(result);
  };

  const handleAddUser = () => {
    setEditingUser(null);
    setIsModalOpen(true);
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  const handleDeleteUser = (user) => {
    setDeleteConfirm({ isOpen: true, user });
  };

  const confirmDelete = async () => {
    try {
      await api.deleteUser(deleteConfirm.user.id);
      setUsers(users.filter(u => u.id !== deleteConfirm.user.id));
      showToast('User deleted successfully', 'success');
    } catch (err) {
      showToast('Failed to delete user', 'error');
    } finally {
      setDeleteConfirm({ isOpen: false, user: null });
    }
  };

  const handleSubmitUser = async (formData) => {
    try {
      if (editingUser) {
        const updated = await api.updateUser(editingUser.id, formData);
        setUsers(users.map(u => u.id === editingUser.id ? { ...u, ...updated } : u));
        showToast('User updated successfully', 'success');
      } else {
        const newUser = await api.addUser(formData);
        setUsers([newUser, ...users]);
        showToast('User added successfully', 'success');
      }
      setIsModalOpen(false);
      setEditingUser(null);
    } catch (err) {
      showToast(editingUser ? 'Failed to update user' : 'Failed to add user', 'error');
    }
  };

  const showToast = (message, type) => {
    setToast({ message, type });
  };

  const handleViewUser = (userId) => {
    navigate(`/user/${userId}`);
  };

  const totalPages = Math.ceil(totalUsers / usersPerPage);

  const getUniqueRoles = () => {
    const roles = users.map(u => u.role);
    return [...new Set(roles)];
  };

  if (error && !users.length) {
    return (
      <div className="error-container">
        <h2>Error Loading Users</h2>
        <p>{error}</p>
        <button className="btn btn-primary" onClick={fetchUsers}>Retry</button>
      </div>
    );
  }

  return (
    <div className="users-list-page">
      <header className="page-header sticky-header">
        <div className="header-content">
          <h1>User Management Dashboard</h1>
          <button className="btn btn-primary" onClick={handleAddUser}>
            + Add User
          </button>
        </div>
      </header>

      <div className="filters-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filters-row">
          <select
            value={filterGender}
            onChange={(e) => setFilterGender(e.target.value)}
            className="filter-select"
          >
            <option value="">All Genders</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>

          <select
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
            className="filter-select"
          >
            <option value="">All Roles</option>
            {getUniqueRoles().map(role => (
              <option key={role} value={role}>{role}</option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="filter-select"
          >
            <option value="">Sort By</option>
            <option value="name-asc">Name (A-Z)</option>
            <option value="name-desc">Name (Z-A)</option>
            <option value="age-asc">Age (Low-High)</option>
            <option value="age-desc">Age (High-Low)</option>
          </select>
        </div>
      </div>

      {loading ? (
        <SkeletonLoader count={10} />
      ) : (
        <>
          <div className="users-container">
            {filteredUsers.length === 0 ? (
              <div className="no-results">
                <p>No users found matching your criteria</p>
              </div>
            ) : (
              filteredUsers.map(user => (
                <div key={user.id} className="user-card">
                  <div className="user-avatar">
                    <img src={user.image} alt={`${user.firstName} ${user.lastName}`} />
                  </div>
                  <div className="user-info">
                    <h3>{user.firstName} {user.lastName}</h3>
                    <p className="user-email">{user.email}</p>
                    <p className="user-phone">{user.phone}</p>
                    <p className="user-company">{user.company?.name}</p>
                    <span className="user-role">{user.role}</span>
                  </div>
                  <div className="user-actions">
                    <button
                      className="btn btn-view"
                      onClick={() => handleViewUser(user.id)}
                      title="View Details"
                    >
                      View
                    </button>
                    <button
                      className="btn btn-edit"
                      onClick={() => handleEditUser(user)}
                      title="Edit User"
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-delete"
                      onClick={() => handleDeleteUser(user)}
                      title="Delete User"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button
                className="btn btn-secondary"
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
              >
                Previous
              </button>
              <span className="page-info">
                Page {currentPage} of {totalPages}
              </span>
              <button
                className="btn btn-secondary"
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingUser(null);
        }}
        title={editingUser ? 'Edit User' : 'Add New User'}
      >
        <UserForm
          user={editingUser}
          onSubmit={handleSubmitUser}
          onCancel={() => {
            setIsModalOpen(false);
            setEditingUser(null);
          }}
        />
      </Modal>

      <ConfirmDialog
        isOpen={deleteConfirm.isOpen}
        title="Delete User"
        message={`Are you sure you want to delete ${deleteConfirm.user?.firstName} ${deleteConfirm.user?.lastName}? This action cannot be undone.`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteConfirm({ isOpen: false, user: null })}
      />

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default UsersList;
