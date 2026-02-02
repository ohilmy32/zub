
import React from 'react';

const ProcessCard = ({ icon, step, title, description }) => {
    return (
        <div style={{
            backgroundColor: 'white',
            borderRadius: '32px',
            padding: '40px 24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            height: '100%',
            boxShadow: '0 4px 20px rgba(0,0,0,0.02)'
        }}>
            <div style={{
                width: '64px',
                height: '64px',
                backgroundColor: '#F5F2EC',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '24px'
            }}>
                {icon}
            </div>
            <h3 style={{
                color: '#201a18',
                fontSize: '1.25rem',
                fontWeight: 700, // Bold as requested
                marginBottom: '16px',
            }}>
                <span style={{ marginRight: '8px' }}>{step}.</span>
                {title}
            </h3>
            <p style={{
                color: 'var(--color-text-muted)',
                fontSize: '0.95rem',
                lineHeight: 1.6,
                margin: 0,
                maxWidth: '280px'
            }}>
                {description}
            </p>
        </div>
    );
};

const ProcessSection = () => {
    return (
        <section style={{ padding: '100px 0', backgroundColor: '#E6C8B4' }}>
            <div className="container">
                <h2 style={{
                    fontSize: '3rem',
                    color: 'var(--color-surface-dark)',
                    marginBottom: '80px', // Spacious margin
                    fontWeight: 700,
                    textAlign: 'center',
                }}>
                    Fewer Steps. Better Outcomes.
                </h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '24px'
                }}>
                    <ProcessCard
                        step="1"
                        title="Talk to Naseeb"
                        description="Tell Naseeb who you are and what you are looking for."
                        icon={
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#555' }}>
                                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                            </svg>
                        }
                    />
                    <ProcessCard
                        step="2"
                        title="Receive Match"
                        description="Naseeb sends you thoughtful matches and explains why you were introduced."
                        icon={
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#555' }}>
                                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                <circle cx="9" cy="7" r="4"></circle>
                                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                            </svg>
                        }
                    />
                    <ProcessCard
                        step="3"
                        title="Mutual Agreement"
                        description="If both sides agree connection is established. No endless messaging."
                        icon={
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#555' }}>
                                <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path>
                            </svg>
                        }
                    />
                    <ProcessCard
                        step="4"
                        title="Direct Contact"
                        description="Naseeb connects you directly through a private video chat or phone call."
                        icon={
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#555' }}>
                                <polygon points="23 7 16 12 23 17 23 7"></polygon>
                                <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
                            </svg>
                        }
                    />
                </div>
            </div>
        </section>
    );
};

export default ProcessSection;
