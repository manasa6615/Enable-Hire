import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/Button';

const Register = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        role: 'user', // Default role
        displayName: ''
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { register } = useAuth();

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await register(formData.email, formData.password, formData.displayName, formData.role);
            navigate(`/${formData.role}`);
        } catch (err) {
            setError('Registration failed. ' + err.message);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="container" style={{ maxWidth: '600px', marginTop: '4rem' }}>
            <div style={{ padding: '3rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}>
                <h1 style={{ textAlign: 'center' }}>Create Account</h1>
                <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div>
                        <label htmlFor="displayName" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Full Name</label>
                        <input
                            id="displayName"
                            name="displayName"
                            type="text"
                            value={formData.displayName}
                            onChange={handleChange}
                            placeholder="Enter your full name"
                            required
                            className="focus-ring"
                            style={{ padding: '1rem', borderRadius: '0.5rem', border: '1px solid #ccc', width: '100%' }}
                        />
                    </div>
                    <div>
                        <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Email Address</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            required
                            className="focus-ring"
                            style={{ padding: '1rem', borderRadius: '0.5rem', border: '1px solid #ccc', width: '100%' }}
                        />
                    </div>
                    <div>
                        <label htmlFor="password" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Password</label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Create a password"
                            required
                            className="focus-ring"
                            style={{ padding: '1rem', borderRadius: '0.5rem', border: '1px solid #ccc', width: '100%' }}
                        />
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>I am a:</label>
                        <div style={{ display: 'flex', gap: '2rem' }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.2rem', cursor: 'pointer' }}>
                                <input
                                    type="radio"
                                    name="role"
                                    value="user"
                                    checked={formData.role === 'user'}
                                    onChange={handleChange}
                                    style={{ width: '1.5rem', height: '1.5rem' }}
                                /> Job Seeker
                            </label>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.2rem', cursor: 'pointer' }}>
                                <input
                                    type="radio"
                                    name="role"
                                    value="employer"
                                    checked={formData.role === 'employer'}
                                    onChange={handleChange}
                                    style={{ width: '1.5rem', height: '1.5rem' }}
                                /> Employer
                            </label>
                        </div>
                    </div>
                    <Button type="submit" variant="primary">Sign Up</Button>
                </form>
                <p style={{ marginTop: '2rem', textAlign: 'center' }}>
                    Already have an account? <Link to="/login">Log in here</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
