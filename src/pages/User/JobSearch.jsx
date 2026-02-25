import { useState } from 'react';
import Button from '../../components/Button';
import { Search, MapPin } from 'lucide-react';

const JobSearch = () => {
    const [query, setQuery] = useState('');

    const dummyJobs = [
        { id: 1, title: "Remote Data Entry", company: "TechCorp", location: "Global / Remote", access: "Screen reader friendly" },
        { id: 2, title: "Customer Support (Voice)", company: "HelpDesk", location: "Mumbai / Hybrid", access: "Adaptive equipment provided" }
    ];

    return (
        <div className="container">
            <h1>Find Your Next Opportunity</h1>
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem' }}>
                <input
                    type="text"
                    placeholder="Search jobs by title or skill..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    style={{ flex: 1, padding: '1rem', fontSize: '1.2rem', borderRadius: '0.5rem', border: '2px solid var(--accent-primary)' }}
                />
                <Button><Search size={24} /></Button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {dummyJobs.map(job => (
                    <div key={job.id} style={{ padding: '2rem', border: '1px solid #ddd', borderRadius: '1rem', backgroundColor: 'var(--bg-secondary)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div>
                                <h2>{job.title}</h2>
                                <p style={{ fontWeight: 'bold', color: 'var(--accent-primary)' }}>{job.company}</p>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                                    <MapPin size={18} /> {job.location}
                                </div>
                            </div>
                            <Button variant="primary">Apply Now</Button>
                        </div>
                        <div style={{ marginTop: '1.5rem', padding: '0.5rem 1rem', background: '#e0e7ff', display: 'inline-block', borderRadius: '0.5rem', fontWeight: 'bold' }}>
                            ♿ {job.access}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default JobSearch;
