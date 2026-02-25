import { Link } from 'react-router-dom';
import Button from './Button';
import { Accessibility, LogIn } from 'lucide-react';

const Navbar = () => {
    return (
        <nav style={{
            padding: '1rem 2rem',
            backgroundColor: 'var(--bg-secondary)',
            borderBottom: '2px solid var(--accent-primary)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
        }}>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', color: 'var(--text-primary)' }}>
                <Accessibility size={32} color="var(--accent-primary)" />
                <strong>Enable Hire</strong>
            </Link>

            <div style={{ display: 'flex', gap: '1rem' }}>
                <Link to="/login">
                    <Button variant="primary" style={{ minHeight: '3rem' }}>
                        <LogIn size={20} style={{ marginRight: '0.5rem' }} />
                        Login
                    </Button>
                </Link>
            </div>
        </nav>
    );
};

export default Navbar;
