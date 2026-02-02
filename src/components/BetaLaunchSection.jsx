import React from 'react';
import CoolLook from './CoolLook';

const BetaLaunchSection = () => {
    return (
        <section style={{ padding: '100px 0 0 0', backgroundColor: '#ffffff' }}>
            <div className="container">
                <div className="split-section">
                    <div style={{ maxWidth: '480px' }}>

                        <h2 style={{
                            fontSize: '3rem',
                            marginBottom: '24px',
                            color: 'var(--color-surface-dark)',
                            fontWeight: 700,
                            letterSpacing: '-0.02em',
                            lineHeight: 1.1
                        }}>The First Chapter</h2>
                        <p style={{
                            marginBottom: '32px',
                            fontSize: '1.125rem',
                            color: 'var(--color-text-muted)',
                            lineHeight: 1.6
                        }}>
                            Naseeb is launching in the city that never sleeps, New York City, with a curated and small beta.<br />
                            A place of constant movement, endless ambition, and hearts quietly making due for something sincere.<br /><br />
                            Sign up to be part of the first chapter and help shape a more intentional beginning grounded in faith and clarity.
                        </p>


                    </div>

                    <div style={{
                        height: '380px',
                        width: '100%',
                        position: 'relative'
                    }}>
                        <CoolLook />
                    </div>
                </div>
            </div>
            <div style={{ marginTop: '50px', width: '100%' }}>
                <img
                    src="https://res.cloudinary.com/df1qocyat/image/upload/v1769998970/Untitled_design_3_wefaq6.png"
                    alt="Naseeb First Chapter"
                    style={{ width: '100%', height: '250px', objectFit: 'cover', display: 'block' }}
                />
            </div>
        </section>
    );
};

export default BetaLaunchSection;
