
import React, { useState, useEffect } from 'react';

const customStyles = {
    root: {
        '--c-ink': '#000000',
        '--c-paper': '#F2F0EB',
        '--c-paper-bright': '#FFFFFF',
        '--font-stack': "'Helvetica Neue', Helvetica, Arial, sans-serif",
        '--border-width': '1px',
        '--radius-card': '14px',
        '--radius-pill': '50px'
    },
    global: {
        boxSizing: 'border-box',
        margin: 0,
        padding: 0,
        WebkitFontSmoothing: 'antialiased'
    },
    body: {
        fontFamily: "var(--font-stack)",
        backgroundColor: 'transparent',
        color: 'var(--c-ink)',
        height: '100%',
        width: '100%',
        overflow: 'visible', // Changed to visible so elements don't clip if they float out
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
    },
    bgLayer: {
        position: 'absolute',
        top: '-50%',
        left: '-50%',
        width: '200%',
        height: '200%',
        pointerEvents: 'none',
        zIndex: 0
    },
    bgTextureBase: {
        backgroundImage: `linear-gradient(45deg, #a8a7a2 25%, transparent 25%), 
                      linear-gradient(-45deg, #a8a7a2 25%, transparent 25%), 
                      linear-gradient(45deg, transparent 75%, #a8a7a2 75%), 
                      linear-gradient(-45deg, transparent 75%, #a8a7a2 75%)`,
        backgroundSize: '4px 4px',
        backgroundPosition: '0 0, 0 2px, 2px -2px, -2px 0px',
        opacity: 0.1
    },
    bgNoise: {
        background: `url('data:image/svg+xml;utf8,%3Csvg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noiseFilter)" opacity="0.4"/%3E%3C/svg%3E')`,
        opacity: 0.15,
        mixBlendMode: 'overlay'
    },
    bgVignette: {
        background: 'radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.3) 100%)',
        width: '100%',
        height: '100%',
        position: 'absolute',
        top: 0,
        left: 0
    },
    collageBlob: {
        position: 'absolute',
        filter: 'blur(80px)',
        opacity: 0.6
    },
    stage: {
        position: 'relative',
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        transformStyle: 'preserve-3d',
        perspective: '1000px',
        transform: 'scale(0.8)' // Scale down slightly to fit container
    },
    stickerBadge: {
        position: 'absolute',
        top: '-40px',
        left: '-60px',
        background: '#ffffff',
        border: '1px solid var(--c-ink)',
        borderRadius: '8px',
        padding: '16px',
        width: '140px',
        height: '160px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '4px 4px 12px rgba(0,0,0,0.15)',
        zIndex: 20,
        transition: 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        cursor: 'pointer'
    },
    stickerGraphic: {
        width: '100%',
        flexGrow: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    },
    glyphNaseeb: {
        width: '120px',
        height: '120px'
    },
    stickerText: {
        fontWeight: 800,
        fontSize: '14px',
        textTransform: 'uppercase',
        textAlign: 'center',
        lineHeight: 1,
        paddingTop: '8px',
        borderTop: '1px solid var(--c-ink)',
        width: '100%'
    },
    ticketCard: {
        background: 'var(--c-paper-bright)',
        borderRadius: 'var(--radius-card)',
        width: '420px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.1), 0 0 0 1px rgba(0,0,0,0.05)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative'
    },
    ticketRow: {
        borderBottom: 'var(--border-width) solid var(--c-ink)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px 20px',
        textAlign: 'center'
    },
    h1: {
        fontWeight: 700,
        fontSize: '32px',
        lineHeight: 1.1,
        textTransform: 'uppercase',
        letterSpacing: '-0.5px',
        marginBottom: '4px'
    },
    h2: {
        fontWeight: 700,
        fontSize: '24px',
        textTransform: 'uppercase',
        letterSpacing: '-0.5px'
    },
    metaLine: {
        fontWeight: 700,
        fontSize: '14px',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        marginTop: '4px',
        display: 'flex',
        alignItems: 'center',
        gap: '6px'
    },
    pill: {
        border: '1px solid var(--c-ink)',
        borderRadius: 'var(--radius-pill)',
        padding: '1px 8px',
        fontSize: '10px',
        fontWeight: 700,
        height: '18px',
        display: 'inline-flex',
        alignItems: 'center',
        background: 'transparent'
    },
    rosterList: {
        padding: '30px 0',
        gap: '6px'
    },
    rosterItem: {
        fontWeight: 700,
        fontSize: '22px',
        textTransform: 'uppercase',
        letterSpacing: '-0.5px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        cursor: 'default',
        transition: 'opacity 0.2s'
    },
    formRow: {
        padding: 0,
        flexDirection: 'row',
        height: '60px',
        borderBottom: 'var(--border-width) solid var(--c-ink)'
    },
    inputWrapper: {
        flex: 1,
        height: '100%',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    },
    emailInput: {
        width: '100%',
        height: '100%',
        border: 'none',
        background: 'transparent',
        textAlign: 'center',
        fontFamily: "var(--font-stack)",
        fontWeight: 700,
        fontSize: '18px',
        textTransform: 'uppercase',
        color: 'var(--c-ink)',
        outline: 'none',
        padding: '0 20px'
    },
    submitBtn: {
        height: '100%',
        border: 'none',
        borderLeft: 'var(--border-width) solid var(--c-ink)',
        background: 'transparent',
        fontFamily: "var(--font-stack)",
        fontWeight: 700,
        fontSize: '16px',
        textTransform: 'uppercase',
        padding: '0 32px',
        cursor: 'pointer',
        transition: 'all 0.2s ease'
    },
    footerGrid: {
        flexDirection: 'row',
        padding: 0,
        height: '50px',
        borderBottom: 'none'
    },
    footerCell: {
        flex: 1,
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 700,
        fontSize: '14px',
        textTransform: 'uppercase'
    }
};

