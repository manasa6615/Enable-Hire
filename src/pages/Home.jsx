import Button from '../components/Button';
import { speak } from '../hooks/useVoiceAssistance';

const Home = () => {
    return (
        <div className="container" style={{ textAlign: 'center', paddingTop: '4rem' }}>
            <h1>Smart Job & Skill Support for Persons with Disabilities</h1>
            <p style={{ fontSize: '1.4rem', marginBottom: '2rem', color: 'var(--text-secondary)' }}>
                Empowering every ability with the right opportunities.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', maxWidth: '800px', margin: '0 auto' }}>
                <div style={{ padding: '2rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '1rem' }}>
                    <h2>For Job Seekers</h2>
                    <p style={{ marginBottom: '1.5rem' }}>Find jobs tailored to your skills and accessibility needs.</p>
                    <Button onClick={() => speak("Navigate to registration for job seekers")} speakOnClick={true} ariaLabel="Join as a job seeker">
                        Get Started
                    </Button>
                </div>

                <div style={{ padding: '2rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '1rem' }}>
                    <h2>For Employers</h2>
                    <p style={{ marginBottom: '1.5rem' }}>Hire diverse talent and build an inclusive workplace.</p>
                    <Button variant="primary" onClick={() => speak("Navigate to registration for employers")} speakOnClick={true} ariaLabel="Hire talent">
                        Post a Job
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default Home;
