import { useState } from 'react';
import Button from '../../components/Button';
import { useNotification } from '../../context/NotificationContext';

const PostJob = () => {
    const [jobData, setJobData] = useState({
        title: '',
        company: '',
        description: '',
        accessibilityFeatures: ''
    });
    const { showNotification } = useNotification();

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Job posted:", jobData);
        showNotification("Job posted successfully!", "success");
        setJobData({ title: '', company: '', description: '', accessibilityFeatures: '' });
    };

    return (
        <div className="container" style={{ maxWidth: '800px' }}>
            <h1>Post a New Job</h1>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', backgroundColor: 'var(--bg-secondary)', padding: '2rem', borderRadius: '1rem' }}>
                <div>
                    <label htmlFor="title" style={{ display: 'block', fontWeight: 'bold' }}>Job Title</label>
                    <input
                        id="title"
                        type="text"
                        value={jobData.title}
                        onChange={(e) => setJobData({ ...jobData, title: e.target.value })}
                        required
                        className="focus-ring"
                        style={{ width: '100%', padding: '1rem', marginTop: '0.5rem' }}
                    />
                </div>
                <div>
                    <label htmlFor="company" style={{ display: 'block', fontWeight: 'bold' }}>Company Name</label>
                    <input
                        id="company"
                        type="text"
                        value={jobData.company}
                        onChange={(e) => setJobData({ ...jobData, company: e.target.value })}
                        required
                        className="focus-ring"
                        style={{ width: '100%', padding: '1rem', marginTop: '0.5rem' }}
                    />
                </div>
                <div>
                    <label htmlFor="description" style={{ display: 'block', fontWeight: 'bold' }}>Description</label>
                    <textarea
                        id="description"
                        rows="4"
                        value={jobData.description}
                        onChange={(e) => setJobData({ ...jobData, description: e.target.value })}
                        required
                        className="focus-ring"
                        style={{ width: '100%', padding: '1rem', marginTop: '0.5rem' }}
                    />
                </div>
                <div>
                    <label htmlFor="access" style={{ display: 'block', fontWeight: 'bold' }}>Accessibility Features Provided</label>
                    <input
                        id="access"
                        type="text"
                        placeholder="e.g., Screen reader friendly, Flexible hours, Remote possible"
                        value={jobData.accessibilityFeatures}
                        onChange={(e) => setJobData({ ...jobData, accessibilityFeatures: e.target.value })}
                        className="focus-ring"
                        style={{ width: '100%', padding: '1rem', marginTop: '0.5rem' }}
                    />
                </div>
                <Button type="submit" variant="primary">Post Job</Button>
            </form>
        </div>
    );
};

export default PostJob;
