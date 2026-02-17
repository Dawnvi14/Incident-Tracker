import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getIncidentById, updateIncident } from '../services/api';
import './IncidentDetail.css';

const SEVERITIES = ['SEV1', 'SEV2', 'SEV3', 'SEV4'];
const STATUSES = ['OPEN', 'MITIGATED', 'RESOLVED'];

function IncidentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [incident, setIncident] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  
  const [formData, setFormData] = useState({
    title: '',
    service: '',
    severity: '',
    status: '',
    owner: '',
    summary: '',
  });

  useEffect(() => {
    const fetchIncident = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getIncidentById(id);
        setIncident(data);
        setFormData({
          title: data.title || '',
          service: data.service || '',
          severity: data.severity || '',
          status: data.status || '',
          owner: data.owner || '',
          summary: data.summary || '',
        });
      } catch (err) {
        setError('Failed to fetch incident. Please try again.');
        console.error('Error fetching incident:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchIncident();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccessMessage('');
    
    try {
      const updated = await updateIncident(id, formData);
      setIncident(updated);
      setSuccessMessage('Incident updated successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update incident. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
  };

  if (loading) {
    return <div className="loading">Loading incident...</div>;
  }

  if (error && !incident) {
    return (
      <div className="incident-detail">
        <div className="error-message">{error}</div>
        <Link to="/" className="back-btn">Back to Incidents</Link>
      </div>
    );
  }

  return (
    <div className="incident-detail">
      <div className="header">
        <Link to="/" className="back-btn">← Back to Incidents</Link>
        <h1>Incident Details</h1>
      </div>

      {error && <div className="error-message">{error}</div>}
      {successMessage && <div className="success-message">{successMessage}</div>}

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
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="service">Service *</label>
            <input
              type="text"
              id="service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              required
            />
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
              <option value="">Select Status</option>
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
            placeholder="Optional description"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="save-btn" disabled={saving}>
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
          <button type="button" className="cancel-btn" onClick={() => navigate('/')}>
            Cancel
          </button>
        </div>
      </form>

      <div className="incident-meta">
        <div className="meta-item">
          <span className="meta-label">Created:</span>
          <span className="meta-value">{formatDate(incident?.createdAt)}</span>
        </div>
        <div className="meta-item">
          <span className="meta-label">Last Updated:</span>
          <span className="meta-value">{formatDate(incident?.updatedAt)}</span>
        </div>
        <div className="meta-item">
          <span className="meta-label">ID:</span>
          <span className="meta-value">{incident?.id}</span>
        </div>
      </div>
    </div>
  );
}

export default IncidentDetail;
