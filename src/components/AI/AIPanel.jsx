import { useState, useRef, useEffect } from "react";
import "./AIPanel.css";

const AIPanel = ({ isOpen, onClose, socket, roomId }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Load messages from localStorage on mount
  useEffect(() => {
    const savedMessages = localStorage.getItem(`ai-chat-${roomId}`);
    if (savedMessages) {
      try {
        setMessages(JSON.parse(savedMessages));
      } catch (error) {
        console.error('Error loading AI chat history:', error);
      }
    }
  }, [roomId]);

  // Save messages to localStorage whenever they change
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem(`ai-chat-${roomId}`, JSON.stringify(messages));
    }
  }, [messages, roomId]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const handleAIResponse = ({ message, error }) => {
      setIsLoading(false);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: message, error }
      ]);
    };

    socket.on("aiResponse", handleAIResponse);

    return () => {
      socket.off("aiResponse", handleAIResponse);
    };
  }, [socket]);

  const handleSend = () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setInput("");
    setIsLoading(true);

    socket.emit("aiChat", { roomId, message: userMessage });
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const clearChat = () => {
    setMessages([]);
    localStorage.removeItem(`ai-chat-${roomId}`);
  };

  if (!isOpen) return null;

  return (
    <div className="ai-panel open">
      <div className="ai-panel__header">
        <h3>🤖 AI Assistant</h3>
        <div className="ai-panel__actions">
          <button className="ai-panel__clear" onClick={clearChat} title="Clear chat">
            🗑️
          </button>
          <button className="ai-panel__close" onClick={onClose}>
            ×
          </button>
        </div>
      </div>

      <div className="ai-panel__messages">
        {messages.length === 0 && (
          <div className="ai-panel__welcome">
            <p>👋 Hi! I'm your AI assistant.</p>
            <p>Ask me anything about code, debugging, or general questions!</p>
          </div>
        )}
        
        {messages.map((msg, idx) => (
          <div key={idx} className={`ai-message ai-message--${msg.role}`}>
            <div className="ai-message__avatar">
              {msg.role === "user" ? "👤" : "🤖"}
            </div>
            <div className={`ai-message__content ${msg.error ? "ai-message--error" : ""}`}>
              {msg.content}
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="ai-message ai-message--assistant">
            <div className="ai-message__avatar">🤖</div>
            <div className="ai-message__content ai-message--loading">
              <span className="ai-loading-dot">.</span>
              <span className="ai-loading-dot">.</span>
              <span className="ai-loading-dot">.</span>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      <div className="ai-panel__input">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask AI anything... (Shift+Enter for new line)"
          disabled={isLoading}
          rows={2}
        />
        <button onClick={handleSend} disabled={isLoading || !input.trim()}>
          Send
        </button>
      </div>
    </div>
  );
};

export default AIPanel;
