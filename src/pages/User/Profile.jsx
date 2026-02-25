import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { storage, db } from '../../firebase/config';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { doc, updateDoc } from 'firebase/firestore';
import Button from '../../components/Button';
import { User, Upload } from 'lucide-react';

const Profile = () => {
    const { user, userData } = useAuth();
    const { showNotification } = useNotification();
    const [uploading, setUploading] = useState(false);

    const handleFileUpload = async (e) => {
        const file = e.target.files[0];
        if (!file || !user) return;

        setUploading(true);
        try {
            const storageRef = ref(storage, `profiles/${user.uid}/${file.name}`);
            await uploadBytes(storageRef, file);
            const url = await getDownloadURL(storageRef);

            // Update Firestore user document
            await updateDoc(doc(db, "users", user.uid), {
                photoURL: url
            });

            showNotification("Profile updated successfully!", "success");
        } catch (err) {
            console.error(err);
            showNotification("Upload failed. Please check Firebase configuration.", "error");
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="container">
            <h1>My Profile</h1>
            <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '2rem', borderRadius: '1rem', display: 'flex', gap: '2rem', alignItems: 'center' }}>
                <div style={{ width: '150px', height: '150px', borderRadius: '50%', backgroundColor: '#ddd', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                    {userData?.photoURL ? (
                        <img src={userData.photoURL} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                        <User size={80} color="#666" />
                    )}
                </div>
                <div>
                    <h2>{userData?.displayName || 'User'}</h2>
                    <p>{userData?.email}</p>
                    <p style={{ marginTop: '0.5rem', fontWeight: 'bold', color: 'var(--accent-primary)' }}>Role: {userData?.role?.toUpperCase()}</p>

                    <div style={{ marginTop: '1.5rem' }}>
                        <label htmlFor="file-upload" style={{ cursor: 'pointer' }}>
                            <Button as="span" variant="primary" style={{ pointerEvents: 'none' }}>
                                <Upload size={20} style={{ marginRight: '0.5rem' }} />
                                {uploading ? 'Uploading...' : 'Upload Profile Picture'}
                            </Button>
                        </label>
                        <input
                            id="file-upload"
                            type="file"
                            accept="image/*"
                            onChange={handleFileUpload}
                            style={{ display: 'none' }}
                            disabled={uploading}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
