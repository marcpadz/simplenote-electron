import React, { useState, useRef, useEffect } from 'react';
import { connect } from 'react-redux';
import { Plus, Globe, NotebookText, Settings2, Mic, ArrowUp, Info, Bot, X } from 'lucide-react';
import { addChatMessage } from '../state/ai-chat/actions';

const FloatingAiAssistant = ({ chatHistory, chatSettings, addChatMessage }) => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [charCount, setCharCount] = useState(0);
  const maxChars = 2000;
  const chatRef = useRef(null);
  const [isSettingsMenuOpen, setIsSettingsMenuOpen] = useState(false);
  const [isWebSearchEnabled, setIsWebSearchEnabled] = useState(false);
  const [isFileAttached, setIsFileAttached] = useState(false);
  const [mcpFeatures, setMcpFeatures] = useState([
    { name: 'Feature A', enabled: false },
    { name: 'Feature B', enabled: true },
  ]);
  const [selectedModel, setSelectedModel] = useState('');

  const handleInputChange = (e) => {
    const value = e.target.value;
    setMessage(value);
    setCharCount(value.length);
  };

  const handleSend = () => {
    if (message.trim()) {
      addChatMessage({ text: message, sender: 'user' });
      // Placeholder for sending message to AI
      addChatMessage({ text: 'Placeholder response', sender: 'ai' });
      setMessage('');
      setCharCount(0);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleNoteSelection = () => {
    // Placeholder for note selection functionality
    console.log('Selecting note...');
  };

  const toggleMcpFeature = (index) => {
    const updatedFeatures = [...mcpFeatures];
    updatedFeatures[index].enabled = !updatedFeatures[index].enabled;
    setMcpFeatures(updatedFeatures);
  };

  // Close chat when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (chatRef.current && !chatRef.current.contains(event.target)) {
        // Check if the click is not on the floating button
        if (!event.target.closest('.floating-ai-button')) {
          setIsChatOpen(false);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const models = chatSettings.apiProviders
    ? chatSettings.apiProviders.flatMap(provider => provider.selectedModels)
    : [];

  return (
    <>
      {/* Floating 3D Glowing AI Logo */}
      <div
        className="floating-ai-button"
        onClick={() => setIsChatOpen(!isChatOpen)}
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'linear-gradient(145deg, #a855f7, #6366f1)',
          cursor: 'pointer',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          boxShadow: '0 0 20px rgba(168, 85, 247, 0.7)',
        }}
      >
        <Bot size={32} color="white" />
      </div>

      {/* Chat Interface */}
      {isChatOpen && (
        <div
          ref={chatRef}
          className="absolute bottom-20 right-0 w-max max-w-[500px] transition-all duration-300 origin-bottom-right"
          style={{
            animation: 'popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
          }}
        >
          <div className="bg-zinc-800 rounded-3xl shadow-2xl w-[450px]">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-zinc-700">
              <div className="flex items-center space-x-2">
                <Bot size={24} className="text-purple-400" />
                <h2 className="text-lg font-bold text-zinc-100">AI Assistant</h2>
              </div>
              <div className="flex items-center space-x-2">
                <select
                  value={selectedModel}
                  onChange={(e) => setSelectedModel(e.target.value)}
                  className="bg-zinc-700 text-white rounded px-2 py-1"
                >
                  {models.map(model => (
                    <option key={model} value={model}>
                      {model}
                    </option>
                  ))}
                </select>
                <X
                  size={20}
                  className="text-zinc-400 cursor-pointer"
                  onClick={() => setIsChatOpen(false)}
                />
              </div>
            </div>

            {/* Chat Content */}
            <div className="p-4 h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-zinc-800">
              {chatHistory.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`p-2 rounded-lg ${
                      message.sender === 'user'
                        ? 'bg-blue-500 text-white'
                        : 'bg-zinc-700 text-white'
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input Section */}
            <div className="relative border-t border-zinc-700">
              <textarea
                value={message}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                rows={4}
                className="w-full px-6 py-4 bg-transparent border-none outline-none resize-none text-base font-normal leading-relaxed min-h-[120px] text-zinc-100 placeholder-zinc-500 scrollbar-none"
                placeholder="What would you like to explore today? Ask anything, share ideas, or request assistance..."
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-zinc-800/5 to-transparent pointer-events-none"
                style={{ background: 'linear-gradient(to top, rgba(39, 39, 42, 0.05), transparent)' }}
              ></div>
            </div>

            {/* Controls Section */}
            <div className="flex items-center justify-between p-4 border-t border-zinc-700">
              {/* Attachment Group */}
              <div className="flex items-center space-x-2">
                {/* File Upload */}
                <button
                  onClick={() => setIsFileAttached(!isFileAttached)}
                  className={`p-2 rounded ${isFileAttached ? 'bg-blue-500 text-white' : 'text-zinc-400 hover:text-white'}`}
                >
                  <Plus size={20} />
                </button>
                {/* Web Search */}
                <button
                  onClick={() => setIsWebSearchEnabled(!isWebSearchEnabled)}
                  className={`p-2 rounded ${isWebSearchEnabled ? 'bg-blue-500 text-white' : 'text-zinc-400 hover:text-white'}`}
                >
                  <Globe size={20} />
                </button>
                {/* Notebook-text */}
                <button
                  onClick={handleNoteSelection}
                  className="p-2 text-zinc-400 hover:text-white"
                >
                  <NotebookText size={20} />
                </button>
                {/* Settings */}
                <div className="relative">
                  <button
                    onClick={() => setIsSettingsMenuOpen(!isSettingsMenuOpen)}
                    className="p-2 text-zinc-400 hover:text-white"
                  >
                    <Settings2 size={20} />
                  </button>
                  {isSettingsMenuOpen && (
                    <div className="absolute bottom-full mb-2 w-48 bg-zinc-700 rounded shadow-lg p-2">
                      {mcpFeatures.map((feature, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <span className="text-white">{feature.name}</span>
                          <button
                            onClick={() => toggleMcpFeature(index)}
                            className={`px-2 py-1 rounded ${feature.enabled ? 'bg-green-500' : 'bg-red-500'}`}
                          >
                            {feature.enabled ? 'On' : 'Off'}
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Voice Button */}
              <button className="p-2 text-zinc-400 hover:text-white">
                <Mic size={20} />
              </button>

              <div className="flex items-center space-x-4">
                {/* Character Counter */}
                <span className="text-sm text-zinc-500">
                  {charCount}/{maxChars}
                </span>

                {/* Send Button */}
                <button
                  onClick={handleSend}
                  className="p-2 text-white bg-purple-600 rounded-full hover:bg-purple-700 disabled:bg-zinc-600"
                  disabled={!message.trim()}
                >
                  <ArrowUp size={20} />
                </button>
              </div>
            </div>

            {/* Footer Info */}
            <div className="flex items-center justify-between p-2 text-xs text-zinc-500">
              <div className="flex items-center space-x-1">
                <Info size={12} />
                <span>Press Shift + Enter for new line</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>All systems operational</span>
              </div>
            </div>
          </div>

          {/* Floating Overlay */}
          <div
            className="absolute inset-0 rounded-3xl pointer-events-none"
            style={{
              background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.05), transparent, rgba(147, 51, 234, 0.05))',
            }}
          ></div>
        </div>
      )}

      {/* CSS for animations */}
      <style jsx global>{`
        @keyframes popIn {
          from {
            transform: scale(0.9) translateY(10px);
            opacity: 0;
          }
          to {
            transform: scale(1) translateY(0);
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
};

const mapStateToProps = (state) => ({
  chatHistory: state.aiChat.history,
  chatSettings: state.aiChat.settings,
});

const mapDispatchToProps = {
  addChatMessage,
};

export default connect(mapStateToProps, mapDispatchToProps)(FloatingAiAssistant);
