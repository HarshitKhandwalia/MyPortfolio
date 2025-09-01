import { useState, useEffect, useRef } from 'react';
import emojiVideo from '../assets/ProjectIcons/emoji.mp4';
import avatarImage from '../assets/ProjectIcons/avatar.png';
import staticEmoji from '../assets/ProjectIcons/staticemoji.png';

export const FloatingAIBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text:
        "👋 Hey there! I'm Harshit Khandwalia! I'm a full-stack developer who loves building cool stuff. Ask me anything about my projects, skills, or just say hi! What's on your mind?",
      isBot: true,
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [showMessage, setShowMessage] = useState(true);
  
  // Add conversation history for context
  const [conversationHistory, setConversationHistory] = useState([
    {
      role: "assistant",
      content: "👋 Hey there! I'm Harshit Khandwalia! I'm a full-stack developer who loves building cool stuff. Ask me anything about my projects, skills, or just say hi! What's on your mind?"
    }
  ]);

  // Video state
  const videoRef = useRef(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [videoLoadError, setVideoLoadError] = useState(false);

  // Messages list bottom ref
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const navigateToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // --- VIDEO: robust autoplay handling for Safari/iOS ---
  const attemptPlay = () => {
    const v = videoRef.current;
    if (!v) return;

    // Ensure required flags are set BEFORE play()
    v.muted = true;
    v.defaultMuted = true;
    v.playsInline = true;
    v.autoplay = true;
    v.loop = true;

    // Extra attributes for older WebKit/iOS
    v.setAttribute('muted', '');
    v.setAttribute('playsinline', '');
    v.setAttribute('webkit-playsinline', '');

    const p = v.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        setIsVideoPlaying(true);
        setVideoLoadError(false);
      }).catch(() => {
        // Autoplay blocked (likely Safari)
        setIsVideoPlaying(false);
      });
    }
  };

  useEffect(() => {
    // Try immediately on mount
    attemptPlay();

    // If user interacts anywhere, try again (one-time)
    const onUserGesture = () => attemptPlay();
    document.addEventListener('pointerdown', onUserGesture, { once: true });
    document.addEventListener('keydown', onUserGesture, { once: true });

    // If tab becomes visible again, retry
    const onVis = () => {
      if (document.visibilityState === 'visible' && !isVideoPlaying) {
        attemptPlay();
      }
    };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      document.removeEventListener('pointerdown', onUserGesture);
      document.removeEventListener('keydown', onUserGesture);
      document.removeEventListener('visibilitychange', onVis);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const floatingMessages = [
    "What's up?",
    'Talk to me!',
    'Hey!!',
    'Hello how are you?',
    'Got questions?',
    "Let's chat!",
  ];

  // Rotate prompt/dots
  useEffect(() => {
    const interval = setInterval(() => {
      setShowMessage((prev) => {
        if (prev) {
          setTimeout(() => {
            setCurrentMessageIndex(
              (prevIndex) => (prevIndex + 1) % floatingMessages.length
            );
            setShowMessage(true);
          }, 1500);
          return false;
        }
        return true;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      text: inputMessage,
      isBot: false,
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    const currentInput = inputMessage;
    setInputMessage('');
    setIsTyping(true);

    // Add user message to conversation history (keep last 10 messages to prevent too long context)
    const updatedHistory = [...conversationHistory, { role: "user", content: currentInput }];
    if (updatedHistory.length > 20) { // Keep last 20 messages (10 exchanges)
      updatedHistory.splice(0, updatedHistory.length - 20);
    }
    setConversationHistory(updatedHistory);

    try {
      const backendUrl =
        'https://portfoliobackend-production-eb45.up.railway.app/api/ask_gemini/';

      // Debug: log what we're sending
      console.log('Sending to backend:', {
        question: currentInput,
        conversation_history: updatedHistory,
      });

      const response = await fetch(backendUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: currentInput,
          conversation_history: updatedHistory,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
          `HTTP error! status: ${response.status}, message: ${errorText}`
        );
      }

      const data = await response.json();
      const aiText =
        data.answer ||
        "I'm sorry, I couldn't process your request right now. Please try again.";

      const botResponse = {
        id: messages.length + 2,
        text: aiText,
        isBot: true,
        timestamp: new Date().toLocaleTimeString(),
      };

      setMessages((prev) => [...prev, botResponse]);
      
      // Add bot response to conversation history
      setConversationHistory(prev => [...prev, { role: "assistant", content: aiText }]);

      const userInput = currentInput.toLowerCase();
      if (
        userInput.includes('project') ||
        userInput.includes('work') ||
        userInput.includes('built') ||
        userInput.includes('portfolio')
      ) {
        setTimeout(() => navigateToSection('Projects'), 1000);
      } else if (
        userInput.includes('about') ||
        userInput.includes('background') ||
        userInput.includes('experience') ||
        userInput.includes('who')
      ) {
        setTimeout(() => navigateToSection('about'), 1000);
      } else if (
        userInput.includes('contact') ||
        userInput.includes('hire') ||
        userInput.includes('available') ||
        userInput.includes('reach')
      ) {
        setTimeout(() => navigateToSection('contact'), 1000);
      }
    } catch (error) {
      let errorMessage =
        "I'm experiencing some technical difficulties right now. Please try again in a moment.";

      if (String(error.message || '').includes('Failed to fetch')) {
        errorMessage =
          'Unable to connect to the backend service. Please make sure the server is running.';
      } else if (String(error.message || '').includes('400')) {
        errorMessage = 'There was an issue with the request format.';
      } else if (String(error.message || '').includes('500')) {
        errorMessage =
          'The backend service is experiencing issues. Please try again later.';
      } else if (String(error.message || '').includes('404')) {
        errorMessage =
          'The API endpoint was not found. Please check the backend configuration.';
      }

      const errorResponse = {
        id: messages.length + 2,
        text: errorMessage,
        isBot: true,
        timestamp: new Date().toLocaleTimeString(),
      };
      setMessages((prev) => [...prev, errorResponse]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Clicking the FAB also counts as a user gesture → try to play again
  const handleFabClick = () => {
    if (!isVideoPlaying) attemptPlay();
    
    // If opening chat, reset conversation history for new session
    if (!isOpen) {
      setConversationHistory([
        {
          role: "assistant",
          content: "👋 Hey there! I'm Harshit Khandwalia! I'm a full-stack developer who loves building cool stuff. Ask me anything about my projects, skills, or just say hi! What's on your mind?"
        }
      ]);
    }
    
    setIsOpen((prev) => !prev);
  };

  const presetTags = [
    { id: 1, label: 'Fun', question: "Tell me something fun about yourself!" },
    { id: 2, label: 'Sports', question: "What sports do you play and why do you love them?" },
    { id: 3, label: 'Amaze Me', question: "What's the most amazing thing you've built or experienced?" },
    { id: 4, label: 'Projects', question: "Show me your coolest projects!" },
    { id: 5, label: 'Skills', question: "What are your top tech skills?" },
    { id: 6, label: 'Hobbies', question: "What do you do for fun besides coding?" }
  ];

  const handlePresetTagClick = (question) => {
    // Set the message and immediately send it
    setInputMessage(question);
    
    // Create user message
    const userMessage = {
      id: messages.length + 1,
      text: question,
      isBot: false,
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Add user message to conversation history
    const updatedHistory = [...conversationHistory, { role: "user", content: question }];
    if (updatedHistory.length > 20) {
      updatedHistory.splice(0, updatedHistory.length - 20);
    }
    setConversationHistory(updatedHistory);

    // Check for navigation keywords
    const lowerInput = question.toLowerCase();
    if (lowerInput.includes('project')) {
      setTimeout(() => navigateToSection('Projects'), 1000);
    } else if (lowerInput.includes('about')) {
      setTimeout(() => navigateToSection('about'), 1000);
    } else if (lowerInput.includes('contact')) {
      setTimeout(() => navigateToSection('contact'), 1000);
    }

    // Send to backend
    const sendPresetMessage = async () => {
      try {
        const backendUrl = 'https://portfoliobackend-production-eb45.up.railway.app/api/ask_gemini/';

        console.log('Sending preset message to backend:', {
          question: question,
          conversation_history: updatedHistory,
        });

        const response = await fetch(backendUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            question: question,
            conversation_history: updatedHistory,
          }),
        });

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(
            `HTTP error! status: ${response.status}, message: ${errorText}`
          );
        }

        const data = await response.json();
        const aiText =
          data.answer ||
          "I'm sorry, I couldn't process your request right now. Please try again.";

        const botResponse = {
          id: messages.length + 2,
          text: aiText,
          isBot: true,
          timestamp: new Date().toLocaleTimeString(),
        };

        setMessages((prev) => [...prev, botResponse]);
        
        // Add bot response to conversation history
        setConversationHistory(prev => [...prev, { role: "assistant", content: aiText }]);

      } catch (error) {
        let errorMessage =
          "I'm experiencing some technical difficulties right now. Please try again in a moment.";

        if (String(error.message || '').includes('Failed to fetch')) {
          errorMessage =
            'Unable to connect to the backend service. Please make sure the server is running.';
        } else if (String(error.message || '').includes('400')) {
          errorMessage = 'There was an issue with the request format.';
        }

        const errorResponse = {
          id: messages.length + 2,
          text: errorMessage,
          isBot: true,
          timestamp: new Date().toLocaleTimeString(),
        };

        setMessages((prev) => [...prev, errorResponse]);
      } finally {
        setIsTyping(false);
      }
    };

    sendPresetMessage();
  };

  return (
    <>
      {/* Floating Icon */}
      <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50">
        <div className="relative">
          {/* Main circular button */}
          <button
            onClick={handleFabClick}
            className="relative w-14 h-14 md:w-24 md:h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 hover:scale-110 flex items-center justify-center overflow-hidden touch-manipulation"
          >
            {/* Fallback static image sits UNDER the video */}
            <img
              src={staticEmoji}
              alt="AI Assistant"
              className="absolute inset-0 w-full h-full object-cover rounded-full"
              aria-hidden="true"
            />

            {/* Video on top; fade in once playing */}
            <video
              ref={videoRef}
              src={emojiVideo}
              // Critical for Safari/iOS
              muted
              playsInline
              loop
              autoPlay
              preload="auto"
              // Old webkit hints (React forwards unknown attrs)
              webkit-playsinline=""
              // Nice to have: a poster avoids black flash
              poster={staticEmoji}
              className={`relative w-full h-full object-cover rounded-full transition-opacity duration-300 ${
                isVideoPlaying && !videoLoadError ? 'opacity-100' : 'opacity-0'
              }`}
              onLoadedData={() => {
                setVideoLoadError(false);
                // If not yet playing, try again (some iOS versions need data first)
                if (!isVideoPlaying) attemptPlay();
              }}
              onCanPlay={() => {
                if (!isVideoPlaying) attemptPlay();
              }}
              onPlay={() => {
                setIsVideoPlaying(true);
                setVideoLoadError(false);
              }}
              onPause={() => {
                // If it pauses unexpectedly, mark as not playing so we can retry on next gesture
                setIsVideoPlaying(false);
              }}
              onError={() => {
                setVideoLoadError(true);
                setIsVideoPlaying(false);
              }}
            />

            {/* Animated ring */}
            <div className="absolute inset-0 rounded-full border-2 border-blue-400/50 animate-ping pointer-events-none" />
          </button>

          {/* Floating message bubble */}
          {!isOpen && (
            <div className="absolute bottom-full right-0 mb-2 transform -translate-x-4 md:-translate-x-4">
              <div className="bg-[rgba(10,10,10,0.9)] backdrop-blur-lg border border-blue-500/30 rounded-2xl px-4 py-2 md:px-6 md:py-3 shadow-2xl w-48 md:w-56 min-h-[40px] md:min-h-[48px] relative">
                {/* Show message */}
                <div
                  className={`transition-all duration-500 ease-in-out ${
                    showMessage ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                  }`}
                >
                  <span className="text-white text-sm font-medium block leading-relaxed">
                    {floatingMessages[currentMessageIndex]}
                  </span>
                </div>

                {/* Show typing dots */}
                <div
                  className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ease-in-out ${
                    !showMessage ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                  }`}
                >
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" />
                    <div
                      className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                      style={{ animationDelay: '0.1s' }}
                    />
                    <div
                      className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                      style={{ animationDelay: '0.2s' }}
                    />
                    <div
                      className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                      style={{ animationDelay: '0.3s' }}
                    />
                  </div>
                </div>

                {/* Speech bubble arrow */}
                <div className="absolute top-full right-12">
                  <div className="border-8 border-transparent border-t-[rgba(10,10,10,0.9)]" />
                </div>
              </div>
            </div>
          )}

          {/* Notification dot */}
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
          </div>
        </div>
      </div>

      {/* Chat Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-40 flex items-end justify-center md:justify-end p-2 md:p-6">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => {
              setIsOpen(false);
              // Clear conversation history when closing chat
              setConversationHistory([
                {
                  role: "assistant",
                  content: "👋 Hey there! I'm Harshit Khandwalia! I'm a full-stack developer who loves building cool stuff. Ask me anything about my projects, skills, or just say hi! What's on your mind?"
                }
              ]);
            }}
          />
          {/* Chat Interface */}
          <div className="relative w-full max-w-sm md:max-w-md bg-[rgba(10,10,10,0.95)] backdrop-blur-lg border border-white/10 rounded-2xl shadow-2xl overflow-hidden mb-16 md:mb-20 mr-0">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-500/10 to-purple-600/10 border-b border-white/10 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center overflow-hidden">
                    <img
                      src={staticEmoji}
                      alt="AI Assistant"
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Harshit Khandwalia</h3>
                    <p className="text-blue-400 text-xs">Let's chat! 👨‍💻</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    // Clear conversation history when closing chat
                    setConversationHistory([
                      {
                        role: "assistant",
                        content: "👋 Hey there! I'm Harshit Khandwalia! I'm a full-stack developer who loves building cool stuff. Ask me anything about my projects, skills, or just say hi! What's on your mind?"
                      }
                    ]);
                  }}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="h-64 md:h-80 overflow-y-auto p-3 md:p-4 space-y-3 md:space-y-4 bg-gradient-to-b from-gray-900/50 to-black/30">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.isBot ? 'justify-start' : 'justify-end'} items-end space-x-2`}
                >
                  {/* Bot Avatar */}
                  {message.isBot && (
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-1 flex-shrink-0 overflow-hidden">
                      <img
                        src={avatarImage}
                        alt="AI Assistant"
                        className="w-full h-full object-cover rounded-full"
                      />
                    </div>
                  )}

                  <div className={`max-w-xs ${message.isBot ? 'order-2' : 'order-1'}`}>
                    <div
                      className={`px-4 py-3 shadow-lg ${
                        message.isBot
                          ? 'bg-gray-800/90 text-white rounded-3xl rounded-bl-lg backdrop-blur-sm border border-gray-700/50'
                          : 'bg-blue-500 text-white rounded-3xl rounded-br-lg shadow-blue-500/30'
                      }`}
                    >
                      <p className="text-sm leading-relaxed">{message.text}</p>
                    </div>
                    <p
                      className={`text-xs mt-1 px-2 ${
                        message.isBot ? 'text-gray-500' : 'text-gray-400 text-right'
                      }`}
                    >
                      {message.timestamp}
                    </p>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start items-end space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-1 flex-shrink-0 overflow-hidden">
                    <img
                      src={avatarImage}
                      alt="AI Assistant"
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                  <div className="bg-gray-800/90 backdrop-blur-sm border border-gray-700/50 text-white px-4 py-3 rounded-3xl rounded-bl-lg shadow-lg">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: '0.1s' }}
                      />
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: '0.2s' }}
                      />
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: '0.3s' }}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Invisible element for auto-scroll */}
              <div ref={messagesEndRef} />
            </div>

            {/* Preset Tags */}
            <div className="border-t border-white/10 p-3 md:p-4 bg-gray-900/20">
              <div className="flex flex-wrap gap-2 mb-3">
                {presetTags.map((tag) => (
                  <button
                    key={tag.id}
                    onClick={() => handlePresetTagClick(tag.question)}
                    className="px-3 py-1.5 bg-gradient-to-r from-blue-500/20 to-purple-600/20 hover:from-blue-500/30 hover:to-purple-600/30 border border-blue-500/30 hover:border-blue-500/50 rounded-full text-xs text-blue-300 hover:text-blue-200 transition-all duration-200 backdrop-blur-sm hover:scale-105"
                  >
                    {tag.label}
                  </button>
                ))}
              </div>
              
              {/* Input Area */}
              <div className="flex items-end space-x-2 md:space-x-3">
                <div className="flex-1 bg-gray-800/70 backdrop-blur-sm border border-gray-600/30 rounded-3xl px-3 md:px-4 py-2 focus-within:border-blue-500/50 transition-colors">
                  <textarea
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="iMessage"
                    className="w-full bg-transparent text-white placeholder-gray-400 focus:outline-none resize-none text-sm max-h-20"
                    rows="1"
                    style={{ minHeight: '24px', height: 'auto' }}
                  />
                </div>
                <button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() || isTyping}
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
                    inputMessage.trim() && !isTyping
                      ? 'bg-blue-500 hover:bg-blue-600 scale-100'
                      : 'bg-gray-600 scale-90 opacity-50'
                  }`}
                >
                  <svg
                    className="w-4 h-4 text-white transform rotate-45"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};