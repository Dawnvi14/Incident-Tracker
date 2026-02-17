import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { createIncident } from '../services/api';
import './CreateIncident.css';

const SEVERITIES = ['SEV1', 'SEV2', 'SEV3', 'SEV4'];
const STATUSES = ['OPEN', 'MITIGATED', 'RESOLVED'];
const SERVICES = [
  'Auth Service',
  'Payment Gateway',
  'User API',
  'Notification Service',
  'Search Service',
  'Analytics Engine',
  'CDN',
  'Database Cluster',
  'Load Balancer',
  'Email Service',
  'SMS Service',
  'Chat Service',
  'File Storage',
  'Image Processor',
  'API Gateway'
];

function CreateIncident() {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    title: '',
    service: '',
    severity: '',
    status: 'OPEN',
    owner: '',
    summary: '',
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      const newIncident = await createIncident({
        ...formData,
        owner: formData.owner || null,
        summary: formData.summary || null,
      });
      navigate(`/incident/${newIncident.id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create incident. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-incident">
      <div className="header">
        <Link to="/" className="back-btn">← Back to Incidents</Link>
        <h1>Create New Incident</h1>
      </div>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit} className="incident-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter incident title"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="service">Service *</label>
            <select
              id="service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              required
            >
              <option value="">Select Service</option>
              {SERVICES.map((service) => (
                <option key={service} value={service}>{service}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="severity">Severity *</label>
            <select
              id="severity"
              name="severity"
              value={formData.severity}
              onChange={handleChange}
              required
            >
              <option value="">Select Severity</option>
              {SEVERITIES.map((sev) => (
                <option key={sev} value={sev}>{sev}</option>
              ))}
            </select>
          </div>
          
          <div className="form-group">
            <label htmlFor="status">Status *</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              required
            >
              {STATUSES.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="owner">Owner</label>
            <input
              type="text"
              id="owner"
              name="owner"
              value={formData.owner}
              onChange={handleChange}
              placeholder="Optional"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="summary">Summary</label>
          <textarea
            id="summary"
            name="summary"
            value={formData.summary}
            onChange={handleChange}
            rows={4}
            placeholder="Optional description of the incident"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="create-btn" disabled={loading}>
            {loading ? 'Creating...' : 'Create Incident'}
          </button>
          <button type="button" className="cancel-btn" onClick={() => navigate('/')}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateIncident;

