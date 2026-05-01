import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import './UserDetails.css';

const UserDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchUser();
  }, [id]);

  const fetchUser = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getUser(id);
      setUser(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="user-details-page">
        <div className="details-container">
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading user details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="user-details-page">
        <div className="details-container">
          <div className="error-state">
            <h2>Error Loading User</h2>
            <p>{error || 'User not found'}</p>
            <button className="btn btn-primary" onClick={() => navigate('/')}>
              Back to Users
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="user-details-page">
      <div className="details-header">
        <button className="btn btn-secondary" onClick={() => navigate('/')}>
          ← Back to Users
        </button>
        <h1>User Details</h1>
      </div>

      <div className="details-container">
        <div className="details-card">
          <div className="profile-section">
            <img
              src={user.image}
              alt={`${user.firstName} ${user.lastName}`}
              className="profile-image"
            />
            <h2>{user.firstName} {user.lastName}</h2>
            <span className="user-role-badge">{user.role}</span>
          </div>

          <div className="info-section">
            <h3>Basic Information</h3>
            <div className="info-grid">
              <div className="info-item">
                <span className="info-label">Email</span>
                <span className="info-value">{user.email}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Phone</span>
                <span className="info-value">{user.phone}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Age</span>
                <span className="info-value">{user.age} years</span>
              </div>
              <div className="info-item">
                <span className="info-label">Gender</span>
                <span className="info-value">{user.gender}</span>
              </div>
            </div>
          </div>

          <div className="info-section">
            <h3>Address Information</h3>
            <div className="info-grid">
              <div className="info-item full-width">
                <span className="info-label">Address</span>
                <span className="info-value">{user.address?.address}</span>
              </div>
              <div className="info-item">
                <span className="info-label">City</span>
                <span className="info-value">{user.address?.city}</span>
              </div>
              <div className="info-item">
                <span className="info-label">State</span>
                <span className="info-value">{user.address?.state}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Country</span>
                <span className="info-value">{user.address?.country}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Postal Code</span>
                <span className="info-value">{user.address?.postalCode}</span>
              </div>
            </div>
          </div>

          <div className="info-section">
            <h3>Company Information</h3>
            <div className="info-grid">
              <div className="info-item">
                <span className="info-label">Company Name</span>
                <span className="info-value">{user.company?.name}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Department</span>
                <span className="info-value">{user.company?.department}</span>
              </div>
              <div className="info-item full-width">
                <span className="info-label">Title</span>
                <span className="info-value">{user.company?.title}</span>
              </div>
            </div>
          </div>

          <div className="info-section">
            <h3>Additional Information</h3>
            <div className="info-grid">
              <div className="info-item">
                <span className="info-label">Birth Date</span>
                <span className="info-value">{user.birthDate}</span>
              </div>
              <div className="info-item">
                <span className="info-label">University</span>
                <span className="info-value">{user.university}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Blood Group</span>
                <span className="info-value">{user.bloodGroup}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Height</span>
                <span className="info-value">{user.height} cm</span>
              </div>
              <div className="info-item">
                <span className="info-label">Weight</span>
                <span className="info-value">{user.weight} kg</span>
              </div>
              <div className="info-item">
                <span className="info-label">Eye Color</span>
                <span className="info-value">{user.eyeColor}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;
