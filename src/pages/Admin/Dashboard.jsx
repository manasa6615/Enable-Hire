import Button from '../../components/Button';
import { useNotification } from '../../context/NotificationContext';

const AdminDashboard = () => {
    const { showNotification } = useNotification();

    const pendingJobs = [
        { id: 101, title: "Frontend Developer", company: "AbleSoft" },
        { id: 102, title: "Virtual Assistant", company: "CareLink" }
    ];

    const handleApprove = (id) => {
        showNotification(`Job ${id} approved!`, "success");
    };

    return (
        <div className="container">
            <h1>Platform Moderation</h1>
            <div style={{ marginTop: '2rem' }}>
                <h2>Pending Job Approvals</h2>
                <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
                    <thead>
                        <tr style={{ backgroundColor: 'var(--bg-secondary)', textAlign: 'left' }}>
                            <th style={{ padding: '1rem' }}>Job Title</th>
                            <th style={{ padding: '1rem' }}>Company</th>
                            <th style={{ padding: '1rem' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {pendingJobs.map(job => (
                            <tr key={job.id} style={{ borderBottom: '1px solid #ddd' }}>
                                <td style={{ padding: '1rem' }}>{job.title}</td>
                                <td style={{ padding: '1rem' }}>{job.company}</td>
                                <td style={{ padding: '1rem' }}>
                                    <Button onClick={() => handleApprove(job.id)} size="small">Approve</Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminDashboard;
