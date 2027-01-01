import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Brain, 
  Activity, 
  Sparkles, 
  ShieldAlert, 
  Gauge, 
  Clock, 
  Database, 
  TrendingUp, 
  RotateCw, 
  CheckCircle,
  AlertTriangle,
  Info
} from 'lucide-react';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts';

const AIAnalytics = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const steps = [
    "Initializing neural diagnostic engine (WaterNet v4.2)...",
    "Fetching real-time pH, turbidity, and oxygen indices from backend sensor APIs...",
    "Correlating user-reported complaints and geographical pollution markers...",
    "Simulating predictive chemical runoff coefficients via neural nets...",
    "Compiling critical anomaly alerts and confidence intervals...",
    "Finalizing high-confidence diagnostic model..."
  ];

  // Simulated AI Radar Data
  const radarData = [
    { subject: 'pH Stability', A: 85, B: 90, fullMark: 100 },
    { subject: 'Dissolved Oxygen', A: 60, B: 85, fullMark: 100 },
    { subject: 'Turbidity Index', A: 90, B: 45, fullMark: 100 },
    { subject: 'BOD Levels', A: 75, B: 40, fullMark: 100 },
    { subject: 'Heavy Metals', A: 50, B: 95, fullMark: 100 },
    { subject: 'Microbial Count', A: 80, B: 55, fullMark: 100 },
  ];

  // Simulated AI Trend Data
  const trendData = [
    { name: '00:00', historical: 6.2, predicted: 6.2 },
    { name: '04:00', historical: 6.0, predicted: 5.9 },
    { name: '08:00', historical: 5.8, predicted: 5.5 },
    { name: '12:00', historical: 5.5, predicted: 4.8 },
    { name: '16:00', historical: 5.2, predicted: 4.1 },
    { name: '20:00', historical: null, predicted: 3.8 },
    { name: '24:00', historical: null, predicted: 3.5 },
  ];

  // Dynamic predictions list
  const predictionsList = [
    {
      location: "Sirpur Lake (Indore)",
      status: "critical",
      probability: 94,
      cause: "Industrial chemical discharge & toxic runoff",
      impact: "BOD levels expected to surge by 45% in next 24 hours.",
      recommendation: "Deploy automated oxygen diffusers and trigger localized filtration immediately."
    },
    {
      location: "Annapurna Lake",
      status: "warning",
      probability: 78,
      cause: "Agricultural phosphate runoff & algae blooms",
      impact: "Dissolved oxygen falling below threshold (4.0 mg/L).",
      recommendation: "Limit surrounding recreational access and deploy phosphate binders."
    },
    {
      location: "Bilawali Lake",
      status: "safe",
      probability: 12,
      cause: "Natural vegetation barriers & low microbial load",
      impact: "Water quality parameters remain within highly stable limits.",
      recommendation: "Continue standard monitoring protocols. No actions required."
    },
    {
      location: "Yashwant Sagar",
      status: "warning",
      probability: 65,
      cause: "Unregulated waste dump near reservoir boundaries",
      impact: "pH volatility predicted to rise within the next 48 hours.",
      recommendation: "Schedule immediate cleaning operation and alert zone monitors."
    }
  ];

  const startAnalysis = () => {
    setAnalyzing(true);
    setCompleted(false);
    setCurrentStep(0);
    setProgress(0);
  };

  useEffect(() => {
    if (!analyzing) return;

    const totalSteps = steps.length;
    const intervalTime = 1200; // time per step

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, (totalSteps * intervalTime) / 100);

    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= totalSteps - 1) {
          clearInterval(stepInterval);
          setTimeout(() => {
            setAnalyzing(false);
            setCompleted(true);
          }, 800);
          return totalSteps - 1;
        }
        return prev + 1;
      });
    }, intervalTime);

    return () => {
      clearInterval(progressInterval);
      clearInterval(stepInterval);
    };
  }, [analyzing]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', width: '100%', maxWidth: '1000px' }}>
      
      {/* HEADER CARD */}
      <motion.div 
        className="glass p-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h2 className="mb-2" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', margin: 0 }}>
              <Brain size={28} style={{ color: 'var(--accent-primary)' }} />
              AI Prediction & Diagnostics
            </h2>
            <p className="text-muted" style={{ margin: 0, marginTop: '0.25rem' }}>
              Advanced machine learning analytics showing water pollution risk forecasts and runoff coefficients.
            </p>
          </div>
          <span style={{ 
            padding: '0.35rem 0.75rem', 
            borderRadius: '999px', 
            background: 'rgba(99, 102, 241, 0.1)', 
            color: 'var(--accent-primary)',
            fontSize: '0.8rem',
            fontWeight: '600',
            border: '1px solid rgba(99, 102, 241, 0.2)'
          }}>
            WaterNet v4.2 Active
          </span>
        </div>
      </motion.div>

      {/* RENDER RUN DIAGNOSTICS SCREEN */}
      {!analyzing && !completed && (
        <motion.div 
          className="glass p-10 text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center', 
            gap: '1.5rem',
            background: 'radial-gradient(circle at center, rgba(99, 102, 241, 0.05), transparent 70%)',
            borderStyle: 'dashed'
          }}
        >
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: 'rgba(99, 102, 241, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--accent-primary)',
            boxShadow: 'var(--shadow-glow)'
          }}>
            <Brain size={42} className="pulse" style={{ animation: 'pulse-glow 2s infinite' }} />
          </div>
          <div>
            <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.5rem' }}>Run Intelligent Diagnostics</h3>
            <p className="text-muted" style={{ maxWidth: '500px', margin: '0 auto', fontSize: '0.95rem' }}>
              Execute our deep neural predictive model against active sensor telemetry, weather indexes, and user complaints to forecast pollution hazards.
            </p>
          </div>
          <motion.button 
            className="btn btn-primary"
            onClick={startAnalysis}
            whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(99, 102, 241, 0.4)' }}
            whileTap={{ scale: 0.95 }}
            style={{ 
              padding: '0.8rem 2rem', 
              fontSize: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            <Sparkles size={18} />
            Analyze Water Quality
          </motion.button>
        </motion.div>
      )}

      {/* RENDER ANALYZING/DIAGNOSTIC LOADING SCREEN */}
      <AnimatePresence>
        {analyzing && (
          <motion.div 
            className="glass p-8"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <RotateCw size={24} style={{ color: 'var(--accent-primary)', animation: 'spin 1.5s linear infinite' }} />
                <h3 style={{ margin: 0 }}>Processing Predictive Water Matrix...</h3>
              </div>
              <span style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--accent-primary)' }}>{progress}%</span>
            </div>

            {/* Simulated Step Messages */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
              {steps.map((step, idx) => (
                <div 
                  key={idx} 
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '0.5rem', 
                    fontSize: '0.85rem',
                    color: idx === currentStep ? 'var(--text-main)' : idx < currentStep ? 'var(--accent-safe)' : 'var(--text-muted)',
                    opacity: idx <= currentStep ? 1 : 0.4,
                    transition: 'all 0.3s ease'
                  }}
                >
                  {idx < currentStep ? (
                    <CheckCircle size={14} style={{ color: 'var(--accent-safe)' }} />
                  ) : idx === currentStep ? (
                    <RotateCw size={14} style={{ color: 'var(--accent-primary)', animation: 'spin 1.5s linear infinite' }} />
                  ) : (
                    <div style={{ width: 14, height: 14, border: '2px solid var(--text-muted)', borderRadius: '50%' }} />
                  )}
                  <span>{step}</span>
                </div>
              ))}
            </div>

            {/* Custom progress bar */}
            <div style={{ width: '100%', height: '10px', background: 'rgba(255,255,255,0.08)', borderRadius: '999px', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${progress}%`, background: 'linear-gradient(90deg, var(--accent-primary), #8b5cf6)', borderRadius: '999px', transition: 'width 0.1s linear' }} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* RENDER COMPLETED RESULTS SCREEN */}
      {completed && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
        >
          {/* GRID OF RADAR + HISTORICAL/PREDICTED LINE CHARTS */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
            
            {/* RADAR METRICS PANEL */}
            <motion.div 
              className="glass p-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              style={{ display: 'flex', flexDirection: 'column', height: '360px' }}
            >
              <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Activity size={18} style={{ color: 'var(--accent-primary)' }} />
                Water Vector Analysis
              </h3>
              <div style={{ flex: 1, width: '100%', height: '100%', display: 'flex', justifyContent: 'center' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                    <PolarGrid stroke="rgba(255,255,255,0.1)" />
                    <PolarAngleAxis dataKey="subject" stroke="var(--text-muted)" fontSize={11} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="rgba(255,255,255,0.2)" fontSize={9} />
                    <Radar name="Pre-treatment" dataKey="A" stroke="#f87171" fill="#f87171" fillOpacity={0.3} />
                    <Radar name="Post-AI Mitigation" dataKey="B" stroke="var(--accent-safe)" fill="var(--accent-safe)" fillOpacity={0.4} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* PREDICTIVE AREA CHART PANEL */}
            <motion.div 
              className="glass p-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              style={{ display: 'flex', flexDirection: 'column', height: '360px' }}
            >
              <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <TrendingUp size={18} style={{ color: 'var(--accent-primary)' }} />
                Oxygen Forecast (24h Trend)
              </h3>
              <div style={{ flex: 1, width: '100%', height: '100%' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorHist" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--accent-primary)" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="var(--accent-primary)" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorPred" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f87171" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#f87171" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={10} />
                    <YAxis stroke="var(--text-muted)" fontSize={10} />
                    <Tooltip contentStyle={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-color)', borderRadius: '8px' }} />
                    <Area type="monotone" dataKey="historical" name="Historical DO (mg/L)" stroke="var(--accent-primary)" fillOpacity={1} fill="url(#colorHist)" />
                    <Area type="monotone" dataKey="predicted" name="Predicted DO (mg/L)" stroke="#f87171" strokeDasharray="5 5" fillOpacity={1} fill="url(#colorPred)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

          </div>

          {/* AI MODEL STATISTICS BAR */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            
            <div className="glass p-4" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ padding: '0.5rem', borderRadius: '8px', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--accent-safe)' }}>
                <Gauge size={20} />
              </div>
              <div>
                <h4 style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>Confidence Score</h4>
                <p style={{ margin: 0, fontSize: '1.2rem', fontWeight: 'bold' }}>94.2%</p>
              </div>
            </div>

            <div className="glass p-4" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ padding: '0.5rem', borderRadius: '8px', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--accent-primary)' }}>
                <Clock size={20} />
              </div>
              <div>
                <h4 style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>Calculation Latency</h4>
                <p style={{ margin: 0, fontSize: '1.2rem', fontWeight: 'bold' }}>24.8ms</p>
              </div>
            </div>

            <div className="glass p-4" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ padding: '0.5rem', borderRadius: '8px', background: 'rgba(251, 191, 36, 0.1)', color: 'var(--accent-warning)' }}>
                <Database size={20} />
              </div>
              <div>
                <h4 style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>Training Records</h4>
                <p style={{ margin: 0, fontSize: '1.2rem', fontWeight: 'bold' }}>1.2M points</p>
              </div>
            </div>

            <div className="glass p-4" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ padding: '0.5rem', borderRadius: '8px', background: 'rgba(248, 113, 113, 0.1)', color: '#f87171' }}>
                <ShieldAlert size={20} />
              </div>
              <div>
                <h4 style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>Active Anomaly Alerts</h4>
                <p style={{ margin: 0, fontSize: '1.2rem', fontWeight: 'bold' }}>3 zones</p>
              </div>
            </div>

          </div>

          {/* DYNAMIC DETAILED PREDICTIONS CARDS */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h3 style={{ margin: '0.5rem 0 0 0', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.2rem' }}>
              <Info size={18} style={{ color: 'var(--accent-primary)' }} />
              Localized Water Prediction Reports
            </h3>

            {predictionsList.map((pred, i) => {
              const isCritical = pred.status === 'critical';
              const isWarning = pred.status === 'warning';
              
              return (
                <motion.div
                  key={i}
                  className="glass p-6"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  style={{
                    borderLeft: `4px solid ${isCritical ? '#f87171' : isWarning ? '#fbbf24' : 'var(--accent-safe)'}`,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.75rem'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <h4 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 'bold' }}>{pred.location}</h4>
                    <span style={{ 
                      padding: '0.25rem 0.6rem', 
                      borderRadius: '6px', 
                      fontSize: '0.75rem', 
                      fontWeight: '600',
                      background: isCritical ? 'rgba(239, 68, 68, 0.15)' : isWarning ? 'rgba(251, 191, 36, 0.15)' : 'rgba(16, 185, 129, 0.15)',
                      color: isCritical ? '#f87171' : isWarning ? '#fde047' : 'var(--accent-safe)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}>
                      {isCritical ? <AlertTriangle size={12} /> : isWarning ? <Info size={12} /> : <CheckCircle size={12} />}
                      {pred.status.toUpperCase()} ({pred.probability}% Risk)
                    </span>
                  </div>

                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 'bold', display: 'block', marginBottom: '0.25rem' }}>Predicted Source Risk</span>
                    <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-main)' }}>{pred.cause}</p>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem', marginTop: '0.5rem', padding: '0.75rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
                    <div>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 'bold', display: 'block', marginBottom: '0.25rem' }}>AI Model Projections</span>
                      <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-main)' }}>{pred.impact}</p>
                    </div>
                    <div>
                      <span style={{ fontSize: '0.7rem', color: 'var(--accent-primary)', textTransform: 'uppercase', fontWeight: 'bold', display: 'block', marginBottom: '0.25rem' }}>Mitigation Advisory</span>
                      <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-main)' }}>{pred.recommendation}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* RE-RUN TRIGGER BAR */}
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1rem' }}>
            <motion.button 
              className="btn"
              onClick={startAnalysis}
              whileHover={{ scale: 1.03, background: 'rgba(255,255,255,0.05)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                color: 'var(--text-main)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.6rem 1.5rem'
              }}
            >
              <RotateCw size={14} />
              Re-Run Diagnostic Engine
            </motion.button>
          </div>

        </motion.div>
      )}

      {/* CUSTOM KEYFRAMES & PULSE EFFECTS */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes pulse-glow {
          0% { box-shadow: 0 0 0 0 rgba(99, 102, 241, 0.4); }
          70% { box-shadow: 0 0 0 15px rgba(99, 102, 241, 0); }
          100% { box-shadow: 0 0 0 0 rgba(99, 102, 241, 0); }
        }
        .pulse {
          animation: pulse-glow 2s infinite;
          border-radius: 50%;
        }
      `}</style>

    </div>
  );
};

export default AIAnalytics;
