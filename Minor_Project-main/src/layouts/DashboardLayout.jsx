import { useState, useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Home,
    AlertTriangle,
    MessageSquare,
    Activity,
    Users,
    Menu,
    X,
    Droplet,
    Moon,
    Sun,
    Loader2
} from 'lucide-react';

const SidebarItem = ({ icon: Icon, label, path, active, navigate }) => (
    <div onClick={() => navigate(path)} style={{ cursor: 'pointer' }}>
        <motion.div
            whileHover={{ scale: 1.02, x: 4 }}
            whileTap={{ scale: 0.98 }}
            className={`flex items-center gap-4 p-3 rounded-xl transition-colors ${active
                    ? 'font-medium'
                    : 'text-muted'
                }`}
            style={active ? { background: 'rgba(37, 99, 235, 0.1)', color: 'var(--accent-primary)' } : { color: 'var(--text-muted)' }}
        >
            <Icon size={20} />
            <span>{label}</span>
        </motion.div>
    </div>
);

const DashboardLayout = () => {
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(true); // Default to Dark Mode
    const [isLoading, setIsLoading] = useState(true);
    const location = useLocation();
    const navigate = useNavigate();
    const [marqueeAlerts, setMarqueeAlerts] = useState([]); // Empty state for API integration

    useEffect(() => {
        // Simulate initial loading
        const timer = setTimeout(() => setIsLoading(false), 1200);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDarkMode]);

    const navItems = [
        { label: 'Dashboard', path: '/', icon: Home },
        { label: 'AI Analytics', path: '/analytics', icon: Activity },
        { label: 'Alerts', path: '/alerts', icon: AlertTriangle },
        { label: 'Complaints', path: '/complaints', icon: MessageSquare },
        { label: 'Operations', path: '/operations', icon: Users },
    ];

    if (isLoading) {
        return (
            <div className="flex items-center justify-center" style={{ height: '100vh', background: 'var(--bg-primary)' }}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.2 }}
                    className="flex flex-col items-center gap-4"
                >
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                        style={{ color: 'var(--accent-primary)' }}
                    >
                        <Loader2 size={48} />
                    </motion.div>
                    <h2 style={{ color: 'var(--text-main)', margin: 0 }}>Initializing RTWQMS...</h2>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="flex" style={{ height: '100vh', overflow: 'hidden' }}>
            {/* Mobile Sidebar Overlay */}
            {isMobileOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={() => setIsMobileOpen(false)}
                    style={{ background: 'rgba(0,0,0,0.5)', position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 40 }}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`glass ${isMobileOpen ? 'mobile-open' : ''}`}
                style={{
                    width: '280px',
                    height: '100%',
                    zIndex: 50,
                    borderRight: '1px solid var(--border-color)',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'transform 0.3s ease',
                    borderRadius: 0,
                    boxShadow: 'none',
                    position: 'relative'
                }}
            >
                <div className="p-6 flex items-center justify-between">
                    <div className="flex items-center">
                        <h1 className="font-bold" style={{ margin: 0, fontSize: '1.25rem', color: 'var(--text-main)' }}>
                            RTWQMS
                        </h1>
                    </div>
                    <button
                        className="lg:hidden p-2 rounded-lg"
                        onClick={() => setIsMobileOpen(false)}
                        style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--text-main)' }}
                    >
                        <X size={20} />
                    </button>
                </div>

                <nav className="flex-1 p-4 flex flex-col gap-2 overflow-y-auto">
                    {navItems.map((item) => (
                        <SidebarItem
                            key={item.path}
                            {...item}
                            active={location.pathname === item.path}
                            navigate={navigate}
                        />
                    ))}
                </nav>


            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col relative" style={{ height: '100%', overflow: 'hidden' }}>
                <header 
                    className="glass p-4 flex items-center justify-between" 
                    style={{ 
                        borderRadius: 0, 
                        borderBottom: '1px solid var(--border-color)', 
                        boxShadow: 'var(--shadow-sm)',
                        position: 'sticky',
                        top: 0,
                        zIndex: 30
                    }}
                >
                    <div className="flex items-center gap-4">
                        <button
                            className="p-2 rounded-lg lg:hidden"
                            onClick={() => setIsMobileOpen(true)}
                            style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--text-main)' }}
                        >
                            <Menu size={24} />
                        </button>
                        <h2 className="font-semibold text-xl" style={{ margin: 0, color: 'var(--text-main)' }}>
                            {navItems.find(i => i.path === location.pathname)?.label || 'Overview'}
                        </h2>
                    </div>
                    <div className="flex items-center gap-4">
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setIsDarkMode(!isDarkMode)}
                            style={{
                                background: 'transparent',
                                border: 'none',
                                cursor: 'pointer',
                                color: 'var(--text-main)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                padding: '0.5rem'
                            }}
                        >
                            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                        </motion.button>
                    </div>
                </header>

                {/* Top Red Alert Bar (Marquee) */}
                {marqueeAlerts.length > 0 && (
                    <div className="bg-danger text-white px-4 py-1 flex items-center overflow-hidden" style={{ fontSize: '0.875rem', zIndex: 20 }}>
                        <div className="marquee-content whitespace-nowrap">
                            {marqueeAlerts.join(' | ')}
                        </div>
                    </div>
                )}

                <div className="flex-1 overflow-y-auto p-6" style={{ background: 'var(--bg-primary)' }}>
                    <div style={{ maxWidth: '1200px', margin: '0 auto', height: '100%' }}>
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={location.pathname}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.3, ease: 'easeOut' }}
                                style={{ height: '100%' }}
                            >
                                <Outlet />
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
