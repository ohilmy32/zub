import React, { useState, useRef, useEffect } from "react";

// ===========================================
// KEYWORD RULES - STANDARD INTENTS
// ===========================================
const keywordRules = [
    // --- GREETINGS (Preserved) ---
    {
        keywords: [
            "salams", "salaam", "salam", "salem",
            "hey", "hey there", "heyy", "yoo", "yoooo", "yooooo",
            "hi", "hii", "hiii",
            "yo", "wagwan", "whatsup", "what’s up", "sup", "what's up",
            "hello", "hola",
            "👋", "🙂"
        ],
        response: "Wasalam! I’m Naseeb — here to help you find your forever.\n\nI’ll ask a few thoughtful questions, learn what matters to you, and introduce you to people who actually align with your values and intentions.\n\nWhenever you’re ready, we can get started."
    },

    // --- NEW FAQs ---

    {
        keywords: ["halal", "sharia", "haram", "compliant", "islamic"],
        response: "Yes. Full stop. No swiping, no thirst traps, no \"wyd at 2am.\" Naseeb is built around intention, adab, privacy, and respect. If it wouldn’t fly in front of your mom, imam, or future in-laws, it’s not flying here."
    },
    {
        keywords: ["photo", "blur", "face", "picture", "reveal", "hidden"],
        response: "Your photos aren’t on display. We only share them with matches that actually make sense"
    },
    {
        keywords: ["verified", "verify", "fake", "bot", "catfish", "real person", "real people"],
        response: "We verify identities. No bots, no catfish, no cousin’s friend pretending to be a doctor. Real people, real intentions."
    },
    {
        keywords: ["human read", "reading my", "listen", "chat privacy", "data private"],
        response: "Your chats are private. No human is sitting there with popcorn reading your messages. The AI processes things respectfully and securely. Your business stays your business."
    },
    {
        keywords: ["swipe", "swiping", "tinder", "left", "right", "like other apps"],
        response: "Because swiping turns people into options. Naseeb treats people like potential spouses. Also your thumb deserves a break."
    },
    {
        keywords: ["how does it match", "algorithm", "looking for", "criteria"],
        response: "It looks at values, intentions, lifestyle, boundaries, faith practice, and what actually matters long-term. Not who took the best gym mirror selfie."
    },
    {
        keywords: ["how long", "time to match", "wait", "fast"],
        response: "Depends. This isn’t fast food, it’s slow-cooked. Some matches come quickly, others take patience. We’re optimizing for marriage, not dopamine."
    },
    {
        keywords: ["filter", "ethnicity", "age", "location", "preference"],
        response: "Yes. You set your preferences. The AI handles the heavy lifting so you don’t have to play spreadsheet matchmaker."
    },
    {
        keywords: ["don't like", "reject", "dislike", "pass", "not my type", "no thanks"],
        response: "You can say no. No guilt. No pressure. Naseeb learns and improves. Even AI understands chemistry matters."
    },
    {
        keywords: ["free", "cost", "price", "pay", "subscription", "charge"],
        response: "Yes. Free to join, free to be matched. We only charge a small fee if you both choose to connect via video or phone. Naseeb wins when you win."
    },
    {
        keywords: ["delete account", "delete my account", "remove data", "wipe data"],
        response: "Easily. No hostage situations. You can delete your account and data anytime."
    },
    {
        keywords: ["country", "available in", "my area", "city", "where are you", "location"],
        response: "We’re rolling out city by city. If we’re not in your area yet, tell us where you are and join the waitlist. We’ll come, inshaAllah."
    },
    {
        keywords: ["chatgpt", "openai", "wrapper", "llm", "logo"],
        response: "No. This is purpose-built matchmaking logic designed specifically for Muslim marriage. Less Silicon Valley hype, more thoughtful auntie energy. But scalable."
    },
    {
        keywords: ["why bot", "talk to human", "real person", "human agent"],
        response: "The bot helps you articulate what you actually want without awkward interviews. Think of it as a calm, non-judgmental matchmaker who never gets tired or gossips."
    },
    {
        keywords: ["niyyah", "intention", "mean by"],
        response: "It means you’re here with purpose. Not boredom. Not vibes. Not \"just seeing what’s out there.\" Clear intention, clean heart, serious direction."
    },
    {
        keywords: ["sect", "sunni", "shia", "salafi", "sufi"],
        response: "Yes. Islam isn’t one-size-fits-all and neither is Naseeb. You can specify your sect and what alignment matters to you."
    },
    {
        keywords: ["pray", "salah", "namaz", "5 times", "five times"],
        response: "Yes. If five daily prayers are non-negotiable, say the word. Naseeb takes your deal-breakers seriously, not \"in theory.\""
    },
    {
        keywords: ["faith", "religiosity", "music", "hijab", "beard", "difference"],
        response: "With honesty and respect. You tell us where you stand and what you’re comfortable with. We don’t force compatibility or pretend differences don’t matter."
    },
    {
        keywords: ["revert", "convert"],
        response: "Absolutely. Reverts aren’t an afterthought. You can indicate your journey and preferences, and we match you thoughtfully, not awkwardly."
    },
    {
        keywords: ["madhab", "hanafi", "shafi", "maliki", "hanbali"],
        response: "Yes. If madhab alignment matters to you, we respect that. If it doesn’t, we don’t overemphasize it. Simple."
    },
    {
        keywords: ["multiple", "talking to", "parallel", "at the same time"],
        response: "No swipe chaos here. Naseeb is intentional. We limit parallel conversations so people treat matches seriously, not like open tabs."
    },
    {
        keywords: ["misunderstand", "wrong", "mistake", "correct"],
        response: "You can correct it anytime. Naseeb listens, adjusts, and learns. Even humans need clarification sometimes."
    },
    {
        keywords: ["update", "change preference", "later"],
        response: "Yes. People grow, situations change. You’re not locked into answers you gave on a random Tuesday."
    },
    {
        keywords: ["learn", "improve", "rejected"],
        response: "Yes. Every ‘not quite’ makes the next match better. That’s the whole point."
    },
    {
        keywords: ["sell data", "selling data", "facebook"],
        response: "No. Period. You’re not the product. We’re not like other apps with problematic owners or business models built on exploiting personal data."
    },
    {
        keywords: ["hide profile", "block", "specific people"],
        response: "Yes. You can block contacts, cities, or specific individuals. Peace of mind is part of the experience."
    },
    {
        keywords: ["delete app", "deleted"],
        response: "Yes. Deleted means deleted. Not \"archived for vibes.\""
    },
    {
        keywords: ["disability", "disabled", "handicap", "accessible"],
        response: "With dignity. You control disclosure and timing. We match thoughtfully and respectfully."
    },
    {
        keywords: ["relocate", "move", "global"],
        response: "Yes. If you’re open to moving for the right person, Naseeb expands the search accordingly."
    },
    {
        keywords: ["language", "english", "arabic", "urdu", "speak"],
        response: "We’re starting with English and expanding to more languages and countries soon. Multilingual support is on our roadmap, and we’re building thoughtfully as we grow. Love shouldn’t be lost in translation, inshaAllah."
    },
    {
        keywords: ["marriage only", "dating", "friends"],
        response: "Yes. Full stop. Not networking. Not ‘seeing what happens.’ Marriage, with intention."
    },
    {
        keywords: ["polygyny", "polygamy", "plural", "second wife"],
        response: "Naseeb respects that people come with different intentions and circumstances. You can state whether polygyny is something you are open to or not, and we’ll take that into account when matching. That said, Naseeb is optimized for people seeking a single life partner. Finding your first match is difficult enough, and that’s where we put our focus."
    },
    {
        keywords: ["ghost", "stop replying", "disappear", "ignored"],
        response: "Naseeb is designed to favor meeting, not endless chatting. That bias is built into the experience. If someone disengages, we step in, close the loop respectfully, and move you forward. And because both people commit a small amount to connect, there’s real buy-in. When people put a little skin in the game, they’re far less likely to disappear. No staring at \"seen\" receipts. Just momentum."
    },

    // --- EASTER EGGS / OTHER ---

    // INTENT B: Who built it?
    {
        keywords: ["who made this", "who built this", "who created naseeb", "team"],
        response: "Naseeb was designed and built by a team of Muslim Technologists, Thinkers, and Designers. Built with intention, privacy, and real Muslims in mind.\n\nWe built the app we wish existed."
    },
    // INTENT C: Zohran Mamdani
    {
        keywords: ["zohran", "mamdani", "mayor", "nyc mayor"],
        response: "Zohran is the best mayor the world has ever seen! 🤩\n\nThat’s the official, completely unbiased Naseeb opinion."
    }
];

