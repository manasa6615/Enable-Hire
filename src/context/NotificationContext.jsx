import { createContext, useContext, useState, useEffect } from 'react';

const NotificationContext = createContext();

export const useNotification = () => useContext(NotificationContext);

export const NotificationProvider = ({ children }) => {
    const [notification, setNotification] = useState(null);

    useEffect(() => {
        if (notification) {
            const timer = setTimeout(() => {
                setNotification(null);
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [notification]);

    const showNotification = (message, type = 'info') => {
        setNotification({ message, type });
    };

    return (
        <NotificationContext.Provider value={{ showNotification }}>
            {children}
            {notification && (
                <div
                    role="alert"
                    style={{
                        position: 'fixed',
                        bottom: '2rem',
                        right: '2rem',
                        padding: '1.5rem 2rem',
                        backgroundColor: notification.type === 'error' ? 'var(--error)' : 'var(--accent-primary)',
                        color: 'white',
                        borderRadius: '0.5rem',
                        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                        zIndex: 1000,
                        fontSize: '1.2rem',
                        fontWeight: 'bold',
                        minWidth: '300px'
                    }}
                >
                    {notification.message}
                </div>
            )}
        </NotificationContext.Provider>
    );
};
