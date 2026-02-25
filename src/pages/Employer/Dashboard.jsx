import { Link, Routes, Route } from 'react-router-dom';
import PostJob from './PostJob';

const DashboardHome = () => (
    <div className="container">
        <h1>Employer Dashboard</h1>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <Link to="post-job" style={{ textDecoration: 'none', color: 'inherit' }}>
                <div style={{ padding: '2rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '1rem' }} className="focus-ring hover-card">
                    <h2>Post a Job</h2>
                    <p>Create a new job listing with specific accessibility details.</p>
                </div>
            </Link>
            <div style={{ padding: '2rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '1rem' }}>
                <h2>Manage Applicants</h2>
                <p>Review and track candidates for your positions.</p>
            </div>
        </div>
    </div>
);

const EmployerDashboard = () => {
    return (
        <Routes>
            <Route index element={<DashboardHome />} />
            <Route path="post-job" element={<PostJob />} />
        </Routes>
    );
};

export default EmployerDashboard;
