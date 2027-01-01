import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 300 } }
};

const Alerts = () => {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/alerts")
      .then(res => res.json())
      .then(data => {
        const mapped = data.map(a => ({
          alertId: a.alertId,
          location: a.location,
          type: a.alertType,
          message: a.message,
          severity: a.severity,
          status: a.status,
          time: a.timestamp
        }));

        setAlerts(mapped);
      })
      .catch(err => console.log("Error loading alerts:", err));
  }, []);

  return (
    <motion.div 
      className="glass p-6"
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >
      <h2 style={{ color: 'var(--accent-danger)' }}>
        Danger Zone Alerts
      </h2>

      <p className="text-muted" style={{ marginBottom: '1.5rem' }}>
        Currently active danger zones prohibiting public entry.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

        {alerts.length > 0 ? alerts.map((alert, i) => (
          <motion.div
            key={i}
            variants={itemVariants}
            className="glass p-6 glass-hover"
            style={{
              borderLeft: '4px solid var(--accent-danger)',
              cursor: 'pointer'
            }}
          >

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <h4 style={{ margin: 0 }}>
                🔴 {alert.type}
              </h4>

              <span style={{ fontSize: '0.8rem', color: '#999' }}>
                {alert.time}
              </span>
            </div>

            <p style={{ marginTop: '10px', color: '#ccc' }}>
              📍 {alert.location}
            </p>

            <p style={{ marginTop: '5px' }}>
              {alert.message}
            </p>

            <small style={{ color: '#ff4d4d' }}>
              Severity: {alert.severity} | Status: {alert.status}
            </small>

          </motion.div>
        )) : (
          <div style={{
            padding: '20px',
            border: '1px dashed #444',
            textAlign: 'center',
            borderRadius: '10px'
          }}>
            No active alerts currently
          </div>
        )}

      </div>
    </motion.div>
  );
};

export default Alerts;