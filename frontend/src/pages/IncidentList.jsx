import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { getIncidents, getServices } from '../services/api';
import useDebounce from '../hooks/useDebounce';
import './IncidentList.css';

const SEVERITIES = ['SEV1', 'SEV2', 'SEV3', 'SEV4'];
const STATUSES = ['OPEN', 'MITIGATED', 'RESOLVED'];

function IncidentList() {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [services, setServices] = useState([]);
  
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const [total, setTotal] = useState(0);
  
  const [search, setSearch] = useState('');
  const [serviceFilter, setServiceFilter] = useState('');
  const [severityFilter, setSeverityFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');
  
  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const data = await getServices();
        setServices(data);
      } catch (err) {
        console.error('Error fetching services:', err);
      }
    };
    fetchServices();
  }, []);

  const fetchIncidents = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {
        page,
        limit,
        sortBy,
        sortOrder,
      };
      
      if (debouncedSearch) params.search = debouncedSearch;
      if (serviceFilter) params.service = serviceFilter;
      if (severityFilter) params.severity = severityFilter;
      if (statusFilter) params.status = statusFilter;

      const response = await getIncidents(params);
      setIncidents(response.data);
      setTotalPages(response.pagination.totalPages);
      setTotal(response.pagination.total);
    } catch (err) {
      setError('Failed to fetch incidents. Please try again.');
      console.error('Error fetching incidents:', err);
    } finally {
      setLoading(false);
    }
  }, [page, limit, sortBy, sortOrder, debouncedSearch, serviceFilter, severityFilter, statusFilter]);

  useEffect(() => {
    fetchIncidents();
  }, [fetchIncidents]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, serviceFilter, severityFilter, statusFilter]);

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  const getSortIcon = (field) => {
    if (sortBy !== field) return '⇅';
    return sortOrder === 'asc' ? '↑' : '↓';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getSeverityClass = (severity) => {
    return `severity-${severity.toLowerCase()}`;
  };

  const getStatusClass = (status) => {
    return `status-${status.toLowerCase()}`;
  };

  const clearFilters = () => {
    setSearch('');
    setServiceFilter('');
    setSeverityFilter('');
    setStatusFilter('');
  };

  return (
    <div className="incident-list">
      <div className="header">
        <h1>Incident Tracker</h1>
        <Link to="/incident/new" className="create-btn">Create Incident</Link>
      </div>

      <div className="filters">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search incidents..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
        </div>
        
        <select
          value={serviceFilter}
          onChange={(e) => setServiceFilter(e.target.value)}
          className="filter-select"
        >
          <option value="">All Services</option>
          {services.map((service) => (
            <option key={service} value={service}>{service}</option>
          ))}
        </select>

        <select
          value={severityFilter}
          onChange={(e) => setSeverityFilter(e.target.value)}
          className="filter-select"
        >
          <option value="">All Severities</option>
          {SEVERITIES.map((sev) => (
            <option key={sev} value={sev}>{sev}</option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="filter-select"
        >
          <option value="">All Statuses</option>
          {STATUSES.map((status) => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>

        <button onClick={clearFilters} className="clear-btn">Clear</button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Loading incidents...</div>
      ) : (
        <>
          <div className="table-container">
            <table className="incident-table">
              <thead>
                <tr>
                  <th onClick={() => handleSort('title')} className="sortable">
                    Title {getSortIcon('title')}
                  </th>
                  <th>Summary</th>
                  <th onClick={() => handleSort('service')} className="sortable">
                    Service {getSortIcon('service')}
                  </th>
                  <th onClick={() => handleSort('severity')} className="sortable">
                    Severity {getSortIcon('severity')}
                  </th>
                  <th onClick={() => handleSort('status')} className="sortable">
                    Status {getSortIcon('status')}
                  </th>
                  <th>Owner</th>
                  <th onClick={() => handleSort('createdAt')} className="sortable">
                    Created {getSortIcon('createdAt')}
                  </th>
                  <th onClick={() => handleSort('updatedAt')} className="sortable">
                    Updated {getSortIcon('updatedAt')}
                  </th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {incidents.length === 0 ? (
                  <tr>
                    <td colSpan="9" className="no-data">No incidents found</td>
                  </tr>
                ) : (
                  incidents.map((incident) => (
                    <tr key={incident.id}>
                      <td>{incident.title}</td>
                      <td className="summary-cell">{incident.summary || '-'}</td>
                      <td>{incident.service}</td>
                      <td>
                        <span className={`badge ${getSeverityClass(incident.severity)}`}>
                          {incident.severity}
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${getStatusClass(incident.status)}`}>
                          {incident.status}
                        </span>
                      </td>
                      <td>{incident.owner || '-'}</td>
                      <td>{formatDate(incident.createdAt)}</td>
                      <td>{formatDate(incident.updatedAt)}</td>
                      <td>
                        <Link to={`/incident/${incident.id}`} className="view-btn">
                          View
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            <div className="pagination-info">
              Showing {((page - 1) * limit) + 1} to {Math.min(page * limit, total)} of {total} incidents
            </div>
            <div className="pagination-controls">
              <button
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
                className="page-btn"
              >
                Previous
              </button>
              <span className="page-number">
                Page {page} of {totalPages}
              </span>
              <button
                onClick={() => setPage(page + 1)}
                disabled={page === totalPages}
                className="page-btn"
              >
                Next
              </button>
            </div>
            <div className="limit-select">
              <label>Per page:</label>
              <select value={limit} onChange={(e) => setLimit(Number(e.target.value))}>
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default IncidentList;