const Blob = ({ className, style }) => {
    const [transform, setTransform] = useState({ x: 0, y: 0, scale: 1 });

    useEffect(() => {
        let animationFrame;
        let startTime = Date.now();

        const animate = () => {
            const elapsed = (Date.now() - startTime) / 1000;
            const delay = className.includes('blob-2') ? 5 : 0;
            const phase = (elapsed + delay) / 20;

            const x = Math.sin(phase * Math.PI * 2) * 20;
            const y = Math.cos(phase * Math.PI * 2) * -20;
            const scale = 1 + Math.sin(phase * Math.PI * 2) * 0.05;

            setTransform({ x, y, scale });
            animationFrame = requestAnimationFrame(animate);
        };

        animate();
        return () => cancelAnimationFrame(animationFrame);
    }, [className]);

    return (
        <div
            className={className}
            style={{
                ...customStyles.collageBlob,
                ...style,
                transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.scale})`
            }}
        />
    );
};

const StickerBadge = () => {
    const [transform, setTransform] = useState('rotate(-8deg)');
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (!isHovered) {
                const x = (window.innerWidth / 2 - e.pageX) / 40;
                const y = (window.innerHeight / 2 - e.pageY) / 40;
                setTransform(`rotate(-8deg) translate(${x}px, ${y}px)`);
            }
        };

        document.addEventListener('mousemove', handleMouseMove);
        return () => document.removeEventListener('mousemove', handleMouseMove);
    }, [isHovered]);

    return (
        <div
            style={{
                ...customStyles.stickerBadge,
                transform: isHovered ? 'rotate(0deg) scale(1.05)' : transform,
                zIndex: isHovered ? 30 : 20
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div style={customStyles.stickerGraphic}>
                <img
                    src="https://res.cloudinary.com/df1qocyat/image/upload/v1769987380/Untitled_design_2_za411w.png"
                    alt="Naseeb Graphic"
                    style={{
                        ...customStyles.glyphNaseeb,
                        objectFit: 'contain'
                    }}
                />
            </div>
            <div style={customStyles.stickerText}>
                Naseeb<br />Connect
            </div>
        </div>
    );
};

const RosterItem = ({ children }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            style={{
                ...customStyles.rosterItem,
                opacity: isHovered ? 0.6 : 1
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {children}
        </div>
    );
};

const CoolLook = () => {
    const [email, setEmail] = useState('');
    const [buttonState, setButtonState] = useState({ text: 'JOIN', isSubmitted: false });
    const [isButtonHovered, setIsButtonHovered] = useState(false);

    const handleSubmit = () => {
        if (email.length > 0) {
            setButtonState({ text: 'SENT', isSubmitted: true });
            setTimeout(() => {
                setEmail('');
                setButtonState({ text: 'JOIN', isSubmitted: false });
            }, 2000);
        }
    };

    return (
        <div style={{ ...customStyles.body, ...customStyles.root }}>
            {/* Background layers removed for transparent look */}
            {/* <div style={{ ...customStyles.bgLayer, ...customStyles.bgTextureBase }} /> */}
            {/* <div style={{ ...customStyles.bgLayer, ...customStyles.bgNoise }} /> */}
            {/* <div style={customStyles.bgVignette} /> */}

            <main style={customStyles.stage}>
                <StickerBadge />

                <div style={customStyles.ticketCard}>
                    <div style={customStyles.ticketRow}>
                        <h1 style={customStyles.h1}>NASEEB BETA</h1>
                        <h2 style={customStyles.h2}>NEW YORK CITY</h2>
                        <div style={customStyles.metaLine}>
                            EARLY ACCESS <span style={customStyles.pill}>NYC</span>
                        </div>
                    </div>

                    <div style={{ ...customStyles.ticketRow, ...customStyles.rosterList }}>
                        <RosterItem>CURATED MATCHES <span style={customStyles.pill}>AI</span></RosterItem>
                        <RosterItem>PRIVATE EVENTS</RosterItem>
                        <RosterItem>VERIFIED COMMUNITY</RosterItem>
                        <RosterItem>NO SWIPING</RosterItem>
                        <RosterItem>REAL CONNECTION</RosterItem>
                    </div>

                    <div style={{ ...customStyles.ticketRow, ...customStyles.formRow }}>
                        <div style={customStyles.inputWrapper}>
                            <input
                                type="email"
                                placeholder="ENTER YOUR EMAIL"
                                aria-label="Email Address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                style={customStyles.emailInput}
                            />
                        </div>
                        <button
                            style={{
                                ...customStyles.submitBtn,
                                backgroundColor: buttonState.isSubmitted ? 'black' : (isButtonHovered ? 'var(--c-ink)' : 'transparent'),
                                color: (buttonState.isSubmitted || isButtonHovered) ? 'var(--c-paper-bright)' : 'black'
                            }}
                            onClick={handleSubmit}
                            onMouseEnter={() => setIsButtonHovered(true)}
                            onMouseLeave={() => setIsButtonHovered(false)}
                        >
                            {buttonState.text}
                        </button>
                    </div>

                    <div style={{ ...customStyles.ticketRow, ...customStyles.footerGrid }}>
                        <div style={{ ...customStyles.footerCell, borderRight: 'var(--border-width) solid var(--c-ink)' }}>
                            NYC
                        </div>
                        <div style={customStyles.footerCell}>SPRING 2026</div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default CoolLook;
