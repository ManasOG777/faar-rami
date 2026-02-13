import React, { useState } from 'react';
import './SurprisePopup.css';

const SurprisePopup = ({ isOpen, onClose }) => {
    const [showHearts, setShowHearts] = useState(false);

    if (!isOpen) return null;

    const handleHug = () => {
        setShowHearts(true);
        setTimeout(() => {
            setShowHearts(false);
            // Close the popup after the animation completes
            setTimeout(() => {
                onClose();
            }, 500); // Small delay to let hearts fade out
        }, 3000);
    };

    return (
        <div className={`popup-overlay ${isOpen ? 'active' : ''}`}>
            {/* Confetti + Petals Explosion */}
            <div className="confetti-container">
                {[...Array(50)].map((_, i) => (
                    <div
                        key={i}
                        className={`confetti ${i % 3 === 0 ? 'petal' : ''}`}
                        style={{
                            left: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 0.5}s`,
                            animationDuration: `${2 + Math.random() * 2}s`,
                            backgroundColor: i % 3 === 0 ? 'transparent' :
                                ['#FFD700', '#FFB6C1', '#FF7F7F', '#FF69B4'][Math.floor(Math.random() * 4)]
                        }}
                    />
                ))}
            </div>

            {/* Popup Content */}
            <div className="popup-content">
                <button className="close-btn" onClick={onClose}>✕</button>

                <div className="popup-message">
                    <h2 className="surprise-title">
                        Faar, you are the most beautiful flower in my life 💖
                    </h2>

                    <div className="flower-animation">
                        <span className="growing-flower">🌸</span>
                        <span className="growing-flower">🌸</span>
                        <span className="growing-flower">🌸</span>
                    </div>

                    <button className="btn btn-primary hug-btn" onClick={handleHug}>
                        🌼 Send Garden Hug
                    </button>
                </div>

                {/* Heart Explosion */}
                {showHearts && (
                    <div className="hearts-explosion">
                        {[...Array(30)].map((_, i) => (
                            <div
                                key={i}
                                className="heart"
                                style={{
                                    left: '50%',
                                    top: '50%',
                                    '--angle': `${(360 / 30) * i}deg`,
                                    animationDelay: `${Math.random() * 0.3}s`
                                }}
                            >
                                ❤️
                            </div>
                        ))}
                    </div>
                )}

                {/* Glowing Screen Effect */}
                {showHearts && <div className="glow-screen"></div>}
            </div>
        </div>
    );
};

export default SurprisePopup;
