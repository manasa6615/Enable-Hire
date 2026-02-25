import { speak } from '../hooks/useVoiceAssistance';

const Button = ({ children, onClick, ariaLabel, variant = 'primary', className = '', speakOnClick = false, ...props }) => {
    const handleClick = (e) => {
        if (speakOnClick && ariaLabel) {
            speak(ariaLabel);
        }
        if (onClick) onClick(e);
    };

    return (
        <button
            className={`btn btn-${variant} focus-ring ${className}`}
            aria-label={ariaLabel || (typeof children === 'string' ? children : undefined)}
            onClick={handleClick}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
