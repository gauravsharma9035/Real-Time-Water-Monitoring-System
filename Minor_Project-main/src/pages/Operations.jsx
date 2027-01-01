import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Upload, 
  FileText, 
  Trash2, 
  Eye, 
  Loader2, 
  Calendar, 
  HardDrive, 
  Briefcase,
  Plus,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

const Operations = () => {
  // Lab reports state
  const [reports, setReports] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef(null);

  // Cleaning tasks state
  const [complaints, setComplaints] = useState([]);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Chemical Spill Neutralization",
      location: "Sirpur Lake",
      assignedTeam: "Team Bravo (Chemical Containment)",
      priority: "critical",
      scheduledDate: new Date().toISOString().split('T')[0],
      status: "Dispatched"
    },
    {
      id: 2,
      title: "Algae Bloom Skimming",
      location: "Annapurna Lake",
      assignedTeam: "Team Alpha (Biological Unit)",
      priority: "high",
      scheduledDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      status: "Scheduled"
    }
  ]);

  const [taskForm, setTaskForm] = useState({
    title: '',
    location: '',
    assignedTeam: 'Team Alpha (Biological Unit)',
    priority: 'medium',
    scheduledDate: ''
  });

  const [dispatching, setDispatching] = useState(false);

  // Fetch complaints to extract locations
  useEffect(() => {
    fetch(`${API_BASE_URL}/api/complaints`)
      .then(res => res.json())
      .then(data => {
        setComplaints(data);
        if (data.length > 0) {
          setTaskForm(prev => ({
            ...prev,
            location: data[0].location || ''
          }));
        }
      })
      .catch(err => console.error("Failed to fetch complaints for operations page:", err));
  }, []);

  // PDF report handlers
  const handleButtonClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      alert('Only PDF reports are supported.');
      return;
    }

    setUploading(true);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setUploading(false);
            setReports((prevReports) => [
              {
                id: Date.now(),
                name: file.name,
                size: (file.size / 1024).toFixed(1) + ' KB',
                uploadedAt: new Date().toLocaleString(),
                url: URL.createObjectURL(file)
              },
              ...prevReports
            ]);
          }, 400);
          return 100;
        }
        return prev + 10;
      });
    }, 120);
  };

  const handleDeleteReport = (id) => {
    setReports(reports.filter((r) => r.id !== id));
  };

  // Cleaning task handlers
  const handleTaskFormChange = (e) => {
    setTaskForm({
      ...taskForm,
      [e.target.name]: e.target.value
    });
  };

  const handleTaskSubmit = (e) => {
    e.preventDefault();
    setDispatching(true);

    // Simulate standard dispatcher latency
    setTimeout(() => {
      setDispatching(false);
      setTasks(prev => [
        {
          id: Date.now(),
          title: taskForm.title,
          location: taskForm.location || 'Annapurna Lake',
          assignedTeam: taskForm.assignedTeam,
          priority: taskForm.priority,
          scheduledDate: taskForm.scheduledDate,
          status: "Dispatched"
        },
        ...prev
      ]);
      // Reset form
      setTaskForm({
        title: '',
        location: complaints[0]?.location || 'Annapurna Lake',
        assignedTeam: 'Team Alpha (Biological Unit)',
        priority: 'medium',
        scheduledDate: ''
      });
      setShowTaskForm(false);
    }, 1500);
  };

  const handleCompleteTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: 'Completed' } : t));
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', width: '100%', maxWidth: '1000px' }}>
      
      {/* Hidden file input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="application/pdf"
        style={{ display: 'none' }}
      />

      {/* OPERATIONS HEADER PANEL */}
      <motion.div 
        className="glass p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <motion.h2 
          className="mb-4"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          Internal Operations
        </motion.h2>
        <motion.p 
          className="text-muted"
          style={{ marginBottom: '1.5rem' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Worker notifications, maintenance tasks, and lab report uploads.
        </motion.p>
        
        <motion.div 
          className="flex gap-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <motion.button 
            className="btn btn-primary"
            onClick={() => setShowTaskForm(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <Plus size={16} />
            Assign Cleaning Task
          </motion.button>
          
          <motion.button 
            className="btn" 
            onClick={handleButtonClick}
            style={{ 
              background: 'var(--bg-secondary)', 
              border: '1px solid var(--border-color)', 
              color: 'var(--text-main)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.05)' }}
            whileTap={{ scale: 0.95 }}
          >
            <Upload size={16} />
            Upload Lab Report
          </motion.button>
        </motion.div>
      </motion.div>

      {/* DISPATCHING ACTIVE OVERLAY */}
      <AnimatePresence>
        {dispatching && (
          <motion.div 
            className="glass p-6 text-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}
          >
            <Loader2 className="animate-spin" size={32} style={{ color: 'var(--accent-primary)', animation: 'spin 1s linear infinite' }} />
            <div>
              <h3 style={{ margin: 0 }}>Radio Dispatch Active...</h3>
              <p className="text-muted" style={{ margin: '0.25rem 0 0 0', fontSize: '0.85rem' }}>
                Connecting to Indore local sanitation crew and transmitting vector parameters.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ASSIGN CLEANING TASK MODAL FORM */}
      <AnimatePresence>
        {showTaskForm && !dispatching && (
          <motion.div 
            className="glass p-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
          >
            <h3 className="mb-2" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Briefcase size={20} style={{ color: 'var(--accent-primary)' }} />
              Assign Cleaning Task
            </h3>
            
            <form onSubmit={handleTaskSubmit} className="complaint-form">
              <div className="form-grid">
                
                <div>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>Task Title</label>
                  <input
                    name="title"
                    placeholder="Task Title (e.g. Algae Treatment)"
                    value={taskForm.title}
                    onChange={handleTaskFormChange}
                    required
                    className="input-base"
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>Target Location (Select from Complaints)</label>
                  <select
                    name="location"
                    value={taskForm.location}
                    onChange={handleTaskFormChange}
                    className="input-base"
                    required
                  >
                    <option value="" disabled>Select Location</option>
                    {complaints.map((c, idx) => (
                      <option key={idx} value={c.location}>
                        {c.location} ({c.issueType} - {c.status})
                      </option>
                    ))}
                    {complaints.length === 0 && (
                      <>
                        <option value="Sirpur Lake">Sirpur Lake (Standard)</option>
                        <option value="Annapurna Lake">Annapurna Lake (Standard)</option>
                        <option value="Bilawali Lake">Bilawali Lake (Standard)</option>
                      </>
                    )}
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>Assigned Taskforce</label>
                  <select
                    name="assignedTeam"
                    value={taskForm.assignedTeam}
                    onChange={handleTaskFormChange}
                    className="input-base"
                  >
                    <option value="Team Alpha (Biological Unit)">Team Alpha (Biological Unit)</option>
                    <option value="Team Bravo (Chemical Containment)">Team Bravo (Chemical Containment)</option>
                    <option value="Indore Clean Force (Rapid Dispatch)">Indore Clean Force (Rapid Dispatch)</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>Priority Level</label>
                  <select
                    name="priority"
                    value={taskForm.priority}
                    onChange={handleTaskFormChange}
                    className="input-base"
                  >
                    <option value="low">Low Priority</option>
                    <option value="medium">Medium Priority</option>
                    <option value="high">High Priority</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>Target Date</label>
                  <input
                    type="date"
                    name="scheduledDate"
                    value={taskForm.scheduledDate}
                    onChange={handleTaskFormChange}
                    required
                    className="input-base"
                    style={{ colorScheme: 'dark' }}
                  />
                </div>

              </div>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
                <button 
                  type="button" 
                  onClick={() => setShowTaskForm(false)}
                  className="btn"
                  style={{ background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-main)' }}
                >
                  Cancel
                </button>
                <motion.button 
                  type="submit"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="submit-btn"
                  style={{ margin: 0 }}
                >
                  Dispatch Crew
                </motion.button>
              </div>

            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* UPLOADING STATE PANEL */}
      <AnimatePresence>
        {uploading && (
          <motion.div 
            className="glass p-6"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <Loader2 className="animate-spin" size={24} style={{ color: 'var(--accent-primary)', animation: 'spin 1s linear infinite' }} />
              <div>
                <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Uploading and Analyzing Lab Report...</h3>
                <p className="text-muted" style={{ margin: 0, fontSize: '0.85rem' }}>Verifying PDF structure and compiling metadata</p>
              </div>
              <span style={{ marginLeft: 'auto', fontWeight: '600', color: 'var(--accent-primary)' }}>{progress}%</span>
            </div>
            
            <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.08)', borderRadius: '999px', overflow: 'hidden' }}>
              <motion.div 
                style={{ 
                  height: '100%', 
                  background: 'linear-gradient(90deg, var(--accent-primary), #8b5cf6)', 
                  width: `${progress}%` 
                }}
                transition={{ ease: 'easeInOut' }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ACTIVE TASKS DISPATCH MANAGER */}
      <motion.div 
        className="glass p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h3 className="mb-4" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Briefcase size={20} style={{ color: 'var(--accent-primary)' }} />
          <span>Active Cleaning Assignments</span>
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <AnimatePresence>
            {tasks.length > 0 ? (
              tasks.map((task) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="glass p-4"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    flexWrap: 'wrap',
                    background: 'rgba(255,255,255,0.02)',
                    borderColor: 'rgba(255,255,255,0.05)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: '1 1 300px' }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '8px',
                      background: task.status === 'Completed' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(99, 102, 241, 0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: task.status === 'Completed' ? 'var(--accent-safe)' : 'var(--accent-primary)'
                    }}>
                      <Briefcase size={20} />
                    </div>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                        <h4 style={{ margin: 0, fontSize: '0.95rem', fontWeight: '600' }}>{task.title}</h4>
                        <span className={`severity ${task.priority}`} style={{ fontSize: '0.65rem', padding: '0.1rem 0.4rem' }}>
                          {task.priority}
                        </span>
                      </div>
                      <div style={{ display: 'flex', gap: '1rem', marginTop: '0.25rem', fontSize: '0.75rem', color: 'var(--text-muted)', flexWrap: 'wrap' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          <Calendar size={12} />
                          Scheduled: {task.scheduledDate}
                        </span>
                        <span>Location: <b>{task.location}</b></span>
                        <span>Team: <b>{task.assignedTeam}</b></span>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ 
                      padding: '0.25rem 0.6rem', 
                      borderRadius: '6px', 
                      fontSize: '0.75rem', 
                      fontWeight: '600',
                      background: task.status === 'Completed' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(99, 102, 241, 0.15)',
                      color: task.status === 'Completed' ? 'var(--accent-safe)' : 'var(--accent-primary)',
                      textTransform: 'uppercase'
                    }}>
                      {task.status}
                    </span>

                    {task.status !== 'Completed' ? (
                      <motion.button
                        onClick={() => handleCompleteTask(task.id)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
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
                        Complete
                      </motion.button>
                    ) : (
                      <motion.button
                        onClick={() => handleDeleteTask(task.id)}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        style={{
                          padding: '0.5rem',
                          borderRadius: '6px',
                          background: 'rgba(239, 68, 68, 0.1)',
                          color: 'var(--accent-danger)',
                          border: 'none',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer'
                        }}
                      >
                        <Trash2 size={14} />
                      </motion.button>
                    )}
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{ 
                  padding: '2.5rem', 
                  textAlign: 'center', 
                  color: 'var(--text-muted)',
                  border: '1px dashed var(--border-color)',
                  borderRadius: '12px'
                }}
              >
                <Briefcase size={32} style={{ marginBottom: '0.75rem', color: 'rgba(255,255,255,0.15)' }} />
                <p style={{ margin: 0, fontSize: '0.9rem' }}>No active cleaning assignments.</p>
                <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.8rem' }}>Click "Assign Cleaning Task" above to deploy a dispatch crew.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* LAB REPORTS PANEL */}
      <motion.div 
        className="glass p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <h3 className="mb-4" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <FileText size={20} style={{ color: 'var(--accent-primary)' }} />
          <span>Uploaded Lab Reports</span>
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <AnimatePresence>
            {reports.length > 0 ? (
              reports.map((report) => (
                <motion.div
                  key={report.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="glass p-4"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    background: 'rgba(255,255,255,0.02)',
                    borderColor: 'rgba(255,255,255,0.05)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '8px',
                      background: 'rgba(99, 102, 241, 0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--accent-primary)'
                    }}>
                      <FileText size={20} />
                    </div>
                    <div>
                      <h4 style={{ margin: 0, fontSize: '0.95rem', fontWeight: '600' }}>{report.name}</h4>
                      <div style={{ display: 'flex', gap: '1rem', marginTop: '0.25rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          <Calendar size={12} />
                          {report.uploadedAt}
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          <HardDrive size={12} />
                          {report.size}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <motion.a
                      href={report.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      style={{
                        padding: '0.5rem',
                        borderRadius: '6px',
                        background: 'rgba(255,255,255,0.05)',
                        color: 'var(--text-main)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer'
                      }}
                      title="View PDF"
                    >
                      <Eye size={16} />
                    </motion.a>

                    <motion.button
                      onClick={() => handleDeleteReport(report.id)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      style={{
                        padding: '0.5rem',
                        borderRadius: '6px',
                        background: 'rgba(239, 68, 68, 0.1)',
                        color: 'var(--accent-danger)',
                        border: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer'
                      }}
                      title="Delete Report"
                    >
                      <Trash2 size={16} />
                    </motion.button>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{ 
                  padding: '2.5rem', 
                  textAlign: 'center', 
                  color: 'var(--text-muted)',
                  border: '1px dashed var(--border-color)',
                  borderRadius: '12px'
                }}
              >
                <Upload size={32} style={{ marginBottom: '0.75rem', color: 'rgba(255,255,255,0.15)' }} />
                <p style={{ margin: 0, fontSize: '0.9rem' }}>No lab reports uploaded yet.</p>
                <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.8rem' }}>Upload a PDF report to analyze water quality parameters.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* CSS Spin Keyframes (Inline to avoid index.css edits) */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>

    </div>
  );
};

export default Operations;
