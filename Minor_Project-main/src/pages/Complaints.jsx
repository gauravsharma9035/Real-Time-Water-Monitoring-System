import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 300, damping: 24 }
  }
};

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:8080';

const Complaints = () => {
  const [complaints, setComplaints] = useState([]);

  const [form, setForm] = useState({
    complaintId: '',
    userName: '',
    location: '',
    issueType: '',
    description: '',
    severity: 'medium',
    status: 'pending',
    timestamp: ''
  });

  // Fetch complaints
  const fetchComplaints = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/complaints`);

      if (!res.ok) {
        throw new Error(`HTTP Error: ${res.status}`);
      }

      const data = await res.json();
      setComplaints(data);

    } catch (err) {
      console.error('Fetch failed:', err);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Google Maps location
  const handleLocationClick = (location) => {
    const query = encodeURIComponent(
      `${location} water body Indore Madhya Pradesh`
    );

    window.open(
      `https://www.google.com/maps/search/?api=1&query=${query}`,
      '_blank'
    );
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      console.log('Submitting:', form);

      const res = await fetch(`${API_BASE_URL}/api/complaints`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      });

      if (!res.ok) {
        throw new Error(`HTTP Error: ${res.status}`);
      }

      const data = await res.json();

      console.log('Saved:', data);

      await fetchComplaints();

      // Reset form
      setForm({
        complaintId: '',
        userName: '',
        location: '',
        issueType: '',
        description: '',
        severity: 'medium',
        status: 'pending',
        timestamp: ''
      });

    } catch (err) {
      console.error('Submit failed:', err);
    }
  };

  // Resolve complaint
  const handleResolve = async (complaintId) => {
    try {
      console.log('Resolving complaint:', complaintId);
      const res = await fetch(`${API_BASE_URL}/api/complaints/resolve/${complaintId}`, {
        method: 'PUT'
      });

      if (!res.ok) {
        throw new Error(`HTTP Error: ${res.status}`);
      }

      await fetchComplaints();
    } catch (err) {
      console.error('Resolve failed:', err);
    }
  };

  const activeComplaints = complaints.filter(
    (c) => c.status?.toLowerCase() !== 'resolved'
  );
  const resolvedComplaints = complaints.filter(
    (c) => c.status?.toLowerCase() === 'resolved'
  );

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '2rem',
        width: '100%',
        maxWidth: '1000px'
      }}
    >
      {/* FORM */}
      <motion.div variants={itemVariants} className="glass p-6">
        <h2 className="mb-4">Public Complaint Portal</h2>
        <form onSubmit={handleSubmit} className="complaint-form">
          <div className="form-grid">
            <input
              name="complaintId"
              placeholder="Complaint ID"
              value={form.complaintId}
              onChange={handleChange}
              required
              className="input-base"
            />

            <input
              name="userName"
              placeholder="User Name"
              value={form.userName}
              onChange={handleChange}
              required
              className="input-base"
            />

            <input
              name="location"
              placeholder="Location"
              value={form.location}
              onChange={handleChange}
              required
              className="input-base"
            />

            <input
              name="issueType"
              placeholder="Issue Type"
              value={form.issueType}
              onChange={handleChange}
              required
              className="input-base"
            />

            <select
              name="severity"
              value={form.severity}
              onChange={handleChange}
              className="input-base"
            >
              <option value="low">Low Severity</option>
              <option value="medium">Medium Severity</option>
              <option value="high">High Severity</option>
              <option value="critical">Critical</option>
            </select>

            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="input-base"
            >
              <option value="pending">Pending</option>
              <option value="in_progress">In Progress</option>
              <option value="resolved">Resolved</option>
            </select>

            <input
              type="datetime-local"
              name="timestamp"
              value={form.timestamp}
              onChange={handleChange}
              required
              className="input-base"
            />
          </div>

          <textarea
            name="description"
            placeholder="Describe the issue..."
            value={form.description}
            onChange={handleChange}
            required
            className="input-base description-box"
          />

          <motion.button
            type="submit"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="submit-btn"
          >
            Submit Complaint
          </motion.button>
        </form>
      </motion.div>

      {/* ACTIVE COMPLAINTS TABLE */}
      <motion.div variants={itemVariants} className="glass p-6">
        <h3 className="mb-4" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Active Complaints</span>
          <span style={{ fontSize: '0.9rem', fontWeight: 'normal', color: 'var(--text-muted)' }}>
            {activeComplaints.length} pending / in progress
          </span>
        </h3>

        <div className="table-wrapper">
          <table className="complaints-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>User</th>
                <th>Location</th>
                <th>Issue</th>
                <th>Severity</th>
                <th>Status</th>
                <th>Timestamp</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              <AnimatePresence>
                {activeComplaints.length > 0 ? (
                  activeComplaints.map((c) => (
                    <motion.tr
                      key={c.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                    >
                      <td>{c.complaintId}</td>
                      <td>{c.userName}</td>
                      <td>
                        <span
                          className="location-link"
                          onClick={() => handleLocationClick(c.location)}
                        >
                          {c.location}
                        </span>
                      </td>
                      <td>{c.issueType}</td>
                      <td>
                        <span className={`severity ${c.severity?.toLowerCase()}`}>
                          {c.severity}
                        </span>
                      </td>
                      <td>
                        <span className={`status ${c.status?.toLowerCase()}`}>
                          {c.status}
                        </span>
                      </td>
                      <td>{new Date(c.timestamp).toLocaleString()}</td>
                      <td>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleResolve(c.complaintId)}
                          style={{
                            background: 'rgba(34, 197, 94, 0.15)',
                            color: '#4ade80',
                            border: '1px solid rgba(34, 197, 94, 0.3)',
                            borderRadius: '6px',
                            padding: '0.25rem 0.5rem',
                            fontSize: '0.75rem',
                            fontWeight: '600',
                            cursor: 'pointer'
                          }}
                        >
                          Resolve
                        </motion.button>
                      </td>
                    </motion.tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8" className="empty-row">
                      No active complaints found
                    </td>
                  </tr>
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* RESOLVED COMPLAINTS TABLE */}
      <motion.div variants={itemVariants} className="glass p-6">
        <h3 className="mb-4" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ color: 'var(--accent-safe)' }}>✓ Resolved Complaints</span>
          <span style={{ fontSize: '0.9rem', fontWeight: 'normal', color: 'var(--text-muted)' }}>
            {resolvedComplaints.length} completed
          </span>
        </h3>

        <div className="table-wrapper">
          <table className="complaints-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>User</th>
                <th>Location</th>
                <th>Issue</th>
                <th>Severity</th>
                <th>Status</th>
                <th>Timestamp</th>
              </tr>
            </thead>

            <tbody>
              <AnimatePresence>
                {resolvedComplaints.length > 0 ? (
                  resolvedComplaints.map((c) => (
                    <motion.tr
                      key={c.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                    >
                      <td>{c.complaintId}</td>
                      <td>{c.userName}</td>
                      <td>
                        <span
                          className="location-link"
                          onClick={() => handleLocationClick(c.location)}
                        >
                          {c.location}
                        </span>
                      </td>
                      <td>{c.issueType}</td>
                      <td>
                        <span className={`severity ${c.severity?.toLowerCase()}`}>
                          {c.severity}
                        </span>
                      </td>
                      <td>
                        <span className={`status ${c.status?.toLowerCase()}`}>
                          {c.status}
                        </span>
                      </td>
                      <td>{new Date(c.timestamp).toLocaleString()}</td>
                    </motion.tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="empty-row">
                      No resolved complaints found
                    </td>
                  </tr>
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Complaints;