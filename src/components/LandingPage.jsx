import React from 'react';
import './LandingPage.css';

const LandingPage = ({ onEnterGarden }) => {
    return (
        <section className="landing-page section">
            {/* Floating Petals Background */}
            <div className="petals-container">
                {[...Array(15)].map((_, i) => (
                    <div
                        key={i}
                        className="petal"
                        style={{
                            left: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${8 + Math.random() * 4}s`
                        }}
                    />
                ))}
            </div>

            {/* Blooming Flowers */}
            <div className="flowers-container">
                <div className="flower lily bloom-animation" style={{ animationDelay: '0.2s' }}>🌸</div>
                <div className="flower lily bloom-animation" style={{ animationDelay: '0.5s' }}>🌸</div>
                <div className="flower lily bloom-animation" style={{ animationDelay: '0.8s' }}>🌸</div>
            </div>

            {/* Main Content */}
            <div className="landing-content">
                <h1 className="main-heading animated-glow">
                    Happy Birthday Faar
                </h1>

                <div style={{
                    fontFamily: 'var(--font-script)',
                    fontSize: 'clamp(1.8rem, 5vw, 3rem)',
                    color: 'var(--hot-pink)',
                    marginTop: '-1rem',
                    marginBottom: '1.5rem',
                    textShadow: '2px 2px 4px rgba(0,0,0,0.1)'
                }}>
                    My Beautiful Pink Lily
                </div>

                <p className="subheading">
                    You are my sunshine, my safe place, and my forever bestfriend.
                </p>

                <button className="btn btn-primary enter-btn" onClick={onEnterGarden}>
                    🎁 Enter the Garden
                </button>
            </div>

            {/* Sparkles */}
            <div className="sparkles-container">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="sparkle"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 3}s`
                        }}
                    />
                ))}
            </div>
        </section>
    );
};

export default LandingPage;
