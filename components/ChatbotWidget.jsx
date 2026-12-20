import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot, Mail } from 'lucide-react';
import { BLOG_POSTS } from '../pages/Blog/BlogData.jsx';
import { CHATBOT_BRAIN } from './ChatbotBrain.jsx';
import './ChatbotWidget.css';

const currencyFlags = {
    USD: "🇺🇸", EUR: "🇪🇺", GBP: "🇬🇧", AUD: "🇦🇺", CAD: "🇨🇦",
    SGD: "🇸🇬", AED: "🇦🇪", JPY: "🇯🇵", CHF: "🇨🇭", CNY: "🇨🇳",
    ZAR: "🇿🇦", NZD: "🇳🇿", THB: "🇹🇭"
};

const ChatbotWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'bot', text: "Hello there! 👋 I'm **Meta AI**. I'm here to help you with live currency exchange rates, forex cards, or travel bookings. How can I assist you today?" }
    ]);
    const [inputValue, setInputValue] = useState('');
    const messagesEndRef = useRef(null);
    const [isSending, setIsSending] = useState(false);
    
    // Sequential Lead Capture (0=Idle, 1=Name, 2=Phone, 3=Email)
    const [leadStep, setLeadStep] = useState(0);
    const [leadData, setLeadData] = useState({ name: '', phone: '', email: '' });
    
    const [isTyping, setIsTyping] = useState(false);

    // Sync Chatbot state to Window so WhatsApp button can duck
    useEffect(() => {
        window.dispatchEvent(new CustomEvent('chatbotToggle', { detail: isOpen }));
    }, [isOpen]);

    // Simulated RAG Knowledge Extractor
    const findBestAnswer = (query) => {
        const stopwords = ['the','what','how','where','when','who','why','is','are','can','do','does','did','for','in','on','at','to','from','with','a','an','of','my','i','me'];
        // Allow words > 1 length to capture "US", "UK" etc.
        const qWords = query.toLowerCase().split(/\W+/).filter(w => w.length > 1 && !stopwords.includes(w));
        
        if (qWords.length === 0) return null;

        let bestMatch = null;
        let highestScore = 0;
        let bestSourceHtml = "";

        const countries = ['taiwan', 'japan', 'uk', 'usa', 'us', 'america', 'canada', 'australia', 'dubai', 'uae', 'europe', 'schengen', 'france', 'germany', 'italy', 'spain', 'singapore', 'thailand', 'malaysia', 'vietnam', 'sri lanka'];
        const userAskedCountry = countries.find(c => qWords.includes(c));

        // 1. Process Core SEO Engine (Blog Posts)
        BLOG_POSTS.forEach(post => {
            const postKeywords = post.keywords.toLowerCase().split(/\W+/);
            post.faqData?.forEach(faq => {
                let score = 0;
                const faqWords = faq.question.toLowerCase().split(/\W+/).concat(faq.answer.toLowerCase().split(/\W+/));
                
                qWords.forEach(qw => {
                    if (faqWords.includes(qw)) score += 3; // Direct question/answer match
                    else if (postKeywords.includes(qw)) score += 2; // Keyword array match
                });

                // Anti-Hallucination: Country mismatch penalty
                if (userAskedCountry) {
                    const postHasCountry = postKeywords.includes(userAskedCountry) || faqWords.includes(userAskedCountry);
                    if (!postHasCountry) score -= 20; // Severe penalty for answering with the wrong country
                }

                // Bonus for exact multi-word phrase
                if (faq.question.toLowerCase().includes(query.toLowerCase())) score += 15;
                if (post.title.toLowerCase().includes(query.toLowerCase())) score += 10;

                if (score > highestScore && score >= 6) { // Threshold 6 requires at least two significant word matches
                    highestScore = score;
                    bestMatch = faq;
                    bestSourceHtml = `<a href="/insights/${post.slug}" style="color: var(--accent); text-decoration: underline;" target="_blank">${post.title}</a>`;
                }
            });
        });

        // 2. Process Extended Knowledge Graph (Visas, Limits, Offline Intelligence)
        CHATBOT_BRAIN.forEach(brainNode => {
            let score = 0;
            const intentWords = brainNode.intent.toLowerCase().split(/\W+/);
            const contentWords = brainNode.question.toLowerCase().split(/\W+/).concat(brainNode.answer.toLowerCase().split(/\W+/));
            
            qWords.forEach(qw => {
                if (contentWords.includes(qw)) score += 3;
                else if (intentWords.includes(qw)) score += 2;
            });

            // Anti-Hallucination
            if (userAskedCountry) {
                const nodeHasCountry = intentWords.includes(userAskedCountry) || contentWords.includes(userAskedCountry);
                if (!nodeHasCountry) score -= 20;
            }

            if (brainNode.question.toLowerCase().includes(query.toLowerCase())) score += 15;

            if (score > highestScore && score >= 6) {
                highestScore = score;
                bestMatch = { question: brainNode.question, answer: brainNode.answer };
                bestSourceHtml = `<i>Verified by: ${brainNode.source}</i>`;
            }
        });

        if (highestScore >= 6 && bestMatch) {
            return `<b>${bestMatch.question}</b><br/><br/>${bestMatch.answer}<br/><br/><b>Source:</b> ${bestSourceHtml}<br/><br/><i>Would you like me to connect you with our experts to resolve this? Just click **'Send Request to Experts'** below.</i>`;
        }
        return null;
    };

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        // Add user message
        const newMessages = [...messages, { role: 'user', text: inputValue }];
        setMessages(newMessages);
        setInputValue('');

        const userText = inputValue.trim().toUpperCase();

        if (leadStep > 0) {
            handleLeadInput(inputValue.trim(), newMessages);
            return;
        }

        setIsTyping(true);

        // Simulate GenAI Response after small delay
        setTimeout(async () => {
            let botReply = "I've noted your request! 📝 To finalize this inquiry and get an exact quote from our specialists, just hit **'Send to Experts'** below.";

            // Run RAG Knowledge Extraction First
            const ragResponse = findBestAnswer(userText);

            // Simple NLP parser for currency codes
            const currencyMatch = userText.match(/(USD|EUR|GBP|AUD|CAD|SGD|AED|JPY|CHF|CNY|ZAR|NZD|THB|DIRHAM|DOLLAR|POUND|YEN)/i);

            if (ragResponse) {
                botReply = ragResponse;
            } else if (currencyMatch) {
                let code = currencyMatch[0].toUpperCase();

                // Map common words to ISO
                if (code === 'DIRHAM') code = 'AED';
                if (code === 'DOLLAR') code = 'USD';
                if (code === 'POUND') code = 'GBP';
                if (code === 'YEN') code = 'JPY';

                try {
                    const response = await fetch('https://open.er-api.com/v6/latest/INR');
                    const data = await response.json();

                    if (data.rates && data.rates[code]) {
                        // Inverse rate computation
                        const rateInINR = (1 / data.rates[code]).toFixed(4);
                        const flag = currencyFlags[code] || "💰";

                        botReply = `The current live exchange rate is approximately:<br/><br/><b>1 ${code} ${flag} = ${rateInINR} INR 🇮🇳</b><br/><br/><i>*Note: This is a live market rate. For the final exchange rate and booking, please contact us at <a href="tel:+919845357630" style="color: var(--accent); text-decoration: underline;">+91 98453 57630</a>.*</i>`;
                    }
                } catch (error) {
                    console.error("Error fetching rates for chatbot", error);
                }
            } else if (userText.match(/\b(HI|HELLO|HEY)\b/i)) {
                botReply = "Hi! Welcome to Meta Forex. I can check live currency rates, help with visas, or guide you on travel insurance. What do you need?";
            } else if (userText.match(/\b(RATE|RATES)\b/i)) {
                botReply = "I can fetch live, real-time exchange rates for you! 📈 Just type a currency code like **USD, EUR, GBP, AED** and I'll give you the latest conversion.";
            } else if (userText.match(/\b(VISA|VISAS)\b/i)) {
                botReply = "We specialize in processing Tourist and Work Visas globally! ✈️ We handle documentation, embassy appointments, and complete tracking. Click 'Send to Experts' to start your application.";
            } else if (userText.match(/\b(TICKET|TICKETS|FLIGHT|FLIGHTS|TOUR|TOURS)\b/i)) {
                botReply = "We offer wholesale pricing on international flights and create bespoke global tour packages! 🏖️ Send your travel dates to our experts for a custom itinerary.";
            } else if (userText.match(/\b(TRANSFER|TRANSFERS|TT|TELEGRAPHIC)\b/i)) {
                botReply = "Our Telegraphic Transfers (TT) are lightning-fast and fully RBI compliant! 🏦 Perfect for university fees or medical bills abroad. Funds clear in 24-48 hours. Let us know your destination country!";
            } else if (userText.match(/\b(INSURANCE|MEDICAL)\b/i)) {
                botReply = "Our comprehensive Travel Insurance covers medical emergencies, baggage loss, and flight delays worldwide. 🛡️ It's a must-have! Need a quick quote for your trip dates?";
            } else if (userText.match(/\b(CARD|CARDS)\b/i)) {
                botReply = "Our Multi-Currency Forex Cards are zero-markup and reloadable! 💳 Tap-to-pay abroad seamlessly without cross-currency fees. Shall we get one issued for your next trip?";
            } else if (userText.match(/\b(RBI|AUTHORIZED|GENUINE)\b/i)) {
                botReply = "Meta Forex is an **RBI Authorized Full Fledged Money Changer**. We operate with strict compliance, ensuring you get 100% genuine currency and secure transactions! 🛡️";
            } else if (userText.match(/\b(TIME|TIMINGS|OPEN|HOURS)\b/i)) {
                botReply = "Our corporate office is open **Monday to Saturday, from 9:30 AM to 6:30 PM**. ⏰ Let us know when you plan to visit!";
            } else if (userText.match(/\b(OFFICE LOCATION|YOUR LOCATION|ADDRESS|WHERE ARE YOU|VISIT YOU|YOUR OFFICE|HEADQUARTERS)\b/i) && !userText.match(/\b(MY LOCATION)\b/i)) {
                botReply = "We are located at: **#15/1, 2nd main road, 7th cross, N.R Colony, Bengaluru - 560019**. 📍 Click the map link in the footer to get directions!";
            } else if (userText.match(/\b(USA|AMERICA|UNITED STATES)\b/i)) {
                botReply = "The United States uses the **US Dollar (USD) 💵**.";
            } else if (userText.match(/\b(UK|UNITED KINGDOM|ENGLAND|BRITAIN)\b/i)) {
                botReply = "The United Kingdom uses the **British Pound (GBP) £**.";
            } else if (userText.match(/\b(EUROPE|FRANCE|GERMANY|ITALY|SPAIN)\b/i)) {
                botReply = "Most of Europe uses the **Euro (EUR) 💶**.";
            } else if (userText.match(/\b(DUBAI|UAE|EMIRATES)\b/i)) {
                botReply = "Dubai and the UAE use the **Emirati Dirham (AED)**.";
            } else if (userText.match(/\b(AUSTRALIA)\b/i)) {
                botReply = "Australia uses the **Australian Dollar (AUD)**.";
            } else if (userText.match(/\b(SINGAPORE)\b/i)) {
                botReply = "Singapore uses the **Singapore Dollar (SGD)**.";
            } else if (userText.match(/\b(JAPAN)\b/i)) {
                botReply = "Japan uses the **Japanese Yen (JPY) ¥**.";
            } else if (userText.match(/\b(CANADA)\b/i)) {
                botReply = "Canada uses the **Canadian Dollar (CAD)**.";
            } else if (userText.match(/\b(THAILAND)\b/i)) {
                botReply = "Thailand uses the **Thai Baht (THB)**.";
            } else if (userText.match(/\b(AFRICA|SOUTH AFRICA)\b/i)) {
                botReply = "South Africa specifically uses the **South African Rand (ZAR)**. Note that the African continent consists of many unique national currencies!";
            } else {
                botReply = "Sorry, as a Meta AI Agent, I don't have knowledge on it. I would recommend reaching out to our experts at <a href='tel:+919845357630' style='color: var(--accent); text-decoration: underline;'>+91 98453 57630</a> or <a href='tel:+919845357637' style='color: var(--accent); text-decoration: underline;'>+91 98453 57637</a>.";
            }

            setIsTyping(false);
            setMessages(prev => [...prev, { role: 'bot', text: botReply }]);
        }, 1500);
    };

    const handleSendToEmail = () => {
        setLeadStep(1);
        setMessages(prev => [...prev, { role: 'bot', text: "I'd be happy to forward this conversation to our exchange specialists! 📋<br/><br/>**First, may I have your full name?**" }]);
    };

    const handleLeadInput = (inputVal, currentMessages) => {
        if (leadStep === 1) {
            if (inputVal.length < 2) {
                setMessages(prev => [...prev, { role: 'bot', text: "Please enter a valid name." }]);
                return;
            }
            setLeadData(prev => ({ ...prev, name: inputVal }));
            setLeadStep(2);
            setMessages(prev => [...prev, { role: 'bot', text: `Thanks, ${inputVal}. **Could you provide an Indian mobile number (10 digits)?**` }]);
        } 
        else if (leadStep === 2) {
            const phoneRegex = /^[6-9]\d{9}$/;
            if (!phoneRegex.test(inputVal.replace(/\D/g, ''))) {
                setMessages(prev => [...prev, { role: 'bot', text: "That doesn't look like a valid 10-digit Indian mobile number. Please try again." }]);
                return;
            }
            setLeadData(prev => ({ ...prev, phone: inputVal }));
            setLeadStep(3);
            setMessages(prev => [...prev, { role: 'bot', text: "Perfect. **And finally, what is your email address?**" }]);
        }
        else if (leadStep === 3) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(inputVal)) {
                setMessages(prev => [...prev, { role: 'bot', text: "Please enter a valid email address (e.g., name@example.com)." }]);
                return;
            }
            const finalData = { ...leadData, email: inputVal };
            setLeadData(finalData);
            setLeadStep(0);
            
            const acknowledgment = `Thank you, ${finalData.name}! Sending your total inquiry to our experts right now...`;
            setMessages(prev => [...prev, { role: 'bot', text: acknowledgment }]);
            
            // Generate composite lead string
            const leadInfoStr = `Name: ${finalData.name} | Phone: ${finalData.phone} | Email: ${finalData.email}`;
            executeBackendEmail(leadInfoStr, currentMessages);
        }
    };

    const executeBackendEmail = async (leadInfo, currentMessages) => {
        setIsSending(true);

        const transcript = currentMessages.map(m => `${m.role.toUpperCase()}: ${m.text}`).join('\n\n');

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json"
                },
                body: JSON.stringify({
                    access_key: "29089452-23e8-4631-8a88-b482d844240e",
                    subject: `Meta AI Chatbot Lead: ${leadInfo}`,
                    from_name: "Meta AI Assistant",
                    email: "noreply@metaforex.in",
                    message: `New Chatbot Lead Captured:\nContact Details: ${leadInfo}\n\n=== CHAT TRANSCRIPT ===\n${transcript}`
                })
            });

            const result = await response.json();
            if (result.success) {
                setMessages(prev => [
                    ...prev,
                    { role: 'bot', text: "✅ **Message Sent Successfully!** Our experts have received your inquiry and will contact you shortly." },
                    { role: 'bot', text: "Orelse you can reach out to us on number <a href='tel:+919845357630' style='color: var(--accent); text-decoration: underline;'>+91 98453 57630</a>" }
                ]);
            } else {
                console.error("Web3Forms Error:", result);
                setMessages(prev => [...prev, { role: 'bot', text: "❌ **Transmission Failed.** There was an issue reaching the server. Please call us directly at +91 98453 57630." }]);
            }
        } catch (error) {
            console.error("Network Error:", error);
            setMessages(prev => [...prev, { role: 'bot', text: "❌ **Network Error.** Please check your connection or call us directly." }]);
        } finally {
            setIsSending(false);
        }
    };

    return (
        <div className={`chatbot-wrapper ${isOpen ? 'open' : ''}`}>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="chatbot-window"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.2 }}
                    >
                        <div className="chatbot-header">
                            <div className="chatbot-header-title">
                                <Bot size={20} className="logo-icon" style={{ color: 'var(--accent)' }} />
                                <span className="text-gradient">Meta AI</span>
                            </div>
                            <button className="chatbot-header-close" onClick={() => setIsOpen(false)} aria-label="Close Chat Assistant" title="Close Chat">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="chatbot-messages">
                            {messages.map((msg, idx) => (
                                <motion.div
                                    key={idx}
                                    className={`chat-message ${msg.role}`}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                >
                                    {msg.role === 'bot' ? (
                                        <span dangerouslySetInnerHTML={{ __html: msg.text }} />
                                    ) : (
                                        msg.text
                                    )}
                                </motion.div>
                            ))}
                            
                            <AnimatePresence>
                                {isTyping && (
                                    <motion.div 
                                        className="chat-message bot typing-indicator" 
                                        initial={{ opacity: 0, y: 10 }} 
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.8 }}
                                    >
                                        <span className="dot"></span><span className="dot"></span><span className="dot"></span>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                            <div ref={messagesEndRef} />
                        </div>

                        {leadStep === 0 && !isTyping && messages[messages.length - 1]?.role === 'bot' && messages[messages.length - 1]?.text.includes("Send to Experts") && (
                            <motion.button
                                className="chatbot-send-email-btn"
                                onClick={handleSendToEmail}
                                disabled={isSending}
                                initial={{ opacity: 0, y: 10, height: 0 }}
                                animate={{ opacity: 1, y: 0, height: 'auto' }}
                                style={{ opacity: isSending ? 0.7 : 1, cursor: isSending ? 'wait' : 'pointer' }}
                            >
                                <Mail size={16} /> {isSending ? "Sending..." : "Send Request to Experts"}
                            </motion.button>
                        )}

                        <form className="chatbot-input-area" onSubmit={handleSend}>
                            <input
                                type="text"
                                className="chatbot-input"
                                placeholder="Type your message..."
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                            />
                            <button type="submit" className="chatbot-send-btn">
                                <Send size={16} />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                className="chatbot-toggle"
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                aria-label="Open Meta AI Chat Assistant"
                title="Open Chat Assistant"
            >
                {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
            </motion.button>
        </div>
    );
};

export default ChatbotWidget;
