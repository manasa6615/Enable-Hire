import { Link, Routes, Route } from 'react-router-dom';
import JobSearch from './JobSearch';
import SkillSupport from './SkillSupport';
import Profile from './Profile';

const DashboardHome = () => (
    <div className="container">
        <h1>User Dashboard</h1>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <Link to="profile" style={{ textDecoration: 'none', color: 'inherit' }}>
                <div style={{ padding: '2rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '1rem', border: '2px solid transparent' }} className="focus-ring hover-card">
                    <h2>My Profile</h2>
                    <p>Update your skills and disability information.</p>
                </div>
            </Link>
            <Link to="jobs" style={{ textDecoration: 'none', color: 'inherit' }}>
                <div style={{ padding: '2rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '1rem', border: '2px solid transparent' }} className="focus-ring hover-card">
                    <h2>Find Jobs</h2>
                    <p>View jobs matching your accessibility requirements.</p>
                </div>
            </Link>
            <Link to="skills" style={{ textDecoration: 'none', color: 'inherit' }}>
                <div style={{ padding: '2rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '1rem', border: '2px solid transparent' }} className="focus-ring hover-card">
                    <h2>Skill Support</h2>
                    <p>Resource platform for learning new skills.</p>
                </div>
            </Link>
        </div>
    </div>
);

const UserDashboard = () => {
    return (
        <Routes>
            <Route index element={<DashboardHome />} />
            <Route path="profile" element={<Profile />} />
            <Route path="jobs" element={<JobSearch />} />
            <Route path="skills" element={<SkillSupport />} />
        </Routes>
    );
};

export default UserDashboard;