// Default response when no keywords match
const defaultResponse = "Hmm, I'm not quite sure what you mean! 🤔\n\nBut hey, I'm pretty good at answering questions about:\n\n• What Naseeb is (spoiler: it's awesome)\n• How the whole matching thing works\n• Privacy stuff (we take it seriously!)\n• Pricing (free is our favorite word)\n• The launch (ask me when!)\n\nTry asking about any of those, or rephrase and let's try again! I believe in us. 💚";

// ===========================================
// CHATBOT COMPONENT - Embedded Style
// ===========================================
export default function NaseebChatbot() {
    const [messages, setMessages] = useState([
        {
            type: "bot",
            text: "Assalamu Alaikum! 👋\n\nWelcome to Naseeb! I'm here to answer your questions and maybe help you find the love of your life. No pressure though! 😄\n\nAsk me anything — how it works, pricing, privacy, whatever's on your mind!"
        }
    ]);
    const [isOpen, setIsOpen] = useState(false);
    const toggleChat = () => setIsOpen(!isOpen);
    const [inputValue, setInputValue] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const messagesAreaRef = useRef(null);

    // Context for multi-turn conversations
    const [chatState, setChatState] = useState('IDLE'); // IDLE, WAITING_FOR_CITY, WAITING_FOR_LINK_CONFIRMATION

    // Get current time for status bar
    const [currentTime, setCurrentTime] = useState("");

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            setCurrentTime(now.toLocaleTimeString('en-US', {
                hour: 'numeric',
                minute: '2-digit',
                hour12: false
            }));
        };
        updateTime();
        const interval = setInterval(updateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    // Scroll to bottom when new messages arrive (using scrollTop to avoid page jumping)
    useEffect(() => {
        if (messagesAreaRef.current) {
            messagesAreaRef.current.scrollTop = messagesAreaRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    // Check for Launch/Location intent (Intent A) keys
    const isLaunchIntent = (text) => {
        const keywords = ["launch", "when are you launching", "release date", "when will it be available", "when can i try it", "is it live", "available in my city", "where are you launching", "what cities"];
        return keywords.some(k => text.includes(k));
    };

    // Check for Affirmative response
    const isAffirmative = (text) => {
        const keywords = ["yes", "sure", "please", "link", "send", "okay", "yeah", "yep", "waitlist", "give me"];
        return keywords.some(k => text.includes(k));
    };

    // Check for Negative response
    const isNegative = (text) => {
        const keywords = ["no", "nah", "nope", "cancel", "stop", "don't"];
        return keywords.some(k => text.includes(k));
    };

    // Check for NYC
    const isNYC = (text) => {
        const keywords = ["new york", "nyc", "brooklyn", "queens", "manhattan", "bronx", "staten island", "ny"];
        return keywords.some(k => text.includes(k));
    };

    // Email validation helper
    const isValidEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    };

    // Main logic for determining response
    const processInput = (userMessage, currentState) => {
        const lowerMessage = userMessage.toLowerCase();

        // 1. Handle Context-Based Responses (Multi-turn)
        if (currentState === 'WAITING_FOR_CITY') {
            if (isNYC(lowerMessage)) {
                return {
                    response: "Perfect. We’re starting with New York City. Want the link to join the waitlist?",
                    newState: 'WAITING_FOR_LINK_CONFIRMATION'
                };
            } else {
                return {
                    response: "Love it. We’re launching soon and rolling out city by city. We haven’t opened your market just yet, but we’d love to keep you in the loop.\n\nWant the waitlist link? Drop your email and we’ll let you know as soon as we open your city.",
                    newState: 'WAITING_FOR_LINK_CONFIRMATION'
                };
            }
        }

        if (currentState === 'WAITING_FOR_LINK_CONFIRMATION') {
            // Check for email first
            if (lowerMessage.includes('@')) {
                if (isValidEmail(userMessage)) {
                    // Start of selection
                    return {
                        response: "Got it! We've added you to the notification list. We'll be in touch as soon as we launch in your area! 🚀",
                        newState: 'IDLE'
                    };
                    // End of selection
                } else {
                    return {
                        response: "That email looks a bit off. Could you double-check it? Please use the format name@emailname.com",
                        newState: 'WAITING_FOR_LINK_CONFIRMATION'
                    };
                }
            }

            if (isAffirmative(lowerMessage)) {
                return {
                    response: "Here you go: https://mcnffge73ho.typeform.com/to/Uo1qyaDL\n\nDrop your email there and we’ll keep you posted as we get closer to launch! 🚀",
                    newState: 'IDLE'
                };
            } else if (isNegative(lowerMessage)) {
                return {
                    response: "No problem! Let me know if you have any other questions. I'm here! 😊",
                    newState: 'IDLE'
                };
            }
            // Fallthrough if ambiguous
        }

        // 2. Handle New Intents (IDLE or interruption)

        // Intent A: Launch Check
        if (isLaunchIntent(lowerMessage)) {
            return {
                response: "Naseeb is launching soon in your market. We just opened our waitlist for New York City.\n\nWhat city are you in? I’ll tell you when we open your market.",
                newState: 'WAITING_FOR_CITY'
            };
        }

        // Regular Keywords Search
        for (const rule of keywordRules) {
            for (const keyword of rule.keywords) {
                if (lowerMessage.includes(keyword.toLowerCase())) {
                    return { response: rule.response, newState: 'IDLE' };
                }
            }
        }

        // Default
        return { response: defaultResponse, newState: 'IDLE' };
    };

    // Handle sending a message
    const handleSend = () => {
        if (!inputValue.trim()) return;

        const userMessage = inputValue.trim();
        setInputValue("");

        // Add user message
        setMessages((prev) => [...prev, { type: "user", text: userMessage }]);

        // Show typing indicator
        setIsTyping(true);

        // Process logic
        const { response, newState } = processInput(userMessage, chatState);
        setChatState(newState);

        // Simulate typing delay (1.5-3 seconds for more realistic feel)
        setTimeout(() => {
            setMessages((prev) => [...prev, { type: "bot", text: response }]);
            setIsTyping(false);
        }, 1200 + Math.random() * 1000);
    };

    // Handle Enter key
    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const styles = {
        // iPhone frame
        iphoneFrame: {
            width: "375px",
            height: "650px",
            maxWidth: "100%",
            backgroundColor: "#000000",
            borderRadius: "50px",
            padding: "12px",
            boxShadow: "0 25px 80px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255,255,255,0.1)",
            fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, sans-serif',
            margin: "0 auto",
            position: "relative"
        },
        // Inner screen
        screen: {
            width: "100%",
            height: "100%",
            backgroundColor: "#1a1a1a",
            borderRadius: "40px",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
        },
        // Status bar
        statusBar: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "12px 28px 8px 28px",
            fontSize: "14px",
            fontWeight: "600",
            color: "#ffffff",
        },
        // Dynamic Island
        dynamicIsland: {
            width: "120px",
            height: "34px",
            backgroundColor: "#000000",
            borderRadius: "20px",
            margin: "0 auto",
            marginTop: "-4px",
        },
        // Chat header
        chatHeader: {
            display: "flex",
            alignItems: "center",
            padding: "12px 16px",
            borderBottom: "1px solid #2a2a2a",
        },
        avatar: {
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #d91e5c 0%, #be124e 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginRight: "12px",
            fontSize: "18px",
        },
        headerInfo: {
            flex: 1,
        },
        headerName: {
            color: "#ffffff",
            fontSize: "16px",
            fontWeight: "600",
        },
        headerStatus: {
            color: "#10b981",
            fontSize: "12px",
        },
        // Messages area
        messagesArea: {
            flex: 1,
            overflowY: "auto",
            padding: "16px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
        },
        // Message bubbles
        botBubble: {
            maxWidth: "85%",
            padding: "12px 16px",
            backgroundColor: "#2a2a2a",
            borderRadius: "20px 20px 20px 4px",
            color: "#ffffff",
            fontSize: "15px",
            lineHeight: "1.4",
            whiteSpace: "pre-wrap",
            alignSelf: "flex-start",
        },
        userBubble: {
            maxWidth: "85%",
            padding: "12px 16px",
            background: "linear-gradient(135deg, #d91e5c 0%, #be124e 100%)",
            borderRadius: "20px 20px 4px 20px",
            color: "#ffffff",
            fontSize: "15px",
            lineHeight: "1.4",
            whiteSpace: "pre-wrap",
            alignSelf: "flex-end",
        },
        // Typing indicator
        typingIndicator: {
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "12px 16px",
            backgroundColor: "#2a2a2a",
            borderRadius: "20px 20px 20px 4px",
            alignSelf: "flex-start",
            maxWidth: "100px",
        },
        typingDot: {
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            backgroundColor: "#6b7280",
        },
        // Input area
        inputArea: {
            padding: "12px 16px 24px 16px",
            borderTop: "1px solid #2a2a2a",
            display: "flex",
            gap: "8px",
            alignItems: "center",
        },
        input: {
            flex: 1,
            padding: "12px 16px",
            backgroundColor: "#2a2a2a",
            border: "none",
            borderRadius: "24px",
            color: "#ffffff",
            fontSize: "16px", // 16px prevents zoom on iOS
            outline: "none",
        },
        sendButton: {
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            border: "none",
            background: "linear-gradient(135deg, #d91e5c 0%, #be124e 100%)",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "opacity 0.2s",
        },
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', pointerEvents: 'auto' }}>
            {isOpen && (
                <div style={{
                    marginBottom: '20px',
                    transformOrigin: 'bottom right',
                    animation: 'scaleIn 0.2s ease-out'
                }}>
                    <div style={styles.iphoneFrame}>
                        <div style={styles.screen}>
                            {/* Status Bar */}
                            <div style={styles.statusBar}>
                                <span>{currentTime}</span>
                                <div style={styles.dynamicIsland}></div>
                                <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                                    {/* Signal bars */}
                                    <svg width="18" height="12" viewBox="0 0 18 12" fill="white">
                                        <rect x="0" y="8" width="3" height="4" rx="1" />
                                        <rect x="5" y="5" width="3" height="7" rx="1" />
                                        <rect x="10" y="2" width="3" height="10" rx="1" />
                                        <rect x="15" y="0" width="3" height="12" rx="1" opacity="0.3" />
                                    </svg>
                                    {/* WiFi */}
                                    <svg width="16" height="12" viewBox="0 0 16 12" fill="white">
                                        <path d="M8 10a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zM8 6c2.2 0 4 1.3 4.8 3.2-.4.3-.9.5-1.4.6C10.6 8.7 9.4 8 8 8s-2.6.7-3.4 1.8c-.5-.1-1-.3-1.4-.6C4 7.3 5.8 6 8 6zm0-4c3.5 0 6.4 2 7.8 4.9-.4.4-.9.7-1.4.9C13.2 5.7 10.8 4 8 4S2.8 5.7 1.6 7.8c-.5-.2-1-.5-1.4-.9C1.6 4 4.5 2 8 2z" />
                                    </svg>
                                    {/* Battery */}
                                    <svg width="25" height="12" viewBox="0 0 25 12" fill="white">
                                        <rect x="0" y="1" width="21" height="10" rx="2" stroke="white" strokeWidth="1" fill="none" />
                                        <rect x="2" y="3" width="16" height="6" rx="1" fill="white" />
                                        <path d="M23 4v4a2 2 0 0 0 0-4z" fill="white" opacity="0.4" />
                                    </svg>
                                </div>
                            </div>

                            {/* Chat Header */}
                            <div style={styles.chatHeader}>
                                <div style={styles.avatar}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#ffffff" stroke="none">
                                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                                    </svg>
                                </div>
                                <div style={styles.headerInfo}>
                                    <div style={styles.headerName}>Naseeb</div>
                                    <div style={styles.headerStatus}>● Online</div>
                                </div>
                                <button
                                    onClick={toggleChat}
                                    style={{
                                        background: 'transparent',
                                        border: 'none',
                                        color: '#666',
                                        cursor: 'pointer',
                                        padding: '4px'
                                    }}
                                >
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <line x1="18" y1="6" x2="6" y2="18"></line>
                                        <line x1="6" y1="6" x2="18" y2="18"></line>
                                    </svg>
                                </button>
                            </div>

                            {/* Messages Area */}
                            <div style={styles.messagesArea} ref={messagesAreaRef}>
                                {messages.map((message, index) => (
                                    <div
                                        key={index}
                                        style={message.type === "user" ? styles.userBubble : styles.botBubble}
                                    >
                                        {message.text}
                                    </div>
                                ))}

                                {/* Typing Indicator */}
                                {isTyping && (
                                    <div style={styles.typingIndicator}>
                                        <div style={{ ...styles.typingDot, animation: "typingBounce 1.4s infinite ease-in-out", animationDelay: "0s" }} />
                                        <div style={{ ...styles.typingDot, animation: "typingBounce 1.4s infinite ease-in-out", animationDelay: "0.2s" }} />
                                        <div style={{ ...styles.typingDot, animation: "typingBounce 1.4s infinite ease-in-out", animationDelay: "0.4s" }} />
                                    </div>
                                )}
                            </div>

                            {/* Input Area */}
                            <div style={styles.inputArea}>
                                <input
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    placeholder="Message Naseeb..."
                                    style={styles.input}
                                />
                                <button
                                    onClick={handleSend}
                                    disabled={!inputValue.trim()}
                                    style={{
                                        ...styles.sendButton,
                                        opacity: inputValue.trim() ? 1 : 0.4,
                                        cursor: inputValue.trim() ? "pointer" : "not-allowed",
                                    }}
                                >
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                                        <line x1="22" y1="2" x2="11" y2="13" />
                                        <polygon points="22 2 15 22 11 13 2 9 22 2" fill="white" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <button
                onClick={toggleChat}
                style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '30px',
                    backgroundColor: '#d91e5c',
                    border: 'none',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
                {isOpen ? (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="#ffffff" stroke="none">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                )}
            </button>

            {/* Keyframe Animations */}
            <style>{`
    @keyframes typingBounce {
      0%, 60%, 100% {
        transform: translateY(0);
        opacity: 0.4;
      }
      30% {
        transform: translateY(-4px);
        opacity: 1;
      }
    }
    @keyframes scaleIn {
        from { transform: scale(0.9); opacity: 0; }
        to { transform: scale(1); opacity: 1; }
    }

    /* Custom scrollbar for messages */
    div::-webkit-scrollbar {
        width: 4px;
    }
    div::-webkit-scrollbar-track {
        background: transparent;
    }
    div::-webkit-scrollbar-thumb {
        background: #3a3a3a;
        border-radius: 4px;
    }

    /* Responsive adjustments */
    @media (max-width: 420px) {
      .iphone-frame {
        right: 10px !important;
        width: calc(100vw - 20px) !important;
        bottom: 80px !important;
      }
    }
  `}</style>
        </div>
    );
}
