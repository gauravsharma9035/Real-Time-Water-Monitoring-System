import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import LeafletMap from '../components/LeafletMap';

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.1, delayChildren: 0.1 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 }
};

const mapVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    show: { opacity: 1, scale: 1 }
};

const Dashboard = () => {
    const [activeFilter, setActiveFilter] = useState('all');

    const [chartData, setChartData] = useState([]);
    const [kpiData, setKpiData] = useState({
        total: 0,
        safe: 0,
        polluted: 0,
        activeComplaints: 0,
        resolvedComplaints: 0
    });

    const [activeAlerts, setActiveAlerts] = useState([]);

    const handleCardClick = (filter) => setActiveFilter(filter);

    // ✅ WATER BODIES
    useEffect(() => {
        fetch("http://localhost:8080/api/water-bodies")
            .then(res => res.json())
            .then(data => {
                const safeCount = data.filter(w => w.type === "lake" || w.type === "river").length;
                const pollutedCount = data.filter(w => w.type === "pond" || w.type === "reservoir").length;
                setKpiData(prev => ({
                    ...prev,
                    total: data.length,
                    safe: safeCount,
                    polluted: pollutedCount
                }));
                // map for chart (simple placeholder trend)
                setChartData(data.map((w, i) => ({
                    name: w.name,
                    safe: w.type === "lake" ? 1 : 0,
                    polluted: w.type === "river" ? 1 : 0
                })));
            });
    }, []);

    // ✅ ALERTS
    useEffect(() => {
        fetch("http://localhost:8080/api/alerts")
            .then(res => res.json())
            .then(data => {
                const active = data.filter(a => a.status === "active");
                setActiveAlerts(active);
                setKpiData(prev => ({
                    ...prev,
                }));
            });
    }, []);

    // ✅ COMPLAINTS
    useEffect(() => {
        fetch("http://localhost:8080/api/complaints")
            .then(res => res.json())
            .then(data => {
                const active = data.filter(c => c.status?.toLowerCase() !== 'resolved').length;
                const resolved = data.filter(c => c.status?.toLowerCase() === 'resolved').length;
                setKpiData(prev => ({
                    ...prev,
                    activeComplaints: active,
                    resolvedComplaints: resolved
                }));
            });
    }, []);

    return (
        <motion.div variants={containerVariants} initial="hidden" animate="show">

            {/* KPI CARDS */}
            <motion.div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2rem'
            }}>

                <motion.div className="glass p-6" onClick={() => handleCardClick('all')} style={activeFilter === 'all' ? { border: '2px solid #64748b' } : {}}>
  <p>Total Water Bodies</p>
  <h2>{kpiData.total}</h2>
</motion.div>

<motion.div className="glass p-6" onClick={() => handleCardClick('safe')} style={activeFilter === 'safe' ? { border: '2px solid #10b981' } : {}}>
  <p>Safe Zones</p>
  <h2 style={{ color: '#10b981' }}>{kpiData.safe}</h2>
</motion.div>

<motion.div className="glass p-6" onClick={() => handleCardClick('polluted')} style={activeFilter === 'polluted' ? { border: '2px solid #ef4444' } : {}}>
  <p>Polluted Zones</p>
  <h2 style={{ color: '#ef4444' }}>{kpiData.polluted}</h2>
</motion.div>

<motion.div className="glass p-6" onClick={() => handleCardClick('complaints')} style={activeFilter === 'complaints' ? { border: '2px solid #f97316' } : {}}>
  <p>Active Complaints</p>
  <h2 style={{ color: '#f97316' }}>{kpiData.activeComplaints}</h2>
</motion.div>

<motion.div className="glass p-6" onClick={() => handleCardClick('resolved_complaints')} style={activeFilter === 'resolved_complaints' ? { border: '2px solid #10b981' } : {}}>
  <p>Resolved Complaints</p>
  <h2 style={{ color: '#10b981' }}>{kpiData.resolvedComplaints}</h2>
</motion.div>
            </motion.div>

            {/* MAP */}
            <motion.div className="glass p-6" variants={mapVariants} style={{ height: 400 }}>
                <h3>Live Map</h3>
                <LeafletMap filter={activeFilter} />
            </motion.div>

            {/* CHART + ALERTS */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem', marginTop: '2rem' }}>

                <div className="glass p-6">
                    <h3>Water Trends</h3>

                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Line type="monotone" dataKey="safe" stroke="green" />
                            <Line type="monotone" dataKey="polluted" stroke="red" />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                <div className="glass p-6">
                    <h3>Active Alerts</h3>

                    {activeAlerts.length === 0 ? (
                        <p>No active alerts</p>
                    ) : (
                        activeAlerts.map((a, i) => (
                            <div key={i} style={{ padding: 10, borderLeft: '4px solid red' }}>
                                <b>{a.location}</b>
                                <p>{a.message}</p>
                            </div>
                        ))
                    )}
                </div>
            </div>

        </motion.div>
    );
};

export default Dashboard;