import Button from '../../components/Button';
import { Book, Video, Download } from 'lucide-react';

const SkillSupport = () => {
    const resources = [
        { title: "Web Accessibility Basics", type: "Article", icon: <Book /> },
        { title: "Adaptive Tech Tutorial", type: "Video", icon: <Video /> },
        { title: "Inclusive Design Guide", type: "PDF", icon: <Download /> }
    ];

    return (
        <div className="container">
            <h1>Skill Support Platform</h1>
            <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>Learning resources curated for your advancement.</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                {resources.map((res, index) => (
                    <div key={index} style={{ padding: '2rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '1rem', border: '1px solid #ddd' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem', color: 'var(--accent-primary)' }}>
                            {res.icon}
                            <span style={{ fontWeight: 'bold' }}>{res.type}</span>
                        </div>
                        <h3>{res.title}</h3>
                        <Button variant="primary" style={{ marginTop: '1rem', width: '100%' }}>View Resource</Button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SkillSupport;
